import type { FileLockManager } from '@php-wasm/universal';
import { loadNodeRuntime, type PHPExtension } from '@php-wasm/node';
import { EmscriptenDownloadMonitor } from '@php-wasm/progress';
import type { AllPHPVersion, PathAlias } from '@php-wasm/universal';
import {
	PHPWorker,
	releaseApiProxy,
	consumeAPI,
	consumeAPISync,
	exposeAPI,
	exposeSyncAPI,
	sandboxedSpawnHandlerFactory,
} from '@php-wasm/universal';
import { sprintf } from '@php-wasm/util';
import { RecommendedPHPVersion } from '@wp-playground/common';
import {
	type WordPressInstallMode,
	bootRequestHandler,
	bootWordPress,
} from '@wp-playground/wordpress';
import { rootCertificates } from 'tls';
import {
	MessageChannel,
	type MessagePort,
	parentPort,
	type Worker,
} from 'worker_threads';
import { mountResources } from '../mounts';
import { logger } from '@php-wasm/logger';
import { spawnWorkerThread } from '../run-cli';

import type { Mount } from '@php-wasm/cli-util';

export type WorkerBootWordPressOptions = {
	siteUrl: string;
	phpVersion?: string;
	wordpressInstallMode: WordPressInstallMode;
	wordPressZip?: ArrayBuffer;
	networking?: boolean;
	sqliteIntegrationPluginZip?: ArrayBuffer;
	dataSqlPath?: string;
	/**
	 * PHP constants to define via php.defineConstant().
	 */
	constants?: Record<string, string | number | boolean>;
};

interface WorkerBootRequestHandlerOptions {
	siteUrl: string;
	phpVersion: AllPHPVersion;
	/**
	 * php.ini entries set via the --php-ini flag.
	 */
	phpIniEntries?: Record<string, string>;
	processId: number;
	trace: boolean;
	networking?: boolean;
	nativeInternalDirPath: string;
	mountsBeforeWpInstall: Array<Mount>;
	mountsAfterWpInstall: Array<Mount>;
	mountedAfterWordPressInstall?: boolean;
	followSymlinks: boolean;
	extensions?: PHPExtension[];
	pathAliases?: PathAlias[];
}

/**
 * Print trace messages from PHP-WASM.
 *
 * @param {number} processId - The process ID.
 * @param {string} format - The format string.
 * @param {...any} args - The arguments.
 */
function tracePhpWasm(processId: number, format: string, ...args: any[]) {
	// eslint-disable-next-line no-console
	console.log(
		performance.now().toFixed(6).padStart(15, '0'),
		processId.toString().padStart(16, '0'),
		sprintf(format, ...args)
	);
}

function getNetworkingPhpIniEntries(networking: boolean) {
	return {
		'openssl.cafile': '/internal/shared/ca-bundle.crt',
		'curl.cainfo': '/internal/shared/ca-bundle.crt',
		allow_url_fopen: networking ? '1' : '0',
		disable_functions: networking
			? ''
			: 'fsockopen,pfsockopen,curl_init,curl_exec,curl_multi_exec,mail',
	};
}

export class PlaygroundCliBlueprintV2Worker extends PHPWorker {
	bootedRequestHandler = false;
	bootedWordPress = false;
	mountedAfterWordPressInstall = false;
	fileLockManager: FileLockManager | undefined;
	private readonly spawnedWorkers = new Set<Worker>();

	constructor(monitor: EmscriptenDownloadMonitor) {
		super(undefined, monitor);
	}

	/**
	 * Call this method before boot() to use file locking.
	 *
	 * This method is separate from boot() to simplify the related Comlink.transferHandlers
	 * setup – if an argument is a MessagePort, we're transferring it, not copying it.
	 *
	 * @see comlink-sync.ts
	 * @see phpwasm-emscripten-library-file-locking-for-node.js
	 */
	async useFileLockManager(port: MessagePort) {
		this.fileLockManager = await consumeAPISync<FileLockManager>(port);
	}

	async bootWordPress(
		options: WorkerBootWordPressOptions,
		workerPostInstallMountsPort: MessagePort
	) {
		if (this.bootedWordPress) {
			throw new Error('WordPress already booted');
		}
		this.bootedWordPress = true;
		const {
			siteUrl,
			phpVersion,
			wordpressInstallMode,
			wordPressZip,
			networking = true,
			sqliteIntegrationPluginZip,
			dataSqlPath,
			constants,
		} = options;

		try {
			await bootWordPress(this.__internal_getRequestHandler()!, {
				siteUrl,
				phpVersion,
				wordpressInstallMode,
				wordPressZip:
					wordPressZip !== undefined
						? new File([wordPressZip], 'wordpress.zip')
						: undefined,
				sqliteIntegrationPluginZip:
					sqliteIntegrationPluginZip !== undefined
						? new File(
								[sqliteIntegrationPluginZip],
								'sqlite-integration-plugin.zip'
							)
						: undefined,
				// TODO: Are these redundant creations?
				createFiles: {
					'/internal/shared/ca-bundle.crt':
						rootCertificates.join('\n'),
				},
				phpIniEntries: getNetworkingPhpIniEntries(networking),
				dataSqlPath,
				constants,
			});

			// Notify all workers to apply post-install mounts.
			const postInstall = consumeAPI<{
				applyPostInstallMountsToAllWorkers: () => Promise<void>;
			}>(workerPostInstallMountsPort);
			await postInstall.applyPostInstallMountsToAllWorkers();
			postInstall[releaseApiProxy]();

			setApiReady();
		} catch (e) {
			setAPIError(e as Error);
			throw e;
		}
	}

	async bootRequestHandler(options: WorkerBootRequestHandlerOptions) {
		if (this.bootedRequestHandler) {
			throw new Error('Playground already booted');
		}
		this.bootedRequestHandler = true;
		if (options.mountedAfterWordPressInstall) {
			this.mountedAfterWordPressInstall = true;
		}

		try {
			const requestHandler = await bootRequestHandler({
				siteUrl: options.siteUrl,
				phpVersion: options.phpVersion,
				maxPhpInstances: 1,
				createFiles: {
					'/internal/shared/ca-bundle.crt':
						rootCertificates.join('\n'),
				},
				phpIniEntries: {
					...getNetworkingPhpIniEntries(options.networking ?? true),
					...options.phpIniEntries,
				},
				createPhpRuntime: createPhpRuntimeFactory(
					options,
					this.fileLockManager!
				),
				onPHPInstanceCreated: async (php) => {
					await mountResources(php, options.mountsBeforeWpInstall);

					// NOTE: We currently create all request workers up front
					// and apply post-install mounts to all the workers immediately
					// following WordPress install. But if we start creating
					// request-handling workers on-demand, we will to apply post-install
					// mounts here.
					if (this.mountedAfterWordPressInstall) {
						await mountResources(php, options.mountsAfterWpInstall);
					}
				},
				sapiName: 'cli',
				cookieStore: false,
				pathAliases: options.pathAliases,
				spawnHandler: () =>
					sandboxedSpawnHandlerFactory(() => {
						const effectiveOptions = this
							.mountedAfterWordPressInstall
							? {
									...options,
									mountedAfterWordPressInstall: true,
								}
							: {
									...options,
									mountedAfterWordPressInstall: false,
									mountsAfterWpInstall: [],
								};

						return createPHPWorker(
							effectiveOptions,
							this.fileLockManager!,
							this.spawnedWorkers
						);
					}),
			});
			this.__internal_setRequestHandler(requestHandler);

			const primaryPhp = await requestHandler.getPrimaryPhp();
			await this.setPrimaryPHP(primaryPhp);

			setApiReady();
		} catch (e) {
			setAPIError(e as Error);
			throw e;
		}
	}

	async mountAfterWordPressInstall(mounts: Array<Mount>) {
		await mountResources(this.__internal_getPHP()!, mounts);
		// Track post-install mount readiness only after mounts succeed so
		// spawned PHP workers do not see post-install mounts before this worker.
		this.mountedAfterWordPressInstall = true;
	}

	/** @internal Exposed for regression tests checking child worker cleanup. */
	__internal_getSpawnedWorkerCount() {
		return this.spawnedWorkers.size;
	}

	// Provide a named disposal method that can be invoked via comlink.
	async dispose() {
		await this[Symbol.asyncDispose]();
	}
}

/**
 * Returns a factory function that starts a new PHP runtime in the currently
 * running process. This is used for rotating the PHP runtime periodically.
 */
function createPhpRuntimeFactory(
	options: WorkerBootRequestHandlerOptions,
	fileLockManager: FileLockManager
) {
	return async () => {
		return await loadNodeRuntime(
			options.phpVersion || RecommendedPHPVersion,
			{
				fileLockManager,
				emscriptenOptions: {
					processId: options.processId,
					trace: options.trace ? tracePhpWasm : undefined,
					nativeInternalDirPath: options.nativeInternalDirPath,
				},
				followSymlinks: options.followSymlinks,
				extensions: options.extensions,
			}
		);
	};
}

/**
 * Spawns a new PHP process to be used in the PHP spawn handler (in proc_open() etc. calls).
 * It boots from this worker-thread-v2.ts file, but is a separate process.
 *
 * We explicitly avoid using PHPProcessManager.acquirePHPInstance() here.
 *
 * Why?
 *
 * Because each PHP instance acquires actual OS-level file locks via fcntl() and LockFileEx()
 * syscalls. Running multiple PHP instances from the same OS process would allow them to
 * acquire overlapping locks. Running every PHP instance in a separate OS process ensures
 * any locks that overlap between PHP instances conflict with each other as expected.
 *
 * @param options - The options for the worker.
 * @param fileLockManager - The file lock manager to use.
 * @returns A promise that resolves to the PHP worker.
 */
async function createPHPWorker(
	// NOTE: We explicitly remove processId from the options
	// type so the type system will catch if we try to reuse
	// our parent's process ID.
	options: Omit<WorkerBootRequestHandlerOptions, 'processId'>,
	fileLockManager: FileLockManager,
	spawnedWorkers: Set<Worker>
) {
	const spawnedWorker = await spawnWorkerThread('v2');
	spawnedWorkers.add(spawnedWorker.worker);
	spawnedWorker.worker.once('exit', () => {
		spawnedWorkers.delete(spawnedWorker.worker);
	});
	let fileLockManagerChannel: MessageChannel | undefined;

	try {
		const handler = consumeAPI<PlaygroundCliBlueprintV2Worker>(
			spawnedWorker.phpPort
		);
		fileLockManagerChannel = new MessageChannel();
		await exposeSyncAPI(fileLockManager, fileLockManagerChannel.port1);
		await handler.useFileLockManager(fileLockManagerChannel.port2);
		await handler.bootRequestHandler({
			...options,
			processId: spawnedWorker.processId,
		});

		return {
			php: handler,
			reap: () => {
				try {
					handler.dispose();
				} catch {
					/** */
				}
				try {
					spawnedWorker.worker.terminate();
				} catch {
					/** */
				}
			},
		};
	} catch (error) {
		try {
			fileLockManagerChannel?.port1.close();
			fileLockManagerChannel?.port2.close();
		} catch {
			/** */
		}
		try {
			spawnedWorker.phpPort.close();
		} catch {
			/** */
		}
		try {
			await spawnedWorker.worker.terminate();
		} catch {
			/** */
		}
		throw error;
	}
}

process.on('unhandledRejection', (e: any) => {
	logger.error('Unhandled rejection:', e);
});

const phpChannel = new MessageChannel();

const [setApiReady, setAPIError] = exposeAPI(
	new PlaygroundCliBlueprintV2Worker(new EmscriptenDownloadMonitor()),
	undefined,
	phpChannel.port1
);

parentPort?.postMessage(
	{
		command: 'worker-script-initialized',
		phpPort: phpChannel.port2,
	},
	[phpChannel.port2 as any]
);

import type { WordPressPreInstallStep } from '@wp-playground/wordpress';
import type { FilesystemOperation } from '@php-wasm/fs-journal';
import { journalFSEvents, replayFSJournal } from '@php-wasm/fs-journal';
import type { EmscriptenDownloadMonitor } from '@php-wasm/progress';
import { setURLScope } from '@php-wasm/scopes';
import {
	ensureAbsolutePath,
	formatBytes,
	joinPaths,
	sendmailSpawnHandler,
} from '@php-wasm/util';
import type { PHPSendmailSpawnedEvent } from '@php-wasm/util';
import PostalMime from 'postal-mime';
import type { Email } from 'postal-mime';
import type {
	DirectoryHandleMount,
	PHPWebExtension,
	SyncProgressCallback,
	TCPOverFetchOptions,
} from '@php-wasm/web';
import type { MountDevice } from '@wp-playground/storage';
import {
	createDirectoryHandleMountHandler,
	loadWebRuntime,
} from '@php-wasm/web';
import { directoryHandleFromMountDevice } from '@wp-playground/storage';
import {
	LatestMinifiedWordPressVersion,
	MinifiedWordPressVersions,
} from '@wp-playground/wordpress-builds';
import { playgroundOrigin, wordPressSiteUrl, releaseBase } from './config';
import {
	backfillStaticFilesRemovedFromMinifiedBuild,
	hasCachedStaticFilesRemovedFromMinifiedBuild,
} from './worker-utils';
import { hasCachedResponse, putCachedResponse } from './offline-mode-cache';
/* @ts-ignore */
import transportFetch from './playground-mu-plugin/playground-includes/wp_http_fetch.php?raw';
/* @ts-ignore */
import transportDummy from './playground-mu-plugin/playground-includes/wp_http_dummy.php?raw';
import { logger } from '@php-wasm/logger';
import type {
	AllPHPVersion,
	PathAlias,
	PHP,
	PHPRequestHandler,
	PHPRunOptions,
} from '@php-wasm/universal';
import {
	isLegacyPHPVersion,
	MountStillActiveError,
	PHPResponse,
	PHPWorker,
	isPathToSharedFS,
	proxyFileSystem,
	sandboxedSpawnHandlerFactory,
} from '@php-wasm/universal';
import { certificateToPEM, generateCertificate } from '@php-wasm/web';
import type { BlueprintDeclaration } from '@wp-playground/blueprints';
import type { WordPressInstallMode } from '@wp-playground/wordpress';
import {
	bootRequestHandler,
	getFileNotFoundActionForWordPress,
	getLoadedWordPressVersion,
} from '@wp-playground/wordpress';
import { wpVersionToStaticAssetsDirectory } from '@wp-playground/wordpress-builds';
import { networkingDisabledFunctions } from './disabled-functions';
/* @ts-ignore */
import playgroundWebMuPlugin from './playground-mu-plugin/0-playground.php?raw';
/* @ts-ignore */
import playgroundWebMuPluginPhp52 from './playground-mu-plugin/0-playground-php52.php?raw';
import { WordPressFetchNetworkTransport } from './wordpress-fetch-network-transport';

let activeRequestHandler: PHPRequestHandler | undefined;
const WITH_ADMIN_TRANSITIONS_PARAM = 'with-admin-transitions';

export interface MountDescriptor {
	mountpoint: string;
	device: MountDevice;
	initialSyncDirection: 'opfs-to-memfs' | 'memfs-to-opfs';
}

export type WorkerBootOptions = {
	/** Prepare these steps only if WordPress needs a new database. */
	preInstallSteps?: WordPressPreInstallStep[];
	wpVersion?: string;
	/** A caller-provided WordPress archive used instead of downloading one. */
	wordPressZip?: File;
	sqliteDriverVersion?: string;
	phpVersion?: AllPHPVersion;
	/**
	 * @deprecated PHP reports `wasm` for requests and `cli` for
	 * `php.cli()`.
	 */
	sapiName?: string;
	scope: string;
	extensions?: PHPWebExtension[];
	withNetworking: boolean;
	mounts?: Array<MountDescriptor>;
	/** @deprecated Use `wordpressInstallMode` instead. */
	shouldInstallWordPress?: boolean;
	corsProxyUrl?: string;
	/** Blueprint v2 declaration used for worker-side execution or preflight checks. */
	blueprint?: BlueprintDeclaration;
	/**
	 * How to handle WordPress installation.
	 * Defaults to `download-and-install`.
	 */
	wordpressInstallMode?: WordPressInstallMode;
	/**
	 * Path aliases that map URL prefixes to filesystem paths outside
	 * the document root. Similar to Nginx's `alias` directive.
	 */
	pathAliases?: PathAlias[];
};

/** @inheritDoc PHPClient */
/**
 * Dispatched by the worker as the runtime boot advances to a new step.
 * Listen with `addEventListener('boot.progress', ...)`.
 */
export interface BootProgressEvent {
	type: 'boot.progress';
	/** Human-readable description of the step that just started. */
	caption: string;
}

export abstract class PlaygroundWorkerEndpoint extends PHPWorker {
	booted = false;

	/**
	 * A string representing the scope of the Playground instance.
	 */
	scope: string | undefined;

	/**
	 * A string representing the requested version of WordPress.
	 */
	requestedWordPressVersion: string | undefined;

	/**
	 * A string representing the version of WordPress that was loaded.
	 */
	loadedWordPressVersion: string | undefined;

	unmounts: Record<string, () => any> = createNullPrototypeRecord();
	private opfsMounts: Record<string, DirectoryHandleMount> =
		createNullPrototypeRecord();

	private networkTransport: WordPressFetchNetworkTransport | undefined;
	private requestHandler: PHPRequestHandler | undefined;
	private createPhpRuntime: (() => Promise<number>) | undefined;
	private sapiName: string | undefined;
	private emails: Email[] = [];
	private emailParsingQueue: Promise<void> = Promise.resolve();

	protected downloadMonitor: EmscriptenDownloadMonitor;

	constructor(monitor: EmscriptenDownloadMonitor) {
		super(undefined, monitor);

		this.downloadMonitor = monitor;

		/**
		 * Listen to the 'sendmail.spawned' event and parse each captured email into the inbox.
		 */
		this.addEventListener('sendmail.spawned', (event) => {
			const { stdin } = event as PHPSendmailSpawnedEvent;
			this.emailParsingQueue = this.emailParsingQueue.then(async () => {
				try {
					this.emails.push(await PostalMime.parse(stdin));
				} catch (error) {
					logger.error('Failed to parse captured email', error);
				}
			});
		});
	}

	/** Give PHP the same public WordPress origin used by its iframe and HTTP bridge. */
	protected computeSiteUrl(scope: string) {
		return setURLScope(wordPressSiteUrl, scope).toString();
	}

	// NOTE: Version-specific boot methods are implemented in the concrete worker entrypoints

	/**
	 * Create the PHP runtime pool and route siteUrl requests into its WordPress files.
	 *
	 * siteUrl is WordPress's public scoped URL, even when PHP runs on the app origin.
	 * For each PHP instance, define PLAYGROUND_PARENT_ORIGIN in split-origin mode.
	 * The injected WordPress scripts use it to send navigation, pointer, thumbnail,
	 * and tool messages back to remote.html instead of assuming their parent shares
	 * WordPress's origin. The value comes from the app module URL, not user input.
	 *
	 * Known remote asset paths get a marked 404 when absent from the local files.
	 * The service worker uses that marker to fetch the shared public asset instead
	 * of treating every missing URL, including PHP routes, as a static download.
	 * Existing runtime hooks set up networking, mail capture, and shared files.
	 */
	protected async createRequestHandler({
		siteUrl,
		sapiName,
		corsProxyUrl,
		knownRemoteAssetPaths,
		extensions,
		withNetworking,
		phpVersion,
		pathAliases,
		onProgress,
	}: {
		siteUrl: string;
		sapiName?: string;
		corsProxyUrl?: string;
		knownRemoteAssetPaths: Set<string>;
		extensions?: PHPWebExtension[];
		withNetworking: boolean;
		phpVersion: AllPHPVersion;
		pathAliases?: PathAlias[];
		onProgress?: (caption: string) => void;
	}) {
		const phpIniEntries: Record<string, string> = {
			'openssl.cafile': '/internal/shared/ca-bundle.crt',
			'curl.cainfo': '/internal/shared/ca-bundle.crt',
			enable_dl: '0',
		};

		let tcpOverFetch: TCPOverFetchOptions | undefined = undefined;
		let caBundleContent = '';
		if (withNetworking) {
			// @TODO: Is it fine this is only set in this code branch? That
			//        makes sense and all, but the previous worker always created the transport.
			onProgress?.('Preparing network transport');
			this.networkTransport = new WordPressFetchNetworkTransport({
				corsProxyUrl,
			});
			onProgress?.('Generating networking certificate');
			const CAroot = await generateCertificate({
				subject: {
					commonName: 'WordPressPlaygroundCA',
					organizationName: 'WordPressPlaygroundCA',
					countryName: 'US',
				},
				basicConstraints: {
					ca: true,
				},
			});
			caBundleContent = certificateToPEM(CAroot.certificate);
			tcpOverFetch = {
				CAroot,
				corsProxyUrl,
			};
		} else {
			onProgress?.('Disabling network transport');
			phpIniEntries['allow_url_fopen'] = '0';
			phpIniEntries['disable_functions'] = (
				phpIniEntries['disable_functions'] ?? ''
			)
				.split(',')
				.concat(networkingDisabledFunctions)
				.filter((n) => n)
				.join(',');
		}

		const parsedSiteUrl = new URL(siteUrl);
		const isLegacyPhp = isLegacyPHPVersion(phpVersion);
		onProgress?.('Creating PHP request handler');
		this.sapiName = sapiName;
		const requestHandler = await bootRequestHandler({
			siteUrl,
			phpVersion,
			createPhpRuntime: (this.createPhpRuntime = async () => {
				let wasmUrl = '';
				let wasmTotalSize = 0;
				onProgress?.('Loading PHP runtime module');
				return await loadWebRuntime(phpVersion, {
					extensions,
					tcpOverFetch,
					onPhpLoaderModuleLoaded: (phpLoaderModule) => {
						wasmUrl = phpLoaderModule.dependencyFilename;
						wasmTotalSize = phpLoaderModule.dependenciesTotalSize;
						onProgress?.('Preparing PHP runtime download');
						this.downloadMonitor.expectAssets({
							[wasmUrl]: wasmTotalSize,
						});
					},
					emscriptenOptions: {
						instantiateWasm: async (
							imports: any,
							receiveInstance: any
						) => {
							onProgress?.(
								(await hasCachedResponse(wasmUrl))
									? 'Loading cached PHP runtime'
									: 'Downloading PHP runtime'
							);
							const response =
								await this.downloadMonitor.monitorFetch(
									fetchWithInMemoryResume(
										wasmUrl,
										{
											credentials: 'same-origin',
										},
										{
											expectedTotal: wasmTotalSize,
											onResume: (offset) =>
												onProgress?.(
													`Resuming PHP runtime download at ${formatBytes(offset)}`
												),
										}
									)
								);
							onProgress?.('Streaming and compiling PHP runtime');
							const wasm = await WebAssembly.instantiateStreaming(
								response as Response,
								imports
							);
							onProgress?.('Attaching PHP runtime');
							receiveInstance(wasm.instance, wasm.module);
							return {} as any;
						},
					},
				});
			}),
			onPHPInstanceCreated: async (php: PHP, { isPrimary }) => {
				if (new URL(siteUrl).origin !== playgroundOrigin) {
					php.defineConstant(
						'PLAYGROUND_PARENT_ORIGIN',
						playgroundOrigin
					);
				}
				/**
				 * The remote runtime has no mail server. Capture sendmail stdin as an
				 * event through a null transport; consumers must relay the message if
				 * they want it delivered.
				 */
				php.setCommandSpawnHandler(
					'sendmail',
					sendmailSpawnHandler(php)
				);
				this.registerWorkerListeners(php);

				onProgress?.(
					isPrimary
						? 'Creating primary PHP instance'
						: 'Creating secondary PHP instance'
				);
				if (!isPrimary) {
					const pathsToShareBetweenPhpInstances = [
						'/tmp',
						requestHandler.documentRoot,
						'/internal/shared',
						'/internal/symlinks',
						// Runtime-installed tools are shared state. Share their filesystem
						// boundary instead of mounting individual tool directories.
						'/tools',
					];
					const pathsToProxy = pathsToShareBetweenPhpInstances.filter(
						(path) => !isPathToSharedFS(php, path)
					);

					// TODO: Document that this shift is a breaking change.
					// Proxy the filesystem for all secondary PHP instances to
					// the primary one.
					// proxyFileSystem auto-detects legacy PHP from the
					// replica's runtime and skips the PROXYFS mmap patch
					// there, so this call is the same for every PHP
					// version.
					await proxyFileSystem(
						await requestHandler.getPrimaryPhp(),
						php,
						pathsToProxy
					);
				}
				if (withNetworking) {
					onProgress?.('Setting up PHP network transport');
					await this.networkTransport!.setupMessageHandler(php);
				}
			},
			spawnHandler: sandboxedSpawnHandlerFactory,
			sapiName,
			phpIniEntries,
			pathAliases,
			createFiles: {
				'/internal/shared/ca-bundle.crt': caBundleContent,
				'/internal/shared/mu-plugins': {
					...viewTransitionsWorkaroundMuPlugin(),
					// Legacy PHP can't parse closures at all (even with an
					// early return), so use a minimal compatible stub instead.
					'1-playground-web.php': isLegacyPhp
						? playgroundWebMuPluginPhp52
						: playgroundWebMuPlugin,
					'playground-includes': {
						'wp_http_dummy.php': transportDummy,
						'wp_http_fetch.php': transportFetch,
					},
				},
			},
			getFileNotFoundAction(relativeUri: string) {
				/**
				 * Known remote asset paths are stored as site-relative paths. We
				 * need to remove the site root path prefix (e.g. scope:my-site) from
				 * the request URL's pathname.
				 */
				const siteRelativePath =
					parsedSiteUrl.pathname.length > 0 &&
					relativeUri.startsWith(parsedSiteUrl.pathname)
						? relativeUri.substring(parsedSiteUrl.pathname.length)
						: relativeUri;
				if (!knownRemoteAssetPaths.has(siteRelativePath)) {
					return getFileNotFoundActionForWordPress(siteRelativePath);
				}
				// This path is listed as a remote asset. Mark it as a static file
				// so the service worker knows it can issue a real fetch() to the server.
				return {
					type: 'response',
					response: new PHPResponse(
						404,
						{
							'x-backfill-from': ['remote-host'],
							// Include x-file-type header so remote asset
							// retrieval continues to work for clients
							// running a prior service worker version.
							'x-file-type': ['static'],
						},
						new TextEncoder().encode('404 File not found')
					),
				};
			},
		});

		onProgress?.('Connecting primary PHP runtime');
		const primaryPhp = await requestHandler.getPrimaryPhp();
		primaryPhp.requestHandler ??= requestHandler;
		await this.setPrimaryPHP(primaryPhp);
		this.__internal_setRequestHandler(requestHandler);
		this.requestHandler = requestHandler;
		activeRequestHandler = requestHandler;
		return requestHandler;
	}

	/**
	 * Finish WordPress startup and identify static files omitted from minified builds.
	 *
	 * Enable outbound networking only after installation, then read the installed
	 * WordPress version. A saved site may contain a different version than requested;
	 * using the requested version could select the wrong public asset directory.
	 *
	 * Minified WordPress omits static files from its ZIP. wordpress-remote-asset-paths
	 * tells createRequestHandler() which missing files to download, rather than
	 * treating them as normal WordPress 404s. Older saved sites can lack this list;
	 * this recovery also runs without a deployment. Fetch it for the installed WP
	 * version from this app build's release directory and save it with the site.
	 * Release URLs matter when reopening a saved site after an app deployment:
	 * its list and asset pack must come from files that deployment actually serves.
	 * If recovery fails, log a warning and continue startup without the missing list.
	 */
	protected async finalizeAfterBoot(
		requestHandler: any,
		withNetworking: boolean,
		knownRemoteAssetPaths: Set<string>
	) {
		const primaryPhp = await requestHandler.getPrimaryPhp();
		primaryPhp.requestHandler ??= requestHandler;
		this.requestHandler = requestHandler;
		activeRequestHandler = requestHandler;

		if (withNetworking) {
			/**
			 * Only setup the network transport after WordPress have been installed. Otherwise,
			 * the installer may send a network request to /wp-cron.php, which will fail because
			 * the entire setup around network, SQLite, etc. is not complete yet.
			 */
			await this.networkTransport!.setEnabled(primaryPhp, true);
		}

		// NOTE: We need to derive the loaded WP version or we might assume WP loaded
		// from browser storage is the default version when it is actually something else.
		// Assuming an incorrect WP version would break remote asset retrieval for minified
		// WP builds – we would download the wrong assets pack.
		this.loadedWordPressVersion =
			await getLoadedWordPressVersion(requestHandler);
		if (this.requestedWordPressVersion !== this.loadedWordPressVersion) {
			logger.warn(
				`Loaded WordPress version (${this.loadedWordPressVersion}) differs ` +
					`from requested version (${this.requestedWordPressVersion}).`
			);
		}

		const wpStaticAssetsDir = wpVersionToStaticAssetsDirectory(
			this.loadedWordPressVersion
		);
		const remoteAssetListPath = joinPaths(
			requestHandler.documentRoot,
			'wordpress-remote-asset-paths'
		);
		if (
			wpStaticAssetsDir !== undefined &&
			!primaryPhp.fileExists(remoteAssetListPath)
		) {
			const listUrl = new URL(
				joinPaths(
					releaseBase,
					wpStaticAssetsDir,
					'wordpress-remote-asset-paths'
				),
				playgroundOrigin
			);
			try {
				const response = await fetch(listUrl);
				// Reject error pages instead of saving them as asset paths. The catch
				// below logs the failure and lets startup continue without this list;
				// leaving the file absent allows the next boot to try again.
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				const remoteAssetPaths = await response.text();
				primaryPhp.writeFile(remoteAssetListPath, remoteAssetPaths);
			} catch {
				logger.warn(
					`Failed to fetch remote asset paths from ${listUrl}`
				);
			}
		}

		if (primaryPhp.isFile(remoteAssetListPath)) {
			const remoteAssetPaths = primaryPhp
				.readFileAsText(remoteAssetListPath)
				.split('\n');
			remoteAssetPaths.forEach((wpRelativePath: string) =>
				knownRemoteAssetPaths.add(joinPaths('/', wpRelativePath))
			);
		}

		this.__internal_setRequestHandler(requestHandler);
	}

	protected override getRequestHandler(required?: true): PHPRequestHandler;
	protected override getRequestHandler(
		required: false
	): PHPRequestHandler | undefined;
	protected override getRequestHandler(required = true) {
		const requestHandler =
			super.getRequestHandler(false) ??
			this.requestHandler ??
			activeRequestHandler;
		if (requestHandler || !required) {
			return requestHandler;
		}
		throw new Error(
			'Playground worker is not connected to a request handler.'
		);
	}

	// NOTE: Version-specific boot methods are implemented in the concrete worker entrypoints

	/**
	 * Keeps the `wp-cli` step of older `@wp-playground/client` versions working.
	 *
	 * That step writes `run-cli.php` to the document root and calls `run()` with it.
	 * WP-CLI refuses to start unless PHP reports the `cli` SAPI, and requests now
	 * report `wasm`. The script therefore runs on a PHP runtime restarted with
	 * the `cli` SAPI name, and the runtime is restarted again afterwards.
	 * Current clients call `cli()` and never reach this path.
	 *
	 * @deprecated Update `@wp-playground/client`. Delete this path together with
	 * the deprecated `setSapiName()`, which it depends on.
	 *
	 * @see https://github.com/WordPress/wordpress-playground/pull/4597
	 */
	override async run(request: PHPRunOptions): Promise<PHPResponse> {
		const legacyWpCliScriptPath = joinPaths(
			this.documentRoot,
			'run-cli.php'
		);
		if (
			request.scriptPath !== legacyWpCliScriptPath ||
			this.sapiName === 'cli'
		) {
			return await super.run(request);
		}

		logger.warn(
			'This @wp-playground/client version runs WP-CLI through a deprecated path. ' +
				'Update @wp-playground/client to keep the wp-cli and enableMultisite ' +
				'steps working.'
		);
		const { php, reap } =
			await this.getRequestHandler().instanceManager.acquirePHPInstance();
		try {
			await php.hotSwapPHPRuntime(await this.createPhpRuntime!());
			await php.setSapiName('cli');
			return await php.run(request);
		} finally {
			try {
				await php.hotSwapPHPRuntime(await this.createPhpRuntime!());
				await php.setSapiName(this.sapiName ?? 'wasm');
			} finally {
				reap();
			}
		}
	}

	/**
	 * @returns WordPress module details, including the static assets directory and default theme.
	 */
	async getWordPressModuleDetails() {
		return {
			releaseBase,
			majorVersion:
				this.loadedWordPressVersion || this.requestedWordPressVersion,
			staticAssetsDirectory: this.loadedWordPressVersion
				? wpVersionToStaticAssetsDirectory(this.loadedWordPressVersion)
				: undefined,
		};
	}

	async getMinifiedWordPressVersions() {
		return {
			all: MinifiedWordPressVersions,
			latest: LatestMinifiedWordPressVersion,
		};
	}

	/**
	 * Returns the email inbox: every email this Playground has sent so far.
	 *
	 * Playground has no mail server. Each message WordPress hands to
	 * sendmail – via wp_mail(), mail(), proc_open(), etc. – is captured
	 * instead of being delivered, parsed, and appended to the inbox in
	 * send order. A message still being written by PHP when this method
	 * is called is awaited and included in the result.
	 */
	async email(): Promise<Email[]> {
		await this.emailParsingQueue;
		return this.emails;
	}

	async hasOpfsMount(mountpoint: string) {
		return hasOwnProperty(this.opfsMounts, mountpoint);
	}

	async mountOpfs(
		options: MountDescriptor,
		onProgress?: SyncProgressCallback
	) {
		const php = this.__internal_getPHP()!;
		await this.mountOpfsIntoPhp(php, options, onProgress);
	}

	async flushOpfs(mountpoint: string) {
		const opfsMount = this.opfsMounts[mountpoint];
		if (opfsMount === undefined) {
			throw new Error(`No OPFS mount found at "${mountpoint}".`);
		}
		await opfsMount.flush();
	}

	/**
	 * Flushes and detaches an OPFS mount.
	 *
	 * On success, clears its tracking. If the final flush fails, keeps the mount
	 * registered for retry and rejects with the original persistence error.
	 * Other unmount failures clear tracking because the mount did not guarantee
	 * that it remained live.
	 */
	async unmountOpfs(mountpoint: string) {
		const unmount = this.unmounts[mountpoint];
		if (
			this.opfsMounts[mountpoint] === undefined ||
			unmount === undefined
		) {
			throw new Error(`No OPFS mount found at "${mountpoint}".`);
		}
		let mountIsStillActive = false;
		try {
			await unmount();
		} catch (error) {
			if (error instanceof MountStillActiveError) {
				// PHP retained its callback and journal. Keep endpoint tracking
				// aligned, but do not expose this internal lifecycle signal.
				mountIsStillActive = true;
				throw error.cause;
			}
			throw error;
		} finally {
			if (!mountIsStillActive) {
				delete this.unmounts[mountpoint];
				delete this.opfsMounts[mountpoint];
			}
		}
	}

	async backfillStaticFilesRemovedFromMinifiedBuild() {
		await backfillStaticFilesRemovedFromMinifiedBuild(
			this.__internal_getPHP()!
		);
	}

	async hasCachedStaticFilesRemovedFromMinifiedBuild() {
		return await hasCachedStaticFilesRemovedFromMinifiedBuild(
			this.__internal_getPHP()!
		);
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	abstract boot(_: any): Promise<void>;

	/**
	 * Pre-fetch the slow initial burst of wp_update_* requests to greatly
	 * improve the first wp-admin load time.
	 */
	async prefetchUpdateChecks() {
		const primaryPhp = this.__internal_getPHP()!;
		await this.networkTransport!.prefetchUpdateChecks(primaryPhp);
	}

	// These methods are only here for the time traveling Playground demo.
	// Let's consider removing them in the future.

	async journalFSEvents(
		root: string,
		callback: (op: FilesystemOperation) => void
	) {
		return journalFSEvents(this.__internal_getPHP()!, root, callback);
	}

	async replayFSJournal(events: FilesystemOperation[]) {
		return replayFSJournal(this.__internal_getPHP()!, events);
	}

	protected async mountOpfsIntoPhp(
		php: PHP,
		options: MountDescriptor,
		onProgress?: SyncProgressCallback
	) {
		// Block bulk access to saved sites through both startup mounts and mountOpfs().
		// The site manager still needs direct directory access to list saved sites.
		if (options.device.type === 'opfs') {
			const path = ensureAbsolutePath(options.device.path);
			if (path === '/' || path === '/sites') {
				throw new Error(
					'Cannot mount the OPFS root or the /sites directory.'
				);
			}
		}
		if (
			hasOwnProperty(this.opfsMounts, options.mountpoint) ||
			hasOwnProperty(this.unmounts, options.mountpoint)
		) {
			throw new Error(
				`OPFS mount already exists at "${options.mountpoint}".`
			);
		}
		const handle = await directoryHandleFromMountDevice(options.device);
		let opfsMount: DirectoryHandleMount | undefined;
		const mountHandler = createDirectoryHandleMountHandler(handle, {
			initialSync: {
				onProgress,
				direction: options.initialSyncDirection,
			},
			onMount: (mount) => {
				opfsMount = mount;
			},
		});
		const unmount = await php.mount(options.mountpoint, async (...args) => {
			// Runtime rotation invokes this handler again after detaching the old
			// journal. Explicit flushes must use the replacement, but only after
			// initial sync succeeds: a failed copy discards its journal and must
			// allow another save, whether this is the first mount or a replacement.
			delete this.opfsMounts[options.mountpoint];
			opfsMount = undefined;
			try {
				const unmount = await mountHandler(...args);
				if (opfsMount !== undefined) {
					this.opfsMounts[options.mountpoint] = opfsMount;
				}
				return unmount;
			} catch (error) {
				delete this.unmounts[options.mountpoint];
				throw error;
			}
		});
		if (opfsMount === undefined) {
			try {
				await unmount();
			} catch (error) {
				logger.error(error);
			}
			throw new Error(
				`Could not create an OPFS mount at "${options.mountpoint}".`
			);
		}
		this.unmounts[options.mountpoint] = unmount;
	}
}

/**
 * Disable view transitions in Google Chrome until
 * https://issues.chromium.org/issues/530704642 is resolved.
 *
 * @see https://github.com/WordPress/wordpress-playground/issues/3845.
 */
function viewTransitionsWorkaroundMuPlugin(): Record<string, string> {
	const userEnforcedTransitions = new URL(
		globalThis.location.href
	).searchParams.has(WITH_ADMIN_TRANSITIONS_PARAM);
	const navigatorObject = globalThis.navigator;
	const brands = navigatorObject
		? (
				navigatorObject as Navigator & {
					userAgentData?: { brands?: Array<{ brand: string }> };
				}
			).userAgentData?.brands
		: undefined;
	// Naive but sufficient browser detection for the crash workaround.
	const isChromiumBasedBrowser = brands
		? brands.some(({ brand }) =>
				[
					'Chromium',
					'Google Chrome',
					'Microsoft Edge',
					'Opera',
				].includes(brand)
			)
		: /\b(?:Chrome|Chromium|Edg|OPR)\//.test(
				navigatorObject?.userAgent || ''
			);

	if (userEnforcedTransitions || !isChromiumBasedBrowser) {
		return {};
	}

	return {
		'0-playground-chrome-view-transitions-workaround.php': `<?php
/**
 * Disable view transitions in Google Chrome until
 * https://issues.chromium.org/issues/530704642 is resolved.
 *
 * @see https://github.com/WordPress/wordpress-playground/issues/3845.
 */
function playground_remove_admin_view_transitions_for_chrome_crash() {
	remove_action( 'admin_print_styles', 'playground_enable_view_transitions', 0 );
}
add_action( 'admin_print_styles', 'playground_remove_admin_view_transitions_for_chrome_crash', -1 );

function playground_dequeue_admin_view_transitions_for_chrome_crash() {
	if ( ! function_exists( 'wp_dequeue_style' ) || ! function_exists( 'wp_deregister_style' ) ) {
		return;
	}

	wp_dequeue_style( 'wp-view-transitions-admin' );
	wp_deregister_style( 'wp-view-transitions-admin' );
}
add_action( 'admin_enqueue_scripts', 'playground_dequeue_admin_view_transitions_for_chrome_crash', PHP_INT_MAX );
`,
	};
}

async function fetchWithInMemoryResume(
	url: string,
	init: RequestInit,
	options: {
		expectedTotal: number;
		onResume?: (offset: number) => void;
		stallTimeoutMs?: number;
		maxRetries?: number;
	}
): Promise<Response> {
	const stallTimeoutMs = options.stallTimeoutMs ?? 15000;
	// Consecutive failed attempts before giving up. Resets when bytes arrive.
	const maxRetries = options.maxRetries ?? 10;
	const firstFetch = await fetchRuntimeChunk(url, init, 0);
	const responseHeaders = new Headers(firstFetch.response.headers);
	responseHeaders.set('content-length', `${options.expectedTotal}`);

	const responseInit = {
		status: firstFetch.response.status,
		statusText: firstFetch.response.statusText,
		headers: responseHeaders,
	};
	const body = new ReadableStream<Uint8Array>({
		async start(controller) {
			let loaded = 0;
			let retries = 0;
			let chunkFetch = firstFetch;

			while (loaded < options.expectedTotal) {
				const reader = chunkFetch.response.body?.getReader();
				if (!reader) {
					controller.error(
						new Error('PHP runtime response has no body')
					);
					return;
				}
				try {
					while (true) {
						const { done, value } = await readWithTimeout(
							reader,
							stallTimeoutMs,
							chunkFetch.abort
						);
						if (done) {
							break;
						}
						if (value) {
							loaded += value.byteLength;
							// Count consecutive failures only; a stall that
							// recovers should not eat into the retry budget.
							retries = 0;
							controller.enqueue(value);
						}
					}
				} catch (error) {
					if (loaded >= options.expectedTotal) {
						break;
					}
					if (++retries > maxRetries) {
						controller.error(error);
						return;
					}
					options.onResume?.(loaded);
					chunkFetch = await fetchRuntimeChunk(url, init, loaded);
					continue;
				}

				if (loaded >= options.expectedTotal) {
					break;
				}
				if (++retries > maxRetries) {
					controller.error(
						new Error(
							`PHP runtime download ended early at ${loaded} bytes`
						)
					);
					return;
				}
				options.onResume?.(loaded);
				chunkFetch = await fetchRuntimeChunk(url, init, loaded);
			}

			controller.close();
		},
	});
	const [runtimeBody, cacheBody] = body.tee();
	const response = new Response(runtimeBody, responseInit);
	// Key the cache entry by the same request the runtime fetch used so
	// later lookups (cacheFirstFetch, hasCachedResponse) match it.
	putCachedResponse(
		new Request(url, init),
		new Response(cacheBody, responseInit)
	).catch((error) =>
		logger.warn('Failed to cache PHP runtime response', error)
	);
	Object.defineProperty(response, 'url', {
		value: url,
	});
	return response;
}

async function fetchRuntimeChunk(
	url: string,
	init: RequestInit,
	offset: number
): Promise<{ response: Response; abort: () => void }> {
	const abortController = new AbortController();
	const headers = new Headers(init.headers);
	if (offset > 0) {
		headers.set('range', `bytes=${offset}-`);
	}
	const response = await fetch(url, {
		...init,
		headers,
		signal: abortController.signal,
	});
	if (offset > 0 && response.status !== 206) {
		throw new Error(
			`Cannot resume PHP runtime download because the server returned HTTP ${response.status}`
		);
	}
	if (offset === 0 && !response.ok) {
		throw new Error(
			`Failed to download PHP runtime: HTTP ${response.status}`
		);
	}
	return {
		response,
		abort: () => abortController.abort(),
	};
}

function readWithTimeout(
	reader: ReadableStreamDefaultReader<Uint8Array>,
	timeoutMs: number,
	abort: () => void
): Promise<ReadableStreamReadResult<Uint8Array>> {
	let timeout: ReturnType<typeof setTimeout> | undefined;
	return Promise.race([
		reader.read(),
		new Promise<ReadableStreamReadResult<Uint8Array>>((_, reject) => {
			timeout = setTimeout(() => {
				abort();
				reject(new Error('PHP runtime download stalled'));
			}, timeoutMs);
		}),
	]).finally(() => {
		if (timeout) {
			clearTimeout(timeout);
		}
	});
}

function createNullPrototypeRecord<T>() {
	return Object.create(null) as Record<string, T>;
}

function hasOwnProperty(object: object, property: PropertyKey) {
	return Object.prototype.hasOwnProperty.call(object, property);
}

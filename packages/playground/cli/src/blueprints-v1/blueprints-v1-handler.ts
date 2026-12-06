import { logger } from '@php-wasm/logger';
import { EmscriptenDownloadMonitor, ProgressTracker } from '@php-wasm/progress';
import {
	consumeAPI,
	isLegacyPHPVersion,
	type Pooled,
	type UniversalPHP,
} from '@php-wasm/universal';
import type { BlueprintV1Declaration } from '@wp-playground/blueprints';
import {
	compileBlueprintV1,
	getBlueprintDeclaration,
	isBlueprintBundle,
	resolveRuntimeConfiguration,
} from '@wp-playground/blueprints';
import { RecommendedPHPVersion, zipDirectory } from '@wp-playground/common';
import { InMemoryFilesystem, OverlayFilesystem } from '@wp-playground/storage';
import fs from 'fs';
import { resolveWordPressRelease } from '@wp-playground/wordpress';
import {
	cachedDownload,
	fetchSqliteIntegration,
	getCachePath,
	readAsFile,
} from './download';
import type { PlaygroundCliBlueprintV1Worker } from './worker-thread-v1';
import type { MessagePort as NodeMessagePort } from 'worker_threads';
import {
	type PlaygroundCliWorker,
	type RunCLIArgs,
	type SpawnedWorker,
	type WorkerType,
	mergeDefinedConstants,
} from '../run-cli';
import type { CLIOutput } from '../cli-output';
import { cliExtensionArgsToExtensionsArray } from '../php-extensions';

/**
 * Boots Playground CLI workers using Blueprint version 1.
 *
 * Progress tracking, downloads, steps, and all other features are
 * implemented in TypeScript and orchestrated by this class.
 */
export class BlueprintsV1Handler {
	private siteUrl: string;
	private args: RunCLIArgs;
	private cliOutput: CLIOutput;

	constructor(
		args: RunCLIArgs,
		options: {
			siteUrl: string;
			cliOutput: CLIOutput;
		}
	) {
		this.args = args;
		this.siteUrl = options.siteUrl;
		this.cliOutput = options.cliOutput;
	}

	getWorkerType(): WorkerType {
		return 'v1';
	}

	async bootWordPress(
		playground: Pooled<PlaygroundCliWorker>,
		workerPostInstallMountsPort: NodeMessagePort
	) {
		const runtimeConfiguration = await resolveRuntimeConfiguration(
			await this.getEffectiveBlueprint()
		);
		let wpDetails: any = undefined;
		let wordPressZip: any = undefined;
		let preinstalledWpContentPath: string | undefined = undefined;
		// @TODO: Rename to FetchProgressMonitor. There's nothing Emscripten
		// about that class anymore.
		const monitor = new EmscriptenDownloadMonitor();
		if (this.args.wordpressInstallMode === 'download-and-install') {
			let progressReached100 = false;
			monitor.addEventListener('progress', ((
				e: CustomEvent<ProgressEvent & { finished: boolean }>
			) => {
				if (progressReached100) {
					return;
				}

				// @TODO Every progress bar will want percentages. The
				//       download monitor should just provide that.
				const { loaded, total } = e.detail;
				// Use floor() so we don't report 100% until truly there.
				const percentProgress = Math.floor(
					Math.min(100, (100 * loaded) / total)
				);
				progressReached100 = percentProgress === 100;

				this.cliOutput.updateProgress(
					'Downloading WordPress',
					percentProgress
				);
			}) as any);

			wpDetails = await resolveWordPressRelease(
				runtimeConfiguration.wpVersion
			);
			// A cached installed database already contains starter content in its original
			// language. Localized installations must start from the release archive.
			if (!runtimeConfiguration.preInstallSteps?.length) {
				preinstalledWpContentPath = getCachePath(
					`prebuilt-wp-content-for-wp-${wpDetails.version}.zip`
				);
			}
			wordPressZip =
				preinstalledWpContentPath &&
				fs.existsSync(preinstalledWpContentPath)
					? readAsFile(preinstalledWpContentPath)
					: await cachedDownload(
							wpDetails.releaseUrl,
							`${wpDetails.version}.zip`,
							monitor
						);
			logger.debug(
				`Resolved WordPress release URL: ${wpDetails?.releaseUrl}`
			);
		}

		let sqliteIntegrationPluginZip;
		if (this.args.skipSqliteSetup) {
			logger.debug(`Skipping SQLite integration plugin setup...`);
			sqliteIntegrationPluginZip = undefined;
		} else {
			this.cliOutput.updateProgress('Preparing SQLite database');
			// Use pre-patched v3.0.0-rc.3 for legacy PHP (closures replaced
			// with named functions, PHP 5.2 polyfills added offline).
			const phpVersion = runtimeConfiguration.phpVersion;
			const isLegacyPhp = isLegacyPHPVersion(phpVersion);
			const sqliteVersion = isLegacyPhp ? 'v3.0.0-rc.3-php52' : 'trunk';
			sqliteIntegrationPluginZip =
				await fetchSqliteIntegration(sqliteVersion);
		}

		this.cliOutput.updateProgress('Booting WordPress');

		// TODO: Fix this type issue that requires the cast to unknown
		await (
			playground as unknown as PlaygroundCliBlueprintV1Worker
		).bootWordPress(
			{
				phpVersion: runtimeConfiguration.phpVersion,
				wpVersion: runtimeConfiguration.wpVersion,
				preInstallSteps: runtimeConfiguration.preInstallSteps,
				siteUrl: this.siteUrl,
				wordpressInstallMode:
					this.args.wordpressInstallMode || 'download-and-install',
				wordPressZip:
					wordPressZip && (await wordPressZip!.arrayBuffer()),
				sqliteIntegrationPluginZip:
					await sqliteIntegrationPluginZip?.arrayBuffer(),
				sqliteIntegrationPluginPath:
					this.args.sqliteIntegrationPluginPath,
				constants: mergeDefinedConstants(this.args),
			},
			workerPostInstallMountsPort
		);

		const usesOnDiskSqlitePlugin =
			Boolean(this.args.sqliteIntegrationPluginPath) &&
			this.args.sqliteIntegrationPluginPath !== 'internal';
		if (
			preinstalledWpContentPath &&
			!this.args['mount-before-install'] &&
			!usesOnDiskSqlitePlugin &&
			!fs.existsSync(preinstalledWpContentPath)
		) {
			this.cliOutput.updateProgress('Caching WordPress for next boot');
			fs.writeFileSync(
				preinstalledWpContentPath,
				// Comlink proxy is not assignable to UniversalPHP but
				// proxies all method calls transparently at runtime.
				(await zipDirectory(
					playground as unknown as UniversalPHP,
					'/wordpress'
				))!
			);
		}

		return playground;
	}

	async bootRequestHandler({
		worker,
		fileLockManagerPort,
		nativeInternalDirPath,
	}: {
		worker: SpawnedWorker;
		fileLockManagerPort: NodeMessagePort;
		nativeInternalDirPath: string;
	}) {
		const playground = consumeAPI<PlaygroundCliBlueprintV1Worker>(
			worker.phpPort
		);

		await playground.isConnected();
		const runtimeConfiguration = await resolveRuntimeConfiguration(
			await this.getEffectiveBlueprint()
		);
		await playground.useFileLockManager(fileLockManagerPort);
		await playground.bootRequestHandler({
			phpVersion: runtimeConfiguration.phpVersion,
			siteUrl: this.siteUrl,
			phpIniEntries: this.args['php-ini'],
			mountsBeforeWpInstall: this.args['mount-before-install'] || [],
			mountsAfterWpInstall: this.args['mount'] || [],
			processId: worker.processId,
			followSymlinks: this.args.followSymlinks === true,
			trace: this.args.experimentalTrace === true,
			extensions: cliExtensionArgsToExtensionsArray(this.args),
			nativeInternalDirPath,
			pathAliases: this.args.pathAliases,
		});
		await playground.isReady();
		return playground;
	}

	async compileInputBlueprint(additionalBlueprintSteps: any[]) {
		const blueprint = await this.getEffectiveBlueprint();

		const tracker = new ProgressTracker();
		let lastCaption = '';
		let progressReached100 = false;
		tracker.addEventListener('progress', (e: any) => {
			if (progressReached100) {
				return;
			}
			progressReached100 = e.detail.progress === 100;

			// Use floor() so we don't report 100% until truly there.
			const progressInteger = Math.floor(e.detail.progress);
			lastCaption =
				e.detail.caption || lastCaption || 'Running Blueprint';
			this.cliOutput.updateProgress(lastCaption.trim(), progressInteger);
		});

		return await compileBlueprintV1(blueprint as BlueprintV1Declaration, {
			progress: tracker,
			additionalSteps: additionalBlueprintSteps,
		});
	}

	private async getEffectiveBlueprint() {
		const resolvedBlueprint = this.args.blueprint as BlueprintV1Declaration;
		/**
		 * @TODO This looks similar to the resolveBlueprint() call in the website package:
		 * 	     https://github.com/WordPress/wordpress-playground/blob/ce586059e5885d185376184fdd2f52335cca32b0/packages/playground/website/src/main.tsx#L41
		 *
		 * 		 Also the Blueprint Builder tool does something similar.
		 *       Perhaps all these cases could be handled by the same function?
		 */
		const blueprintDeclaration = (
			isBlueprintBundle(resolvedBlueprint)
				? await getBlueprintDeclaration(resolvedBlueprint)
				: resolvedBlueprint
		) as BlueprintV1Declaration;
		const effectiveBlueprint = {
			login: this.args.login,
			...(blueprintDeclaration || {}),
			preferredVersions: {
				php:
					this.args.php ??
					blueprintDeclaration?.preferredVersions?.php ??
					RecommendedPHPVersion,
				wp:
					this.args.wp ??
					blueprintDeclaration?.preferredVersions?.wp ??
					'latest',
				...(blueprintDeclaration?.preferredVersions || {}),
			},
		};
		if (!isBlueprintBundle(resolvedBlueprint)) {
			return effectiveBlueprint;
		}
		// Layer the merged blueprint.json over the bundle so bundled
		// resources keep resolving.
		return new OverlayFilesystem([
			new InMemoryFilesystem({
				'blueprint.json': JSON.stringify(effectiveBlueprint),
			}),
			resolvedBlueprint,
		]);
	}
}

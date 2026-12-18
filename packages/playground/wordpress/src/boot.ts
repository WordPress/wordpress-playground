import type {
	CookieStore,
	FileNotFoundAction,
	FileNotFoundGetActionCallback,
	FileTree,
	PathAlias,
	PHPWorker,
	SpawnHandler,
	Remote,
} from '@php-wasm/universal';
import {
	isLegacyPHPVersion,
	PHP,
	PHP_EXTENSIONS_DIR,
	PHPRequestHandler,
	sandboxedSpawnHandlerFactory,
	setPhpIniEntries,
	withPHPIniValues,
	writeFiles,
} from '@php-wasm/universal';
import {
	preloadPhpInfoRoute,
	setupPlatformLevelMuPlugins,
	preloadSqliteIntegration,
	unzipWordPress,
	wordPressRewriteRules,
} from '.';
import { basename, dirname, joinPaths } from '@php-wasm/util';
import { logger } from '@php-wasm/logger';
import { ensureWpConfig } from './wp-config';
import { prepareLocalizedInstallation } from './installation-language';
import { assertDatabasePrerequisites } from './database-prerequisites';
import {
	applyLegacyPhpIniOverrides,
	bootLegacyWordPress,
} from './legacy-wp/legacy-boot';
import { backportWpPreV62MysqlCheck } from './legacy-wp/legacy-fixes';

export type PhpIniOptions = Record<string, string>;
export type Hook = (php: PHP) => void | Promise<void>;
export interface Hooks {
	beforeWordPressFiles?: Hook;
	beforeDatabaseSetup?: Hook;
}

export type PHPInstanceCreatedHook = (
	php: PHP,
	{ isPrimary }: { isPrimary: boolean }
) => Promise<void>;

export type DatabaseType = 'sqlite' | 'mysql' | 'custom';

export async function bootWordPressAndRequestHandler(
	options: BootRequestHandlerOptions & BootWordPressOptions
) {
	const requestHandler = await bootRequestHandler(options);
	await bootWordPress(requestHandler, options);
	return requestHandler;
}

export interface BootRequestHandlerOptions {
	createPhpRuntime: (isPrimary?: boolean) => Promise<number>;
	/**
	 * PHP version string (e.g. '8.3', '5.2'). Used to gate
	 * legacy-PHP-specific behavior in the boot chain.
	 */
	phpVersion?: string;
	onPHPInstanceCreated?: PHPInstanceCreatedHook;
	maxPhpInstances?: number;
	/**
	 * PHP SAPI name to be returned by get_sapi_name(). Overriding
	 * it is useful for running programs that check for this value,
	 * e.g. WP-CLI
	 */
	sapiName?: string;
	/**
	 * URL to use as the site URL. This is used to set the WP_HOME
	 * and WP_SITEURL constants in WordPress.
	 */
	siteUrl: string;
	documentRoot?: string;
	spawnHandler?: (
		getPHPInstance?: () => Promise<{
			php: PHP | Remote<PHPWorker>;
			reap: () => void;
		}>
	) => SpawnHandler;
	/**
	 * PHP.ini entries to define before running any code. They'll
	 * be used for all requests.
	 */
	phpIniEntries?: PhpIniOptions;
	/**
	 * PHP constants to define for every request.
	 */
	constants?: Record<string, string | number | boolean | null>;
	/**
	 * Files to create in the filesystem before any mounts are applied.
	 *
	 * Example:
	 *
	 * ```ts
	 * {
	 * 		createFiles: {
	 * 			'/tmp/hello.txt': 'Hello, World!',
	 * 			'/internal/preload': {
	 * 				'1-custom-mu-plugin.php': '<?php echo "Hello, World!";',
	 * 			}
	 * 		}
	 * }
	 * ```
	 */
	createFiles?: FileTree;

	/**
	 * A callback that decides how to handle a file-not-found condition for a
	 * given request URI.
	 */
	getFileNotFoundAction?: FileNotFoundGetActionCallback;

	/**
	 * Path aliases that map URL prefixes to filesystem paths outside
	 * the document root. Similar to Nginx's `alias` directive.
	 *
	 * @example
	 * ```ts
	 * pathAliases: [
	 *   { urlPrefix: '/phpmyadmin', fsPath: '/tools/phpmyadmin' }
	 * ]
	 * ```
	 */
	pathAliases?: PathAlias[];

	/**
	 * The CookieStore instance to use.
	 *
	 * If not provided, Playground will use the HttpCookieStore by default.
	 * The HttpCookieStore persists cookies in an internal store and includes
	 * them in following requests.
	 *
	 * If you don't want Playground to handle cookies, set the cookie store
	 * to `false`. This is useful for the Node version of Playground, where
	 * cookies can be handled by the browser.
	 *
	 * You can also provide a custom CookieStore implementation by implementing
	 * the CookieStore interface.
	 */
	cookieStore?: CookieStore | false;
}

export type WordPressInstallMode =
	| 'download-and-install'
	| 'install-from-existing-files'
	| 'install-from-existing-files-if-needed'
	| 'do-not-attempt-installing';

export type WordPressPreInstallStep = {
	step: 'setSiteLanguage';
	language: string;
};

export interface BootWordPressOptions {
	/** Skip only the factory database in a known prebuilt WordPress bundle. */
	skipWordPressBundleDatabase?: boolean;
	/** Prepare inferred Blueprint steps before creating a fresh database. */
	preInstallSteps?: WordPressPreInstallStep[];
	/** PHP version string (e.g. '8.3', '5.2'). */
	phpVersion?: string;
	/**
	 * Mounting and Copying is handled via hooks for starters.
	 *
	 * In the future we could standardize the
	 * browser-specific and node-specific mounts
	 * in the future.
	 */
	hooks?: Hooks;
	/** SQL file to load instead of installing WordPress. */
	dataSqlPath?: string;
	/** How to handle WordPress installation. */
	wordpressInstallMode?: WordPressInstallMode;
	/**
	 * Core bundle with the WordPress installation to extract in /wordpress.
	 * Either a solid `tar.zst` (stream-extracted) or a ZIP (wordpress.org
	 * release, custom URL, GitHub artifact); the format is detected from the
	 * bundle's magic bytes.
	 */
	wordPressZip?: File | Promise<File> | undefined;
	/**
	 * Expected regular-file count of the `tar.zst` core bundle, used for a
	 * streaming-extraction parity check (fails loud on a truncated/corrupt
	 * download). Ignored for ZIP bundles. Sourced from the bundle descriptor
	 * (`getWordPressModuleDetails().fileCount`).
	 */
	wordPressBundleFileCount?: number;
	/** Preloaded SQLite integration plugin. */
	sqliteIntegrationPluginZip?: File | Promise<File>;
	/**
	 * PHP constants to define for every request.
	 */
	constants?: Record<string, string | number | boolean | null>;
	/**
	 * PHP.ini entries to define before running any code. They'll
	 * be used for all requests.
	 */
	phpIniEntries?: PhpIniOptions;
	/**
	 * Files to create in the filesystem before any mounts are applied.
	 *
	 * Example:
	 *
	 * ```ts
	 * {
	 * 		createFiles: {
	 * 			'/tmp/hello.txt': 'Hello, World!',
	 * 			'/internal/preload': {
	 * 				'1-custom-mu-plugin.php': '<?php echo "Hello, World!";',
	 * 			}
	 * 		}
	 * }
	 * ```
	 */
	createFiles?: FileTree;
	/**
	 * URL to use as the site URL. This is used to set the WP_HOME
	 * and WP_SITEURL constants in WordPress.
	 */
	siteUrl: string;
	/** Called when WordPress boot advances to a new high-level step. */
	onProgress?: (caption: string) => void;
	/** Translate built-in progress templates before reporting them. Defaults to English. */
	translate?: (message: string, domain?: string) => string;
}

/**
 * Boots a WordPress instance with the given options.
 *
 * High-level overview:
 *
 * * Boot PHP instances and PHPRequestHandler
 * * Setup VFS, run beforeWordPressFiles hook
 * * Setup WordPress files (if wordPressZip is provided)
 * * Run beforeDatabaseSetup hook
 * * Setup the database – SQLite, MySQL (@TODO), or rely on a mounted database
 * * Run WordPress installer, if the site isn't installed yet
 *
 * @param options Boot configuration options
 * @return PHPRequestHandler instance with WordPress installed.
 */
export async function bootWordPress(
	requestHandler: PHPRequestHandler,
	options: BootWordPressOptions
) {
	const __ = options.translate ?? ((message: string) => message);
	if (isLegacyPHPVersion(options.phpVersion)) {
		return bootLegacyWordPress(requestHandler, options);
	}

	options.onProgress?.(__('Creating PHP runtime', 'playground-website'));
	const php = await requestHandler.getPrimaryPhp();
	if (options.hooks?.beforeWordPressFiles) {
		options.onProgress?.(
			__('Mounting WordPress files', 'playground-website')
		);
		await options.hooks.beforeWordPressFiles(php);
	}

	if (options.wordPressZip) {
		options.onProgress?.(
			__('Extracting WordPress files', 'playground-website')
		);
		await unzipWordPress(php, await options.wordPressZip, {
			expectedFileCount: options.wordPressBundleFileCount,
			skipDatabase: options.skipWordPressBundleDatabase,
		});
	}

	if (options.constants) {
		options.onProgress?.(
			__('Defining WordPress constants', 'playground-website')
		);
		for (const key in options.constants) {
			php.defineConstant(key, options.constants[key]);
		}
	}

	if (options.dataSqlPath) {
		php.defineConstant('DB_PATH', options.dataSqlPath);

		// Older SQLite integrations only understand these legacy constants.
		php.defineConstant('DB_DIR', dirname(options.dataSqlPath));
		php.defineConstant('DB_FILE', basename(options.dataSqlPath));
	}

	php.defineConstant('WP_HOME', options.siteUrl);
	php.defineConstant('WP_SITEURL', options.siteUrl);

	/*
	 * Ensure required constants are defined if "wp-config.php" doesn't define
	 * them. This is needed because some WordPress backups and exports may not
	 * include definitions for some of the necessary constants.
	 */
	// This is the first PHP script of the boot, so it also pays for PHP
	// module startup and (on V8) lazy WASM compilation. Say so in the caption
	// rather than blaming wp-config.php for a multi-second pause on mobile.
	options.onProgress?.(__('Starting PHP', 'playground-website'));
	await ensureWpConfig(php, requestHandler.documentRoot);
	// Run "before database" hooks to mount/copy more files in
	if (options.hooks?.beforeDatabaseSetup) {
		options.onProgress?.(
			__('Preparing database files', 'playground-website')
		);
		await options.hooks.beforeDatabaseSetup(php);
	}

	// @TODO Assert WordPress core files are in place

	let usesSqlite = false;
	if (options.sqliteIntegrationPluginZip) {
		usesSqlite = true;
		options.onProgress?.(
			__('Installing SQLite integration', 'playground-website')
		);
		await preloadSqliteIntegration(
			php,
			await options.sqliteIntegrationPluginZip,
			{ phpVersion: options.phpVersion }
		);
		await backportWpPreV62MysqlCheck(php, requestHandler.documentRoot);
	}

	const installationMode =
		options['wordpressInstallMode'] ?? 'download-and-install';
	const hasCustomDatabasePath = !!options.dataSqlPath;

	if (
		['download-and-install', 'install-from-existing-files'].includes(
			installationMode
		)
	) {
		// Check database prerequisites before attempting installation
		options.onProgress?.(
			__('Checking database prerequisites', 'playground-website')
		);
		await assertDatabasePrerequisites(requestHandler, {
			usesSqlite,
			hasCustomDatabasePath,
		});
		// Install WordPress if it's not installed.
		try {
			options.onProgress?.(
				__('Running WordPress installer', 'playground-website')
			);
			await installWordPress(php, options.preInstallSteps);
		} catch (error) {
			// If installation failed, check if it's a database issue
			// to provide a more specific error message (but skip if user provided custom DB path)
			if (!hasCustomDatabasePath) {
				await assertValidDatabaseConnection(requestHandler);
			}
			// If we get here, the database is valid but installation failed for another reason
			throw error;
		}
		// Validate the database connection after installation (skip if user provided custom DB path)
		if (!hasCustomDatabasePath) {
			options.onProgress?.(
				__('Validating database connection', 'playground-website')
			);
			await assertValidDatabaseConnection(requestHandler);
		}
	} else if ('install-from-existing-files-if-needed' === installationMode) {
		// Check database prerequisites before attempting installation
		options.onProgress?.(
			__('Checking database prerequisites', 'playground-website')
		);
		await assertDatabasePrerequisites(requestHandler, {
			usesSqlite,
			hasCustomDatabasePath,
		});
		options.onProgress?.(
			__('Checking existing WordPress installation', 'playground-website')
		);
		if (!(await isWordPressInstalled(php))) {
			// Install WordPress if it's not installed.
			try {
				options.onProgress?.(
					__('Running WordPress installer', 'playground-website')
				);
				await installWordPress(php, options.preInstallSteps);
			} catch (error) {
				// If installation failed, check if it's a database issue
				// to provide a more specific error message (but skip if user provided custom DB path)
				if (!hasCustomDatabasePath) {
					await assertValidDatabaseConnection(requestHandler);
				}
				// If we get here, the database is valid but installation failed for another reason
				throw error;
			}
		}
		// Validate the database connection after installation (skip if user provided custom DB path)
		if (!hasCustomDatabasePath) {
			options.onProgress?.(
				__('Validating database connection', 'playground-website')
			);
			await assertValidDatabaseConnection(requestHandler);
		}
	}

	options.onProgress?.(__('WordPress boot complete', 'playground-website'));
	return requestHandler;
}

async function assertValidDatabaseConnection(
	requestHandler: PHPRequestHandler
) {
	const php = await requestHandler.getPrimaryPhp();
	// Check if the database connection (MySQL or SQLite) is up and running.
	const validConnection = await isDatabaseConnectionValid(php);
	if (validConnection) {
		return;
	}

	if (php.isFile('/internal/shared/preload/0-sqlite.php')) {
		// The core SQLite integration has been installed, but the database connection is not valid.
		throw new Error('Error connecting to the SQLite database.');
	}

	// Check if a SQLite integration plugin directory exists (even if not provided via zip)
	// This handles cases where the directory is mounted via hooks
	const sqlitePluginPath = joinPaths(
		requestHandler.documentRoot,
		'wp-content/mu-plugins/sqlite-database-integration'
	);

	if (php.isDir(sqlitePluginPath)) {
		// The mu-plugin directory exists, but the database connection is not valid.
		throw new Error('Error connecting to the SQLite database.');
	}

	// 1. No core SQLite integration has been installed.
	// 2. No SQLite integration plugin directory exists.
	// The MySQL database connection is not valid.
	throw new Error('Error connecting to the MySQL database.');
}

export async function bootRequestHandler(options: BootRequestHandlerOptions) {
	defaultSqliteJournalMode(options);
	const createSpawnHandler =
		options.spawnHandler ?? sandboxedSpawnHandlerFactory;
	async function createPhp(
		requestHandler?: PHPRequestHandler,
		isPrimary = false
	) {
		const runtimeId = await options.createPhpRuntime(isPrimary);
		const php = new PHP(runtimeId);
		if (options.sapiName) {
			php.setSapiName(options.sapiName);
		}
		if (requestHandler) {
			php.requestHandler = requestHandler;
		}
		if (options.phpIniEntries) {
			// PHP reads php.ini first and the extension ini files after, so an
			// entry such as `xdebug.mode` set in php.ini loses to the value
			// xdebug.ini ships. Entries named after an extension that has its
			// own ini file go to that file. Every other entry goes to php.ini.
			const entriesByPath = new Map<string | undefined, PhpIniOptions>();
			for (const [key, value] of Object.entries(options.phpIniEntries)) {
				const [extensionName, setting] = key.split('.');
				const extensionIniPath = setting
					? joinPaths(PHP_EXTENSIONS_DIR, `${extensionName}.ini`)
					: undefined;
				const path =
					extensionIniPath && (await php.fileExists(extensionIniPath))
						? extensionIniPath
						: undefined;
				entriesByPath.set(path, {
					...entriesByPath.get(path),
					[key]: value,
				});
			}
			for (const [path, pathEntries] of entriesByPath) {
				await setPhpIniEntries(php, pathEntries, path);
			}
		}

		await applyLegacyPhpIniOverrides(php, {
			phpVersion: options.phpVersion,
			phpIniEntries: options.phpIniEntries,
		});

		/**
		 * Only the first boot of the primary PHP instance writes the
		 * boot constants and the platform-level files below. Other
		 * workers and proc_open() children share `/internal` and its
		 * constants, so they must not rewrite them and race with
		 * concurrent writers.
		 *
		 * The `.boot-files-written` file is our primitive synchronization
		 * mechanism. It works, because secondary workers are only booted
		 * once the primary worker has fully booted.
		 *
		 * Secondary PHP instances read these files through the
		 * `/internal/shared` mount set up in `onPHPInstanceCreated`
		 * (proxyFileSystem in the web worker).
		 */
		const isFirstBoot =
			isPrimary && !php.isFile('/internal/.boot-files-written');

		if (isFirstBoot) {
			// Use the new AST-based SQLite driver.
			// TODO: Remove this once the new driver is the default; when this is closed:
			//         https://github.com/WordPress/sqlite-database-integration/issues/195
			php.defineConstant('WP_SQLITE_AST_DRIVER', true);

			// Define any custom constants provided via CLI or configuration
			if (options.constants) {
				for (const [key, value] of Object.entries(options.constants)) {
					php.defineConstant(key, value);
				}
			}

			// TODO: There is a race here when multiple workers are calling bootRequestHandler(). Fix it.

			// Set up mu-plugins in /internal/mu-plugins using
			// auto_prepend_file to provide platform-level customization
			// without altering the installed WordPress site.
			await setupPlatformLevelMuPlugins(php, {
				phpVersion: options.phpVersion,
			});
			await writeFiles(php, '/', options.createFiles || {});
			await preloadPhpInfoRoute(
				php,
				joinPaths(new URL(options.siteUrl).pathname, 'phpinfo.php')
			);
			await writeFiles(php, '/internal', {
				'.boot-files-written': '',
			});
		}

		// Spawn handler is responsible for spawning processes for all the
		// `popen()`, `proc_open()` etc. calls.
		if (createSpawnHandler) {
			await php.setSpawnHandler(
				createSpawnHandler(
					requestHandler
						? () =>
								requestHandler.instanceManager.acquirePHPInstance()
						: undefined
				)
			);
		}

		// Rotate the PHP runtime periodically to avoid memory leak-related crashes.
		// @see https://github.com/WordPress/wordpress-playground/pull/990 for more context
		php.enableRuntimeRotation({
			recreateRuntime: options.createPhpRuntime,
			maxRequests: 400,
		});

		if (options.onPHPInstanceCreated) {
			await options.onPHPInstanceCreated(php, { isPrimary });
		}

		return php;
	}

	const requestHandler: PHPRequestHandler = new PHPRequestHandler({
		documentRoot: options.documentRoot || '/wordpress',
		absoluteUrl: options.siteUrl,
		rewriteRules: wordPressRewriteRules,
		pathAliases: options.pathAliases,
		getFileNotFoundAction:
			options.getFileNotFoundAction ?? getFileNotFoundActionForWordPress,
		cookieStore: options.cookieStore,

		/**
		 * If maxPhpInstances is 1, the PHPRequestHandler constructor needs
		 * a PHP instance. Internally, it creates a SinglePHPInstanceManager
		 * and uses the same PHP instance to handle all requests.
		 */
		php:
			options.maxPhpInstances === 1
				? await createPhp(undefined, true)
				: undefined,

		/**
		 * If maxPhpInstances is not 1, the PHPRequestHandler constructor needs
		 * a PHP factory function. Internally, it creates a PHPProcessManager that
		 * maintains a pool of reusable PHP instances.
		 */
		phpFactory:
			options.maxPhpInstances !== 1
				? async ({ isPrimary }) => createPhp(requestHandler, isPrimary)
				: (undefined as any),
		maxPhpInstances: options.maxPhpInstances,
	});

	return requestHandler;
}

function defaultSqliteJournalMode(options: BootRequestHandlerOptions) {
	if ('SQLITE_JOURNAL_MODE' in (options.constants ?? {})) {
		return;
	}

	/*
	 * Blueprint constants are applied after SQLite may have opened the first
	 * connection. Define Playground's default through auto-prepend first.
	 */
	options.constants = {
		...options.constants,
		SQLITE_JOURNAL_MODE: 'DELETE',
	};
}

/**
 * Checks if WordPress is installed by checking if the wp-load.php file exists
 * and if the blog is installed.
 *
 * @param php - The PHP instance to check.
 * @returns True if WordPress is installed, false otherwise.
 */
export async function isWordPressInstalled(php: PHP) {
	const result = await php.run({
		code: `<?php
			ob_start();
			$wp_load = getenv('DOCUMENT_ROOT') . '/wp-load.php';
			if (!file_exists($wp_load)) {
				echo '-1';
				exit;
			}
			require $wp_load;
			ob_clean();
			echo is_blog_installed() ? '1' : '0';
			ob_end_flush();
		`,
		env: {
			DOCUMENT_ROOT: php.documentRoot,
		},
	});
	return result.text === '1';
}

/**
 * Runs the WordPress installation wizard.
 *
 * Before running the installer this function disables networking
 * to avoid loopback requests and also speed it up.
 *
 * These PHP.ini make for a *major speed improvement*.
 * Without them, the installer may take 60 seconds,
 * 300 seconds, or even more to complete.
 */
async function installWordPress(
	php: PHP,
	preInstallSteps: WordPressPreInstallStep[] = []
) {
	let localized: { language: string; title?: string } | undefined;
	if (preInstallSteps.length && !(await isWordPressInstalled(php))) {
		for (const step of preInstallSteps) {
			if (step.step === 'setSiteLanguage') {
				localized = await prepareLocalizedInstallation(
					php,
					step.language
				);
			}
		}
	}
	const response = await withPHPIniValues(
		php,
		{
			disable_functions: 'fsockopen',
			allow_url_fopen: '0',
		},
		async () =>
			await php.request({
				url: '/wp-admin/install.php?step=2',
				method: 'POST',
				body: {
					language: localized?.language ?? 'en',
					prefix: 'wp_',
					weblog_title: localized?.title ?? 'My WordPress Website',
					user_name: 'admin',
					admin_password: 'password',
					// The installation wizard demands typing the same password twice
					admin_password2: 'password',
					Submit: 'Install WordPress',
					pw_weak: '1',
					admin_email: 'admin@localhost.com',
				},
			})
	);

	if (!(await isWordPressInstalled(php))) {
		throw new Error(
			`Failed to install WordPress – installer responded with "${response.text?.substring(
				0,
				100
			)}"`
		);
	}

	const defaultedToPrettyPermalinks = await php.run({
		code: `<?php
			ob_start();
			$wp_load = getenv('DOCUMENT_ROOT') . '/wp-load.php';
			if (!file_exists($wp_load)) {
				echo '0';
				exit;
			}
			require $wp_load;
			$nice_permalinks = '/%year%/%monthnum%/%day%/%postname%/';
			$option_result = update_option(
				'permalink_structure',
				$nice_permalinks
			);
			ob_clean();
			if ( get_option( 'permalink_structure' ) === $nice_permalinks ) {
				echo '1';
			} else {
				echo '0';
			}
			ob_end_flush();
		`,
		env: {
			DOCUMENT_ROOT: php.documentRoot,
		},
	});

	if (defaultedToPrettyPermalinks.text !== '1') {
		logger.warn('Failed to default to pretty permalinks after WP install.');
	}
}

export function getFileNotFoundActionForWordPress(
	// eslint-disable-next-line @typescript-eslint/no-unused-vars -- maintain consistent FileNotFoundGetActionCallback signature
	relativeUri: string
): FileNotFoundAction {
	// Delegate unresolved requests to WordPress. This makes WP magic possible,
	// like pretty permalinks and dynamically generated sitemaps.
	return {
		type: 'internal-redirect',
		uri: '/index.php',
	};
}

async function isDatabaseConnectionValid(php: PHP) {
	const result = await php.run({
		code: `<?php
			ob_start();
			$wp_load = getenv('DOCUMENT_ROOT') . '/wp-load.php';
			if (!file_exists($wp_load)) {
				echo '-1';
				exit;
			}
			// Load the database without redirecting an uninstalled site to the installer.
			define('SHORTINIT', true);
			require $wp_load;
			ob_clean();
			echo $wpdb->check_connection( false ) ? '1' : '0';
			ob_end_flush();
		`,
		env: {
			DOCUMENT_ROOT: php.documentRoot,
		},
	});
	return result.text === '1';
}

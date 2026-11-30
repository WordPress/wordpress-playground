import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * We want to cache all files from the website root directory, except for the files listed below.
 */
const patternsToNotCache = [
	/**
	 * Static files that are not needed for the website to function offline.
	 */
	/\/package\.json$/i,
	/\/README\.md$/i,
	/\.DS_Store$/i,
	'/index.cjs',
	/\/.*\.d\.ts$/, // No type declarations are needed at runtime.
	/\/lib\/.*/, // Remote lib files
	/\/test-fixtures\/.*/, // Test fixtures
	'/index.js',

	/**
	 * Source maps are not required to run the site and can be quite large.
	 */
	/\.js\.map$/,
	/**
	 * WordPress assets removed from the minified builds, for example:
	 *
	 *      /wp-6.2/wp-content/themes/twentytwentyone/style.css
	 *
	 * We don't need to cache them, because they're only used in a short time
	 * window after the Playground is initially loaded and before they're all backfilled
	 * from a dedicated ZIP file shipping all the static assets for a given minified
	 * build.
	 *
	 * See <Assets backfilling PR link>
	 */
	/^\/wp-[\w+((\.\d+)?)]+\/.*/,
	/**
	 * Demos are not needed for the website to function offline.
	 */
	/^\/demos\/.*/,
	/**
	 * Files needed only by the playground.wordpress.net server.
	 */
	'/.htaccess',
	'/personal-wp-version.json',
	/**
	 * We can't download the PHP scripts – only get their execution result. This is fine,
	 * we don't need them for the offline mode anyway. This includes things like plugins-proxy.php.
	 */
	/\/.*\.php$/,
	/**
	 * WordPress, PHP, and SQLite files that are loaded during boot.
	 * Eagerly loading all the PHP and WordPress releases offered by Playground would use an
	 * extra ~200MB of bandwidth every time you load Playground on a new device.
	 *
	 * However, most of the time time you only want to load a specific Playground configuration.
	 *
	 * Therefore, in here we're excluding the PHP and WP releases from being loaded
	 * eagerly and instead we're defaulting to caching the specific release that's
	 * loaded anyway when booting Playgroung.
	 */
	/^\/assets\/php_.*\.wasm$/, // PHP WASM files
	/^\/assets\/php_.*\.js$/, // PHP JS files
	/^\/php-next\/.*/, // PHP next runtime files
	// Minified WordPress builds: tar.zst core bundles (vite hashes to
	// wp-<v>.tar-<hash>.zst, so the emitted extension is .zst) + zip static bundles.
	/^\/assets\/wp-.*\.(zip|zst)$/,
	/^\/assets\/sqlite-database-integration-[\w]+\.zip/, // SQLite plugin
	/^\/assets\/blueprints-.*\.phar$/, // Blueprints v2 runner

	/**
	 * Optional assets directory contains non-critical dependencies like CodeMirror
	 * and its language extensions. These are large packages (~500KB+) that are only
	 * used for the code editor feature, which is not critical for offline functionality.
	 * Excluding them significantly reduces the offline mode cache size and initial load time.
	 *
	 * Optional chunks are placed in assets/optional/ via vite.config.ts manualChunks configuration.
	 * Extension chunks are placed in assets/extensions/ via vite.config.ts assetFileNames configuration.
	 */
	/^\/assets\/optional\/.*/, // All optional assets (CodeMirror, language extensions, etc.)
	/^\/assets\/extensions\/.*/, // All extension assets (Intl, ICU, etc.)
	/^\/client\/.*/, // Client package files arent't used by the web version of Playground
	'/api.html', // The external API endpoint is not required by the website.
	/^\/assets\/api-.*\.js$/, // The API entry chunk is loaded on demand with api.html.
	'/php-playground.html', // The PHP playground is a separate page that is not part of the web version of Playground
];

function listFiles(dirPath: string, fileList: string[] = []) {
	const files = readdirSync(dirPath);

	files.forEach((file) => {
		const filePath = join(dirPath, file);
		const fileStat = statSync(filePath);

		if (fileStat.isDirectory()) {
			listFiles(filePath, fileList);
		} else {
			fileList.push(filePath);
		}
	});

	return fileList;
}

/**
 * This Vite plugin saves a list of those files as a JSON file served on
 * `playground.wordpress.net`. Playground then consults the list to
 * download and cache all those files at the end of the boot process.
 * .
 */
export const listAssetsRequiredForOfflineMode = ({
	outputFile,
	distDirectoriesToList,
}: {
	outputFile: string;
	distDirectoriesToList: string[];
}) => {
	return {
		name: 'list-assets-required-for-offline-mode',
		apply: 'build',
		writeBundle({ dir: outputDir }: { dir: string }) {
			const files = Array.from(
				new Set(
					distDirectoriesToList.flatMap((dir) => {
						const absoluteDirPath = join(outputDir, dir);
						console.log(`Listing files in ${absoluteDirPath}`);
						return listFiles(absoluteDirPath)
							.map((file) => {
								file = file.replace(absoluteDirPath, '');
								return join('/', file);
							})
							.filter((item) => {
								return !patternsToNotCache.some((pattern) => {
									if (pattern instanceof RegExp) {
										return pattern.test(item);
									}
									return pattern === item;
								});
							});
					})
				)
			).sort();
			writeFileSync(
				join(outputDir, outputFile),
				JSON.stringify(files, null, 2)
			);
		},
	};
};

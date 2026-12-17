import { wpVersionToStaticAssetsDirectory } from '@wp-playground/wordpress-builds';
import type { PHP } from '@php-wasm/universal';
import { joinPaths } from '@php-wasm/util';
import { logger } from '@php-wasm/logger';
import { unzipFile } from '@wp-playground/common';
import { hasCachedResponse } from './offline-mode-cache';
import { releaseBase } from './config';
import { getLoadedWordPressVersion } from '@wp-playground/wordpress';

/**
 * Downloads and unzips a ZIP bundle of all the static assets removed from
 * the currently loaded minified WordPress build. Doesn't do anything if the
 * assets are already downloaded or if a non-minified WordPress build is loaded.
 *
 * ## Asset Loading
 *
 * To load Playground faster, we default to minified WordPress builds shipped
 * without most CSS files, JS files, and other static assets.
 *
 * When Playground requests a static asset that is not in the minified build, the service
 * worker consults the list of the assets removed during the minification process. Such
 * a list is shipped with every minified build in a file called `wordpress-remote-asset-paths`.
 *
 * For example, when `/wp-includes/css/dist/block-library/common.min.css` isn't found
 * in the Playground filesystem, the service worker looks for it in
 * `/wordpress/wordpress-remote-asset-paths`and finds it there. This means it's available on the
 * remote server, so the service worker fetches it from an URL like:
 *
 * https://playground.wordpress.net/wp-6.5/wp-includes/css/dist/block-library/common.min.css
 *
 * ## Assets backfilling
 *
 * Running Playground offline isn't possible without shipping all the static assets into the
 * browser. Downloading every CSS and JS file one request at a time would be slow to run and
 * tedious to maintain. This is where this function comes in!
 *
 * It downloads a zip archive containing all the static files removed from the currently running
 * minified build, and unzips them in the Playground filesystem. Once it finishes, the WordPress
 * installation running in the browser is complete and the service worker will no longer have
 * to backfill any static assets again.
 *
 * This process is started after the Playground boots (see `bootPlaygroundRemote`) and the first
 * page is rendered. This way we're not delaying the initial Playground paint with a large download.
 *
 * ## Prevent backfilling if assets are already available
 *
 * Running this function twice, or running it on a non-minified build will have no effect.
 *
 * The backfilling only runs when a non-empty `wordpress-remote-asset-paths` file
 * exists. When one is missing, we're not running a minified build. When one is empty,
 * it means the backfilling process was already done – this function empties the file
 * after the backfilling is done.
 *
 * ### Downloading assets during backfill
 *
 * Each WordPress release has a corresponding static assets directory on the
 * Playground.WordPress.net server. The file is downloaded from the server and unzipped into the
 * WordPress document root.
 *
 * ### Preserving existing files during installation
 *
 * If any of the files already exist, they are skipped and not overwritten.
 * By skipping existing files, we ensure that the backfill process doesn't overwrite any user
 * changes.
 */
export async function backfillStaticFilesRemovedFromMinifiedBuild(php?: PHP) {
	if (!php?.requestHandler) {
		logger.warn('No PHP request handler available');
		return;
	}

	try {
		const remoteAssetListPath = joinPaths(
			php.requestHandler.documentRoot,
			'wordpress-remote-asset-paths'
		);

		if (
			!php.fileExists(remoteAssetListPath) ||
			php.readFileAsText(remoteAssetListPath) === ''
		) {
			return;
		}

		const staticAssetsUrl = await getWordPressStaticZipUrl(php);
		if (!staticAssetsUrl) {
			return;
		}

		// We don't have the WordPress assets cached yet. Let's fetch them and cache them without
		// awaiting the response. We're awaiting the backfillStaticFilesRemovedFromMinifiedBuild()
		// call in the web app and we don't want to block the initial load on this download.
		const response = await fetch(staticAssetsUrl);

		// We have the WordPress assets already cached, let's unzip them and finish.
		if (!response?.ok) {
			throw new Error(
				`Failed to fetch WordPress static assets: ${response.status} ${response.statusText}`
			);
		}
		// An interrupted extraction must not leave a partial file that retries
		// mistake for a user-owned asset. Publish only after extraction succeeds.
		const staging = joinPaths(
			'/tmp',
			'wordpress-static-' + crypto.randomUUID()
		);
		php.mkdir(staging);
		try {
			// Blobs can fail on low disk space. See issue #2769.
			const archive = new File(
				[await response.arrayBuffer()],
				'wordpress-static.zip'
			);
			await unzipFile(php, archive, staging);
			const incomplete = installMissingAssets(
				php,
				staging,
				php.requestHandler.documentRoot,
				'.asset-' + crypto.randomUUID()
			);
			if (incomplete.length) {
				throw new Error(
					`Restore or remove incomplete WordPress assets before retrying: ${incomplete.join(', ')}`
				);
			}
		} finally {
			php.rmdir(staging, { recursive: true });
		}
		// Clear the remote asset list to indicate that the assets are downloaded.
		php.writeFile(remoteAssetListPath, '');
	} catch (e) {
		logger.warn('Failed to download WordPress assets', e);
	}
}

function installMissingAssets(
	php: PHP,
	source: string,
	destination: string,
	temporaryName: string
): string[] {
	const incomplete: string[] = [];
	for (const name of php.listFiles(source)) {
		const from = joinPaths(source, name);
		const to = joinPaths(destination, name);
		if (php.isDir(from)) {
			if (!php.fileExists(to)) {
				php.mkdir(to);
			}
			incomplete.push(
				...installMissingAssets(php, from, to, temporaryName)
			);
		} else if (php.fileExists(to)) {
			// A browser can close after storage creates the file but before it writes
			// all the bytes. Keep the pending marker for a strict prefix, including
			// an empty file. Never overwrite what could also be a deliberate edit.
			const existing = php.readFileAsBuffer(to);
			const expected = php.readFileAsBuffer(from);
			if (
				existing.length < expected.length &&
				existing.every((byte, i) => byte === expected[i])
			) {
				incomplete.push(to);
			}
		} else {
			// Moving across mounts may copy bytes. Only the final sibling rename is atomic.
			const temporary = joinPaths(destination, temporaryName);
			try {
				php.mv(from, temporary);
				php.mv(temporary, to);
			} finally {
				if (php.fileExists(temporary)) {
					php.unlink(temporary);
				}
			}
		}
	}
	return incomplete;
}

export async function hasCachedStaticFilesRemovedFromMinifiedBuild(php?: PHP) {
	if (!php?.requestHandler) {
		logger.warn('No PHP request handler available');
		return false;
	}
	const staticAssetsUrl = await getWordPressStaticZipUrl(php);
	if (!staticAssetsUrl) {
		return false;
	}
	return await hasCachedResponse(staticAssetsUrl);
}

/**
 * Returns the URL of the wordpress-static.zip file containing all the
 * static assets missing from the currently load minified build.
 *
 * Note: This function will produce a URL even if we're running a full
 *       production WordPress build.
 *
 * See backfillStaticFilesRemovedFromMinifiedBuild for more details.
 */
export async function getWordPressStaticZipUrl(php: PHP) {
	if (!php.requestHandler) {
		logger.warn('No PHP request handler available');
		return false;
	}
	// PHP-only mode (Blueprint `preferredVersions.wp: false`): no WP files exist, so
	// `getLoadedWordPressVersion` would crash trying to require
	// wp-includes/version.php. There's nothing to backfill — bail out.
	const versionPhpPath = joinPaths(
		php.requestHandler.documentRoot,
		'wp-includes/version.php'
	);
	if (!php.isFile(versionPhpPath)) {
		return false;
	}
	const wpVersion = await getLoadedWordPressVersion(php.requestHandler);
	const staticAssetsDirectory = wpVersionToStaticAssetsDirectory(wpVersion);
	if (!staticAssetsDirectory) {
		return false;
	}
	return joinPaths(
		releaseBase,
		staticAssetsDirectory,
		'wordpress-static.zip'
	);
}

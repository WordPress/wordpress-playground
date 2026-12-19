/**
 * Storage for blueprint bundles alongside persisted sites.
 *
 * When a temporary site is persisted, its blueprint bundle (including
 * blueprint.json and all bundled resources) is copied to the site's
 * storage directory under a `blueprint-bundle` subdirectory.
 */

import {
	OpfsFilesystemBackend,
	copyFilesystem,
	type TraversableFilesystemBackend,
} from '@wp-playground/storage';
import { joinPaths } from '@php-wasm/util';
import { getDirectoryPathForSlug } from './opfs-site-path';

export const BUNDLE_DIR_NAME = 'blueprint-bundle';

export function isTraversableFilesystemBackend(
	value: unknown
): value is TraversableFilesystemBackend {
	return (
		typeof value === 'object' &&
		value !== null &&
		typeof (value as Partial<TraversableFilesystemBackend>).read ===
			'function' &&
		typeof (value as Partial<TraversableFilesystemBackend>).listFiles ===
			'function' &&
		typeof (value as Partial<TraversableFilesystemBackend>).isDir ===
			'function'
	);
}

/**
 * Get the OPFS path for a site's blueprint bundle directory.
 */
function getBundlePath(siteSlug: string): string {
	return getBundlePathForSitePath(getDirectoryPathForSlug(siteSlug));
}

/**
 * Check if a site has a persisted blueprint bundle.
 */
export async function hasBlueprintBundle(siteSlug: string): Promise<boolean> {
	try {
		const backend = await OpfsFilesystemBackend.fromPath(
			getBundlePath(siteSlug)
		);
		const files = await backend.listFiles('/');
		return files.length > 0;
	} catch {
		return false;
	}
}

/**
 * Copies a Blueprint bundle into a site's OPFS directory.
 *
 * The returned backend points to the copied bundle. Callers creating a site can
 * store it in the site's metadata without reopening the destination directory.
 *
 * A failed copy may leave partial files in the destination. Callers that need
 * atomic creation are responsible for removing that destination during rollback.
 *
 * @param site The slug of a new site or the directory handle of an existing site.
 * @param source The bundle filesystem to copy.
 * @returns The OPFS backend containing the copied bundle.
 */
export async function persistBlueprintBundle(
	site: string | FileSystemDirectoryHandle,
	source: TraversableFilesystemBackend
): Promise<OpfsFilesystemBackend> {
	const destination =
		typeof site === 'string'
			? await OpfsFilesystemBackend.fromPath(getBundlePath(site), true)
			: OpfsFilesystemBackend.fromDirectoryHandle(
					await site.getDirectoryHandle(BUNDLE_DIR_NAME, {
						create: true,
					})
				);
	await copyFilesystem(source, destination);
	return destination;
}

/**
 * Delete a site's blueprint bundle.
 */
export async function deleteBlueprintBundle(siteSlug: string): Promise<void> {
	try {
		const backend = await OpfsFilesystemBackend.fromPath(
			getBundlePath(siteSlug)
		);
		await backend.clear();
	} catch {
		// Bundle doesn't exist, nothing to delete
	}
}

/**
 * Load a site's persisted blueprint bundle as a filesystem backend.
 * Returns an OpfsFilesystemBackend that can be used as a BlueprintBundle.
 */
export async function loadPersistedBlueprintBundle(
	siteSlug: string
): Promise<OpfsFilesystemBackend> {
	return OpfsFilesystemBackend.fromPath(getBundlePath(siteSlug));
}

/**
 * Load a persisted blueprint bundle from an already-resolved OPFS site path.
 *
 * This is used when a saved site's directory name is the legacy lossy form, so
 * recomputing the path from the slug would point at the newer encoded location.
 */
export async function loadPersistedBlueprintBundleFromPath(
	sitePath: string
): Promise<OpfsFilesystemBackend> {
	return OpfsFilesystemBackend.fromPath(getBundlePathForSitePath(sitePath));
}

function getBundlePathForSitePath(sitePath: string): string {
	return joinPaths(sitePath, BUNDLE_DIR_NAME);
}

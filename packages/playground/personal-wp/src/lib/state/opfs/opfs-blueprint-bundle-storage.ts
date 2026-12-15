/**
 * Storage for blueprint bundles alongside persisted sites.
 *
 * When a temporary site is persisted, its blueprint bundle (including
 * blueprint.json and all bundled resources) is copied to the site's
 * storage directory under a `blueprint-bundle` subdirectory.
 */

import { OpfsFilesystemBackend } from '@wp-playground/storage';
import { getDirectoryPathForSlug } from './opfs-site-storage';

const BUNDLE_DIR_NAME = 'blueprint-bundle';

/**
 * Get the OPFS path for a site's blueprint bundle directory.
 */
function getBundlePath(siteSlug: string): string {
	const sitePath = getDirectoryPathForSlug(siteSlug);
	return `${sitePath}/${BUNDLE_DIR_NAME}`;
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

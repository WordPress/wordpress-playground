import { logger } from '@php-wasm/logger';
import type { PlaygroundClient } from '@wp-playground/client';
import { zipWpContent } from '@wp-playground/client';
import { __, sprintf } from '@wordpress/i18n';
import { exportStaticSite, StaticSiteExportError } from '@wp-playground/tools';
import saveAs from 'file-saver';

/** Creates the portable archive used by the Dock and the Sites API. */
export async function exportPlaygroundAsZip(playground: PlaygroundClient) {
	const bytes = await zipWpContent(playground);
	return new File([bytes], 'wordpress-playground.zip', {
		type: 'application/zip',
	});
}

export async function downloadPlaygroundAsZip(playground: PlaygroundClient) {
	saveAs(await exportPlaygroundAsZip(playground));
}

export async function downloadStaticSite(playground: PlaygroundClient) {
	const incomplete = await playground.verifyStaticAssets().catch((error) => {
		logger.warn('Failed to verify WordPress assets', error);
		throw new StaticSiteExportError('assets');
	});
	if (
		incomplete.length &&
		!window.confirm(
			sprintf(
				/* translators: %s lists files that may have been truncated during a save. */
				__(
					'These WordPress files look incomplete. Export them as they are only if you edited them intentionally.\n\n%s',
					'playground-website'
				),
				incomplete.join('\n')
			)
		)
	) {
		return;
	}
	const { archive, summary } = await exportStaticSite(
		playground,
		(stream) =>
			new Response(stream, {
				headers: { 'Content-Type': 'application/zip' },
			}).blob(),
		{ confirmedShortAssets: incomplete.length > 0 }
	);
	saveAs(archive, 'static-site.zip');
	return summary;
}

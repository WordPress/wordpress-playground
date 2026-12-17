import type { PlaygroundClient } from '@wp-playground/client';
import { zipWpContent } from '@wp-playground/client';
import { exportStaticSite } from '@wp-playground/tools';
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

/** Collect browser-only assets before rendering the selected site as public HTML. */
export async function exportStaticSiteAsZip(playground: PlaygroundClient) {
	await playground.backfillStaticFilesRemovedFromMinifiedBuild();
	const zip = await exportStaticSite(playground, (archive) =>
		new Response(archive).blob()
	);
	return new File([zip], 'static-site.zip', { type: 'application/zip' });
}

export async function downloadStaticSite(playground: PlaygroundClient) {
	saveAs(await exportStaticSiteAsZip(playground));
}

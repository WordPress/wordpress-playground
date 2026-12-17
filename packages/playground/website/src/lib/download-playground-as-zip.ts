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
	const { archive, summary } = await exportStaticSite(playground, (archive) =>
		new Response(archive).blob()
	);
	return {
		file: new File([archive], 'static-site.zip', {
			type: 'application/zip',
		}),
		summary,
	};
}

export async function downloadStaticSite(playground: PlaygroundClient) {
	const { file, summary } = await exportStaticSiteAsZip(playground);
	saveAs(file);
	return summary;
}

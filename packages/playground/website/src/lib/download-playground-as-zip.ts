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

export async function downloadStaticSite(playground: PlaygroundClient) {
	await playground.backfillStaticFilesRemovedFromMinifiedBuild();
	const { archive, summary } = await exportStaticSite(playground, (stream) =>
		new Response(stream, {
			headers: { 'Content-Type': 'application/zip' },
		}).blob()
	);
	saveAs(archive, 'static-site.zip');
	return summary;
}

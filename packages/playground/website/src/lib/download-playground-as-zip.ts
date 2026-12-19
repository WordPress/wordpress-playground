import type { PlaygroundClient } from '@wp-playground/client';
import { zipWpContent } from '@wp-playground/client';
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

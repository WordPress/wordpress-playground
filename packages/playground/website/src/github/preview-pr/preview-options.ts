import type { BlueprintV1Declaration } from '@wp-playground/blueprints';
import { decodeBlueprintHash } from '../../lib/state/url/decode-blueprint-hash';

/** Apply preview options without replacing the workflow's pinned artifact. */
export function applyPreviewOptions(
	previewUrl: string,
	params: URLSearchParams
): string {
	const destination = new URL(previewUrl);
	for (const name of ['language', 'mode']) {
		const value = params.get(name);
		if (value !== null) {
			destination.searchParams.set(name, value);
		}
	}
	const landingPage = params.get('url');
	let importSite: string | undefined;
	const importSiteParam = params.get('import-site');
	if (importSiteParam) {
		try {
			importSite = new URL(importSiteParam).href;
		} catch {
			// An invalid optional archive URL must not prevent the PR preview.
		}
	}
	if (landingPage || importSite) {
		const blueprint: BlueprintV1Declaration = JSON.parse(
			decodeBlueprintHash(destination.hash)
		);
		if (landingPage) {
			blueprint.landingPage = landingPage;
		}
		if (importSite) {
			blueprint.steps = [
				{
					step: 'importWordPressFiles',
					wordPressFilesZip: { resource: 'url', url: importSite },
				},
				...(blueprint.steps || []),
			];
		}
		destination.hash = encodeURIComponent(JSON.stringify(blueprint));
	}
	return destination.href;
}

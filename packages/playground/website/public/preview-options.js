/** Apply preview options without replacing the workflow's pinned artifact. */
export function applyPreviewOptions(previewUrl, params) {
	const destination = new URL(previewUrl);
	for (const name of ['language', 'mode']) {
		if (params.has(name)) {
			destination.searchParams.set(name, params.get(name));
		}
	}
	const landingPage = params.get('url');
	let importSite;
	if (params.get('import-site')) {
		try {
			importSite = new URL(params.get('import-site')).href;
		} catch {
			// An invalid optional archive URL must not prevent the PR preview.
		}
	}
	if (landingPage || importSite) {
		const blueprint = JSON.parse(
			decodeURIComponent(destination.hash.slice(1))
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

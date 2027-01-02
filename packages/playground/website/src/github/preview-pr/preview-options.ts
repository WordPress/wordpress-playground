import type { BlueprintV1Declaration } from '@wp-playground/blueprints';
import { BlueprintReflection } from '@wp-playground/blueprints';
import { __ } from '@wordpress/i18n';
import { decodeBlueprintHash } from '../../lib/state/url/decode-blueprint-hash';

/** Apply preview options without replacing the workflow's pinned artifact. */
export async function applyPreviewOptions(
	previewUrl: string,
	callerUrl: URL
): Promise<string> {
	const destination = new URL(previewUrl);
	const params = new URLSearchParams(callerUrl.search);
	const hasCorePr = params.has('core-pr');
	for (const name of ['core-pr', 'gutenberg-pr', 'blueprint-url']) {
		params.delete(name);
	}
	if (hasCorePr) params.delete('wp');
	for (const name of new Set(params.keys())) {
		destination.searchParams.delete(name);
		for (const value of params.getAll(name)) {
			destination.searchParams.append(name, value);
		}
	}
	const hasCallerBlueprint =
		Boolean(callerUrl.hash) ||
		[
			'blueprint-url',
			'plugin',
			'theme',
			'import-wxr',
			'import-content',
		].some((name) => callerUrl.searchParams.has(name));
	let caller: BlueprintV1Declaration | undefined;
	if (hasCallerBlueprint) {
		// Removing discovery params makes this a normal Blueprint resolution, without another lookup.
		const setupUrl = new URL(callerUrl);
		setupUrl.searchParams.delete('core-pr');
		setupUrl.searchParams.delete('gutenberg-pr');
		setupUrl.searchParams.delete('import-site');
		const { resolveBlueprintFromURL } =
			await import('../../lib/state/url/resolve-blueprint-from-url');
		const resolved = await resolveBlueprintFromURL(setupUrl);
		const reflection = await BlueprintReflection.create(resolved.blueprint);
		if (reflection.getVersion() !== 1 || reflection.getBundle()) {
			throw new Error(
				__(
					'PR previews require a version 1 JSON Blueprint.',
					'playground-website'
				)
			);
		}
		caller = reflection.getDeclaration() as BlueprintV1Declaration;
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
	if (caller || landingPage || importSite) {
		const published: BlueprintV1Declaration = JSON.parse(
			decodeBlueprintHash(destination.hash)
		);
		const blueprint: BlueprintV1Declaration = {
			...published,
			...caller,
		};
		if (caller) {
			if (published.preferredVersions || caller.preferredVersions)
				blueprint.preferredVersions = {
					...published.preferredVersions,
					...caller.preferredVersions,
					...(hasCorePr
						? { wp: published.preferredVersions!.wp }
						: {}),
				} as BlueprintV1Declaration['preferredVersions'];
			blueprint.steps = [
				...(caller.steps || []),
				...(published.steps || []),
			];
			blueprint.plugins = [
				...(published.plugins || []),
				...(caller.plugins || []),
			];
		}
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

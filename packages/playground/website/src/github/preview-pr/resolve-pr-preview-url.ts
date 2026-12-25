import { __ } from '@wordpress/i18n';
import { applyPreviewOptions } from './preview-options';
import type { BlueprintV1Declaration } from '@wp-playground/blueprints';
import { decodeBlueprintHash } from '../../lib/state/url/decode-blueprint-hash';

export function getPrPreviewTarget(url: URL) {
	const corePr = url.searchParams.get('core-pr');
	const gutenbergPr = url.searchParams.get('gutenberg-pr');
	if (!corePr && !gutenbergPr) {
		return undefined;
	}
	return {
		repo: corePr ? 'wordpress-develop' : 'gutenberg',
		pr: (corePr || gutenbergPr)!,
	};
}

/** Resolve a PR URL once, before the app starts WordPress. Branches keep their existing flow. */
export async function resolvePrPreviewUrl(
	url: URL
): Promise<string | undefined> {
	const target = getPrPreviewTarget(url);
	if (!target) {
		return undefined;
	}
	let failedTarget = target;
	try {
		const published = await lookupPublishedPreview(url, target);
		const gutenbergPr = url.searchParams.get('gutenberg-pr');
		if (target.repo === 'wordpress-develop' && gutenbergPr) {
			// Combined Core/Gutenberg PR URLs need one pinned build from each workflow.
			failedTarget = { repo: 'gutenberg', pr: gutenbergPr };
			const gutenberg = await lookupPublishedPreview(url, failedTarget);
			const coreBlueprint: BlueprintV1Declaration = JSON.parse(
				decodeBlueprintHash(published.hash)
			);
			const gutenbergBlueprint: BlueprintV1Declaration = JSON.parse(
				decodeBlueprintHash(gutenberg.hash)
			);
			coreBlueprint.steps = [
				...(coreBlueprint.steps || []),
				...(gutenbergBlueprint.steps || []),
			];
			published.hash = encodeURIComponent(JSON.stringify(coreBlueprint));
		}
		return await applyPreviewOptions(published.href, url);
	} catch (error) {
		throw new PrPreviewError(failedTarget, error);
	}
}

async function lookupPublishedPreview(
	url: URL,
	target: { repo: string; pr: string }
): Promise<URL> {
	const proxy = import.meta.env.DEV
		? new URL('/plugin-proxy.php', url)
		: new URL('https://playground.wordpress.net/plugin-proxy.php');
	proxy.search = new URLSearchParams({
		'preview-link': '1',
		repo: target.repo,
		pr: target.pr,
	}).toString();
	const response = await fetch(proxy.href);
	let result: { preview_url?: unknown; error?: unknown };
	try {
		result = await response.json();
	} catch {
		result = {};
	}
	if (!response.ok || typeof result.preview_url !== 'string') {
		throw new Error(
			result.error === 'preview_link_not_found'
				? __(
						'The preview link is not available yet. Check the pull request’s build status on GitHub, then try again.',
						'playground-website'
					)
				: __(
						'The pull request preview could not be loaded. Check the PR number and your connection, then try again.',
						'playground-website'
					)
		);
	}
	const published = new URL(result.preview_url);
	if (getPrPreviewTarget(published)) {
		throw new Error(
			__(
				'The preview comment needs an artifact-pinned link. Check the pull request on GitHub.',
				'playground-website'
			)
		);
	}
	return published;
}

export class PrPreviewError extends Error {
	readonly target: { repo: string; pr: string };
	constructor(target: { repo: string; pr: string }, cause: unknown) {
		super(cause instanceof Error ? cause.message : String(cause));
		this.target = target;
	}
}

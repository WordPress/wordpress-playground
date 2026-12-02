/**
 * The user's approval of PHP extensions requested by a link.
 *
 * A PHP extension is native code that runs inside the PHP runtime, with the
 * runtime's access to browser storage. A `php-extension` query parameter names
 * a manifest that anyone can host, so Playground asks the user, per site and
 * per boot, before it downloads anything the manifest points to. Manifests
 * from the locations in `TRUSTED_MANIFEST_URL_PREFIXES` load without asking.
 */
import { useSyncExternalStore } from 'react';
import { logger } from '@php-wasm/logger';
import { getRemoteUrl } from './config';
import type { PHPExtensionManifestRequest } from './state/url/php-extension-query';

interface PHPExtensionApprovalRequest {
	siteName: string;
	manifestUrls: string[];
	sharesStorageWithOtherPlaygrounds: boolean;
}

/**
 * Directories where projects the Playground team trusts publish their
 * extensions. Each entry names one project, not a whole host: the same host
 * also serves pages that other projects and their contributors publish.
 */
const TRUSTED_MANIFEST_URL_PREFIXES = [
	'https://wordpress.github.io/sqlite-database-integration/',
	'https://wordpress.github.io/php-toolkit/',
];

let pending:
	| {
			request: PHPExtensionApprovalRequest;
			resolve: (approved: boolean) => void;
	  }
	| undefined;
const listeners = new Set<() => void>();

export async function approvePHPExtensions(
	extensions: PHPExtensionManifestRequest[],
	{ siteName, signal }: { siteName: string; signal: AbortSignal }
): Promise<PHPExtensionManifestRequest[]> {
	const trustedExtensions = extensions.filter(hasTrustedManifestUrl);
	const needsApproval = trustedExtensions.length < extensions.length;
	if (!needsApproval) {
		return extensions;
	}
	// The embedding page controls what surrounds and covers this frame, so an
	// approval given here would not be an informed one.
	const isEmbeddedInAnIframe = window.self !== window.top;
	if (isEmbeddedInAnIframe) {
		logger.warn(
			'Skipped a php-extension query parameter: inside an iframe, ' +
				'Playground loads only the PHP extensions it trusts.'
		);
		return trustedExtensions;
	}
	// Browser storage is partitioned by origin. While the PHP runtime shares
	// the app origin, an extension can reach every Playground saved there. A
	// runtime served from a per-site origin reaches only that site.
	const sharesStorageWithOtherPlaygrounds =
		getRemoteUrl().origin === window.location.origin;
	const approved = await confirmPHPExtensions(
		{
			siteName,
			manifestUrls: extensions
				.filter((extension) => !hasTrustedManifestUrl(extension))
				.map((extension) => extension.source.manifestUrl),
			sharesStorageWithOtherPlaygrounds,
		},
		signal
	);
	return approved ? extensions : trustedExtensions;
}

/**
 * The URL parser resolves `..` segments and encoded dots, so a parsed URL that
 * starts with a trusted prefix is inside that directory.
 */
function hasTrustedManifestUrl(extension: PHPExtensionManifestRequest) {
	const manifestUrl = new URL(extension.source.manifestUrl).href;
	return TRUSTED_MANIFEST_URL_PREFIXES.some((prefix) =>
		manifestUrl.startsWith(prefix)
	);
}

export function usePendingPHPExtensionApproval() {
	return useSyncExternalStore(subscribe, getPendingPHPExtensionApproval);
}

export function getPendingPHPExtensionApproval() {
	return pending?.request;
}

export function answerPHPExtensionApproval(approved: boolean) {
	const answered = pending;
	if (!answered) {
		return;
	}
	pending = undefined;
	notify();
	answered.resolve(approved);
}

function confirmPHPExtensions(
	request: PHPExtensionApprovalRequest,
	signal: AbortSignal
): Promise<boolean> {
	// A tab boots one site at a time. A request that is still open belongs to
	// a boot that was replaced, so it is denied.
	answerPHPExtensionApproval(false);
	if (signal.aborted) {
		return Promise.resolve(false);
	}
	return new Promise((resolve) => {
		const entry = { request, resolve };
		signal.addEventListener(
			'abort',
			() => {
				if (pending === entry) {
					answerPHPExtensionApproval(false);
				}
			},
			{ once: true }
		);
		pending = entry;
		notify();
	});
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

function notify() {
	for (const listener of listeners) {
		listener();
	}
}

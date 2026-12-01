import { describe, expect, it } from 'vitest';
import {
	findDownloadErrorInCauseChain,
	isBrowserRuntimeStartupFailure,
} from './error-utils';

describe('findDownloadErrorInCauseChain', () => {
	it('detects module worker startup failures', () => {
		const error = new Error(
			'WebWorker failed to load at ' +
				'https://my.wordpress.net/playground-worker-endpoint-blueprints-v1.js.'
		);

		expect(findDownloadErrorInCauseChain(error)).toBe(error);
		expect(isBrowserRuntimeStartupFailure(error)).toBe(true);
	});

	it('detects service worker context closed failures in nested cause chains', () => {
		const rootCause = new Error('Service Worker context closed');
		const wrapped = new Error('Boot failed', { cause: rootCause });

		expect(findDownloadErrorInCauseChain(wrapped)).toBe(rootCause);
		expect(isBrowserRuntimeStartupFailure(wrapped)).toBe(true);
	});
});

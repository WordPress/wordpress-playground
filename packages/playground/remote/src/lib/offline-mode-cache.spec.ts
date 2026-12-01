import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type * as OfflineCache from './offline-mode-cache';

vi.mock('virtual:remote-config', () => ({ buildVersion: 'test' }));
vi.mock('./config', () => ({
	playgroundOrigin: 'https://playground.test:9443',
}));

describe('cacheOfflineModeAssetsForCurrentRelease', () => {
	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		vi.resetModules();
	});

	it('deduplicates manifest URLs before adding them to CacheStorage', async () => {
		const addAll = vi.fn<Cache['addAll']>();
		const fetch = vi.fn(async () => ({
			json: async () => ['/sw.js', '/sw.js', '/remote.html', '/'],
		}));

		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				addAll,
			})),
		});
		vi.stubGlobal('fetch', fetch);
		vi.stubGlobal('Request', FakeRequest);

		const { cacheOfflineModeAssetsForCurrentRelease } =
			await import('./offline-mode-cache');

		await cacheOfflineModeAssetsForCurrentRelease();

		expect(fetch).toHaveBeenCalledWith(
			'/assets-required-for-offline-mode.json',
			{
				cache: 'no-store',
			}
		);
		expect(addAll).toHaveBeenCalledTimes(1);
		const requests = addAll.mock.calls[0][0] as unknown as FakeRequest[];
		expect(requests.map((request) => request.url)).toEqual([
			'https://my.wordpress.net/',
			'https://my.wordpress.net/sw.js',
			'https://my.wordpress.net/remote.html',
		]);
		expect(requests.map((request) => request.cache)).toEqual([
			'no-store',
			'no-store',
			'no-store',
		]);
	});

	it('excludes specified assets from CacheStorage', async () => {
		const addAll = vi.fn<Cache['addAll']>();
		const fetch = vi.fn(async () => ({
			json: async () => ['/sw.js', '/personal-wp-version.json', '/'],
		}));

		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				addAll,
			})),
		});
		vi.stubGlobal('fetch', fetch);
		vi.stubGlobal('Request', FakeRequest);

		const { cacheOfflineModeAssetsForCurrentRelease } =
			await import('./offline-mode-cache');

		await cacheOfflineModeAssetsForCurrentRelease([
			'/personal-wp-version.json',
		]);

		const requests = addAll.mock.calls[0][0] as unknown as FakeRequest[];
		expect(requests.map((request) => request.url)).toEqual([
			'https://my.wordpress.net/',
			'https://my.wordpress.net/sw.js',
		]);
	});
});

describe('offline asset scope', () => {
	let shouldCacheUrl: typeof OfflineCache.shouldCacheUrl;
	beforeEach(async () => {
		vi.stubGlobal('caches', { open: vi.fn().mockResolvedValue({}) });
		vi.stubGlobal('self', {
			location: new URL('https://playground.test:9443'),
		});
		({ shouldCacheUrl } = await import('./offline-mode-cache'));
	});
	afterEach(() => vi.unstubAllGlobals());

	it.each([
		'https://wp.playground.test:9443/wordpress-bridge.html?scope=another-site',
		'https://wp.playground.test:9443/assets/worker.js?playground-site-thumbnail-worker=1',
		'https://playground.test:9443/assets/app.js',
		'https://playground.test:9443/wp-6.9/wordpress-static.zip',
	])('does not trust WordPress CacheStorage for %s', (url) => {
		vi.stubGlobal('self', {
			location: new URL('https://wp.playground.test:9443'),
		});
		expect(shouldCacheUrl(new URL(url))).toBe(false);
	});

	it('keeps shared app-origin downloads cacheable', () => {
		expect(
			shouldCacheUrl(
				new URL('https://playground.test:9443/assets/php.wasm')
			)
		).toBe(true);
		expect(
			shouldCacheUrl(
				new URL(
					'https://playground.test:9443/wp-6.9/wordpress-static.zip'
				)
			)
		).toBe(true);
	});

	it('does not replay API responses from a WordPress site on another port', () => {
		expect(
			shouldCacheUrl(new URL('https://playground.test:9443/app.js'))
		).toBe(true);
		expect(
			shouldCacheUrl(new URL('https://playground.test:9417/?reprint-api'))
		).toBe(false);
		expect(
			shouldCacheUrl(new URL('http://playground.test:9443/?reprint-api'))
		).toBe(false);
	});

	it('does not cache personal-wp-version.json', () => {
		expect(
			shouldCacheUrl(
				new URL('https://playground.test:9443/personal-wp-version.json')
			)
		).toBe(false);
	});
});

class FakeRequest {
	url: string;
	cache?: RequestCache;

	constructor(url: string, init?: RequestInit) {
		this.url = new URL(url, 'https://my.wordpress.net').href;
		this.cache = init?.cache;
	}
}

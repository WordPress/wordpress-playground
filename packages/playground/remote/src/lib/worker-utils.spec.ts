import { afterEach, describe, expect, it, vi } from 'vitest';
import type { PHP } from '@php-wasm/universal';
import { joinPaths } from '@php-wasm/util';
import { logger } from '@php-wasm/logger';

vi.mock('@wp-playground/wordpress', () => ({
	getLoadedWordPressVersion: vi.fn(async () => '6.9'),
}));

describe('worker-utils', () => {
	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		vi.resetModules();
	});

	it('does not crash when checking static asset cache before a request handler is available', async () => {
		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				match: vi.fn(),
			})),
		});
		const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
		const { hasCachedStaticFilesRemovedFromMinifiedBuild } =
			await import('./worker-utils');

		await expect(
			hasCachedStaticFilesRemovedFromMinifiedBuild(undefined as any)
		).resolves.toBe(false);
		expect(warn).toHaveBeenCalledWith('No PHP request handler available');
	});

	it('does not crash when backfilling static assets before a request handler is available', async () => {
		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				match: vi.fn(),
			})),
		});
		vi.spyOn(logger, 'warn').mockImplementation(() => {});
		const { backfillStaticFilesRemovedFromMinifiedBuild } =
			await import('./worker-utils');

		await expect(
			backfillStaticFilesRemovedFromMinifiedBuild(undefined as any)
		).resolves.toEqual([]);
	});

	it('retries an interrupted asset extraction without losing a user file', async () => {
		const marker = '/wordpress/wordpress-remote-asset-paths';
		const files = new Map([
			[marker, 'custom.css\ncore.css'],
			['/wordpress/custom.css', 'edited'],
		]);
		const php = {
			requestHandler: { documentRoot: '/wordpress' },
			isFile: () => true,
			fileExists: (name: string) => files.has(name),
			readFileAsText: (name: string) => files.get(name),
			readFileAsBuffer: (name: string) =>
				new TextEncoder().encode(files.get(name)),
			writeFile: (name: string, data: string) => files.set(name, data),
			mkdir: vi.fn(),
			rmdir: vi.fn(),
			unlink: (path: string) => files.delete(path),
			listFiles: (path: string) =>
				[
					'custom.css',
					'core.css',
					'wordpress-remote-asset-paths',
				].filter((name) => files.has(joinPaths(path, name))),
			isDir: () => false,
			mv(from: string, to: string) {
				files.set(to, files.get(from)!);
				files.delete(from);
			},
		} as unknown as PHP;
		vi.stubGlobal('caches', { open: vi.fn() });
		vi.stubGlobal('fetch', async () => new Response('archive'));
		vi.spyOn(logger, 'warn').mockImplementation(() => {});
		const unzipFile = vi
			.fn()
			.mockImplementationOnce(
				(php: PHP, _: File, destination: string) => {
					php.writeFile(
						joinPaths(destination, 'core.css'),
						'partial'
					);
					throw new Error('Interrupted extraction');
				}
			)
			.mockImplementation((php: PHP, _: File, destination: string) => {
				php.writeFile(
					joinPaths(destination, 'wordpress-remote-asset-paths'),
					'core.css'
				);
				php.writeFile(joinPaths(destination, 'core.css'), 'complete');
				php.writeFile(joinPaths(destination, 'custom.css'), 'default');
			});
		vi.doMock('@wp-playground/common', () => ({ unzipFile }));
		try {
			const { backfillStaticFilesRemovedFromMinifiedBuild } =
				await import('./worker-utils');
			await backfillStaticFilesRemovedFromMinifiedBuild(php);
			expect(files.has('/wordpress/core.css')).toBe(false);
			expect(files.get(marker)).toBeTruthy();

			// Simulate reopening a saved site during a partial storage write.
			for (const saved of ['', 'comp']) {
				files.set('/wordpress/core.css', saved);
				await backfillStaticFilesRemovedFromMinifiedBuild(php);
				expect(files.get('/wordpress/core.css')).toBe(saved);
				expect(files.get(marker)).toBeTruthy();
			}
			await expect(
				backfillStaticFilesRemovedFromMinifiedBuild(php, 'export')
			).resolves.toEqual(['/wordpress/core.css']);
			expect(files.get(marker)).toBeTruthy();
			files.delete('/wordpress/core.css');
			await backfillStaticFilesRemovedFromMinifiedBuild(php);
			expect(files.get('/wordpress/core.css')).toBe('complete');
			expect(files.get('/wordpress/custom.css')).toBe('edited');
			expect(files.get(marker)).toBe('');
			// A legacy site can have a cleared list and an incomplete saved asset.
			files.set('/wordpress/core.css', 'comp');
			await expect(
				backfillStaticFilesRemovedFromMinifiedBuild(php, 'export')
			).resolves.toEqual(['/wordpress/core.css']);
			expect(files.get('/wordpress/core.css')).toBe('comp');

			// A failed boot-time list fetch leaves no marker. Verification must
			// fail offline and recover the missing file once the pack is available.
			files.delete(marker);
			files.delete('/wordpress/core.css');
			vi.stubGlobal(
				'fetch',
				async () => new Response('', { status: 503 })
			);
			await expect(
				backfillStaticFilesRemovedFromMinifiedBuild(php, 'export')
			).rejects.toThrow('503');
			vi.stubGlobal('fetch', async () => new Response('archive'));
			await expect(
				backfillStaticFilesRemovedFromMinifiedBuild(php, 'export')
			).resolves.toEqual([]);
			expect(files.get('/wordpress/core.css')).toBe('complete');
			for (const [, , staging] of unzipFile.mock.calls) {
				expect(php.rmdir).toHaveBeenCalledWith(staging, {
					recursive: true,
				});
			}
		} finally {
			vi.doUnmock('@wp-playground/common');
		}
	});

	it('does not build a WordPress static assets URL without a request handler', async () => {
		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				match: vi.fn(),
			})),
		});
		vi.spyOn(logger, 'warn').mockImplementation(() => {});
		const { getWordPressStaticZipUrl } = await import('./worker-utils');

		await expect(getWordPressStaticZipUrl({} as any)).resolves.toBe(false);
	});

	it('builds the static assets ZIP URL for a loaded minified WordPress version', async () => {
		vi.stubGlobal('caches', {
			open: vi.fn(async () => ({
				match: vi.fn(),
			})),
		});
		const { getWordPressStaticZipUrl } = await import('./worker-utils');

		await expect(
			getWordPressStaticZipUrl({
				requestHandler: { documentRoot: '/wordpress' },
				isFile: vi.fn(() => true),
			} as any)
		).resolves.toBe('/wp-6.9/wordpress-static.zip');
	});
});

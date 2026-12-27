/* eslint-disable no-loop-func */
import path from 'path';
import type { Request } from '@playwright/test';
import { test, expect } from '../playground-fixtures.ts';
import { startVersionSwitchingServer as startServer } from '../version-switching-server.ts';

// Keep port 7999 on one worker, but retry each independent server fixture separately.
test.describe.configure({ mode: 'default' });

const port = 7999;
const host =
	process.env.PLAYWRIGHT_WORDPRESS_FRAME === '1'
		? 'playground.localhost'
		: 'localhost';
const url = new URL(`http://${host}:${port}`);
// Disable login because an old WP build used in this test
// blocks auto-login. This is because it has an admin user
// with an expired email verification window. If we do not
// disable auto-login, the old Playground build encounters
// a boot error.
url.searchParams.set('login', 'no');
url.searchParams.set('storage', 'temp');
// Specify the theme so we can assert against expected default content.
// This theme is also what the reference screenshots are based on.
url.searchParams.set('theme', 'twentytwentyfour');

const maxDiffPixels = 10_000;

let server: Awaited<ReturnType<typeof startServer>> | null = null;

test.beforeEach(async () => {
	server = await startServer({
		port,
		oldVersionDirectory: path.join(
			__dirname,
			'../../../../../dist/packages/playground/wasm-wordpress-net-old'
		),
		midVersionDirectory: path.join(
			__dirname,
			'../../../../../dist/packages/playground/wasm-wordpress-net-mid'
		),
		newVersionDirectory: path.join(
			__dirname,
			'../../../../../dist/packages/playground/wasm-wordpress-net-new'
		),
	});
	server.switchToOldVersion();
	server.setHttpCacheEnabled(true);
});

test.afterEach(async () => {
	if (server) {
		server.kill();
	}
});

for (const cachingEnabled of [true, false]) {
	test(
		`When a new website version is deployed, it should be loaded upon a regular page refresh (with HTTP caching ${
			cachingEnabled ? 'enabled' : 'disabled'
		})`,
		{ tag: '@storage' },
		async ({ website, page, wordpress }) => {
			server!.setHttpCacheEnabled(cachingEnabled);

			await page.goto(url.href);
			await website.waitForNestedIframes();
			// A nonempty body can still be parsing the old release. Wait for its
			// WordPress document to load without waiting on unrelated network traffic.
			await expect
				.poll(() =>
					wordpress
						.locator('body')
						.evaluate(() => document.readyState)
				)
				.toBe('complete');
			await expect(page).toHaveScreenshot('website-old.png', {
				maxDiffPixels,
			});

			// Finish installing the old worker before switching the files it serves.
			await page.evaluate(async () => {
				await navigator.serviceWorker.ready;
			});
			server!.switchToNewVersion();
			const startupErrors: string[] = [];
			const pending = new Set<Request>();
			page.on('request', (request) => pending.add(request));
			page.on('requestfinished', (request) => pending.delete(request));
			page.on('console', (message) => {
				if (message.type() === 'error') {
					startupErrors.push(message.text().slice(0, 300));
				}
			});
			page.on('pageerror', (error) => startupErrors.push(error.message));
			page.on('requestfailed', (request) => {
				pending.delete(request);
				const { pathname, port: requestPort } = new URL(request.url());
				if (requestPort === String(port)) {
					startupErrors.push(
						`${pathname} ${request.failure()?.errorText}`
					);
				}
			});
			await page.reload();
			try {
				await website.waitForNestedIframes();
			} catch (error) {
				// Reports for attempts that pass on retry are not uploaded in CI.
				// Include the stalled boot phase in the Playwright failure instead.
				const frames = page
					.frames()
					.map((frame) => new URL(frame.url()).pathname);
				const requests = Array.from(
					pending,
					(request) => new URL(request.url()).pathname
				);
				const shell = await page
					.locator('body')
					.innerText({ timeout: 2000 });
				throw new Error(
					JSON.stringify({
						frames,
						requests,
						shell: shell.slice(0, 500),
						startupErrors: startupErrors.slice(-5),
					}),
					{ cause: error }
				);
			}
			await website.waitForPlaygroundShell();
			await expect(wordpress.locator('body')).toContainText(
				'My WordPress Website'
			);
			if (process.env.PLAYWRIGHT_WORDPRESS_FRAME === '1') {
				expect(
					await wordpress
						.locator('body')
						.evaluate(() => window.location.origin)
				).toBe(`http://wp.playground.localhost:${port}`);
			}
		}
	);
}

/**
 * This test is flaky and often fails on CI even after multiple retries. It
 * lowers the confidence in the test suite so it's being skipped. It is still
 * useful for manual testing when updating the service worker and may get
 * improved the next time we change something in the service worker.
 */
test.skip(
	'When a new website version is deployed while the old version is still loaded, ' +
		'creating a new site should still work.',
	async ({ website, page, wordpress }) => {
		server!.setHttpCacheEnabled(true);
		server!.switchToMidVersion();

		const urlWithWordPress65 = new URL(url);
		urlWithWordPress65.searchParams.set('wp', '6.5');
		await page.goto(urlWithWordPress65.href);
		await website.waitForNestedIframes();

		// Switching to the new app version does not trigger a page reload,
		// but it deletes all the stale assets from the server.
		server!.switchToNewVersion();

		// The non-reloaded tab should still work. The remote.html iframes
		// that are already loaded should continue to work, and the newly
		// loaded remote.html iframes should pull in the latest Playground version.
		const siteManagerHeading = website.page.locator(
			'[class*="_site-manager-site-info"]'
		);
		if (await siteManagerHeading.isHidden({ timeout: 5000 })) {
			await website.page.getByLabel('Open Site Manager').click();
		}
		await expect(siteManagerHeading).toBeVisible();

		await website.page.getByText('Add Playground').click();

		const modal = website.page.locator('.components-modal__frame');
		await modal.getByLabel('PHP version').selectOption('7.4');
		await modal.getByLabel('WordPress version').selectOption('6.5');
		await modal.getByLabel('Language').selectOption('pl_PL');
		await website.page.getByText('Create an Unsaved Playground').click();

		await website.waitForNestedIframes();

		// Confirm we're looking at the Polish site.
		expect(wordpress.locator('body')).toContainText('Edytuj witrynę');
	}
);

test('offline mode – the app should load even when the server goes offline', async ({
	website,
	wordpress,
	page,
	browserName,
}) => {
	test.skip(
		browserName === 'webkit',
		`Playwright creates ephemeral browser contexts for each test, which causes the ` +
			`test to fail in Safari. Tl;dr Safari only allows OPFS access in regular, non-incognito ` +
			`browser tabs. See https://github.com/microsoft/playwright/issues/18235`
	);
	test.skip(
		browserName === 'firefox',
		`Playground's offline mode doesn't work in Firefox yet. ` +
			`See https://github.com/WordPress/wordpress-playground/issues/1645`
	);

	server!.switchToNewVersion();

	// First page load – the service worker gets installed, the page becomes controlled. Some
	// assets are fetched before the service worker takes over and caches them.
	await page.goto(`${url}`);
	await website.waitForNestedIframes();

	await website.waitForPlaygroundShell();
	await expect(wordpress.locator('body')).toContainText(
		'My WordPress Website'
	);

	// Second page load – handled by the service worker – the fetched assets are getting cached.
	await page.reload();
	await website.waitForNestedIframes();

	// Kill the server.
	server!.kill();

	// From now on, the critical application assets should be cached.
	await page.reload();
	await website.waitForNestedIframes();

	await website.waitForPlaygroundShell();
	await expect(wordpress.locator('body')).toContainText(
		'My WordPress Website'
	);
	if (process.env.PLAYWRIGHT_WORDPRESS_FRAME === '1') {
		expect(
			await wordpress
				.locator('body')
				.evaluate(() => window.location.origin)
		).toBe(`http://wp.playground.localhost:${port}`);
	}
});

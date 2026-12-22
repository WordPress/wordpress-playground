import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
	await page.route('https://fonts.googleapis.com/**', (route) =>
		route.fulfill({ body: '', contentType: 'text/css' })
	);
});

for (const [path, repo, number] of [
	['wordpress.html?pr=16815', 'wordpress-develop', '16815'],
	[
		'wordpress.html?pr=github.com/WordPress/wordpress-develop/pull/16815/files',
		'wordpress-develop',
		'16815',
	],
	['?core-pr=16815', 'wordpress-develop', '16815'],
	['?gutenberg-pr=88721', 'gutenberg', '88721'],
	[
		'gutenberg.html?pr=https://github.com/WordPress/gutenberg/pull/88721/files',
		'gutenberg',
		'88721',
	],
]) {
	test(`${path} opens the preview found in the PR comments`, async ({
		page,
	}) => {
		const blueprint = { login: true, landingPage: '/wp-admin' };
		let lookups = 0;
		const previewUrl =
			'https://playground.wordpress.net/#' +
			encodeURIComponent(JSON.stringify(blueprint));
		await page.route('**/plugin-proxy.php?**', (route) => {
			lookups++;
			const url = new URL(route.request().url());
			expect(url.searchParams.get('preview-link')).toBe('1');
			expect(url.searchParams.get('repo')).toBe(repo);
			expect(url.searchParams.get('pr')).toBe(number);
			return route.fulfill({
				json: {
					preview_url: previewUrl,
				},
			});
		});
		await page.route('https://playground.wordpress.net/**', (route) =>
			route.fulfill({ body: 'Preview' })
		);
		await page.goto('./' + path);
		await expect(page).toHaveURL(previewUrl);
		expect(lookups).toBe(1);
		expect(
			JSON.parse(decodeURIComponent(new URL(page.url()).hash.slice(1)))
		).toEqual(blueprint);
	});
}

test('carries launch options into the pinned preview', async ({ page }) => {
	const artifactUrl =
		'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=456&pr=88721';
	const install = {
		step: 'installPlugin',
		pluginData: { resource: 'url', url: artifactUrl },
	};
	const previewUrl =
		'https://playground.wordpress.net/#' +
		encodeURIComponent(JSON.stringify({ steps: [install] }));
	await page.route('**/plugin-proxy.php?**', (route) =>
		route.fulfill({ json: { preview_url: previewUrl } })
	);
	await page.route('https://playground.wordpress.net/**', (route) =>
		route.fulfill({ body: 'Preview' })
	);
	await page.goto(
		'./gutenberg.html?' +
			new URLSearchParams({
				pr: '88721',
				language: 'es_ES',
				mode: 'seamless',
				url: '/wp-admin/edit.php',
				'import-site': 'https://example.com/site.zip',
			})
	);
	await expect(page).toHaveURL(/^https:\/\/playground\.wordpress\.net\//);
	const destination = new URL(page.url());
	expect(destination.searchParams.get('language')).toBe('es_ES');
	expect(destination.searchParams.get('mode')).toBe('seamless');
	expect(JSON.parse(decodeURIComponent(destination.hash.slice(1)))).toEqual({
		landingPage: '/wp-admin/edit.php',
		steps: [
			{
				step: 'importWordPressFiles',
				wordPressFilesZip: {
					resource: 'url',
					url: 'https://example.com/site.zip',
				},
			},
			install,
		],
	});
});

test('rejects invalid input and offers GitHub when lookup fails', async ({
	page,
}) => {
	await page.route('**/plugin-proxy.php?**', (route) =>
		route.fulfill({
			status: 400,
			json: { error: 'preview_link_not_found' },
		})
	);
	await page.goto('./wordpress.html');
	const input = page.getByRole('textbox');
	await input.fill('https://example.com/pull/123');
	await input.press('Enter');
	await expect(page.getByRole('alert')).toBeVisible();
	await input.fill('16815');
	await input.press('Enter');
	await expect(
		page.getByRole('link', { name: 'View pull request on GitHub' })
	).toHaveAttribute(
		'href',
		'https://github.com/WordPress/wordpress-develop/pull/16815'
	);
	await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
	await expect(page).toHaveURL(/core-pr=16815/);
});

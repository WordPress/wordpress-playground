import { test, expect } from '@playwright/test';

for (const [path, repo, number] of [
	['wordpress.html?pr=16815', 'wordpress-develop', '16815'],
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
		await page.route('**/plugin-proxy.php?**', (route) => {
			const url = new URL(route.request().url());
			expect(url.searchParams.get('repo')).toBe(repo);
			expect(url.searchParams.get('pr')).toBe(number);
			return route.fulfill({
				json: {
					preview_url:
						'https://playground.wordpress.net/#' +
						encodeURIComponent(JSON.stringify(blueprint)),
				},
			});
		});
		await page.route('**/website-server/#*', (route) =>
			route.fulfill({ body: 'Preview' })
		);
		// Stop app startup; this test protects discovery and navigation, not PHP boot.
		await page.route(/\/$/, (route) => route.fulfill({ body: 'Preview' }));
		await page.goto('./' + path);
		await expect(page).toHaveURL(new RegExp('#'));
		expect(
			JSON.parse(decodeURIComponent(new URL(page.url()).hash.slice(1)))
		).toEqual(blueprint);
	});
}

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
	await expect(page.locator('#destination')).toHaveAttribute(
		'href',
		'https://github.com/WordPress/wordpress-develop/pull/16815'
	);
	await expect(page.locator('#destination')).toBeVisible();
	await expect(input).toBeEnabled();
	await expect(page).toHaveURL(/wordpress.html$/);
});

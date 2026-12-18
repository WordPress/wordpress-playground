import { test, expect } from '@playwright/test';

for (const [path, destination] of [
	['wordpress.html?pr=16534', 'wordpress-develop/pull/16534'],
	[
		'gutenberg.html?pr=https://github.com/WordPress/gutenberg/pull/78937/files',
		'gutenberg/pull/78937',
	],
	[
		'wordpress.html?pr=https://example.com/pull/123',
		'wordpress-develop/pulls',
	],
	['gutenberg.html', 'gutenberg/pulls'],
]) {
	test(`Retired previewer redirects ${path} to the GitHub conversation or list`, async ({
		page,
	}) => {
		await page.route('https://github.com/**', (route) =>
			route.fulfill({ body: 'GitHub', contentType: 'text/html' })
		);
		await page.clock.install();
		await page.goto('./' + path);
		const url = 'https://github.com/WordPress/' + destination;
		await expect(page.getByRole('link')).toHaveAttribute('href', url);
		await page.clock.runFor(15000);
		await expect(page).toHaveURL(url);
	});
}

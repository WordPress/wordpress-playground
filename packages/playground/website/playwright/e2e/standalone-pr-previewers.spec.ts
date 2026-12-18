import { test, expect } from '@playwright/test';

for (const [path, destination] of [
	['wordpress.html?pr=16534', 'wordpress-develop/pull/16534'],
	[
		'gutenberg.html?pr=https://github.com/WordPress/gutenberg/pull/78937/files',
		'gutenberg/pull/78937',
	],
]) {
	test(`${path} redirects to the GitHub conversation`, async ({ page }) => {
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

test('Only a valid submission starts a redirect and cancelling clears the previous timer', async ({
	page,
}) => {
	await page.clock.install();
	await page.goto('./wordpress.html');
	const input = page.getByRole('textbox');
	await page.clock.runFor(15000);
	await input.fill('https://example.com/pull/123');
	await input.press('Enter');
	await expect(page.getByRole('alert')).toBeVisible();
	await page.clock.runFor(15000);
	await input.fill(' 16815 ');
	await input.press('Enter');
	const link = page.getByRole('link');
	await expect(link).toHaveAttribute(
		'href',
		'https://github.com/WordPress/wordpress-develop/pull/16815'
	);
	await page.getByRole('button', { name: 'Stay here' }).click();
	await page.clock.runFor(15000);
	await input.fill(
		'https://github.com/WordPress/wordpress-develop/pull/16938'
	);
	await input.press('Enter');
	await expect(link).toHaveAttribute(
		'href',
		'https://github.com/WordPress/wordpress-develop/pull/16938'
	);
});

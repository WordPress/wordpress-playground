/**
 * Regression for #4861: popups from the WordPress iframe must load responses that
 * send Cross-Origin-Opener-Policy. Uses a local COOP page, not live Stripe.
 */
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { Frame, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { wordPressOrigin } from '../../bin/wordpress-frame/origins.mjs';

test.describe('COOP popup sandbox', { tag: '@storage' }, () => {
	let coopOrigin = '';
	const coopServer = createServer((_req, res) => {
		res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
		res.setHeader('Content-Type', 'text/html; charset=utf-8');
		res.end(
			'<!doctype html><title>COOP probe</title><body>coop-popup-ok</body>'
		);
	});

	test.beforeAll(async () => {
		await new Promise<void>((resolve) =>
			coopServer.listen(0, '127.0.0.1', resolve)
		);
		const address = coopServer.address() as AddressInfo;
		coopOrigin = `http://127.0.0.1:${address.port}`;
	});

	test.afterAll(async () => {
		coopServer.closeAllConnections();
		await new Promise<void>((resolve, reject) =>
			coopServer.close((error) => (error ? reject(error) : resolve()))
		);
	});

	test('escaped popups load a same-origin COOP page opened from #wp', async ({
		page,
	}) => {
		await page.goto('/?storage=temp');
		await page.waitForFunction(() =>
			Boolean((window as any).playgroundSites)
		);
		await page.evaluate(() => (window as any).playgroundSites.isReady());
		const coopUrl = `${coopOrigin}/coop-probe`;
		await installCoopProbeLink(page, coopUrl);
		const wp = await ready(page, wordPressOrigin);

		await expect(
			page
				.frameLocator(
					'#playground-viewport:visible,.playground-viewport:visible'
				)
				.locator('#wp')
		).toHaveAttribute(
			'sandbox',
			/allow-popups-to-escape-sandbox/
		);

		// Navigate inside the scoped WordPress document. Frame.goto('/') would resolve
		// against the app baseURL and replace the site scope.
		await page.evaluate(() =>
			(window as any).playgroundSites.getClient().goTo('/')
		);
		const opened = page.context().waitForEvent('page');
		await wp.locator('#coop-link').click();
		const popup = await opened;
		await expect(popup.locator('body')).toHaveText('coop-popup-ok');
		await popup.close();
	});
});

async function installCoopProbeLink(page: Page, coopUrl: string) {
	await page.evaluate(async (url) => {
		const client = (window as any).playgroundSites.getClient();
		const php = `<?php
add_action(
	'wp_footer',
	static function () {
		echo '<p id="coop-probe"><a id="coop-link" href="${url}" target="_blank" rel="noopener noreferrer">Open COOP page</a></p>';
	}
);
`;
		await client.writeFile(
			'/internal/shared/mu-plugins/coop-popup-probe.php',
			php
		);
	}, coopUrl);
}

async function ready(page: Page, origin: string): Promise<Frame> {
	await page.waitForFunction(() => Boolean((window as any).playgroundSites));
	await page.evaluate(() => (window as any).playgroundSites.isReady());
	const iframe = page
		.frameLocator(
			'#playground-viewport:visible,.playground-viewport:visible'
		)
		.locator('#wp');
	await expect(iframe.contentFrame().locator('body')).not.toBeEmpty();
	const element = (await iframe.elementHandle())!;
	const frame = (await element.contentFrame())!;
	await element.dispose();
	await expect
		.poll(() =>
			frame.evaluate(() => ({
				origin: window.location.origin,
				pathname: window.location.pathname,
			}))
		)
		.toEqual({
			origin,
			pathname: expect.stringMatching(/^\/scope:/),
		});
	return frame;
}
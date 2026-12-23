import test from '@playwright/test';
// Importing from '@php-wasm/universal' directly causes Playwright in Node to
// fail on the 'mime-type.json' import.
// eslint-disable-next-line @nx/enforce-module-boundaries
import { LatestSupportedPHPVersion } from '../../../universal/src/lib/supported-php-versions';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { DEFAULT_OPENSSL_CONF_PATH } from '../../../universal/src/lib/openssl-config';

test.describe(`OpenSSL configuration - PHP ${LatestSupportedPHPVersion}`, () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('/');

		await page.addScriptTag({
			type: 'module',
			url: '/src/test/playwright/browser-globals.ts',
		});
	});

	test('generates RSA keys with default OpenSSL config in Web runtime', async ({
		page,
	}) => {
		const result = await page.evaluate(async (phpVersion) => {
			const php = new window.PHP(
				await window.loadWebRuntime(phpVersion as any)
			);
			try {
				const response = await php.runStream({
					code: `<?php
						$key = openssl_pkey_new(array(
							'private_key_bits' => 2048,
							'private_key_type' => OPENSSL_KEYTYPE_RSA,
						));
						$details = $key !== false ? openssl_pkey_get_details($key) : false;
						echo json_encode(array(
							'opensslConf' => getenv('OPENSSL_CONF'),
							'hasKey' => $key !== false,
							'detailsBits' => is_array($details) ? $details['bits'] : null,
							'isRsaType' => is_array($details) && $details['type'] === OPENSSL_KEYTYPE_RSA,
						));
					`,
				});
				return {
					stderr: await response.stderrText,
					parsed: JSON.parse(await response.stdoutText),
				};
			} finally {
				php.exit();
			}
		}, LatestSupportedPHPVersion);

		test.expect(result.stderr).toBe('');
		test.expect(result.parsed).toEqual({
			opensslConf: DEFAULT_OPENSSL_CONF_PATH,
			hasKey: true,
			detailsBits: 2048,
			isRsaType: true,
		});
	});
});

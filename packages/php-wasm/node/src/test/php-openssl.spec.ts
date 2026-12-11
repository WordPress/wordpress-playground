import {
	DEFAULT_OPENSSL_CONF_CONTENT,
	DEFAULT_OPENSSL_CONF_PATH,
	LatestSupportedPHPVersion,
	PHP,
} from '@php-wasm/universal';
import { phpVar } from '@php-wasm/util';
import { loadNodeRuntime } from '../lib';

describe('PHP OpenSSL configuration', () => {
	it.each([LatestSupportedPHPVersion, '7.4'] as const)(
		'generates RSA keys and signs data on PHP %s without explicit config',
		async (phpVersion) => {
			const php = new PHP(await loadNodeRuntime(phpVersion));
			try {
				const response = await php.runStream({
					code: `<?php
						$key = openssl_pkey_new(array(
							'private_key_bits' => 2048,
							'private_key_type' => OPENSSL_KEYTYPE_RSA,
						));
						$pem = '';
						$exported = $key !== false ? openssl_pkey_export($key, $pem) : false;
						$details = $key !== false ? openssl_pkey_get_details($key) : false;
						$signature = '';
						$signed = $key !== false ? openssl_sign('playground', $signature, $key, OPENSSL_ALGO_SHA256) : false;
						$verified = ($signed && is_array($details))
							? openssl_verify('playground', $signature, $details['key'], OPENSSL_ALGO_SHA256)
							: -1;
						$errors = array();
						while ($err = openssl_error_string()) {
							$errors[] = $err;
						}
						echo json_encode(array(
							'hasKey' => $key !== false,
							'exported' => $exported,
							'hasPemHeader' => strpos($pem, 'BEGIN') !== false,
							'detailsBits' => is_array($details) ? $details['bits'] : null,
							'isRsaType' => is_array($details) && $details['type'] === OPENSSL_KEYTYPE_RSA,
							'hasPublicKey' => is_array($details) && isset($details['key']) && strpos($details['key'], 'BEGIN PUBLIC KEY') !== false,
							'verified' => $verified,
							'opensslConf' => getenv('OPENSSL_CONF'),
							'errors' => $errors,
						));
					`,
				});

				expect(await response.stderrText).toBe('');
				const parsed = JSON.parse(await response.stdoutText);
				expect(parsed).toMatchObject({
					hasKey: true,
					exported: true,
					hasPemHeader: true,
					detailsBits: 2048,
					isRsaType: true,
					hasPublicKey: true,
					verified: 1,
					opensslConf: DEFAULT_OPENSSL_CONF_PATH,
				});
				expect(
					parsed.errors.filter((error: string) =>
						/configuration file|BIO_new_file|def_load/i.test(error)
					)
				).toEqual([]);
			} finally {
				php.exit();
			}
		}
	);

	it('generates a CSR and self-signed certificate with default OpenSSL config', async () => {
		const php = new PHP(await loadNodeRuntime(LatestSupportedPHPVersion));
		try {
			const response = await php.runStream({
				code: `<?php
					$key = openssl_pkey_new(array(
						'private_key_bits' => 2048,
						'private_key_type' => OPENSSL_KEYTYPE_RSA,
					));
					$csr = openssl_csr_new(array('commonName' => 'playground.test'), $key);
					$cert = $csr !== false ? openssl_csr_sign($csr, null, $key, 1) : false;
					$certPem = '';
					$exported = $cert !== false ? openssl_x509_export($cert, $certPem) : false;
					echo json_encode(array(
						'hasCsr' => $csr !== false,
						'hasCert' => $cert !== false,
						'exported' => $exported,
						'hasCertHeader' => strpos($certPem, 'BEGIN CERTIFICATE') !== false,
					));
				`,
			});

			expect(await response.stderrText).toBe('');
			expect(JSON.parse(await response.stdoutText)).toEqual({
				hasCsr: true,
				hasCert: true,
				exported: true,
				hasCertHeader: true,
			});
		} finally {
			php.exit();
		}
	});

	it('preserves default OpenSSL configuration after runtime rotation', async () => {
		const recreateRuntime = vitest.fn(() =>
			loadNodeRuntime(LatestSupportedPHPVersion)
		);
		const php = new PHP(await loadNodeRuntime(LatestSupportedPHPVersion));
		php.enableRuntimeRotation({
			recreateRuntime,
			maxRequests: 1,
		});
		try {
			// First request triggers rotation when maxRequests is reached.
			const first = await php.runStream({ code: '<?php echo "ok";' });
			expect(await first.stdoutText).toBe('ok');

			const rotated = await php.runStream({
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

			expect(recreateRuntime).toHaveBeenCalledTimes(1);
			expect(await rotated.stderrText).toBe('');
			expect(JSON.parse(await rotated.stdoutText)).toEqual({
				opensslConf: DEFAULT_OPENSSL_CONF_PATH,
				hasKey: true,
				detailsBits: 2048,
				isRsaType: true,
			});
		} finally {
			php.exit();
		}
	});

	it('preserves caller-provided OPENSSL_CONF env and array preRun overrides', async () => {
		const customConfigPath = '/tmp/custom-openssl.cnf';
		const customConfigContent =
			'# custom openssl config\n' + DEFAULT_OPENSSL_CONF_CONTENT;

		const php = new PHP(
			await loadNodeRuntime(LatestSupportedPHPVersion, {
				emscriptenOptions: {
					ENV: {
						OPENSSL_CONF: customConfigPath,
					},
					preRun: [
						(module) => {
							module.FS.writeFile(
								customConfigPath,
								customConfigContent
							);
							module.FS.writeFile(
								DEFAULT_OPENSSL_CONF_PATH,
								'# overwritten by caller preRun\n'
							);
						},
					],
				},
			})
		);
		try {
			const response = await php.runStream({
				code: `<?php
					$key = openssl_pkey_new(array(
						'private_key_bits' => 2048,
						'private_key_type' => OPENSSL_KEYTYPE_RSA,
					));
					echo json_encode(array(
						'opensslConf' => getenv('OPENSSL_CONF'),
						'defaultFile' => file_get_contents(${phpVar(DEFAULT_OPENSSL_CONF_PATH)}),
						'hasKey' => $key !== false,
					));
				`,
			});

			expect(await response.stderrText).toBe('');
			expect(JSON.parse(await response.stdoutText)).toEqual({
				opensslConf: customConfigPath,
				defaultFile: '# overwritten by caller preRun\n',
				hasKey: true,
			});
		} finally {
			php.exit();
		}
	});

	it('supports function-form preRun hooks overriding default OpenSSL config', async () => {
		const customConfigContent =
			'# function-form preRun override\n' + DEFAULT_OPENSSL_CONF_CONTENT;

		const php = new PHP(
			await loadNodeRuntime(LatestSupportedPHPVersion, {
				emscriptenOptions: {
					preRun: (module) => {
						module.FS.writeFile(
							DEFAULT_OPENSSL_CONF_PATH,
							customConfigContent
						);
					},
				},
			})
		);
		try {
			const response = await php.runStream({
				code: `<?php
					$key = openssl_pkey_new(array(
						'private_key_bits' => 2048,
						'private_key_type' => OPENSSL_KEYTYPE_RSA,
					));
					echo json_encode(array(
						'opensslConf' => getenv('OPENSSL_CONF'),
						'defaultFile' => file_get_contents(${phpVar(DEFAULT_OPENSSL_CONF_PATH)}),
						'hasKey' => $key !== false,
					));
				`,
			});

			expect(await response.stderrText).toBe('');
			expect(JSON.parse(await response.stdoutText)).toEqual({
				opensslConf: DEFAULT_OPENSSL_CONF_PATH,
				defaultFile: customConfigContent,
				hasKey: true,
			});
		} finally {
			php.exit();
		}
	});

	it('allows explicit empty OPENSSL_CONF to opt out of default config', async () => {
		const php = new PHP(
			await loadNodeRuntime(LatestSupportedPHPVersion, {
				emscriptenOptions: {
					ENV: {
						OPENSSL_CONF: '',
					},
				},
			})
		);
		try {
			const response = await php.runStream({
				code: `<?php
					$key = openssl_pkey_new(array(
						'private_key_bits' => 2048,
						'private_key_type' => OPENSSL_KEYTYPE_RSA,
					));
					echo json_encode(array(
						'opensslConf' => getenv('OPENSSL_CONF'),
						'hasKey' => $key !== false,
					));
				`,
			});

			expect(await response.stderrText).toBe('');
			expect(JSON.parse(await response.stdoutText)).toEqual({
				opensslConf: '',
				hasKey: false,
			});
		} finally {
			php.exit();
		}
	});
});

import { dirname } from '@php-wasm/util';
import type { EmscriptenPreRunHook } from './load-php-runtime';

/**
 * Default OpenSSL configuration path seeded in MEMFS before PHP starts.
 *
 * Uses a Playground-owned MEMFS directory instead of OpenSSL's compiled
 * default (`/root/install/ssl/openssl.cnf`) so host root mounts such as
 * `useHostFilesystem()` on Linux cannot shadow it with `/root`, and so
 * explicit `ENV: { OPENSSL_CONF: '' }` cleanly opts out of the default config.
 */
export const DEFAULT_OPENSSL_CONF_PATH = '/php-wasm/openssl.cnf';

/**
 * Minimal OpenSSL configuration for PHP-WASM's compiled OpenSSL 1.1.x builds.
 *
 * PHP-WASM exposes the OpenSSL extension without populating OpenSSL's compiled
 * configuration tree, causing `openssl_pkey_new()` and CSR generation to fail
 * unless a readable `openssl.cnf` is present before module initialization.
 */
export const DEFAULT_OPENSSL_CONF_CONTENT = [
	'[req]',
	'default_bits = 2048',
	'distinguished_name = req_distinguished_name',
	'',
	'[req_distinguished_name]',
	'',
].join('\n');

/**
 * Returns an Emscripten preRun callback that writes
 * {@link DEFAULT_OPENSSL_CONF_CONTENT} to {@link DEFAULT_OPENSSL_CONF_PATH}
 * when no config file is already present.
 */
export function createOpenSslConfigPreRunStep(): EmscriptenPreRunHook {
	return (module) => {
		if (module.FS.analyzePath(DEFAULT_OPENSSL_CONF_PATH).exists) {
			return;
		}
		module.FS.mkdirTree(dirname(DEFAULT_OPENSSL_CONF_PATH));
		module.FS.writeFile(
			DEFAULT_OPENSSL_CONF_PATH,
			DEFAULT_OPENSSL_CONF_CONTENT
		);
	};
}

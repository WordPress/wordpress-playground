/**
 * @typedef {Object} PhpVersion
 * @property {string} version
 * @property {string} loaderFilename
 * @property {string} wasmFilename
 * @property {string} lastRelease
 */

export const lastRefreshed = '2026-11-25T17:04:32.942Z';

/**
 * @type {PhpVersion[]}
 * @see https://www.php.net/releases/index.php
 */
export const phpVersions = [
	{
		version: '8.6',
		loaderFilename: 'php_8_6.js',
		wasmFilename: 'php_8_6.wasm',
		lastRelease: '8.6.0',
	},
	{
		version: '8.5',
		loaderFilename: 'php_8_5.js',
		wasmFilename: 'php_8_5.wasm',
		lastRelease: '8.5.13',
	},
	{
		version: '8.4',
		loaderFilename: 'php_8_4.js',
		wasmFilename: 'php_8_4.wasm',
		lastRelease: '8.4.28',
	},
	{
		version: '8.3',
		loaderFilename: 'php_8_3.js',
		wasmFilename: 'php_8_3.wasm',
		lastRelease: '8.3.37',
	},
	{
		version: '8.2',
		loaderFilename: 'php_8_2.js',
		wasmFilename: 'php_8_2.wasm',
		lastRelease: '8.2.36',
	},
	{
		version: '8.1',
		loaderFilename: 'php_8_1.js',
		wasmFilename: 'php_8_1.wasm',
		lastRelease: '8.1.34',
	},
	{
		version: '8.0',
		loaderFilename: 'php_8_0.js',
		wasmFilename: 'php_8_0.wasm',
		lastRelease: '8.0.30',
	},
	{
		version: '7.4',
		loaderFilename: 'php_7_4.js',
		wasmFilename: 'php_7_4.wasm',
		lastRelease: '7.4.33',
	},
	{
		version: '5.2',
		loaderFilename: 'php_5_2.js',
		wasmFilename: 'php_5_2.wasm',
		lastRelease: '5.2.17',
	},
];

import { phpVar } from '@php-wasm/util';
import type { StepHandler } from '.';
import { defineWpConfigConsts } from './define-wp-config-consts';
import { setSiteOptions } from './site-data';
import { assertWpCli, wpCLI } from './wp-cli';

/**
 * @inheritDoc enableMultisite
 * @hasRunnableExample
 * @example
 *
 * <code>
 * {
 * 		"step": "enableMultisite"
 * }
 * </code>
 */
export interface EnableMultisiteStep {
	step: 'enableMultisite';
	/** wp-cli.phar path */
	wpCliPath?: string;
}

/**
 * Defines the [Multisite](https://developer.wordpress.org/advanced-administration/multisite/create-network/) constants in a `wp-config.php` file.
 *
 * This step can be called multiple times, and the constants will be merged.
 *
 * @param playground The playground client.
 * @param enableMultisite
 */
export const enableMultisite: StepHandler<EnableMultisiteStep> = async (
	playground,
	{ wpCliPath }
) => {
	await assertWpCli(playground, wpCliPath);

	await defineWpConfigConsts(playground, {
		consts: {
			WP_ALLOW_MULTISITE: 1,
		},
	});

	const url = new URL(await playground.absoluteUrl);
	// WordPress Multisite only sees the host that Playground passes to PHP.
	// Loopback ports belong to the local dev server and never reach PHP, so
	// they are safe to ignore. Public custom ports are not supported by
	// WordPress Multisite and must still be rejected.
	const isLoopback =
		url.hostname === 'localhost' ||
		url.hostname === '127.0.0.1' ||
		url.hostname === '[::1]';
	if (url.port !== '' && !isLoopback) {
		throw new Error(
			`The current host is ${url.host}, but WordPress multisites do not support custom ports.`
		);
	}
	const sitePath = url.pathname.replace(/\/$/, '') + '/';
	const siteUrl = `${url.protocol}//${url.hostname}${sitePath}`;
	await defineWpConfigConsts(playground, {
		consts: {
			WP_HOME: siteUrl,
			WP_SITEURL: siteUrl,
		},
	});
	await setSiteOptions(playground, {
		options: {
			siteurl: siteUrl,
			home: siteUrl,
		},
	});

	// Set $_SERVER['HTTP_HOST'] in wp-config.php for multisite support.
	// https://make.wordpress.org/cli/handbook/guides/common-issues/#php-notice-undefined-index-on-_server-superglobal
	const docRoot = await playground.documentRoot;
	const wpConfigPath = `${docRoot}/wp-config.php`;
	const wpConfig = await playground.readFileAsText(wpConfigPath);
	let newWpConfig = wpConfig;
	if (!wpConfig.includes("$_SERVER['HTTP_HOST']")) {
		newWpConfig = wpConfig.replace(
			/^<\?php\s*/i,
			`<?php\n$_SERVER['HTTP_HOST'] = ${phpVar(url.hostname)};\n`
		);
	}
	await playground.writeFile(wpConfigPath, newWpConfig);

	await wpCLI(playground, {
		command: `wp core multisite-convert --base="${sitePath}" --url="${siteUrl}"`,
	});
};

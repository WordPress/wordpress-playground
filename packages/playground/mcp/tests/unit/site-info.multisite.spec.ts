import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import { RecommendedPHPVersion } from '@wp-playground/common';
import {
	getSqliteDriverModule,
	getWordPressModule,
} from '@wp-playground/wordpress-builds';
import { bootWordPressAndRequestHandler } from '@wp-playground/wordpress';
import { loadNodeRuntime } from '@php-wasm/node';
import { enableMultisite, login } from '@wp-playground/blueprints';
import { toolExecutors } from '../../src/tools/tool-executors';
import type { ToolClient } from '../../src/tools/tool-executors';

describe('playground_get_site_info', () => {
	it('reads runtime versions and site URL on a scoped multisite with auto-login enabled', async () => {
		const absoluteUrl = 'http://playground-domain/scope:987987/';
		const handler = await bootWordPressAndRequestHandler({
			createPhpRuntime: async () =>
				await loadNodeRuntime(RecommendedPHPVersion),
			siteUrl: absoluteUrl,
			sapiName: 'cli',
			wordPressZip: await getWordPressModule(),
			sqliteIntegrationPluginZip: await getSqliteDriverModule(),
			createFiles: {
				'/tmp/wp-cli.phar': readFileSync(
					join(
						__dirname,
						'../../../blueprints/src/tests/fixtures/wp-cli.phar'
					)
				),
			},
		});
		const php = await handler.getPrimaryPhp();
		await enableMultisite(php, {});
		await login(php, {});

		const client = {
			async getCurrentURL() {
				return '/wp-admin/network/';
			},
			async run(options: { code: string }) {
				const response = await php.run({ code: options.code });
				return {
					text: response.text,
					errors: response.errors,
					exitCode: response.exitCode,
				};
			},
		} as unknown as ToolClient;

		const info = await toolExecutors['playground_get_site_info'](
			client,
			{}
		);

		expect(info).toMatchObject({
			url: '/wp-admin/network/',
			documentRoot: '/wordpress/',
			siteUrl: 'http://playground-domain/scope:987987',
			wpVersion: expect.stringMatching(/^\d+\.\d+/),
			phpVersion: expect.stringMatching(/^\d+\.\d+/),
		});

		// Repeated metadata probes must remain side-effect free.
		await expect(
			toolExecutors['playground_get_site_info'](client, {})
		).resolves.toEqual(info);
	}, 60_000);
});

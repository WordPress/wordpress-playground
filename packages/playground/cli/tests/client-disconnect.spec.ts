import { describe, expect, test, vi } from 'vitest';
import { runCLI } from '../src/run-cli';

describe('client disconnects', () => {
	test.each([
		{ phase: 'before the headers', headersSent: false },
		{
			phase: 'before the headers with the internal cookie store',
			headersSent: false,
			internalCookieStore: true,
		},
		{ phase: 'while the body streams', headersSent: true },
	])(
		'should abort PHP when the client disconnects $phase',
		async ({ headersSent, internalCookieStore }) => {
			await using cliServer = await runCLI({
				command: 'server',
				// One worker serves PHP while the other reads the start marker.
				workers: 2,
				internalCookieStore,
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			await cliServer.playground.writeFile(
				'/wordpress/disconnect.php',
				`<?php
					register_shutdown_function(function () {
						file_put_contents(
							__DIR__ . '/disconnect.json',
							json_encode([
								'aborted' => connection_aborted(),
								'finished' => defined('FINISHED'),
							])
						);
					});
					file_put_contents(__DIR__ . '/started', 'yes');
					${headersSent ? '' : 'sleep(1);'}
					for ($i = 0; $i < 50; $i++) {
						echo 'x';
						flush();
						${headersSent ? 'usleep(50000);' : ''}
					}
					define('FINISHED', true);
				`
			);

			const controller = new AbortController();
			const response = fetch(
				new URL('/disconnect.php', cliServer.serverUrl),
				{ signal: controller.signal }
			);
			if (headersSent) {
				await response;
			} else {
				response.catch(() => {});
				await vi.waitUntil(
					() => cliServer.playground.fileExists('/wordpress/started'),
					{ timeout: 10_000 }
				);
			}
			controller.abort();

			await vi.waitUntil(
				() =>
					cliServer.playground.fileExists(
						'/wordpress/disconnect.json'
					),
				{ timeout: 10_000 }
			);
			expect(
				JSON.parse(
					await cliServer.playground.readFileAsText(
						'/wordpress/disconnect.json'
					)
				)
			).toEqual({ aborted: 1, finished: false });
		},
		60_000
	);
});

import { test, expect } from '../playground-fixtures';

test('aborts the PHP request when the browser cancels it', async ({
	website,
	wordpress,
}) => {
	const blueprint = {
		steps: [
			{
				step: 'writeFile',
				path: '/wordpress/disconnect.php',
				data: `<?php
					register_shutdown_function(function () {
						file_put_contents(
							__DIR__ . '/disconnect.json',
							json_encode([
								'aborted' => connection_aborted(),
								'finished' => defined('FINISHED'),
							])
						);
					});
					for ($i = 0; $i < 100; $i++) {
						echo str_repeat('x', 1024);
						flush();
						usleep(50000);
					}
					define('FINISHED', true);
				`,
			},
		],
	};
	await website.goto(`./#${JSON.stringify(blueprint)}`);

	await wordpress.locator('body').evaluate(async () => {
		const scopeUrl = document.URL.match(/^.*?\/scope:[^/]+\//)![0];
		const controller = new AbortController();
		const response = await fetch(new URL('disconnect.php', scopeUrl), {
			signal: controller.signal,
		});
		await response.body!.getReader().read();
		controller.abort();
	});

	await expect
		.poll(
			() =>
				website.page.evaluate(async () => {
					const playground = (window as any).playground;
					const path = '/wordpress/disconnect.json';
					return (await playground.fileExists(path))
						? JSON.parse(await playground.readFileAsText(path))
						: null;
				}),
			{ timeout: 30_000 }
		)
		.toEqual({ aborted: 1, finished: false });
});

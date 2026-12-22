import test from '@playwright/test';

test('web PHP distinguishes a shell command from a literal program name', async ({
	page,
}) => {
	await page.goto('/');
	await page.addScriptTag({
		type: 'module',
		url: '/src/test/playwright/browser-globals.ts',
	});
	const calls = await page.evaluate(async () => {
		const php = new window.PHP(await window.loadWebRuntime('8.4'));
		try {
			await window.setPhpIniEntries(php, { disable_functions: '' });
			const calls: { argv: string[]; shell?: boolean }[] = [];
			await php.setSpawnHandler(
				window.createSpawnHandler(async (argv, processApi, options) => {
					calls.push({ argv, shell: options.shell });
					await Promise.resolve();
					processApi.exit(0);
				})
			);
			await php.run({
				code: `<?php
					proc_close(proc_open(['my tool'], [], $pipes));
					proc_close(proc_open('my tool', [], $pipes));
				`,
			});
			return calls;
		} finally {
			php.exit();
		}
	});
	test.expect(calls).toEqual([
		{ argv: ['my tool'], shell: false },
		{ argv: ['my', 'tool'], shell: true },
	]);
});

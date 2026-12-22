// eslint-disable-next-line @nx/enforce-module-boundaries -- ignore test-related interdependencies so we can test.
import { PHP, PHPRequestHandler, PHPWorker } from '@php-wasm/universal';
import { loadNodeRuntime, type PHPExtension } from '..';
import { RecommendedPHPVersion } from '@wp-playground/common';
import { jspi } from 'wasm-feature-detect';

const isJspiAvailable = await jspi();
const workerLifecycleExtensionNames = [
	'xdebug',
	'intl',
	...(isJspiAvailable ? ['redis', 'memcached'] : []),
];
const workerLifecycleLoaderOptions = {
	extensions: [
		'xdebug',
		'intl',
		...(isJspiAvailable ? (['redis', 'memcached'] as const) : []),
	] satisfies PHPExtension[],
};

describe('PHP Worker', () => {
	let handler: PHPRequestHandler;
	let worker: PHPWorker;
	beforeEach(async () => {
		({ handler, worker } = await createWorker());
	});

	afterEach(async () => {
		await handler[Symbol.asyncDispose]();
		await worker[Symbol.asyncDispose]();
	});

	it('chdir() should change cwd for the worker', async () => {
		worker.chdir('/tmp');
		expect(worker.cwd()).toBe('/tmp');
	});

	it('chdir() should change cwd for the PHP instances', async () => {
		worker.chdir('/tmp');

		/**
		 * Block the primary PHP instance to ensure run()
		 * creates a fresh PHP instance.
		 */
		const { reap } = await handler.instanceManager.acquirePHPInstance();
		try {
			const response = await worker.run({
				code: `<?php echo getcwd();`,
			});
			expect(response.text).toBe('/tmp');
		} finally {
			reap();
		}
	});

	it('addEventListener() should add a listener for all PHP instances spawned by the worker', async () => {
		const received: any[] = [];
		worker.addEventListener('request.end', (event) => {
			received.push(event);
		});
		await worker.run({
			code: `<?php echo getcwd();`,
		});
		expect(received).toHaveLength(1);
	});

	it.each([true, false])(
		'aborts a streamed request when opt-in stdout is cancelled (usePrimaryPhp: %s)',
		async (usePrimaryPhp) => {
			const response = await worker.runStream(
				{
					code: `<?php
						register_shutdown_function(function () {
							file_put_contents('php://stderr', connection_aborted());
						});
						echo 'first output';
						flush();
						usleep(100000);
						echo str_repeat('x', 100000);
					`,
					usePrimaryPhp,
				},
				{ abortOnDisconnect: true }
			);

			const reader = response.stdout.getReader();
			await reader.read();
			await reader.cancel();

			expect(await response.stderrText).toBe('1');
			await expect(response.exitCode).resolves.toBe(0);
		}
	);

	it.each([undefined, true])(
		'handles cancellation of PHP CLI stdout (abortOnDisconnect: %s)',
		async (abortOnDisconnect) => {
			let resume!: (value: string) => void;
			const canWrite = new Promise<string>((resolve) => {
				resume = resolve;
			});
			const removeListener = worker.onMessage(() => canWrite);
			const response = await worker.cli(
				[
					'php',
					'-r',
					`
					register_shutdown_function(function () {
						fwrite(STDERR, 'aborted: ' . connection_aborted());
					});
					echo 'first output';
					flush();
					post_message_to_js('wait for stdout cancellation');
					echo str_repeat('x', 100000);
					fwrite(STDERR, 'finished; ');
					`,
				],
				{ abortOnDisconnect }
			);

			const reader = response.stdout.getReader();
			try {
				const first = await reader.read();
				expect(new TextDecoder().decode(first.value)).toBe(
					'first output'
				);
				await reader.cancel();
			} finally {
				resume('continue');
				await removeListener();
			}

			expect(await response.stderrText).toBe(
				abortOnDisconnect ? 'aborted: 1' : 'finished; aborted: 0'
			);
			await expect(response.exitCode).resolves.toBe(
				abortOnDisconnect ? 255 : 0
			);
		}
	);

	it('loads configured extensions in every PHP instance acquired by the worker', async () => {
		await worker[Symbol.asyncDispose]();
		await handler[Symbol.asyncDispose]();
		({ handler, worker } = await createWorker(
			workerLifecycleLoaderOptions
		));

		const acquired = [];
		try {
			acquired.push(await handler.instanceManager.acquirePHPInstance());
			acquired.push(await handler.instanceManager.acquirePHPInstance());

			const heldResults = await Promise.all(
				acquired.map(({ php }) =>
					php.run({
						code: extensionCheckCode(workerLifecycleExtensionNames),
					})
				)
			);

			expect(heldResults.map(({ text }) => text)).toEqual([
				expectedExtensionCheckOutput(workerLifecycleExtensionNames),
				expectedExtensionCheckOutput(workerLifecycleExtensionNames),
			]);

			const workerResult = await worker.run({
				code: extensionCheckCode(workerLifecycleExtensionNames),
			});
			expect(workerResult.text).toBe(
				expectedExtensionCheckOutput(workerLifecycleExtensionNames)
			);
		} finally {
			for (const acquiredPhp of acquired) {
				acquiredPhp.reap();
			}
		}
	});
});

async function createWorker(
	loaderOptions: Parameters<typeof loadNodeRuntime>[1] = {}
) {
	const handler = new PHPRequestHandler({
		documentRoot: '/wordpress',
		absoluteUrl: 'http://127.0.0.1:2398',
		phpFactory: async () =>
			new PHP(
				await loadNodeRuntime(RecommendedPHPVersion, loaderOptions)
			),
		maxPhpInstances: 3,
	});
	const worker = new PHPWorker(handler);
	await worker.setPrimaryPHP(await handler.getPrimaryPhp());
	return { handler, worker };
}

function extensionCheckCode(extensionNames: string[]) {
	return `<?php
		$extensions = ${phpArrayLiteral(extensionNames)};
		foreach ($extensions as $extension) {
			echo $extension . ':' . (extension_loaded($extension) ? 'loaded' : 'missing') . "\\n";
		}
	`;
}

function expectedExtensionCheckOutput(extensionNames: string[]) {
	return extensionNames
		.map((extensionName) => `${extensionName}:loaded\n`)
		.join('');
}

function phpArrayLiteral(values: string[]) {
	return `array(${values
		.map((value) => `'${value.replaceAll("'", "\\'")}'`)
		.join(', ')})`;
}

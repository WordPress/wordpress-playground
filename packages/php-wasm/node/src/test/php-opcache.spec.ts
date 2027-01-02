import {
	__private__dont__use,
	LatestSupportedPHPVersion,
	PHP,
	SupportedPHPVersions,
} from '@php-wasm/universal';
import type { SupportedPHPVersion } from '@php-wasm/universal';
import { loadNodeRuntime } from '../lib';

/**
 * OPcache skips scripts changed in the last two seconds, so test scripts get
 * a modification time in the past.
 */
const SCRIPT_TIME = 1700000000;

describe('PHP OPcache', () => {
	let php: PHP;

	beforeEach(async () => {
		php = new PHP(await loadNodeRuntime(LatestSupportedPHPVersion));
	});

	it('should be loaded', async () => {
		const response = await php.runStream({
			code: '<?php echo json_encode(get_loaded_extensions());',
		});

		const loadedExtensions = JSON.parse(await response.stdoutText);
		expect(loadedExtensions).toContain('Zend OPcache');
	});

	it('is enabled in CLI', async () => {
		const response = await php.runStream({
			code: '<?php phpinfo();',
		});

		expect(await response.stdoutText).toContain(
			'<td class="e">Opcode Caching </td><td class="v">Up and Running </td>'
		);
	});

	it('keeps constant attributes in cached scripts', async () => {
		php.writeFile(
			'/foo.php',
			"<?php #[Deprecated(message: 'bar')] const FOO = 4;"
		);
		await php.run({ code: "<?php touch('/foo.php', time() - 60);" });

		const code = `<?php
			require '/foo.php';
			$attribute = (new ReflectionConstant('FOO'))->getAttributes()[0];
			echo json_encode($attribute->getArguments());`;
		const compiled = await php.run({ code });
		const cached = await php.run({ code });

		expect(compiled.text).toBe('{"message":"bar"}');
		expect(cached.text).toBe('{"message":"bar"}');
	});
});

describe.each(SupportedPHPVersions)('PHP %s OPcache', (phpVersion) => {
	it.each(['jspi', 'asyncify'] as const)(
		'caches and revalidates scripts in shared memory with %s and a read-only /tmp',
		async (asyncMode) => {
			using php = new PHP(await loadRuntime(phpVersion, asyncMode));
			await php.setSapiName('cli');
			php.chmod('/tmp', 0o555);
			expect(() => php.writeFile('/tmp/file', '')).toThrow();
			await writeScript(php, '/cached.php', '<?php return 1;');
			const code = `<?php
				$value = require '/cached.php';
				$status = opcache_get_status(false);
				echo json_encode([
					'enabled' => $status['opcache_enabled'],
					'file_cache' => ini_get('opcache.file_cache'),
					'cached' => opcache_is_script_cached('/cached.php'),
					'hit' => $status['opcache_statistics']['hits'] > 0,
					'value' => $value,
				]);`;

			await php.run({ code });
			const cached = await php.run({ code });

			expect(php[__private__dont__use].phpWasmAsyncMode).toBe(asyncMode);
			expect(cached.json).toEqual({
				enabled: true,
				file_cache: '',
				cached: true,
				hit: true,
				value: 1,
			});

			await writeScript(php, '/cached.php', '<?php return 2;', 60);
			const changed = await php.run({ code });
			expect(changed.json.value).toBe(2);
		}
	);
});

/** The JSPI test target enables JSPI. Hide it when loading the Asyncify build. */
async function loadRuntime(
	phpVersion: SupportedPHPVersion,
	asyncMode: 'jspi' | 'asyncify'
) {
	if (asyncMode === 'jspi') {
		return await loadNodeRuntime(phpVersion);
	}
	const suspending = Object.getOwnPropertyDescriptor(
		WebAssembly,
		'Suspending'
	);
	delete (WebAssembly as { Suspending?: unknown }).Suspending;
	try {
		return await loadNodeRuntime(phpVersion);
	} finally {
		if (suspending) {
			Object.defineProperty(WebAssembly, 'Suspending', suspending);
		}
	}
}

/**
 * Writes a script with a fixed modification time. Pass `secondsLater` to
 * change the time too.
 */
async function writeScript(
	php: PHP,
	scriptPath: string,
	code: string,
	secondsLater = 0
) {
	php.writeFile(scriptPath, code);
	await php.run({
		code: `<?php touch('${scriptPath}', ${SCRIPT_TIME + secondsLater});`,
	});
}

import fs from 'fs';
import os from 'os';
import path from 'path';
import {
	LatestSupportedPHPVersion,
	PHP,
	proxyFileSystem,
} from '@php-wasm/universal';
import { loadNodeRuntime } from '../lib';

const ini = '/internal/shared/php.ini';
const extensions = '/internal/shared/extensions';

const changes = {
	'append to php.ini': `file_put_contents('${ini}', "\\nmemory_limit=123M\\n", FILE_APPEND)`,
	'write php.ini through a symlink': `file_put_contents('/tmp/bar/php.ini', 'memory_limit=123M')`,
	'chmod php.ini': `chmod('${ini}', 0)`,
	'unlink php.ini': `unlink('${ini}')`,
	'rename php.ini': `rename('${ini}', '/tmp/baz.ini')`,
	'rename a file over php.ini': `rename('/tmp/foo.ini', '${ini}')`,
	'rename the parent directory': `rename('/internal/shared', '/internal/qux')`,
	'chmod the parent directory': `chmod('/internal/shared', 0)`,
	'append to an extension file': `file_put_contents('${extensions}/intl.ini', "\\nmemory_limit=123M\\n", FILE_APPEND)`,
	'create an extension file': `file_put_contents('${extensions}/foo.ini', 'memory_limit=123M')`,
	'symlink an extension file': `symlink('/tmp/foo.ini', '${extensions}/quux.ini')`,
};

const attempt = (change: string) => `<?php
	file_put_contents('/tmp/foo.ini', 'memory_limit=123M');
	symlink('/internal/shared', '/tmp/bar');
	var_export((bool) @${change});
`;

const configuration = (php: PHP) => [
	php.readFileAsText(ini),
	php.readFileAsText(`${extensions}/intl.ini`),
	php.listFiles(extensions),
];

describe.each([true, false])(
	'PHP configuration guard – withNativeInternalDir: %s',
	(withNativeInternalDir) => {
		let nativeInternalDirPath: string;
		let createRuntime: () => Promise<number>;

		beforeEach(() => {
			nativeInternalDirPath = fs.mkdtempSync(
				path.join(os.tmpdir(), 'native-internal-')
			);
			createRuntime = () =>
				loadNodeRuntime(LatestSupportedPHPVersion, {
					emscriptenOptions: {
						nativeInternalDirPath: withNativeInternalDir
							? nativeInternalDirPath
							: undefined,
					},
					extensions: ['intl'],
				});
		});
		afterEach(() => {
			fs.rmSync(nativeInternalDirPath, { recursive: true });
		});

		it.each(Object.entries(changes))(
			'Should refuse PHP code that tries to %s',
			async (_, change) => {
				const php = new PHP(await createRuntime());
				const before = configuration(php);

				const result = await php.run({ code: attempt(change) });

				expect(result.text).toBe('false');
				expect(configuration(php)).toEqual(before);
				php.exit();
			},
			30_000
		);

		it('Should let the host change the configuration files', async () => {
			const php = new PHP(await createRuntime());
			await php.run({ code: `` });

			php.mv(ini, '/tmp/foo.ini');
			php.cp('/tmp/foo.ini', ini);
			php.unlink('/tmp/foo.ini');
			php.mkdir(`${extensions}/bar`);
			php.rmdir(`${extensions}/bar`);
			php.writeFile(`${extensions}/baz.ini`, 'max_execution_time=12');
			php.unlink(`${extensions}/baz.ini`);

			expect(php.fileExists(ini)).toBe(true);
			expect(php.fileExists(`${extensions}/baz.ini`)).toBe(false);
			php.exit();
		}, 30_000);

		it('Should keep the host settings after runtime rotation', async () => {
			const php = new PHP(await createRuntime());
			php.enableRuntimeRotation({
				recreateRuntime: createRuntime,
				maxRequests: 1,
			});

			await php.run({ code: `` });
			php.writeFile(ini, 'memory_limit=256M\nmax_execution_time=12\n');
			await php.run({ code: attempt(changes['append to php.ini']) });
			const result = await php.run({
				code: `<?php echo ini_get('memory_limit') . ' ' . ini_get('max_execution_time') . ' ' . var_export(extension_loaded('intl'), true);`,
			});

			expect(result.text).toBe('256M 12 true');
			php.exit();
		}, 30_000);

		it('Should refuse PHP code changes through a proxied filesystem', async () => {
			const primary = new PHP(await createRuntime());
			const secondary = new PHP(await createRuntime());
			await proxyFileSystem(primary, secondary, ['/internal/shared']);
			const before = configuration(primary);

			const result = await secondary.run({
				code: attempt(changes['append to php.ini']),
			});

			expect(result.text).toBe('false');
			expect(configuration(primary)).toEqual(before);
			secondary.exit();
			primary.exit();
		}, 30_000);
	}
);

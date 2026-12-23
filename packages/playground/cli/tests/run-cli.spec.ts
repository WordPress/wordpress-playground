import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { Worker } from 'node:worker_threads';
import type * as ChildProcess from 'child_process';
import {
	runCLI,
	parseOptionsAndRunCLI,
	internalsKeyForTesting,
	resolveWorkerCount,
} from '../src/run-cli';
import type {
	RunCLIArgs,
	RunCLIServer,
	CLIExitResult,
	CLIServerResult,
} from '../src/run-cli';
import type { MockInstance } from 'vitest';
import { vi } from 'vitest';
import { mkdir, mkdtemp, readFile, rename, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import {
	copyFileSync,
	mkdirSync,
	readdirSync,
	writeFileSync,
	symlinkSync,
	unlinkSync,
	existsSync,
	lstatSync,
	rmSync,
} from 'node:fs';
import { createHash } from 'node:crypto';
import { decodeZip } from '@php-wasm/stream-compression';
import { PHPMYADMIN_INSTALL_PATH } from '@wp-playground/tools';
import { type Log, logger } from '@php-wasm/logger';

vi.mock('child_process', async (importOriginal) => {
	const actual = await importOriginal<typeof ChildProcess>();
	return {
		...actual,
		exec: vi.fn((_command, callback) => {
			if (typeof callback === 'function') {
				callback(null as any, '' as any, '' as any);
			}
			return {} as any;
		}),
	};
});

const blueprintVersions = [
	{
		version: 1,
		expectedHomePageTitle: 'My WordPress Website',
		suiteCliArgs: {
			'experimental-trace': false,
		},
	},
];

const fullNativeBlueprintV2ModeTest =
	process.platform === 'win32' ? test.skip : test;

describe.each(blueprintVersions)(
	'run-cli with Blueprints v$version',
	({ version, suiteCliArgs, expectedHomePageTitle }) => {
		test('should set PHP version', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				php: '8.0',
				// Let's skip the cost of WordPress setup because it is
				// irrelevant for this test.
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			await cliServer.playground.writeFile(
				'/wordpress/version.php',
				'<?php echo phpversion(); ?>'
			);
			const versionUrl = new URL('/version.php', cliServer.serverUrl);
			const response = await fetch(versionUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('8.0');
		});

		test('should have Intl extension enabled by default', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				php: '8.0',
				// Let's skip the cost of WordPress setup because it is
				// irrelevant for this test.
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			await cliServer.playground.writeFile(
				'/wordpress/intl.php',
				`<?php
					var_dump(extension_loaded('intl'));
					var_dump(class_exists('Collator'));`
			);
			const versionUrl = new URL('/intl.php', cliServer.serverUrl);
			const response = await fetch(versionUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('bool(true)\nbool(true)\n');
		});

		test('should define constants via --define flags', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				php: '8.0',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
				define: {
					MY_STRING_CONSTANT: 'test_value',
				},
				'define-bool': {
					MY_BOOL_CONSTANT: true,
					MY_FALSE_CONSTANT: false,
				},
				'define-number': {
					MY_NUMBER_CONSTANT: 42,
				},
			});

			await cliServer.playground.writeFile(
				'/wordpress/constants.php',
				`<?php
					echo "STRING: " . MY_STRING_CONSTANT . "\\n";
					echo "NUMBER: " . MY_NUMBER_CONSTANT . "\\n";
					echo "BOOL: " . (MY_BOOL_CONSTANT ? 'true' : 'false') . "\\n";
					echo "FALSE: " . (MY_FALSE_CONSTANT ? 'true' : 'false') . "\\n";
					`
			);
			const constantsUrl = new URL('/constants.php', cliServer.serverUrl);
			const response = await fetch(constantsUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('STRING: test_value');
			expect(text).toContain('NUMBER: 42');
			expect(text).toContain('BOOL: true');
			expect(text).toContain('FALSE: false');
		});

		test('should use custom site-url when provided', async () => {
			const customSiteUrl = 'https://example.com';
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				'site-url': customSiteUrl,
			});
			await cliServer.playground.writeFile(
				'/wordpress/site-url.php',
				'<?php require_once "/wordpress/wp-load.php"; echo get_option("siteurl"); ?>'
			);
			const siteUrlTestUrl = new URL(
				'/site-url.php',
				cliServer.serverUrl
			);
			const response = await fetch(siteUrlTestUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain(customSiteUrl);
		});

		test('should use default site-url when not provided', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				port: 9500,
				command: 'server',
			});
			await cliServer.playground.writeFile(
				'/wordpress/site-url.php',
				'<?php require_once "/wordpress/wp-load.php"; echo get_option("siteurl"); ?>'
			);
			const siteUrlTestUrl = new URL(
				'/site-url.php',
				cliServer.serverUrl
			);
			const response = await fetch(siteUrlTestUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('http://127.0.0.1:9500');
		});

		test('should use default site-url when it is only whitespace', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				port: 9500,
				command: 'server',
				'site-url': ' ',
			});
			await cliServer.playground.writeFile(
				'/wordpress/site-url.php',
				'<?php require_once "/wordpress/wp-load.php"; echo get_option("siteurl"); ?>'
			);
			const siteUrlTestUrl = new URL(
				'/site-url.php',
				cliServer.serverUrl
			);
			const response = await fetch(siteUrlTestUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('http://127.0.0.1:9500');
		});

		test('should set WordPress version', async () => {
			const { MinifiedWordPressVersionsList } =
				await import('@wp-playground/wordpress-builds');
			// Use the oldest non-legacy version. Legacy versions
			// (< 5.0) require legacy PHP and can't boot on modern PHP.
			const oldestSupportedVersion = MinifiedWordPressVersionsList.filter(
				(v) => parseFloat(v) >= 5
			).pop()!;
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				wp: oldestSupportedVersion,
			});
			await cliServer.playground.writeFile(
				'/wordpress/version.php',
				`<?php
            require_once '/wordpress/wp-load.php';
            echo get_bloginfo("version");
            ?>`
			);
			const versionUrl = new URL('/version.php', cliServer.serverUrl);
			const response = await fetch(versionUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain(oldestSupportedVersion);
		});

		test('should run blueprint', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				blueprint: {
					steps: [
						{
							step: 'setSiteOptions',
							options: {
								blogname: 'My Blog Name',
							},
						},
					],
				},
			});
			const homeUrl = new URL('/', cliServer.serverUrl);
			const response = await fetch(homeUrl);
			expect(response.status).toBe(200);
			const text = await response.text();
			expect(text).toContain('<title>My Blog Name</title>');
		});

		test('should route v2 blueprints to the native v2 handler without the experimental flag', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				workers: 1,
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: {
					version: 2,
					additionalStepsAfterExecution: [
						{
							step: 'mkdir',
							path: 'routed-v2',
						},
					],
				},
			});

			await expect(
				cliServer.playground.fileExists('/wordpress/routed-v2')
			).resolves.toBe(true);
		});

		test('should accept --mode with auto-mount disabled and no experimental flag', async () => {
			const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((
				code?: number | string | null
			) => {
				throw new Error(
					`process.exit unexpectedly called with "${code}"`
				);
			}) as any);

			try {
				await using cliResult = (await parseOptionsAndRunCLI([
					'server',
					'--mode=mount-only',
					'--no-auto-mount',
					'--verbosity=quiet',
					'--port=0',
					'--workers=1',
				])) as CLIServerResult;
				const cliServer = cliResult[internalsKeyForTesting].cliServer;

				expect(
					await cliServer.playground.fileExists(
						'/wordpress/wp-load.php'
					)
				).toBe(false);
			} finally {
				exitSpy.mockRestore();
			}
		});

		test('should reject the retired experimental v2 flag', async () => {
			// The retired flag is now an unknown yargs option: parsing fails,
			// parseOptionsAndRunCLI reports it and returns a { exitCode }
			// result instead of calling process.exit().
			const consoleErrorSpy = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});

			try {
				const result = await parseOptionsAndRunCLI([
					'server',
					'--experimental-blueprints-v2-runner',
				]);
				expect(result).toHaveProperty('exitCode', 1);
				expect(consoleErrorSpy).toHaveBeenCalledWith(
					expect.stringContaining('experimental-blueprints-v2-runner')
				);
			} finally {
				consoleErrorSpy.mockRestore();
			}
		});

		test('should accept URL WordPress sources with --mode', async () => {
			const fetchMock = vi.fn(async () => {
				throw new Error('Unexpected WordPress ZIP fetch');
			});
			vi.stubGlobal('fetch', fetchMock);
			const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((
				code?: number | string | null
			) => {
				throw new Error(
					`process.exit unexpectedly called with "${code}"`
				);
			}) as any);

			try {
				await using cliResult = (await parseOptionsAndRunCLI([
					'server',
					'--mode=mount-only',
					'--wp=https://example.com/wordpress.zip',
					'--verbosity=quiet',
					'--port=0',
					'--workers=1',
				])) as CLIServerResult;
				const cliServer = cliResult[internalsKeyForTesting].cliServer;

				expect(
					await cliServer.playground.fileExists(
						'/wordpress/wp-load.php'
					)
				).toBe(false);
				expect(exitSpy).not.toHaveBeenCalled();
				expect(fetchMock).not.toHaveBeenCalled();
			} finally {
				exitSpy.mockRestore();
				vi.unstubAllGlobals();
			}
		});

		test('should reject --mode with --wordpress-install-mode', async () => {
			// The validation runs during boot and rejects; the clean error
			// message is written to stderr, so suppress it.
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);
			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--mode=mount-only',
						'--wordpress-install-mode=do-not-attempt-installing',
						'--verbosity=quiet',
						'--port=0',
					])
				).rejects.toThrow(
					'The --wordpress-install-mode option cannot be used with the --mode option.'
				);
			} finally {
				stderrSpy.mockRestore();
			}
		});

		test('should reject --mode with SQLite setup disabled', async () => {
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);
			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--mode=mount-only',
						'--skip-sqlite-setup',
						'--verbosity=quiet',
						'--port=0',
					])
				).rejects.toThrow(
					'The --skipSqliteSetup option is not supported in Blueprint V2 mode.'
				);
			} finally {
				stderrSpy.mockRestore();
			}
		});

		test('should reject --mode with auto-mount', async () => {
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);
			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--mode=mount-only',
						'--auto-mount=.',
						'--verbosity=quiet',
						'--port=0',
					])
				).rejects.toThrow(
					'The --mode option cannot be used with --auto-mount because --auto-mount automatically sets the mode.'
				);
			} finally {
				stderrSpy.mockRestore();
			}
		});

		test('should be able to follow external symlinks in primary and secondary PHP instances', async ({
			skip,
		}) => {
			if (os.platform() === 'win32') {
				// @TODO: Find out why this test fails on Windows and fix it.
				// Issue here: https://github.com/WordPress/wordpress-playground/issues/2936
				skip();
			}

			const testArgs: Partial<RunCLIArgs> =
				version === 2
					? { allow: 'follow-symlinks' }
					: { followSymlinks: true };

			// TODO: Make sure test always uses a single worker.
			// TODO: Is there a way to confirm we are testing use of a non-primary PHP instance?
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-')
			);
			writeFileSync(
				path.join(tmpDir, 'sleep.php'),
				'<?php sleep(1); echo "Slept"; '
			);
			const symlinkPath = path.join(
				import.meta.dirname,
				'mount-examples',
				'symlinking',
				'symlinked-script'
			);

			mkdirSync(path.dirname(symlinkPath), { recursive: true });

			try {
				if (existsSync(symlinkPath)) {
					unlinkSync(symlinkPath);
				}
				// TODO: Confirm that symlink target is outside of current working dir tree.
				symlinkSync(
					tmpDir,
					symlinkPath,
					// Use a junction on Windows to avoid elevated permissions requirement.
					os.platform() === 'win32' ? 'junction' : null
				);
				await using cliServer = await runCLI({
					...suiteCliArgs,
					...testArgs,
					debug: true,
					command: 'server',
					'mount-before-install': [
						{
							hostPath: symlinkPath,
							vfsPath: '/wordpress/wp-content/test-script',
						},
					],
				});
				// Make multiple simultaneous requests to force the use of a secondary PHP instance.
				// TODO: Find way to confirm this. Maybe a custom response header that announces the worker.
				const sleepUrl = new URL(
					'/wp-content/test-script/sleep.php',
					cliServer.serverUrl
				);
				const responses = await Promise.all([
					fetch(sleepUrl),
					fetch(sleepUrl),
					// Test a third request to hopefully test more than one secondary instance.
					fetch(sleepUrl),
				]);
				for (const response of responses) {
					expect(response.status).toBe(200);
					const text = await response.text();
					expect(text).toContain('Slept');
				}
			} finally {
				if (existsSync(symlinkPath)) {
					unlinkSync(symlinkPath);
				}
			}
		});

		// This is a sort of smoke test to confirm Blueprint steps run.
		// TODO: Consider testing all resource types here.
		test('should run blueprint including git:resources', async () => {
			await using cliServer = await runCLI({
				...suiteCliArgs,
				command: 'server',
				blueprint: {
					steps: [
						{
							step: 'installPlugin',
							options: {
								activate: true,
								targetFolderName: 'blocky-formats',
							},
							pluginData: {
								resource: 'git:directory',
								url: 'https://github.com/dmsnell/blocky-formats.git',
								ref: 'HEAD',
								path: '/',
							},
						},
					],
				},
			});
			const response = await cliServer.playground.request({
				method: 'GET',
				url: '/',
			});
			expect(response.httpStatusCode).toEqual(200);
			expect(response.text).toContain('My WordPress Website');
		});

		// Regression test: Playground must not write its own drop-ins
		// (db.php, object-cache.php, advanced-cache.php, sunrise.php)
		// into a user-mounted wp-content. Studio and other consumers
		// mount real wp-content directories into Playground, and any
		// Playground-managed file written at the wp-content root would
		// silently take over the user's external site.
		test('should not drop any new files at the wp-content root when wp-content is mounted', async () => {
			const hostWpContent = await mkdtemp(
				path.join(tmpdir(), 'playground-test-mount-wpcontent-')
			);
			// Minimal wp-content skeleton. `plugins/` and `themes/`
			// stay empty so WP's unzip step fills them in; any file
			// added at the root of hostWpContent after boot must come
			// from Playground itself.
			mkdirSync(path.join(hostWpContent, 'plugins'));
			mkdirSync(path.join(hostWpContent, 'themes'));
			writeFileSync(
				path.join(hostWpContent, 'index.php'),
				'<?php // Silence is golden.\n'
			);
			const filesBefore = new Set(readdirSync(hostWpContent));

			try {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					'mount-before-install': [
						{
							hostPath: hostWpContent,
							vfsPath: '/wordpress/wp-content',
						},
					],
				});

				// Confirm the site booted so we're actually exercising
				// the full boot → install flow, not a no-op path.
				const homeResponse = await fetch(
					new URL('/', cliServer.serverUrl)
				);
				expect(homeResponse.status).toBe(200);

				// No Playground-managed drop-in should appear at the
				// wp-content root. These four names cover the WP
				// drop-ins that a rogue Playground write could abuse.
				for (const dropIn of [
					'db.php',
					'object-cache.php',
					'advanced-cache.php',
					'sunrise.php',
				]) {
					expect(existsSync(path.join(hostWpContent, dropIn))).toBe(
						false
					);
				}

				// Belt-and-suspenders: any net-new *file* at the
				// wp-content root is a Playground drop-in regression.
				// Directories added by WordPress itself during install
				// (e.g. `database/` for the SQLite DB, `fonts/` for
				// the Fonts API, `upgrade/`) are legitimate and ignored.
				const filesAfter = new Set(readdirSync(hostWpContent));
				const unexpectedNewFiles = [...filesAfter]
					.filter((f) => !filesBefore.has(f))
					.filter(
						(f) =>
							!lstatSync(
								path.join(hostWpContent, f)
							).isDirectory()
					);
				expect(unexpectedNewFiles).toEqual([]);
			} finally {
				rmSync(hostWpContent, { recursive: true, force: true });
			}
		}, 120000);

		// Regression test: mounting files under /tmp (which is already
		// NODEFS-mounted to a shared host directory) used to race
		// across 6 workers and intermittently fail with ErrnoError 20
		// (ENOTDIR) when the concurrent NODEFS placeholder creation
		// collided on the host filesystem.
		test('should mount files under /tmp as post-install mounts without ENOTDIR', async () => {
			const hostTmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-mount-')
			);

			const mounts = [];
			for (let i = 0; i < 5; i++) {
				const hostSubDir = path.join(hostTmpDir, `migration-${i}`);
				mkdirSync(hostSubDir, { recursive: true });
				const hostFilePath = path.join(
					hostSubDir,
					'.import-state.json'
				);
				writeFileSync(hostFilePath, `{"index":${i}}`);
				mounts.push({
					hostPath: hostFilePath,
					vfsPath: `/tmp/migration-${i}/.import-state.json`,
				});
			}

			try {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					mount: mounts,
				});
				expect(cliServer.serverUrl).toBeTruthy();
			} finally {
				rmSync(hostTmpDir, { recursive: true, force: true });
			}
		});

		// Regression test: the host filesystem may resolve a request path
		// to a file the request handler does not recognize. Windows treats
		// backslashes as separators and ignores trailing dots, trailing
		// spaces, and the `::$DATA` stream suffix. macOS and Windows ignore
		// letter case. None of these may return PHP source or a file from
		// outside the mounted directory.
		test('should not disclose PHP source or files outside a mounted directory', async () => {
			const hostTmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-mount-')
			);
			const hostPluginDir = path.join(hostTmpDir, 'foo');
			mkdirSync(hostPluginDir);
			writeFileSync(
				path.join(hostPluginDir, 'bar.php'),
				`<?php echo 'bar' . ' was executed';`
			);
			writeFileSync(
				path.join(hostTmpDir, 'baz.txt'),
				'outside the mount'
			);
			mkdirSync(path.join(hostTmpDir, 'qux'));
			writeFileSync(
				path.join(hostTmpDir, 'qux', 'quux.txt'),
				'outside the mount'
			);
			const pluginUrl = '/wp-content/plugins/foo';

			try {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					mount: [
						{
							hostPath: hostPluginDir,
							vfsPath: `/wordpress${pluginUrl}`,
						},
					],
				});

				const executed = await fetch(
					new URL(`${pluginUrl}/bar.php`, cliServer.serverUrl)
				);
				expect(await executed.text()).toBe('bar was executed');

				for (const requestPath of [
					`${pluginUrl}/bar.php/`,
					`${pluginUrl}/bar.php%2f`,
					`${pluginUrl}/bar.php%252f`,
					`${pluginUrl}/BAR.PHP`,
					`${pluginUrl}/bar.php.`,
					`${pluginUrl}/bar.php%20`,
					`${pluginUrl}/bar.php%20%3f`,
					`${pluginUrl}/bar.php%20.`,
					`${pluginUrl}/bar.php::$DATA`,
					`${pluginUrl}/..%2fbaz.txt`,
					`${pluginUrl}/..%252fbaz.txt`,
					`${pluginUrl}/..%5cbaz.txt`,
					`${pluginUrl}/..%255cbaz.txt`,
					`${pluginUrl}/bar.php%5c..%5c..%5cbaz.txt`,
					`${pluginUrl}/..%5cqux/quux.txt`,
					`${pluginUrl}/..%255cqux/quux.txt`,
					`${pluginUrl}/..%20/qux/quux.txt`,
				]) {
					const response = await fetch(
						new URL(requestPath, cliServer.serverUrl)
					);
					const text = await response.text();
					expect(text, requestPath).not.toContain('<?php');
					expect(text, requestPath).not.toContain(
						'outside the mount'
					);
				}
			} finally {
				rmSync(hostTmpDir, { recursive: true, force: true });
			}
		}, 60_000);

		// TODO: Test resolving absolute symlinks within a mounted dir with and without follow-symlinks

		describe('auto-mount', () => {
			const getDirectoryChecksum = async (dir: string) => {
				const hash = createHash('sha256');
				for (const file of readdirSync(dir)) {
					hash.update(file);
				}
				return hash.digest('hex');
			};
			const getActiveTheme = async (cliServer: RunCLIServer) => {
				const response = await cliServer.playground.run({
					code: `<?php
					require_once '/wordpress/wp-load.php';
					$theme = wp_get_theme();
					echo $theme->get('Name');
				?>`,
				});
				return response.text;
			};
			afterEach(() => {
				if ((process.cwd as unknown as MockInstance).mockRestore) {
					(process.cwd as unknown as MockInstance).mockRestore();
				}
			});

			test(`should run a plugin project using --auto-mount`, async () => {
				vi.spyOn(process, 'cwd').mockReturnValue(
					path.join(import.meta.dirname, 'mount-examples', 'plugin')
				);
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					autoMount: '',
				});
				const phpResponse = await cliServer.playground.run({
					code: `<?php
					require_once '/wordpress/wp-load.php';
					require_once '/wordpress/wp-admin/includes/plugin.php';
					echo is_plugin_active('plugin/sample-plugin.php') ? '1' : '0';
				?>`,
				});
				expect(phpResponse.text).toBe('1');

				const homeUrl = new URL('/', cliServer.serverUrl);
				const response = await fetch(homeUrl);
				expect(response.status).toBe(200);
				const text = await response.text();
				expect(text).toContain(
					`<title>${expectedHomePageTitle}</title>`
				);
			});
			test(`should run a theme project using --auto-mount`, async () => {
				vi.spyOn(process, 'cwd').mockReturnValue(
					path.join(import.meta.dirname, 'mount-examples', 'theme')
				);
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					autoMount: '',
				});

				expect(await getActiveTheme(cliServer)).toBe('Yolo Theme');

				const homeUrl = new URL('/', cliServer.serverUrl);
				const response = await fetch(homeUrl);
				expect(response.status).toBe(200);
				const text = await response.text();
				expect(text).toContain(
					`<title>${expectedHomePageTitle}</title>`
				);
			});

			test(`should run a wp-content project using --auto-mount`, async () => {
				vi.spyOn(process, 'cwd').mockReturnValue(
					path.join(
						import.meta.dirname,
						'mount-examples',
						'wp-content'
					)
				);
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					autoMount: '',
				});
				const loginUrl = new URL('/wp-login.php', cliServer.serverUrl);
				const response = await fetch(loginUrl);
				expect(response.status).toBe(200);
			});

			test('should run a php project using --auto-mount', async () => {
				vi.spyOn(process, 'cwd').mockReturnValue(
					path.join(import.meta.dirname, 'mount-examples', 'php')
				);
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					autoMount: '',
				});
				const homeUrl = new URL('/', cliServer.serverUrl);
				const response = await fetch(homeUrl);
				expect(response.status).toBe(200);
				const text = await response.text();
				expect(text).toContain('Hello world');
			});

			test('should run a wordpress project using --auto-mount', async ({
				skip,
			}) => {
				if (os.platform() === 'win32') {
					// @TODO: Find out why this test fails on Windows and fix it.
					skip();
				}

				const tmpDir = await mkdtemp(
					path.join(tmpdir(), 'playground-test-')
				);
				vi.spyOn(process, 'cwd').mockReturnValue(
					path.join(tmpDir, 'wordpress')
				);

				const zip = await fetch('https://wordpress.org/latest.zip');
				const zipPath = path.join(tmpDir, 'wp.zip');
				await writeFile(
					zipPath,
					new Uint8Array(await zip.arrayBuffer())
				);
				await extractZip(zipPath, tmpDir);

				const checksum = await getDirectoryChecksum(tmpDir);

				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					autoMount: '',
				});
				const homeUrl = new URL('/', cliServer.serverUrl);
				const response = await fetch(homeUrl);
				expect(response.status).toBe(200);
				const text = await response.text();
				expect(text).toContain(
					`<title>${expectedHomePageTitle}</title>`
				);

				/**
				 * Playground should not modify the mounted directory.
				 */
				expect(await getDirectoryChecksum(tmpDir)).toBe(checksum);
			});
		});

		describe('verbosity', () => {
			let output: string[];
			// Track cliServer at describe level for cleanup even if tests timeout
			let cliServer: RunCLIServer | undefined;

			function logToVariable(log: Log, arg?: string) {
				output.push(`${log.message}${arg ? arg : ''}`);
			}

			beforeAll(() => {
				// @ts-ignore
				logger.handlers = [logToVariable];
			});

			beforeEach(() => {
				output = [];
			});

			afterEach(async () => {
				if (cliServer) {
					await cliServer[Symbol.asyncDispose]();
					cliServer = undefined;
				}
			}, 30000);

			test('should start server successfully with default verbosity', async () => {
				cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
				});

				// With the new CLIOutput system, most user-facing messages
				// go to stdout via CLIOutput rather than through the logger.
				// Logger is now primarily used for debug information.
				// Just verify the server started successfully.
				expect(cliServer).toBeDefined();
				expect(cliServer.serverUrl).toMatch(
					/^http:\/\/127\.0\.0\.1:\d+$/
				);
			});

			// Skip WordPress setup for verbosity tests - they only check logging behavior.
			// For v1, use wordpressInstallMode. For v2, explicitly set mode.
			const skipWordPressSetup =
				version === 2
					? { mode: 'mount-only' as const }
					: {
							wordpressInstallMode:
								'do-not-attempt-installing' as const,
							skipSqliteSetup: true,
							blueprint: undefined,
						};

			test('should not output debug logs with verbosity option set to normal', async () => {
				cliServer = await runCLI({
					...suiteCliArgs,
					...skipWordPressSetup,
					command: 'server',
					verbosity: 'normal',
				});

				const test = 'Debug log';

				logger.debug(test);

				expect(output).not.toContain(test);
			});

			test('should output debug logs bridge with verbosity option set to debug', async () => {
				cliServer = await runCLI({
					...suiteCliArgs,
					...skipWordPressSetup,
					command: 'server',
					verbosity: 'debug',
				});

				const test = 'Debug log';

				logger.debug(test);

				expect(output).toContain(test);
			});

			test('should not output logs when verbosity option set to quiet', async () => {
				cliServer = await runCLI({
					...suiteCliArgs,
					...skipWordPressSetup,
					command: 'server',
					verbosity: 'quiet',
				});

				expect(output).toEqual([]);
			});
		});

		describe('pathAliases', () => {
			// Skip WordPress setup for pathAliases tests - they only need
			// the server running, not a full WordPress installation.
			const skipWordPressSetupForPathAliases =
				version === 2
					? { mode: 'mount-only' as const }
					: {
							wordpressInstallMode:
								'do-not-attempt-installing' as const,
							skipSqliteSetup: true,
							blueprint: undefined,
						};

			test('should serve static and PHP files from a path alias', async () => {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					...skipWordPressSetupForPathAliases,
					command: 'server',
					pathAliases: [
						{
							urlPrefix: '/my-alias',
							fsPath: '/tools/my-alias',
						},
					],
				});

				// Create the aliased directory and populate it with test files
				await cliServer.playground.mkdir('/tools/my-alias');
				await cliServer.playground.writeFile(
					'/tools/my-alias/hello.txt',
					'Hello from alias!'
				);
				await cliServer.playground.writeFile(
					'/tools/my-alias/info.php',
					'<?php echo "PHP works in alias"; ?>'
				);

				// Verify static file is served from the alias
				const staticUrl = new URL(
					'/my-alias/hello.txt',
					cliServer.serverUrl
				);
				const staticResponse = await fetch(staticUrl);
				expect(staticResponse.status).toBe(200);
				expect(await staticResponse.text()).toContain(
					'Hello from alias!'
				);

				// Verify PHP file is executed and served from the alias
				const phpUrl = new URL(
					'/my-alias/info.php',
					cliServer.serverUrl
				);
				const phpResponse = await fetch(phpUrl);
				expect(phpResponse.status).toBe(200);
				expect(await phpResponse.text()).toContain(
					'PHP works in alias'
				);
			});
		});

		describe('phpMyAdmin', () => {
			async function expectPhpMyAdminAlias(
				cliServer: RunCLIServer,
				urlPrefix: string
			) {
				const probeFile = 'playground-alias-check.txt';
				await cliServer.playground.writeFile(
					`${PHPMYADMIN_INSTALL_PATH}/${probeFile}`,
					'phpMyAdmin alias works'
				);

				const probeUrl = new URL(
					`${urlPrefix}/${probeFile}`,
					cliServer.serverUrl
				);
				const response = await fetch(probeUrl);
				expect(response.status).toBe(200);
				expect(await response.text()).toBe('phpMyAdmin alias works');
			}

			test('should install phpMyAdmin when --phpmyadmin flag is set', async () => {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					phpmyadmin: '/phpmyadmin',
				});

				// Verify phpMyAdmin directory was created
				const phpMyAdminExists = await cliServer.playground.isDir(
					PHPMYADMIN_INSTALL_PATH
				);
				expect(phpMyAdminExists).toBe(true);

				// Verify the custom DbiMysqli.php driver was installed
				const dbiMysqliExists = await cliServer.playground.fileExists(
					`${PHPMYADMIN_INSTALL_PATH}/libraries/classes/Dbal/DbiMysqli.php`
				);
				expect(dbiMysqliExists).toBe(true);

				// Verify config.inc.php was installed
				const configExists = await cliServer.playground.fileExists(
					`${PHPMYADMIN_INSTALL_PATH}/config.inc.php`
				);
				expect(configExists).toBe(true);

				// Verify phpMyAdmin is accessible via rewrite rule
				await expectPhpMyAdminAlias(cliServer, '/phpmyadmin');
			}, 120000);

			test('should not install phpMyAdmin when flag is not set', async () => {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
				});

				// Verify phpMyAdmin directory was NOT created
				const phpMyAdminExists = await cliServer.playground.isDir(
					PHPMYADMIN_INSTALL_PATH
				);
				expect(phpMyAdminExists).toBe(false);
			}, 120000);

			test('should default to /phpmyadmin path when phpmyadmin is set to true', async () => {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					phpmyadmin: true,
				});

				// When phpmyadmin is true (boolean), it should default to /phpmyadmin
				await expectPhpMyAdminAlias(cliServer, '/phpmyadmin');
			}, 120000);

			test('should install phpMyAdmin at a custom path', async () => {
				await using cliServer = await runCLI({
					...suiteCliArgs,
					command: 'server',
					phpmyadmin: '/db-admin',
				});

				// Verify phpMyAdmin is accessible at the custom path
				await expectPhpMyAdminAlias(cliServer, '/db-admin');
			}, 120000);
		});
	},
	60_000 * 5
);

test('should execute v2 blueprints through the CLI server', async () => {
	await using cliServer = await runCLI({
		command: 'server',
		workers: 1,
		blueprint: {
			version: 2,
			siteOptions: {
				blogname: 'V2 CLI Smoke',
			},
			additionalStepsAfterExecution: [
				{
					step: 'writeFiles',
					files: {
						'site:v2-cli-smoke.php': {
							filename: 'v2-cli-smoke.php',
							content:
								'<?php require __DIR__ . "/wp-load.php"; echo get_option("blogname");',
						},
					},
				},
			],
		},
	});
	const response = await fetch(
		new URL('/v2-cli-smoke.php', cliServer.serverUrl)
	);

	expect(response.status).toBe(200);
	expect(await response.text()).toBe('V2 CLI Smoke');
}, 120000);

describe('native Blueprint v2 modes', () => {
	fullNativeBlueprintV2ModeTest(
		'should support --mode=create-new-site',
		async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-')
			);
			try {
				await using cliServer = await runCLI({
					command: 'server',
					workers: 1,
					mode: 'create-new-site',
					'mount-before-install': [
						{
							hostPath: tmpDir,
							vfsPath: '/wordpress',
						},
					],
				});
				const homeUrl = new URL('/', cliServer.serverUrl);
				const response = await fetch(homeUrl);
				expect(response.status).toBe(200);
				const text = await response.text();
				expect(text).toContain('<title>My WordPress Website</title>');
				const wpContentDirPath = path.join(tmpDir, 'wp-content');
				expect(lstatSync(wpContentDirPath)?.isDirectory()).toBe(true);
			} finally {
				rmSync(tmpDir, { recursive: true, force: true });
			}
		}
	);

	fullNativeBlueprintV2ModeTest(
		'should support --mode=apply-to-existing-site',
		async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-')
			);

			try {
				await using cliServer = await runCLI({
					command: 'server',
					workers: 1,
					mode: 'create-new-site',
					'mount-before-install': [
						{
							hostPath: tmpDir,
							vfsPath: '/wordpress',
						},
					],
				});
				// Confirm the new site looks intact with its WP installed.
				const homeUrl = new URL('/', cliServer.serverUrl);
				const setupResponse = await fetch(homeUrl);
				expect(setupResponse.status).toBe(200);
				const setupText = await setupResponse.text();
				expect(setupText).toContain(
					'<title>My WordPress Website</title>'
				);

				// eslint-disable-next-line
				await using existingSiteServer = await runCLI({
					command: 'server',
					workers: 1,
					mode: 'apply-to-existing-site',
					'mount-before-install': [
						{
							hostPath: tmpDir,
							vfsPath: '/wordpress',
						},
					],
				});
				const existingSiteUrl = new URL(
					'/',
					existingSiteServer.serverUrl
				);
				const redirectResponse = await fetch(existingSiteUrl);
				expect(redirectResponse.status).toBe(200);
				const redirectText = await redirectResponse.text();
				expect(redirectText).toContain(
					'<title>My WordPress Website</title>'
				);
			} finally {
				rmSync(tmpDir, { recursive: true, force: true });
			}
		}
	);
});

describe('start command', () => {
	test('should work with default options', async () => {
		// The start command internally runs as 'server' with auto-mount enabled
		await using cliServer = await runCLI({
			command: 'server',
			// Simulating what 'start' command does:
			// - enables auto-mount with current directory
			// - enables login by default
			// - enables intl
			login: true,
			intl: true,
			// Skip WordPress setup for speed since we're just testing the command structure
			wordpressInstallMode: 'do-not-attempt-installing',
			skipSqliteSetup: true,
			blueprint: undefined,
		});

		// Verify server started successfully
		expect(cliServer.serverUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);
	});

	test('should persist site in home directory', async () => {
		const tmpDir = await mkdtemp(path.join(tmpdir(), 'playground-test-'));
		const homeDir = os.homedir();
		const currentSiteHash = createHash('sha256')
			.update(tmpDir)
			.digest('hex');
		const expectedSitePath = path.join(
			homeDir,
			'.wordpress-playground/sites',
			currentSiteHash
		);

		// Clean up if the site directory already exists
		if (existsSync(expectedSitePath)) {
			rmSync(expectedSitePath, { recursive: true, force: true });
		}

		vi.spyOn(process, 'cwd').mockReturnValue(tmpDir);

		await using cliServer = await runCLI({
			command: 'start',
			skipBrowser: true,
		});

		// Verify server started successfully
		expect(cliServer.serverUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);

		// Verify the site directory was created
		expect(existsSync(expectedSitePath)).toBe(true);
		expect(lstatSync(expectedSitePath).isDirectory()).toBe(true);

		// Verify WordPress files exist in the persisted directory
		const wpContentPath = path.join(expectedSitePath, 'wp-content');
		expect(existsSync(wpContentPath)).toBe(true);
		expect(lstatSync(wpContentPath).isDirectory()).toBe(true);

		// Clean up
		if ((process.cwd as unknown as MockInstance).mockRestore) {
			(process.cwd as unknown as MockInstance).mockRestore();
		}
	}, 120000);

	test('should reuse existing persisted site on subsequent runs', async () => {
		const tmpDir = await mkdtemp(path.join(tmpdir(), 'playground-test-'));
		const homeDir = os.homedir();
		const currentSiteHash = createHash('sha256')
			.update(tmpDir)
			.digest('hex');
		const expectedSitePath = path.join(
			homeDir,
			'.wordpress-playground/sites',
			currentSiteHash
		);

		// Clean up if the site directory already exists
		if (existsSync(expectedSitePath)) {
			rmSync(expectedSitePath, { recursive: true, force: true });
		}

		vi.spyOn(process, 'cwd').mockReturnValue(tmpDir);

		// First run - create the site
		{
			await using cliServer = await runCLI({
				command: 'start',
				skipBrowser: true,
			});

			// Add a marker file to verify the site is reused
			await cliServer.playground.writeFile(
				'/wordpress/marker.txt',
				'site-marker'
			);
		}

		// Second run - should reuse the same site
		{
			await using cliServer = await runCLI({
				command: 'start',
				skipBrowser: true,
			});

			// Verify the marker file exists
			const markerExists = await cliServer.playground.fileExists(
				'/wordpress/marker.txt'
			);
			expect(markerExists).toBe(true);

			if (markerExists) {
				const markerContent = await cliServer.playground.readFileAsText(
					'/wordpress/marker.txt'
				);
				expect(markerContent).toBe('site-marker');
			}
		}

		// Clean up
		if ((process.cwd as unknown as MockInstance).mockRestore) {
			(process.cwd as unknown as MockInstance).mockRestore();
		}
	}, 180000);

	test('should reset site when --reset is provided', async () => {
		const tmpDir = await mkdtemp(path.join(tmpdir(), 'playground-test-'));
		const homeDir = os.homedir();
		const currentSiteHash = createHash('sha256')
			.update(tmpDir)
			.digest('hex');
		const expectedSitePath = path.join(
			homeDir,
			'.wordpress-playground/sites',
			currentSiteHash
		);

		// Clean up if the site directory already exists
		if (existsSync(expectedSitePath)) {
			rmSync(expectedSitePath, { recursive: true, force: true });
		}

		vi.spyOn(process, 'cwd').mockReturnValue(tmpDir);

		// First run - create the site with a marker
		{
			await using cliServer = await runCLI({
				command: 'start',
				skipBrowser: true,
			});

			// Add a marker file
			await cliServer.playground.writeFile(
				'/wordpress/marker.txt',
				'should-be-deleted'
			);
		}

		// Second run with --reset - should delete the old site
		{
			await using cliServer = await runCLI({
				command: 'start',
				skipBrowser: true,
				reset: true,
			});

			// Verify the marker file does not exist
			const markerExists = await cliServer.playground.fileExists(
				'/wordpress/marker.txt'
			);
			expect(markerExists).toBe(false);
		}

		// Clean up
		if ((process.cwd as unknown as MockInstance).mockRestore) {
			(process.cwd as unknown as MockInstance).mockRestore();
		}
	}, 180000);

	test('resetting an unmanaged site rejects with a descriptive, catchable error', async () => {
		const tmpDir = await mkdtemp(path.join(tmpdir(), 'playground-test-'));
		const wordpressDir = path.join(tmpDir, 'wordpress-custom');
		mkdirSync(wordpressDir, { recursive: true });

		let caught: any;
		try {
			await runCLI({
				command: 'start',
				skipBrowser: true,
				reset: true,
				autoMount: false,
				'mount-before-install': [
					{ hostPath: wordpressDir, vfsPath: '/wordpress' },
				],
			});
		} catch (e) {
			caught = e;
		} finally {
			rmSync(tmpDir, { recursive: true, force: true });
		}

		// A direct library caller receives a meaningful message and exit
		// code, not the validation sentinel's empty-message form.
		expect(caught).toBeDefined();
		expect(caught.message).toContain(
			'This site is not managed by Playground CLI and cannot be reset.'
		);
		expect(caught.exitCode).toBe(1);
	});

	// Colon-delimited --mount can't express a Windows drive-letter host
	// path (C:\...), so this end-to-end CLI check is POSIX-only. The
	// cross-platform coverage is the runCLI test above.
	test.skipIf(process.platform === 'win32')(
		'parseOptionsAndRunCLI exits cleanly (no stack dump) when resetting an unmanaged site',
		async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-')
			);
			const wordpressDir = path.join(tmpDir, 'wordpress-custom');
			mkdirSync(wordpressDir, { recursive: true });
			const consoleErrorSpy = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				const result = await parseOptionsAndRunCLI([
					'start',
					'--reset',
					'--no-auto-mount',
					'--skip-browser',
					'--mount',
					`${wordpressDir}:/wordpress`,
				]);
				expect('exitCode' in result).toBe(true);
				expect((result as CLIExitResult).exitCode).toBe(1);
				// The expected validation case is converted to a clean exit,
				// not routed through the unexpected-error path that
				// console.error's a full stack trace.
				expect(consoleErrorSpy).not.toHaveBeenCalled();
			} finally {
				consoleErrorSpy.mockRestore();
				rmSync(tmpDir, { recursive: true, force: true });
			}
		}
	);

	test('should not persist when using explicit mount for /wordpress', async () => {
		const tmpDir = await mkdtemp(path.join(tmpdir(), 'playground-test-'));
		const wordpressDir = path.join(tmpDir, 'wordpress-custom');
		mkdirSync(wordpressDir, { recursive: true });

		// When we explicitly mount /wordpress, the site should be stored there,
		// not in ~/.wordpress-playground/sites/
		await using cliServer = await runCLI({
			command: 'start',
			skipBrowser: true,
			'mount-before-install': [
				{
					hostPath: wordpressDir,
					vfsPath: '/wordpress',
				},
			],
		});

		// Verify server started successfully
		expect(cliServer.serverUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);

		// Verify WordPress files are in the explicit mount location
		const wpContentPath = path.join(wordpressDir, 'wp-content');
		expect(existsSync(wpContentPath)).toBe(true);
		expect(lstatSync(wpContentPath).isDirectory()).toBe(true);
	}, 120000);

	test('should accept --no-auto-mount and skip auto-detection', async () => {
		// Regression test: yargs-parser's boolean-negation turns
		// `--no-auto-mount` into `{ autoMount: false }`. When the start
		// command declared a literal `no-auto-mount` option (with no
		// matching `auto-mount`), strictOptions rejected the negated key
		// with `Unknown arguments: auto-mount, autoMount`.
		const tmpDir = await mkdtemp(
			path.join(tmpdir(), 'playground-test-no-auto-mount-')
		);
		const pluginDirName = 'sample-plugin';
		const pluginDir = path.join(tmpDir, pluginDirName);
		mkdirSync(pluginDir, { recursive: true });
		writeFileSync(
			path.join(pluginDir, `${pluginDirName}.php`),
			`<?php\n/*\nPlugin Name: Sample Plugin\n*/\n`
		);

		// Throw instead of no-op so any unexpected `process.exit` during
		// startup fails the test loudly instead of silently continuing in
		// an inconsistent state.
		const exitSpy = vi.spyOn(process, 'exit').mockImplementation(((
			code?: number | string | null
		) => {
			throw new Error(`process.exit unexpectedly called with "${code}"`);
		}) as any);

		try {
			await using cliResult = (await parseOptionsAndRunCLI([
				'start',
				`--path=${pluginDir}`,
				'--no-auto-mount',
				'--skip-browser',
			])) as CLIServerResult;
			const cliServer = cliResult[internalsKeyForTesting].cliServer;

			// Server started → yargs accepted `--no-auto-mount`.
			expect(cliServer.serverUrl).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);

			// Auto-mount did not fire → the plugin is not present under
			// /wordpress/wp-content/plugins/.
			const autoMountedPluginExists = await cliServer.playground.isDir(
				`/wordpress/wp-content/plugins/${pluginDirName}`
			);
			expect(autoMountedPluginExists).toBe(false);
		} finally {
			exitSpy.mockRestore();
			rmSync(tmpDir, { recursive: true, force: true });
		}
	}, 180000);

	test('turns off default auto-login when making the Codespaces port public', async () => {
		vi.stubEnv('CODESPACE_NAME', 'test-codespace');
		const tmpDir = await mkdtemp(
			path.join(tmpdir(), 'playground-test-codespaces-public-')
		);
		const pluginDir = path.join(tmpDir, 'sample-plugin');
		mkdirSync(pluginDir, { recursive: true });
		writeFileSync(
			path.join(pluginDir, 'sample-plugin.php'),
			`<?php\n/*\nPlugin Name: Sample Plugin\n*/\n`
		);
		// `start` stores the site under a hash of the working directory.
		const sitePath = path.join(
			os.homedir(),
			'.wordpress-playground/sites',
			createHash('sha256').update(tmpDir).digest('hex')
		);
		const cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tmpDir);

		try {
			await using cliResult = (await parseOptionsAndRunCLI([
				'start',
				`--path=${pluginDir}`,
				'--skip-browser',
				'--quiet',
				'--codespaces-public-port',
			])) as CLIServerResult;
			const { serverUrl } = cliResult[internalsKeyForTesting].cliServer;

			const getWpAdmin = () =>
				new Promise<http.IncomingMessage>((resolve, reject) => {
					// http.get() exposes redirect responses; fetch() follows them.
					http.get(new URL('/wp-admin/', serverUrl), (res) => {
						res.resume();
						resolve(res);
					}).on('error', reject);
				});
			// The first request only clears a stale auto-login cookie.
			await getWpAdmin();
			const res = await getWpAdmin();

			expect(res.statusCode).toBe(302);
			expect(res.headers['location']).toContain('/wp-login.php');
		} finally {
			vi.unstubAllEnvs();
			cwdSpy.mockRestore();
			rmSync(tmpDir, { recursive: true, force: true });
			rmSync(sitePath, { recursive: true, force: true });
		}
	}, 180000);

	test('does not expose v2 --mode on the start command', async () => {
		const tmpDir = await mkdtemp(
			path.join(tmpdir(), 'playground-test-start-existing-wp-')
		);
		const wordpressDir = path.join(tmpDir, 'wordpress');
		mkdirSync(path.join(wordpressDir, 'wp-admin'), { recursive: true });
		mkdirSync(path.join(wordpressDir, 'wp-content'), { recursive: true });
		mkdirSync(path.join(wordpressDir, 'wp-includes'), { recursive: true });
		const consoleErrorSpy = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});

		try {
			const result = await parseOptionsAndRunCLI([
				'start',
				`--path=${wordpressDir}`,
				'--mode=create-new-site',
				'--skip-browser',
				'--quiet',
				'--port=0',
			]);
			expect('exitCode' in result).toBe(true);
			expect((result as CLIExitResult).exitCode).toBe(1);
			expect(consoleErrorSpy).toHaveBeenCalledWith(
				expect.stringContaining('Unknown argument: mode')
			);
		} finally {
			consoleErrorSpy.mockRestore();
			rmSync(tmpDir, { recursive: true, force: true });
		}
	}, 180000);
});

describe('php command', () => {
	test('should run a PHP script and capture output', async () => {
		const stdoutChunks: string[] = [];
		const stdoutSpy = vi
			.spyOn(process.stdout, 'write')
			.mockImplementation((chunk: any) => {
				stdoutChunks.push(
					typeof chunk === 'string'
						? chunk
						: new TextDecoder().decode(chunk)
				);
				return true;
			});

		try {
			const exitCode = await runCLI({
				command: 'php',
				_: ['php', '-r', 'echo "hello from php";'],
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			expect(exitCode).toBe(0);
			expect(stdoutChunks.join('')).toContain('hello from php');
		} finally {
			stdoutSpy.mockRestore();
		}
	});

	test('should exit with non-zero code on PHP error', async () => {
		const stdoutSpy = vi
			.spyOn(process.stdout, 'write')
			.mockImplementation(() => true);
		const stderrSpy = vi
			.spyOn(process.stderr, 'write')
			.mockImplementation(() => true);

		try {
			const exitCode = await runCLI({
				command: 'php',
				_: ['php', '-r', 'exit(42);'],
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			expect(exitCode).toBe(42);
		} finally {
			stdoutSpy.mockRestore();
			stderrSpy.mockRestore();
		}
	});

	test('should capture stderr output', async () => {
		const stderrChunks: string[] = [];
		const stdoutSpy = vi
			.spyOn(process.stdout, 'write')
			.mockImplementation(() => true);
		const stderrSpy = vi
			.spyOn(process.stderr, 'write')
			.mockImplementation((chunk: any) => {
				stderrChunks.push(
					typeof chunk === 'string'
						? chunk
						: new TextDecoder().decode(chunk)
				);
				return true;
			});

		try {
			const exitCode = await runCLI({
				command: 'php',
				_: ['php', '-r', 'error_log("test error");'],
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			expect(exitCode).toBe(0);
			expect(stderrChunks.join('')).toContain('test error');
		} finally {
			stdoutSpy.mockRestore();
			stderrSpy.mockRestore();
		}
	});

	test('should run wp-cli.phar --version', async () => {
		const tmpDir = await mkdtemp(
			path.join(tmpdir(), 'playground-wpcli-test-')
		);
		copyFileSync(
			path.resolve(import.meta.dirname, 'fixtures/wp-cli.phar'),
			path.join(tmpDir, 'wp-cli.phar')
		);

		const stdoutChunks: string[] = [];
		const stdoutSpy = vi
			.spyOn(process.stdout, 'write')
			.mockImplementation((chunk: any) => {
				stdoutChunks.push(
					typeof chunk === 'string'
						? chunk
						: new TextDecoder().decode(chunk)
				);
				return true;
			});
		const stderrSpy = vi
			.spyOn(process.stderr, 'write')
			.mockImplementation(() => true);

		try {
			const exitCode = await runCLI({
				command: 'php',
				_: ['php', '/tools/wp-cli.phar', '--version'],
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
				'mount-before-install': [
					{
						hostPath: tmpDir,
						vfsPath: '/tools',
					},
				],
			});
			expect(exitCode).toBe(0);
			expect(stdoutChunks.join('')).toMatch(/WP-CLI \d+\.\d+/);
		} finally {
			stdoutSpy.mockRestore();
			stderrSpy.mockRestore();
			rmSync(tmpDir, { recursive: true });
		}
	});

	test('should run composer.phar --version', async () => {
		const tmpDir = await mkdtemp(
			path.join(tmpdir(), 'playground-composer-test-')
		);

		try {
			copyFileSync(
				path.resolve(import.meta.dirname, 'fixtures/composer.phar'),
				path.join(tmpDir, 'composer.phar')
			);

			const stdoutChunks: string[] = [];
			const stdoutSpy = vi
				.spyOn(process.stdout, 'write')
				.mockImplementation((chunk: any) => {
					stdoutChunks.push(
						typeof chunk === 'string'
							? chunk
							: new TextDecoder().decode(chunk)
					);
					return true;
				});
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);

			try {
				const exitCode = await runCLI({
					command: 'php',
					_: ['php', '/tools/composer.phar', '--version'],
					wordpressInstallMode: 'do-not-attempt-installing',
					skipSqliteSetup: true,
					blueprint: undefined,
					'mount-before-install': [
						{
							hostPath: tmpDir,
							vfsPath: '/tools',
						},
					],
				});
				expect(exitCode).toBe(0);
				expect(stdoutChunks.join('')).toMatch(
					/Composer version \d+\.\d+/
				);
			} finally {
				stdoutSpy.mockRestore();
				stderrSpy.mockRestore();
			}
		} finally {
			rmSync(tmpDir, { recursive: true });
		}
	});
});

describe('other run-cli behaviors', () => {
	describe('auto-login', () => {
		test('should clear old auto-login cookie', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			cliServer.playground.writeFile('/wordpress/dummy.txt', '');
			const dummyUrl = new URL('/dummy.txt', cliServer.serverUrl);
			const res = await new Promise<http.IncomingMessage>(
				(resolve, reject) => {
					// We use http.get() instead of fetch() because fetch() will not
					// expose the contents of redirection responses.
					const req = http.get(
						dummyUrl,
						{
							headers: {
								cookie: 'playground_auto_login_already_happened=1',
							},
						},
						resolve
					);
					req.on('error', reject);
					req.end();
				}
			);

			expect(res.statusCode).toBe(302);
			expect(res.headers['set-cookie']).toContain(
				'playground_auto_login_already_happened=1; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/'
			);
		});

		test('should reject a request for a foreign Host', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
				'site-url': 'http://foo.example',
			});
			const requestWithHost = (host: string) =>
				new Promise<http.IncomingMessage>((resolve, reject) => {
					// fetch() does not allow overriding the Host header.
					const req = http.get(
						cliServer.serverUrl,
						{ headers: { host } },
						(res) => {
							res.resume();
							resolve(res);
						}
					);
					req.on('error', reject);
				});

			const foreign = await requestWithHost('bar.example');
			expect(foreign.statusCode).toBe(403);

			// The first request served redirects to itself.
			const expected = await requestWithHost('foo.example');
			expect(expected.statusCode).toBe(302);
		});
	});

	describe('phpMyAdmin CLI argument validation', () => {
		test('should reject invalid WordPress version slugs before startup', async () => {
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);
			try {
				await expect(
					parseOptionsAndRunCLI(['server', '--wp=brazil'])
				).rejects.toThrow('Unrecognized WordPress version');
			} finally {
				stderrSpy.mockRestore();
			}
		});

		test('should reject --phpmyadmin with --skip-sqlite-setup', async () => {
			// The clean error message is written to stderr; suppress it.
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);

			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--phpmyadmin',
						'--skip-sqlite-setup',
					])
				).rejects.toThrow(
					'The --phpmyadmin option requires SQLite setup. Remove --skip-sqlite-setup to use phpMyAdmin.'
				);
			} finally {
				stderrSpy.mockRestore();
			}
		});
	});

	describe('error handling', () => {
		test('should return 500 when the request handler throws an error', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				blueprint: undefined,
			});

			const throwAnError = (() => {
				throw new Error('test error');
			}) as any;
			cliServer.playground.requestStreamed = throwAnError;

			const response = await fetch(new URL('/', cliServer.serverUrl));
			expect(response.status).toBe(500);
		});

		test('disposes spawned workers when boot fails on the non-debug path', async () => {
			// Regression: a boot failure now rejects instead of calling
			// process.exit(), so the non-debug catch must still run
			// disposeCLI() to terminate spawned workers — otherwise they keep
			// a library caller's event loop alive. An invalid Blueprint step
			// fails boot after the worker has spawned.
			const terminateSpy = vi.spyOn(Worker.prototype, 'terminate');
			try {
				await expect(
					runCLI({
						command: 'server',
						wordpressInstallMode: 'do-not-attempt-installing',
						skipSqliteSetup: true,
						verbosity: 'normal',
						workers: 1,
						blueprint: {
							steps: [
								{
									step: 'thisStepDoesNotExistForTesting',
								} as any,
							],
						},
					} as RunCLIArgs & { command: 'server' })
				).rejects.toThrow();
				expect(terminateSpy).toHaveBeenCalled();
			} finally {
				terminateSpy.mockRestore();
			}
		}, 60_000 /* full boot before the failing step; allow Windows headroom */);
	});

	describe('streaming responses', () => {
		test('should handle streaming responses correctly', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			// Custom headers are returned in HTTP response
			await cliServer.playground.writeFile(
				'/wordpress/custom-headers.php',
				`<?php
					header('X-Custom-Header: test-value');
					header('X-Another: hello');
					echo 'done';
					`
			);
			const headersResponse = await fetch(
				new URL('/custom-headers.php', cliServer.serverUrl)
			);
			expect(headersResponse.status).toBe(200);
			expect(headersResponse.headers.get('x-custom-header')).toBe(
				'test-value'
			);
			expect(headersResponse.headers.get('x-another')).toBe('hello');
			expect(await headersResponse.text()).toBe('done');

			// Status codes are propagated from PHP
			await cliServer.playground.writeFile(
				'/wordpress/not-found.php',
				`<?php
					http_response_code(404);
					echo 'Not Found';
					`
			);
			const notFoundResponse = await fetch(
				new URL('/not-found.php', cliServer.serverUrl)
			);
			expect(notFoundResponse.status).toBe(404);

			// Large streaming output is returned completely
			await cliServer.playground.writeFile(
				'/wordpress/large-output.php',
				`<?php
					for ($i = 0; $i < 100; $i++) {
						echo "Line $i\\n";
					}
					`
			);
			const largeResponse = await fetch(
				new URL('/large-output.php', cliServer.serverUrl)
			);
			expect(largeResponse.status).toBe(200);
			const largeText = await largeResponse.text();
			expect(largeText).toContain('Line 0');
			expect(largeText).toContain('Line 99');
			expect(largeText.trim().split('\n')).toHaveLength(100);

			// PHP fatal error does not crash the server
			await cliServer.playground.writeFile(
				'/wordpress/fatal.php',
				`<?php
					undefined_function_that_does_not_exist();
					`
			);
			const fatalResponse = await fetch(
				new URL('/fatal.php', cliServer.serverUrl)
			);
			// In streaming mode, headers are sent before exit code
			// is known, so the status may be 200. The key assertion
			// is that the server does not crash.
			expect(fatalResponse.status).toBeLessThan(600);
		}, 60_000);

		test('should handle client disconnect during streaming', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			// PHP script that produces a large stream (enough to
			// read a chunk, but finite so the worker is freed)
			await cliServer.playground.writeFile(
				'/wordpress/large-stream.php',
				`<?php
					for ($i = 0; $i < 1000; $i++) {
						echo str_repeat("x", 1024) . "\\n";
						flush();
					}
				`
			);

			const controller = new AbortController();
			const response = await fetch(
				new URL('/large-stream.php', cliServer.serverUrl),
				{ signal: controller.signal }
			);

			// Read at least one chunk to confirm streaming started
			const reader = response.body!.getReader();
			const { done } = await reader.read();
			expect(done).toBe(false);

			// Abort mid-stream
			reader.cancel();
			controller.abort();

			// Wait for the PHP script to finish and free the worker
			await new Promise((r) => setTimeout(r, 2000));

			// Server should still be responsive
			await cliServer.playground.writeFile(
				'/wordpress/health.php',
				`<?php echo 'ok';`
			);
			const healthCheck = await fetch(
				new URL('/health.php', cliServer.serverUrl)
			);
			expect(healthCheck.status).toBe(200);
		}, 60_000);
	});

	describe('internal cookie store', () => {
		test('should persist cookies across requests when enabled', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				internalCookieStore: true,
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			// Write a PHP script that sets a cookie
			await cliServer.playground.writeFile(
				'/wordpress/set-cookie.php',
				'<?php setcookie("test_cookie", "hello", 0, "/"); echo "cookie set"; ?>'
			);
			// Write a PHP script that reads and echoes the cookie
			await cliServer.playground.writeFile(
				'/wordpress/read-cookie.php',
				'<?php echo isset($_COOKIE["test_cookie"]) ? $_COOKIE["test_cookie"] : "no cookie"; ?>'
			);

			// First request: set the cookie
			const setUrl = new URL('/set-cookie.php', cliServer.serverUrl);
			const setResponse = await fetch(setUrl);
			expect(setResponse.status).toBe(200);
			expect(await setResponse.text()).toContain('cookie set');

			// Second request: the cookie should be sent by the internal store
			const readUrl = new URL('/read-cookie.php', cliServer.serverUrl);
			const readResponse = await fetch(readUrl);
			expect(readResponse.status).toBe(200);
			expect(await readResponse.text()).toContain('hello');
		});

		test('should strip Set-Cookie headers from responses when enabled', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				internalCookieStore: true,
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			await cliServer.playground.writeFile(
				'/wordpress/set-cookie.php',
				'<?php setcookie("test_cookie", "hello", 0, "/"); echo "ok"; ?>'
			);

			const url = new URL('/set-cookie.php', cliServer.serverUrl);
			// Use http.get to inspect raw headers (fetch may hide some)
			const res = await new Promise<http.IncomingMessage>(
				(resolve, reject) => {
					const req = http.get(url, resolve);
					req.on('error', reject);
					req.end();
				}
			);
			// Set-Cookie should be stripped from the response
			expect(res.headers['set-cookie']).toBeUndefined();
		});

		test('should not use internal cookie store when disabled', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				// internalCookieStore defaults to false
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			await cliServer.playground.writeFile(
				'/wordpress/set-cookie.php',
				'<?php setcookie("test_cookie", "hello", 0, "/"); echo "cookie set"; ?>'
			);
			await cliServer.playground.writeFile(
				'/wordpress/read-cookie.php',
				'<?php echo isset($_COOKIE["test_cookie"]) ? $_COOKIE["test_cookie"] : "no cookie"; ?>'
			);

			// First request: set the cookie
			const setUrl = new URL('/set-cookie.php', cliServer.serverUrl);
			const setResponse = await fetch(setUrl);
			expect(setResponse.status).toBe(200);

			// Second request: cookie should NOT be present (no browser to store it)
			const readUrl = new URL('/read-cookie.php', cliServer.serverUrl);
			const readResponse = await fetch(readUrl);
			expect(readResponse.status).toBe(200);
			expect(await readResponse.text()).toContain('no cookie');
		});

		test('should replace browser-sent cookies with stored cookies when enabled', async () => {
			await using cliServer = await runCLI({
				command: 'server',
				internalCookieStore: true,
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});

			await cliServer.playground.writeFile(
				'/wordpress/set-cookie.php',
				'<?php setcookie("internal", "from_store", 0, "/"); echo "ok"; ?>'
			);
			await cliServer.playground.writeFile(
				'/wordpress/read-cookies.php',
				'<?php echo "internal=" . ($_COOKIE["internal"] ?? "none") . ";browser=" . ($_COOKIE["browser"] ?? "none"); ?>'
			);

			// First: set a cookie via the internal store
			const setUrl = new URL('/set-cookie.php', cliServer.serverUrl);
			await fetch(setUrl);

			// Second: send a request with a browser cookie — it should be replaced
			const readUrl = new URL('/read-cookies.php', cliServer.serverUrl);
			const res = await new Promise<http.IncomingMessage>(
				(resolve, reject) => {
					const req = http.get(
						readUrl,
						{
							headers: {
								cookie: 'browser=from_browser',
							},
						},
						resolve
					);
					req.on('error', reject);
					req.end();
				}
			);

			const chunks: Uint8Array[] = [];
			for await (const chunk of res) {
				chunks.push(chunk);
			}
			const body = Buffer.concat(chunks).toString();
			// Internal store cookie should be present
			expect(body).toContain('internal=from_store');
			// Browser cookie should be replaced (not present)
			expect(body).toContain('browser=none');
		});
	});

	describe('async dispose', () => {
		test('should clean up the CLI server when disposed', async () => {
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			await using cliResult = (await parseOptionsAndRunCLI([
				'server',
				'--wordpress-install-mode=do-not-attempt-installing',
				'--skip-sqlite-setup',
				'--verbosity=quiet',
				'--port=0',
			])) as CLIServerResult;
			const cliServer = cliResult[internalsKeyForTesting].cliServer;

			const asyncDisposeSpy = vi
				.spyOn(cliServer, Symbol.asyncDispose)
				.mockImplementation((() => {}) as any);

			try {
				await cliResult[Symbol.asyncDispose]();
				expect(asyncDisposeSpy).toHaveBeenCalled();
			} finally {
				asyncDisposeSpy.mockRestore();
			}
		});
	});

	describe('WP_DEBUG constants', () => {
		async function getConstants(cliArgs: string[]) {
			await using cliResult = (await parseOptionsAndRunCLI([
				'server',
				'--wordpress-install-mode=do-not-attempt-installing',
				'--skip-sqlite-setup',
				'--verbosity=quiet',
				'--port=0',
				'--workers=1',
				...cliArgs,
			])) as CLIServerResult;
			const cliServer = cliResult[internalsKeyForTesting].cliServer;
			await cliServer.playground.writeFile(
				'/wordpress/check-consts.php',
				`<?php
				echo json_encode([
					'WP_DEBUG' => defined('WP_DEBUG') ? WP_DEBUG : '__UNDEFINED__',
					'WP_DEBUG_LOG' => defined('WP_DEBUG_LOG') ? WP_DEBUG_LOG : '__UNDEFINED__',
					'WP_DEBUG_DISPLAY' => defined('WP_DEBUG_DISPLAY') ? WP_DEBUG_DISPLAY : '__UNDEFINED__',
				]);
				`
			);
			const response = await fetch(
				new URL('/check-consts.php', cliServer.serverUrl)
			);
			return JSON.parse(await response.text());
		}

		test('should override WP_DEBUG constants via --define-bool', async () => {
			// Confirm default values before confirming they can be overridden.
			const defaultConstants = await getConstants([]);
			expect(defaultConstants.WP_DEBUG).toBe(true);
			expect(defaultConstants.WP_DEBUG_LOG).toBe(true);
			expect(defaultConstants.WP_DEBUG_DISPLAY).toBe(false);

			const constants = await getConstants([
				'--define-bool',
				'WP_DEBUG',
				'false',
				'--define-bool',
				'WP_DEBUG_LOG',
				'false',
				'--define-bool',
				'WP_DEBUG_DISPLAY',
				'true',
			]);
			expect(constants.WP_DEBUG).toBe(false);
			expect(constants.WP_DEBUG_LOG).toBe(false);
			expect(constants.WP_DEBUG_DISPLAY).toBe(true);
		});

		test('should override WP_DEBUG constants via --define-number', async () => {
			// Confirm default values before confirming they can be overridden.
			const defaultConstants = await getConstants([]);
			expect(defaultConstants.WP_DEBUG).toBe(true);
			expect(defaultConstants.WP_DEBUG_LOG).toBe(true);
			expect(defaultConstants.WP_DEBUG_DISPLAY).toBe(false);

			const constants = await getConstants([
				'--define-number',
				'WP_DEBUG',
				'0',
				'--define-number',
				'WP_DEBUG_LOG',
				'0',
				'--define-number',
				'WP_DEBUG_DISPLAY',
				'1',
			]);
			expect(constants.WP_DEBUG).toBe(0);
			expect(constants.WP_DEBUG_LOG).toBe(0);
			expect(constants.WP_DEBUG_DISPLAY).toBe(1);
		});

		test('should override WP_DEBUG constants via --define', async () => {
			// Confirm default values before confirming they can be overridden.
			const defaultConstants = await getConstants([]);
			expect(defaultConstants.WP_DEBUG).toBe(true);
			expect(defaultConstants.WP_DEBUG_LOG).toBe(true);
			expect(defaultConstants.WP_DEBUG_DISPLAY).toBe(false);

			const constants = await getConstants([
				'--define',
				'WP_DEBUG',
				'false',
				'--define',
				'WP_DEBUG_LOG',
				'false',
				'--define',
				'WP_DEBUG_DISPLAY',
				'true',
			]);
			expect(constants.WP_DEBUG).toBe('false');
			expect(constants.WP_DEBUG_LOG).toBe('false');
			expect(constants.WP_DEBUG_DISPLAY).toBe('true');
		});
	});

	describe('php.ini entries', () => {
		async function getIniValue(name: string, cliArgs: string[]) {
			await using cliResult = (await parseOptionsAndRunCLI([
				'server',
				'--wordpress-install-mode=do-not-attempt-installing',
				'--skip-sqlite-setup',
				'--verbosity=quiet',
				'--port=0',
				'--workers=1',
				...cliArgs,
			])) as CLIServerResult;
			const cliServer = cliResult[internalsKeyForTesting].cliServer;
			await cliServer.playground.writeFile(
				'/wordpress/check-ini.php',
				`<?php echo ini_get(${JSON.stringify(name)});`
			);
			const response = await fetch(
				new URL('/check-ini.php', cliServer.serverUrl)
			);
			return await response.text();
		}

		test('should set a php.ini entry via --php-ini', async () => {
			// Confirm the default value before confirming it can be overridden.
			expect(await getIniValue('memory_limit', [])).not.toBe('777M');

			expect(
				await getIniValue('memory_limit', [
					'--php-ini',
					'memory_limit',
					'777M',
				])
			).toBe('777M');
		});

		test('should set an extension entry via --php-ini', async () => {
			// Confirm the value Xdebug ships before confirming it can be
			// overridden. php.ini alone cannot override it, because PHP reads
			// the extension ini file afterwards.
			expect(await getIniValue('xdebug.mode', ['--xdebug'])).not.toBe(
				'develop,trace,profile'
			);

			expect(
				await getIniValue('xdebug.mode', [
					'--xdebug',
					'--php-ini',
					'xdebug.mode',
					'develop,trace,profile',
				])
			).toBe('develop,trace,profile');
		});

		test('should set a php.ini entry under the Blueprints v2 handler', async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-test-')
			);
			const blueprintPath = path.join(tmpDir, 'blueprint.json');
			await writeFile(blueprintPath, JSON.stringify({ version: 2 }));
			try {
				expect(
					await getIniValue('memory_limit', [
						`--blueprint=${blueprintPath}`,
						'--php-ini',
						'memory_limit',
						'777M',
					])
				).toBe('777M');
			} finally {
				rmSync(tmpDir, { recursive: true });
			}
		});
	});

	describe('spawned PHP child processes', () => {
		// Regression test for #4841: child PHP workers spawned via proc_open()
		// (and nested grandchildren) must receive the parent's post-install
		// mounts once WordPress has booted, in both Blueprints v1 and v2.
		test.each([1, 2] as const)(
			'should expose post-install mounts (Blueprints v%i)',
			async (blueprintVersion) => {
				const hostTmpDir = await mkdtemp(
					path.join(tmpdir(), 'playground-test-spawn-mount-')
				);
				const hostPluginDir = path.join(hostTmpDir, 'spawn-mount-test');
				mkdirSync(hostPluginDir);
				writeFileSync(
					path.join(hostPluginDir, 'marker.txt'),
					'mounted-in-child'
				);

				try {
					await using cliServer = await runCLI({
						command: 'server',
						workers: 1,
						wordpressInstallMode: 'do-not-attempt-installing',
						skipSqliteSetup: true,
						blueprint:
							blueprintVersion === 2 ? { version: 2 } : undefined,
						mount: [
							{
								hostPath: hostPluginDir,
								vfsPath:
									'/wordpress/wp-content/plugins/spawn-mount-test',
							},
						],
					});

					const response = await cliServer.playground.run({
						code: `<?php
							$markerPath = '/wordpress/wp-content/plugins/spawn-mount-test/marker.txt';
							$grandchildCode = 'echo is_file(' . var_export($markerPath, true) . ') ? file_get_contents(' . var_export($markerPath, true) . ') : "missing";';
							$childCode = '
								$marker = is_file(' . var_export($markerPath, true) . ') ? file_get_contents(' . var_export($markerPath, true) . ') : "missing";
								$p = proc_open(["php", "-r", ' . var_export($grandchildCode, true) . '], [1 => ["pipe", "w"], 2 => ["pipe", "w"]], $pipes);
								$grandchild = stream_get_contents($pipes[1]);
								fclose($pipes[1]);
								fclose($pipes[2]);
								proc_close($p);
								echo "child:" . $marker . "|grandchild:" . $grandchild;
							';
							$process = proc_open(
								['php', '-r', $childCode],
								[1 => ['pipe', 'w'], 2 => ['pipe', 'w']],
								$pipes
							);
							$stdout = stream_get_contents($pipes[1]);
							$stderr = stream_get_contents($pipes[2]);
							fclose($pipes[1]);
							fclose($pipes[2]);
							$exitCode = proc_close($process);
							echo json_encode([
								'exitCode' => $exitCode,
								'stdout' => $stdout,
								'stderr' => $stderr,
							]);
						`,
					});

					expect(JSON.parse(response.text)).toEqual({
						exitCode: 0,
						stdout: 'child:mounted-in-child|grandchild:mounted-in-child',
						stderr: '',
					});
				} finally {
					rmSync(hostTmpDir, { recursive: true, force: true });
				}
			}
		);

		test.each([1, 2] as const)(
			'should not expose post-install mounts during WordPress installation (Blueprints v%i)',
			async (blueprintVersion) => {
				const hostTmpDir = await mkdtemp(
					path.join(tmpdir(), 'playground-test-install-spawn-mount-')
				);
				const hostMuPluginsDir = path.join(hostTmpDir, 'mu-plugins');
				const hostPluginDir = path.join(hostTmpDir, 'spawn-mount-test');
				const probeResultHostPath = path.join(
					hostMuPluginsDir,
					'install-probe-result.json'
				);
				mkdirSync(hostMuPluginsDir);
				mkdirSync(hostPluginDir);
				writeFileSync(
					path.join(hostPluginDir, 'marker.txt'),
					'mounted-in-child'
				);
				writeFileSync(
					path.join(
						hostMuPluginsDir,
						'install-phase-spawn-probe.php'
					),
					`<?php
if ( defined( 'WP_INSTALLING' ) && WP_INSTALLING && ! is_file( '/wordpress/wp-content/mu-plugins/install-probe-result.json' ) ) {
	$markerPath = '/wordpress/wp-content/plugins/spawn-mount-test/marker.txt';
	$parent = is_file( $markerPath ) ? file_get_contents( $markerPath ) : 'missing';
	$childCode = 'echo is_file(' . var_export( $markerPath, true ) . ') ? file_get_contents(' . var_export( $markerPath, true ) . ') : "missing";';
	$process = proc_open(
		[ 'php', '-r', $childCode ],
		[ 1 => [ 'pipe', 'w' ], 2 => [ 'pipe', 'w' ] ],
		$pipes
	);
	$stdout = stream_get_contents( $pipes[1] );
	$stderr = stream_get_contents( $pipes[2] );
	fclose( $pipes[1] );
	fclose( $pipes[2] );
	$exitCode = proc_close( $process );
	file_put_contents(
		'/wordpress/wp-content/mu-plugins/install-probe-result.json',
		json_encode( [
			'wpInstalling' => true,
			'parent'       => $parent,
			'child'        => $stdout,
			'exitCode'     => $exitCode,
			'stderr'       => $stderr,
		] )
	);
}
`
				);

				try {
					await using cliServer = await runCLI({
						command: 'server',
						workers: 1,
						blueprint:
							blueprintVersion === 2 ? { version: 2 } : undefined,
						'mount-before-install': [
							{
								hostPath: hostMuPluginsDir,
								vfsPath: '/wordpress/wp-content/mu-plugins',
							},
						],
						mount: [
							{
								hostPath: hostPluginDir,
								vfsPath:
									'/wordpress/wp-content/plugins/spawn-mount-test',
							},
						],
					});

					expect(existsSync(probeResultHostPath)).toBe(true);
					expect(
						JSON.parse(await readFile(probeResultHostPath, 'utf8'))
					).toEqual({
						wpInstalling: true,
						parent: 'missing',
						child: 'missing',
						exitCode: 0,
						stderr: '',
					});

					const postInstallResponse = await cliServer.playground.run({
						code: `<?php
							$markerPath = '/wordpress/wp-content/plugins/spawn-mount-test/marker.txt';
							$parent = is_file($markerPath) ? file_get_contents($markerPath) : 'missing';
							$childCode = 'echo is_file(' . var_export($markerPath, true) . ') ? file_get_contents(' . var_export($markerPath, true) . ') : "missing";';
							$process = proc_open(
								['php', '-r', $childCode],
								[1 => ['pipe', 'w'], 2 => ['pipe', 'w']],
								$pipes
							);
							$stdout = stream_get_contents($pipes[1]);
							$stderr = stream_get_contents($pipes[2]);
							fclose($pipes[1]);
							fclose($pipes[2]);
							$exitCode = proc_close($process);
							echo json_encode([
								'parent' => $parent,
								'child' => $stdout,
								'exitCode' => $exitCode,
								'stderr' => $stderr,
							]);
						`,
					});

					expect(JSON.parse(postInstallResponse.text)).toEqual({
						parent: 'mounted-in-child',
						child: 'mounted-in-child',
						exitCode: 0,
						stderr: '',
					});
				} finally {
					rmSync(hostTmpDir, { recursive: true, force: true });
				}
			},
			120000
		);

		test.each([1, 2] as const)(
			'should terminate spawned child workers when boot fails repeatedly (Blueprints v%i)',
			async (blueprintVersion) => {
				const hostTmpDir = await mkdtemp(
					path.join(tmpdir(), 'playground-test-failed-spawn-')
				);
				const hostPluginDir = path.join(hostTmpDir, 'spawn-mount-test');
				const renamedHostPluginDir = path.join(
					hostTmpDir,
					'spawn-mount-test-moved'
				);
				mkdirSync(hostPluginDir);
				writeFileSync(
					path.join(hostPluginDir, 'marker.txt'),
					'mounted-in-child'
				);

				const runChildPhp = async (
					playground: RunCLIServer['playground']
				) => {
					const response = await playground.run({
						code: `<?php
							$process = proc_open(
								['php', '-r', 'echo "ran";'],
								[1 => ['pipe', 'w'], 2 => ['pipe', 'w']],
								$pipes
							);
							$stdout = stream_get_contents($pipes[1]);
							$stderr = stream_get_contents($pipes[2]);
							fclose($pipes[1]);
							fclose($pipes[2]);
							$exitCode = proc_close($process);
							echo json_encode([
								'exitCode' => $exitCode,
								'stdout' => $stdout,
								'stderr' => $stderr,
							]);
						`,
					});
					return JSON.parse(response.text);
				};

				try {
					await using cliServer = await runCLI({
						command: 'server',
						workers: 1,
						wordpressInstallMode: 'do-not-attempt-installing',
						skipSqliteSetup: true,
						blueprint:
							blueprintVersion === 2 ? { version: 2 } : undefined,
						mount: [
							{
								hostPath: hostPluginDir,
								vfsPath:
									'/wordpress/wp-content/plugins/spawn-mount-test',
							},
						],
					});

					const getSpawnedWorkerCount = () =>
						(
							cliServer.playground as unknown as {
								__internal_getSpawnedWorkerCount: () => Promise<number>;
							}
						).__internal_getSpawnedWorkerCount();

					expect(await getSpawnedWorkerCount()).toBe(0);

					// Rename the mounted host directory so child bootRequestHandler()
					// fails when applying post-install mounts.
					await rename(hostPluginDir, renamedHostPluginDir);
					try {
						const firstAttempt = await runChildPhp(
							cliServer.playground
						);
						expect(firstAttempt.exitCode).toBe(1);

						const secondAttempt = await runChildPhp(
							cliServer.playground
						);
						expect(secondAttempt.exitCode).toBe(1);

						// Both failed child workers must have been terminated.
						await vi.waitFor(async () => {
							expect(await getSpawnedWorkerCount()).toBe(0);
						});
					} finally {
						if (existsSync(renamedHostPluginDir)) {
							await rename(renamedHostPluginDir, hostPluginDir);
						}
					}

					// After restoring the host directory, spawning succeeds and cleans up.
					const thirdAttempt = await runChildPhp(
						cliServer.playground
					);
					expect(thirdAttempt).toEqual({
						exitCode: 0,
						stdout: 'ran',
						stderr: '',
					});
					await vi.waitFor(async () => {
						expect(await getSpawnedWorkerCount()).toBe(0);
					});
				} finally {
					rmSync(hostTmpDir, { recursive: true, force: true });
				}
			}
		);
	});

	describe('return types', () => {
		// These tests need a real ZIP, but not a full WordPress install. A tiny
		// local site keeps the Windows run well below the default test timeout.
		const snapshotBlueprint: RunCLIArgs['blueprint'] = {
			steps: [
				{
					step: 'runPHP',
					code: `<?php
						mkdir('/wordpress', 0777, true);
						file_put_contents('/wordpress/index.php', '');
					`,
				},
			],
		};

		test('runCLI returns void for run-blueprint command', async () => {
			const result = await runCLI({
				command: 'run-blueprint',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			expect(result).toBeUndefined();
		});

		test('runCLI returns void for build-snapshot command', async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-snapshot-test-')
			);
			const outfile = path.join(tmpDir, 'snapshot.zip');
			try {
				const result = await runCLI({
					command: 'build-snapshot',
					wordpressInstallMode: 'do-not-attempt-installing',
					skipSqliteSetup: true,
					blueprint: snapshotBlueprint,
					outfile,
					workers: 1,
				});
				expect(result).toBeUndefined();
				expect(existsSync(outfile)).toBe(true);
			} finally {
				rmSync(tmpDir, { recursive: true });
			}
		});

		test('runCLI returns RunCLIServer for server command', async () => {
			await using result = await runCLI({
				command: 'server',
				wordpressInstallMode: 'do-not-attempt-installing',
				skipSqliteSetup: true,
				blueprint: undefined,
			});
			expect(result).toBeDefined();
			expect(result.serverUrl).toMatch(/^http:\/\//);
			expect(result[Symbol.asyncDispose]).toBeTypeOf('function');
		});

		test('runCLI returns exit code for php command', async () => {
			const stdoutSpy = vi
				.spyOn(process.stdout, 'write')
				.mockImplementation(() => true);
			try {
				const exitCode = await runCLI({
					command: 'php',
					_: ['php', '-r', 'echo 1;'],
					wordpressInstallMode: 'do-not-attempt-installing',
					skipSqliteSetup: true,
					blueprint: undefined,
				});
				expect(exitCode).toBeTypeOf('number');
				expect(exitCode).toBe(0);
			} finally {
				stdoutSpy.mockRestore();
			}
		});

		test('parseOptionsAndRunCLI returns CLIExitResult for run-blueprint', async () => {
			const result = await parseOptionsAndRunCLI([
				'run-blueprint',
				'--wordpress-install-mode=do-not-attempt-installing',
				'--skip-sqlite-setup',
				'--verbosity=quiet',
			]);
			expect('exitCode' in result).toBe(true);
			expect((result as CLIExitResult).exitCode).toBe(0);
		});

		test('parseOptionsAndRunCLI returns CLIServerResult for server', async () => {
			await using result = (await parseOptionsAndRunCLI([
				'server',
				'--wordpress-install-mode=do-not-attempt-installing',
				'--skip-sqlite-setup',
				'--verbosity=quiet',
				'--port=0',
			])) as CLIServerResult;
			expect(Symbol.asyncDispose in result).toBe(true);
			expect('exitCode' in result).toBe(false);
		});

		test('parseOptionsAndRunCLI returns CLIExitResult for build-snapshot', async () => {
			const tmpDir = await mkdtemp(
				path.join(tmpdir(), 'playground-snapshot-test-')
			);
			const outfile = path.join(tmpDir, 'snapshot.zip');
			const blueprintPath = path.join(tmpDir, 'blueprint.json');
			try {
				await writeFile(
					blueprintPath,
					JSON.stringify(snapshotBlueprint)
				);
				const result = await parseOptionsAndRunCLI([
					'build-snapshot',
					`--outfile=${outfile}`,
					`--blueprint=${blueprintPath}`,
					'--wordpress-install-mode=do-not-attempt-installing',
					'--skip-sqlite-setup',
					'--verbosity=quiet',
				]);
				expect('exitCode' in result).toBe(true);
				expect((result as CLIExitResult).exitCode).toBe(0);
			} finally {
				rmSync(tmpDir, { recursive: true });
			}
		});

		test('parseOptionsAndRunCLI returns CLIExitResult for php command', async () => {
			const stdoutSpy = vi
				.spyOn(process.stdout, 'write')
				.mockImplementation(() => true);
			try {
				const result = await parseOptionsAndRunCLI([
					'php',
					'--wordpress-install-mode=do-not-attempt-installing',
					'--skip-sqlite-setup',
					'--verbosity=quiet',
					'--',
					'-r',
					'echo 1;',
				]);
				expect('exitCode' in result).toBe(true);
				expect((result as CLIExitResult).exitCode).toBe(0);
			} finally {
				stdoutSpy.mockRestore();
			}
		});

		test('parseOptionsAndRunCLI returns CLIExitResult for invalid command', async () => {
			const consoleSpy = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				const result = await parseOptionsAndRunCLI([
					'not-a-real-command',
				]);
				expect(result).toHaveProperty('exitCode', 1);
			} finally {
				consoleSpy.mockRestore();
			}
		});

		test('parseOptionsAndRunCLI returns CLIExitResult for missing command', async () => {
			const consoleSpy = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				const result = await parseOptionsAndRunCLI([]);
				expect(result).toHaveProperty('exitCode', 1);
			} finally {
				consoleSpy.mockRestore();
			}
		});

		test('parseOptionsAndRunCLI throws for unexpected errors', async () => {
			const stderrSpy = vi
				.spyOn(process.stderr, 'write')
				.mockImplementation(() => true);
			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--phpmyadmin',
						'--skip-sqlite-setup',
					])
				).rejects.toThrow(
					'The --phpmyadmin option requires SQLite setup. Remove --skip-sqlite-setup to use phpMyAdmin.'
				);
			} finally {
				stderrSpy.mockRestore();
			}
		});
	});

	describe('worker count', () => {
		async function getWorkerCount(cliArgs: string[]) {
			const exitSpy = vi
				.spyOn(process, 'exit')
				.mockImplementation((() => {}) as any);
			try {
				await using cliResult = (await parseOptionsAndRunCLI([
					'server',
					'--wordpress-install-mode=do-not-attempt-installing',
					'--skip-sqlite-setup',
					'--verbosity=quiet',
					'--port=0',
					...cliArgs,
				])) as CLIServerResult;
				const cliServer = cliResult[internalsKeyForTesting].cliServer;
				return cliServer[internalsKeyForTesting].workerThreadCount;
			} finally {
				exitSpy.mockRestore();
			}
		}

		const defaultExpected = Math.min(6, Math.max(1, os.cpus().length - 1));
		const autoExpected = Math.max(1, os.cpus().length - 1);

		test('defaults to min(6, cpus-1) when --workers is not set', async () => {
			expect(await getWorkerCount([])).toBe(defaultExpected);
		});

		test('honors an explicit --workers=3', async () => {
			expect(await getWorkerCount(['--workers=3'])).toBe(3);
		});

		test('honors --workers=1 (single-worker bootstrap path)', async () => {
			expect(await getWorkerCount(['--workers=1'])).toBe(1);
		});

		test('--workers=auto uses max(1, cpus-1)', async () => {
			expect(await getWorkerCount(['--workers=auto'])).toBe(autoExpected);
		});

		async function expectInvalidWorkersValue(value: string) {
			const consoleErrorSpy = vi
				.spyOn(console, 'error')
				.mockImplementation(() => {});
			try {
				await expect(
					parseOptionsAndRunCLI([
						'server',
						'--wordpress-install-mode=do-not-attempt-installing',
						'--skip-sqlite-setup',
						'--verbosity=quiet',
						'--port=0',
						`--workers=${value}`,
					])
				).rejects.toThrow(`Invalid --workers value "${value}"`);
			} finally {
				consoleErrorSpy.mockRestore();
			}
		}

		test('--workers=0 fails with a clear error', async () => {
			await expectInvalidWorkersValue('0');
		});

		test('--workers=abc fails with a clear error', async () => {
			await expectInvalidWorkersValue('abc');
		});

		async function getWarnCallsForWorkersArgs(
			cliArgs: string[],
			cpuCount: number
		) {
			const cpusStub = vi
				.spyOn(os, 'cpus')
				.mockReturnValue(new Array(cpuCount).fill({}) as os.CpuInfo[]);
			const warnSpy = vi
				.spyOn(logger, 'warn')
				.mockImplementation(() => {});
			try {
				await getWorkerCount(cliArgs);
				return warnSpy.mock.calls
					.map((call) => call.join(' '))
					.join('\n');
			} finally {
				warnSpy.mockRestore();
				cpusStub.mockRestore();
			}
		}

		test('does not warn when the default worker count is 6 on a large host', async () => {
			const warnCalls = await getWarnCallsForWorkersArgs([], 8);
			expect(warnCalls).not.toMatch(/below the recommended threshold/);
			expect(warnCalls).not.toMatch(
				/default worker count has been reduced/
			);
		});

		test('warns that the default was CPU-reduced on a small host', async () => {
			const warnCalls = await getWarnCallsForWorkersArgs([], 4);
			expect(warnCalls).toMatch(
				/default worker count has been reduced to 3 because this machine has only 4 CPU\(s\)/
			);
		});

		test('warns when the user explicitly sets --workers below 6', async () => {
			const warnCalls = await getWarnCallsForWorkersArgs(
				['--workers=3'],
				8
			);
			expect(warnCalls).toMatch(
				/Worker count \(3\) is below the recommended threshold \(6\)/
			);
			expect(warnCalls).not.toMatch(
				/default worker count has been reduced/
			);
		});

		test('warns when --workers=auto resolves below 6 on small hosts', async () => {
			const warnCalls = await getWarnCallsForWorkersArgs(
				['--workers=auto'],
				4
			);
			expect(warnCalls).toMatch(
				/Worker count \(3\) is below the recommended threshold \(6\)/
			);
		});

		test('does not warn when --workers is set to 6 or above', async () => {
			const warnCalls = await getWarnCallsForWorkersArgs(
				['--workers=6'],
				8
			);
			expect(warnCalls).not.toMatch(/below the recommended threshold/);
			expect(warnCalls).not.toMatch(
				/default worker count has been reduced/
			);
		});

		test('--experimental-multi-worker warns and still starts', async () => {
			const warnSpy = vi
				.spyOn(logger, 'warn')
				.mockImplementation(() => {});
			try {
				const count = await getWorkerCount([
					'--experimental-multi-worker=4',
				]);
				// Value is ignored; default applies.
				expect(count).toBe(defaultExpected);
				const warnCalls = warnSpy.mock.calls
					.map((call) => call.join(' '))
					.join('\n');
				expect(warnCalls).toMatch(/--experimental-multi-worker/);
				expect(warnCalls).toMatch(/--workers/);
			} finally {
				warnSpy.mockRestore();
			}
		});
	});

	describe('port in use', () => {
		test('should error when explicit port is already in use', async () => {
			const port = 12345;
			const blockingServer = http.createServer();
			await new Promise<void>((resolve) => {
				blockingServer.listen(port, () => resolve());
			});

			try {
				await expect(
					runCLI({
						command: 'server',
						port,
					})
				).rejects.toThrow(`EADDRINUSE`);
			} finally {
				blockingServer.close();
			}
		});

		test('should use a random port when default port is already in use', async () => {
			const port = 12345;
			const blockingServer = http.createServer();
			await new Promise<void>((resolve) => {
				blockingServer.listen(port, () => resolve());
			});

			try {
				await using cliServer = await runCLI({
					command: 'server',
					wordpressInstallMode: 'do-not-attempt-installing',
					skipSqliteSetup: true,
					blueprint: undefined,
				});

				const assignedPort = new URL(cliServer.serverUrl).port;
				expect(Number(assignedPort)).not.toBe(port);
				expect(Number(assignedPort)).toBeGreaterThan(0);
			} finally {
				blockingServer.close();
			}
		});
	});
});

describe('resolveWorkerCount', () => {
	function withCpus<T>(count: number, fn: () => T): T {
		const stub = vi
			.spyOn(os, 'cpus')
			.mockReturnValue(new Array(count).fill({}) as os.CpuInfo[]);
		try {
			return fn();
		} finally {
			stub.mockRestore();
		}
	}

	test('default caps at 6 on large hosts', () => {
		withCpus(16, () => {
			expect(resolveWorkerCount(undefined)).toBe(6);
		});
	});

	test('default shrinks to cpus-1 on small hosts', () => {
		withCpus(4, () => {
			expect(resolveWorkerCount(undefined)).toBe(3);
		});
	});

	test('default is at least 1 on single-core hosts', () => {
		withCpus(1, () => {
			expect(resolveWorkerCount(undefined)).toBe(1);
		});
	});

	test('default is at least 1 when os.cpus() returns an empty array', () => {
		withCpus(0, () => {
			expect(resolveWorkerCount(undefined)).toBe(1);
		});
	});

	test('auto returns cpus-1 without the 6 cap', () => {
		withCpus(16, () => {
			expect(resolveWorkerCount('auto')).toBe(15);
		});
	});

	test('auto is at least 1 on single-core hosts', () => {
		withCpus(1, () => {
			expect(resolveWorkerCount('auto')).toBe(1);
		});
	});

	test('explicit number is honored verbatim', () => {
		withCpus(2, () => {
			expect(resolveWorkerCount(32)).toBe(32);
			expect(resolveWorkerCount(1)).toBe(1);
		});
	});
});

async function extractZip(zipPath: string, extractTo: string) {
	const extractRoot = path.resolve(extractTo);
	const zipStream = decodeZip(new Blob([await readFile(zipPath)]).stream());
	for await (const file of zipStream) {
		const target = path.resolve(extractRoot, file.name);
		if (
			target !== extractRoot &&
			!target.startsWith(`${extractRoot}${path.sep}`)
		) {
			throw new Error(
				`Refusing to extract ZIP entry outside target: ${file.name}`
			);
		}
		if (file.type === 'directory' || file.name.endsWith('/')) {
			await mkdir(target, { recursive: true });
			continue;
		}
		await mkdir(path.dirname(target), { recursive: true });
		await writeFile(target, new Uint8Array(await file.arrayBuffer()));
	}
}

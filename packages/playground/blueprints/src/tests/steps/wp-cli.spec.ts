import type { PHP } from '@php-wasm/universal';
import { splitShellCommand, wpCLI } from '../../lib/steps/wp-cli';
import { readFileSync } from 'fs';
import { join } from 'path';
import {
	getSqliteDriverModule,
	getWordPressModule,
} from '@wp-playground/wordpress-builds';
import { bootWordPressAndRequestHandler } from '@wp-playground/wordpress';
import { loadNodeRuntime } from '@php-wasm/node';
import { RecommendedPHPVersion } from '@wp-playground/common';

const phpVersion = RecommendedPHPVersion;
describe('Blueprint step wpCLI', () => {
	let php: PHP;

	beforeEach(async () => {
		const handler = await bootWordPressAndRequestHandler({
			createPhpRuntime: async () => await loadNodeRuntime(phpVersion),
			siteUrl: 'http://playground-domain/',
			sapiName: 'cli',

			wordPressZip: await getWordPressModule(),
			sqliteIntegrationPluginZip: await getSqliteDriverModule(),
			createFiles: {
				'/tmp/wp-cli.phar': readFileSync(
					join(__dirname, '../fixtures/wp-cli.phar')
				),
			},
		});
		php = await handler.getPrimaryPhp();
	});

	afterEach(() => {
		php.exit();
	});

	it('should run wp-cli commands', async () => {
		const result = await wpCLI(php, {
			command:
				"wp post create --post_title='Test post' --post_excerpt='Some content' --no-color",
		});
		expect(result.text).toContain('Created post 4');
	});

	it('should succeed when there is STDERR output but exit code is 0', async () => {
		await php.writeFile(
			'/tmp/test-stderr.php',
			`<?php
			fwrite(STDERR, "PHP Deprecated: Case statements followed by a semicolon (;) are deprecated\\n");
			echo "Command succeeded";
			exit(0);
			?>`
		);

		const result = await wpCLI(php, {
			command: 'wp eval-file /tmp/test-stderr.php --no-color',
		});

		expect(result.exitCode).toBe(0);
		expect(result.errors).toContain('PHP Deprecated');
		expect(result.text).toContain('Command succeeded');
	});

	it('should fail when exit code is non-zero even with error message', async () => {
		await php.writeFile(
			'/tmp/test-failure.php',
			`<?php
			fwrite(STDERR, "Error: Command failed\\n");
			exit(1);
			?>`
		);

		await expect(
			wpCLI(php, {
				command: 'wp eval-file /tmp/test-failure.php --no-color',
			})
		).rejects.toThrow('Error: Command failed');
	});

	it('should reject STDIN reads before a command can mutate state', async () => {
		const originalName = await wpCLI(php, {
			command: 'wp option get blogname --no-color',
		});

		await expect(
			wpCLI(php, {
				command: 'wp option update blogname --no-color',
			})
		).rejects.toThrow('does not support interactive input');

		const currentName = await wpCLI(php, {
			command: 'wp option get blogname --no-color',
		});
		expect(currentName.text).toBe(originalName.text);
	});

	it('should run wp db query through $wpdb instead of the mysql binary', async () => {
		const result = await wpCLI(php, {
			command:
				'wp db query "SELECT COUNT(*) AS posts FROM wp_posts" --no-color',
		});
		expect(result.text).toContain('| posts |');

		await expect(
			wpCLI(php, {
				command: 'wp db query "SELECT nope FROM wp_options" --no-color',
			})
		).rejects.toThrow('no such column: nope');
	});

	it('should run wp help without aborting', async () => {
		const rootHelp = await wpCLI(php, {
			command: 'wp help --no-color',
		});
		expect(rootHelp.exitCode).toBe(0);
		expect(rootHelp.text).toContain('NAME');

		const pluginHelp = await wpCLI(php, {
			command: 'wp help plugin --no-color',
		});
		expect(pluginHelp.exitCode).toBe(0);
		expect(pluginHelp.text).toContain('wp plugin');
	});

	it('should disable PAGER when unset for WP-CLI 3.x', async () => {
		await php.writeFile(
			'/tmp/mock-wp-cli-3.php',
			`<?php
			define( 'WP_CLI_VERSION', '3.0.1' );
			class WP_CLI {
				public static function add_command() {}
			}
			if ( in_array( '--preset-pager', $GLOBALS['argv'], true ) ) {
				putenv( 'PAGER=custom-pager' );
			}
			foreach ( $GLOBALS['argv'] as $arg ) {
				if ( str_starts_with( $arg, '--require=' ) ) {
					require substr( $arg, strlen( '--require=' ) );
				}
			}
			echo json_encode( [ 'pager' => getenv( 'PAGER' ) ] );
			`
		);

		const unsetResult = await wpCLI(php, {
			command: 'wp help',
			wpCliPath: '/tmp/mock-wp-cli-3.php',
		});
		expect(unsetResult.json).toEqual({ pager: '' });

		const presetResult = await wpCLI(php, {
			command: 'wp help --preset-pager',
			wpCliPath: '/tmp/mock-wp-cli-3.php',
		});
		expect(presetResult.json).toEqual({ pager: 'custom-pager' });
	});
});

describe('splitShellCommand', () => {
	it('Should split a shell command into an array', () => {
		const command =
			'wp post create --post_title="Test post" --post_excerpt="Some content"';
		const result = splitShellCommand(command);
		expect(result).toEqual([
			'wp',
			'post',
			'create',
			'--post_title=Test post',
			'--post_excerpt=Some content',
		]);
	});

	it('Should treat multiple spaces as a single space', () => {
		const command = 'ls    --wordpress   --playground --is-great';
		const result = splitShellCommand(command);
		expect(result).toEqual([
			'ls',
			'--wordpress',
			'--playground',
			'--is-great',
		]);
	});
});

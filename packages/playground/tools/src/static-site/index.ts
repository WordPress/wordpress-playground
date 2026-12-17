import type { UniversalPHP } from '@php-wasm/universal';
import { joinPaths } from '@php-wasm/util';

// Fetch the PHP runtime outside the WordPress directory. Pin both the revision
// and the bytes because these files execute with access to the user's WordPress site.
const stillPressURL =
	'https://raw.githubusercontent.com/adamziel/wp-extensions/a51d4b0081bbab0a45b157b49f9d699c86ca5179/static-site-generator/';
const integrityByFile = {
	'static-site-generator.php':
		'sha384-k26smnz8wWv5IwL8+d5cdzyCc2Km+8kNypFjD6QBuYsUkoHt2i9ohkpXO1PIXk6Y',
	'includes/class-path-utils.php':
		'sha384-doc5Jb7VxElPdIKEsWmBLXbZ673TG/Uy1v9hk1vi0bJMaekIAAi22bwCLyeL32Lh',
	'includes/class-plugin.php':
		'sha384-xKc1SJDLVGNYAeXNOTOwsRW9neFkuVD2xy0iWe+xAr3fXljdwfUTT6UdvxfUCMNs',
	'includes/class-static-exporter.php':
		'sha384-mPXoQfexrua6T5IQX/Rcvslc5iQRq+GSgNEYdObRdGYKy7/D4YuySZZNxK2pZU9Q',
	'includes/class-url-collector.php':
		'sha384-h1WaAgh18qsvXnYNB+6ITSkT8FzWiMLK+V9qT7Eiw1g9mFAkEFE9TtvibVQ4G+JM',
	'includes/class-url-rewriter.php':
		'sha384-eecJj79cRlP7mkMFMvLZBj8XU624+Lqb3d7/WKMk5ZbOCHp+7npp0xTaxJRV+tx/',
};

/**
 * Render the current site's public pages and linked assets into a portable ZIP.
 * The caller consumes the stream into a temporary destination and publishes it
 * only after this promise resolves. No plugin is activated on the source site.
 */
export async function exportStaticSite<T>(
	php: UniversalPHP,
	consume: (archive: ReadableStream<Uint8Array>) => Promise<T>
): Promise<T> {
	const wpLoad = joinPaths(await php.documentRoot, 'wp-load.php');
	if (!(await php.fileExists(wpLoad))) {
		throw new Error('Static export requires a WordPress installation.');
	}
	const files = await Promise.all(
		Object.entries(integrityByFile).map(async ([name, integrity]) => {
			const response = await fetch(new URL(name, stillPressURL), {
				integrity,
				credentials: 'omit',
				referrerPolicy: 'no-referrer',
			});
			if (!response.ok) {
				throw new Error(
					`Could not download StillPress: HTTP ${response.status}`
				);
			}
			return {
				name,
				bytes: new Uint8Array(await response.arrayBuffer()),
			};
		})
	);

	const directory = joinPaths('/tmp', 'static-site-' + crypto.randomUUID());
	await php.mkdir(joinPaths(directory, 'includes'));
	try {
		for (const { name, bytes } of files) {
			await php.writeFile(joinPaths(directory, name), bytes);
		}
		const response = await php.runStream({
			// @ts-ignore The CLI's source loader and Vite both resolve raw PHP imports.
			code: (await import('./export.php?raw')).default,
			env: { WP_LOAD_PATH: wpLoad, EXPORT_DIRECTORY: directory },
			usePrimaryPhp: true,
		});
		// A plugin can exit WordPress early with a successful status and an HTML error page.
		let size = 0;
		const archive = response.stdout.pipeThrough(
			new TransformStream<Uint8Array, Uint8Array>({
				transform(chunk, controller) {
					size += chunk.byteLength;
					// PHP.wasm may return signed views. Browser Response expects Uint8Array.
					controller.enqueue(
						new Uint8Array(
							chunk.buffer,
							chunk.byteOffset,
							chunk.byteLength
						)
					);
				},
			})
		);
		const [result, errors, exitCode, headers] = await Promise.all([
			consume(archive).finally(() => response.finished),
			response.stderrText,
			response.exitCode,
			response.headers,
		]);
		if (
			exitCode !== 0 ||
			headers['content-type']?.[0] !== 'application/zip' ||
			!size ||
			size !== Number(headers['content-length']?.[0])
		) {
			throw new Error(
				errors || 'WordPress did not generate a complete static ZIP.'
			);
		}
		return result;
	} finally {
		await php.rmdir(directory, { recursive: true });
	}
}

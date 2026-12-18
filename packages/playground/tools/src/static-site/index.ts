import './assets';
import type { UniversalPHP } from '@php-wasm/universal';
import { joinPaths } from '@php-wasm/util';

export interface StaticSiteSummary {
	pages: number;
	files: number;
	missingAssets: string[];
}

const messages = {
	version: 'Static export requires WordPress 6.5 or newer.',
	assets: 'WordPress assets are incomplete. Wait for the download or check the Playground logs before retrying.',
	active: 'Deactivate StillPress before using the built-in static export.',
	runtime: 'Could not load the bundled StillPress runtime.',
	page: 'Could not render a public page. Check the link',
	render: 'WordPress could not render the site. Check the PHP error log.',
	limit: 'Static export exceeds the limit of 10,000 pages including archives.',
	archive: 'WordPress did not generate a complete static ZIP.',
};

export class StaticSiteExportError extends Error {
	readonly code: keyof typeof messages;
	readonly path?: string;

	constructor(code: keyof typeof messages, path?: string) {
		super(path ? `${messages[code]}: ${path}` : messages[code]);
		this.code = code;
		this.path = path;
	}
}

/**
 * Render the current site's public pages and linked assets into a portable ZIP.
 * The caller consumes the stream into a temporary destination and publishes it
 * only after this promise resolves. No plugin is activated on the source site.
 */
export async function exportStaticSite<T>(
	php: UniversalPHP,
	consume: (archive: ReadableStream<Uint8Array>) => Promise<T>,
	options: { confirmedShortAssets?: boolean } = {}
): Promise<{ archive: T; summary: StaticSiteSummary }> {
	const wpLoad = joinPaths(await php.documentRoot, 'wp-load.php');
	if (!(await php.fileExists(wpLoad))) {
		throw new Error('Static export requires a WordPress installation.');
	}
	const { default: runtime } = await import('./stillpress.zip?base64');
	const directory = joinPaths('/tmp', 'static-site-' + crypto.randomUUID());
	await php.mkdir(directory);
	let finished: Promise<void> | undefined;
	try {
		await php.writeFile(joinPaths(directory, 'stillpress.zip'), runtime);
		const response = await php.runStream({
			code: (await import('./export.php?raw')).default,
			env: {
				WP_LOAD_PATH: wpLoad,
				EXPORT_DIRECTORY: directory,
				CONFIRMED_SHORT_ASSETS: options.confirmedShortAssets
					? '1'
					: '0',
				// WordPress uses the request scheme when it generates theme and core asset URLs.
				HTTPS: (await php.absoluteUrl).startsWith('https://')
					? 'on'
					: '',
			},
			usePrimaryPhp: true,
		});
		finished = response.finished;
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
		const [result, , exitCode, headers] = await Promise.all([
			consume(archive),
			response.stderrText,
			response.exitCode,
			response.headers,
		]);
		const report = joinPaths(directory, 'report.json');
		if (!(await php.fileExists(report))) {
			throw new StaticSiteExportError('render');
		}
		const summary:
			| StaticSiteSummary
			| { error: keyof typeof messages; path?: string } = JSON.parse(
			await php.readFileAsText(report)
		);
		if ('error' in summary) {
			throw new StaticSiteExportError(summary.error, summary.path);
		}
		if (
			exitCode !== 0 ||
			headers['content-type']?.[0] !== 'application/zip' ||
			!size ||
			size !== Number(headers['content-length']?.[0])
		) {
			throw new StaticSiteExportError('archive');
		}
		return { archive: result, summary };
	} finally {
		// A failed destination can cancel the stream while PHP is still reading the ZIP.
		try {
			await finished;
		} finally {
			await php.rmdir(directory, { recursive: true });
		}
	}
}

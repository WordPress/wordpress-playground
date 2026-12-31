import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { Server } from 'node:net';
import { tmpdir } from 'node:os';
import { JSDOM } from 'jsdom';
import { afterEach, assert, beforeEach, expect, test, vi } from 'vitest';
import { decodeZip } from '@php-wasm/stream-compression';
import { joinPaths } from '@php-wasm/util';
import { parseOptionsAndRunCLI, runCLI } from '../src/run-cli';

// Each case boots WordPress and renders a site alongside the other CLI suites in CI.
const EXPORT_TIMEOUT = 120_000;

let directory: string;
let outfile: string;

beforeEach(async () => {
	directory = await mkdtemp(joinPaths(tmpdir(), 'playground-static-'));
	outfile = joinPaths(directory, 'site.zip');
});

afterEach(async () => {
	vi.restoreAllMocks();
	await rm(directory, { recursive: true, force: true });
});

test.each(['/%postname%/', ''])(
	'export-static preserves international links and split pages with permalinks "%s"',
	async (permalinks) => {
		const code = `<?php
			require '/wordpress/wp-load.php';
			global $wp_rewrite;
			$wp_rewrite->set_permalink_structure('${permalinks}');
			flush_rewrite_rules();

			$page = array('post_type' => 'page', 'post_status' => 'publish');
			$id = wp_insert_post($page + array(
				'post_title' => '東京',
				'post_content' => 'Tokyo destination',
			));
			wp_insert_post($page + array(
				'post_title' => 'Chapters',
				'post_content' => '<a id="tokyo" href="' . get_permalink($id) . '">First chapter</a><!--nextpage-->Second chapter',
			));
		`;
		const listen = vi.spyOn(Server.prototype, 'listen');
		await runCLI({
			command: 'export-static',
			outfile,
			verbosity: 'quiet',
			blueprint: { steps: [{ step: 'runPHP', code }] },
		});

		expect(listen).not.toHaveBeenCalled();

		// Serve the ZIP under a subdirectory, as on a GitHub Pages project site.
		const root = new URL('https://example.org/portfolio/');
		const pages = new Map<string, string>();
		const zip = new Blob([await readFile(outfile)]);
		for await (const file of decodeZip(zip.stream())) {
			if (file.name.endsWith('.html')) {
				pages.set(
					joinPaths(root.pathname, file.name),
					await file.text()
				);
			}
		}

		const first = [...pages].find(([, html]) =>
			html.includes('First chapter')
		);
		assert(first);
		const [name, html] = first;
		expect(html).not.toContain('Second chapter');
		const next = [...pages.values()].find((page) =>
			page.includes('Second chapter')
		);
		expect(next).toBeDefined();
		expect(next).not.toContain('First chapter');

		const href = JSDOM.fragment(html)
			.querySelector('#tokyo')
			?.getAttribute('href');
		assert(href);
		const url = new URL(href, new URL(name, root));
		expect(url.origin).toBe(root.origin);
		// A static server decodes the path once before looking up the file.
		const target = decodeURIComponent(url.pathname);
		expect(pages.get(target)).toContain('Tokyo destination');
	},
	EXPORT_TIMEOUT
);

test(
	'a broken page aborts --export-static and preserves the previous ZIP',
	async () => {
		const blueprint = joinPaths(directory, 'blueprint.json');
		const code = `<?php
			require '/wordpress/wp-load.php';
			wp_insert_post(array(
				'post_type' => 'page',
				'post_title' => 'Broken link',
				'post_status' => 'publish',
				'post_content' => '<a href="' . home_url('/retired/?token=private') . '">Retired</a>',
			));
		`;
		await writeFile(outfile, 'previous export');
		await writeFile(
			blueprint,
			JSON.stringify({ steps: [{ step: 'runPHP', code }] })
		);
		await expect(
			parseOptionsAndRunCLI([
				'--export-static',
				`--outfile=${outfile}`,
				`--blueprint=${blueprint}`,
				'--verbosity=quiet',
			])
		).rejects.toThrow(/\/retired\/$/);
		expect(await readFile(outfile, 'utf8')).toBe('previous export');
		expect((await readdir(directory)).sort()).toEqual([
			'blueprint.json',
			'site.zip',
		]);
	},
	EXPORT_TIMEOUT
);

test(
	'HTTP errors with nonempty HTML abort the export',
	async () => {
		const code = `<?php
			require '/wordpress/wp-load.php';
			wp_insert_post(array('post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Unavailable'));
			wp_mkdir_p(WPMU_PLUGIN_DIR);
			file_put_contents(WPMU_PLUGIN_DIR . '/status.php', <<<'PHP'
<?php
add_action('template_redirect', function () {
	if (is_page('unavailable')) {
		status_header(503);
		echo 'Maintenance';
	}
});
PHP
			);
		`;
		await expect(
			runCLI({
				command: 'export-static',
				outfile,
				verbosity: 'quiet',
				blueprint: { steps: [{ step: 'runPHP', code }] },
			})
		).rejects.toThrow(/\/unavailable\/$/);
		expect(await readdir(directory)).toEqual([]);
	},
	EXPORT_TIMEOUT
);

test(
	'linked media resolve to distinct public files and exclude protected uploads',
	async () => {
		const code = `<?php
			require '/wordpress/wp-load.php';
			$private = wp_insert_post(array('post_title' => 'Hidden', 'post_status' => 'private'));
			wp_mkdir_p(WP_CONTENT_DIR . '/uploads');
			$original = WP_CONTENT_DIR . '/uploads/cat-scaled.png';
			file_put_contents($original, 'Original');
			$cat = wp_insert_attachment(array('post_title' => 'Cat', 'post_status' => 'inherit'), $original);
			wp_update_attachment_metadata($cat, array(
				'sizes' => array('medium' => array('file' => 'cat-300x200.png')),
			));
			$html = 'Gallery test';
			$names = array(
				'a b.png', 'a+b.png', '東京.png', '大阪.png',
				'private.png', 'unregistered.png', 'cat-300x200.png',
			);
			foreach ($names as $name) {
				$path = WP_CONTENT_DIR . '/uploads/' . $name;
				file_put_contents($path, $name);
				if ('unregistered.png' !== $name && 'cat-300x200.png' !== $name) {
					wp_insert_attachment(array(
						'post_title' => $name,
						'post_status' => 'inherit',
						'post_mime_type' => 'image/png',
					), $path, 'private.png' === $name ? $private : 0);
				}
				$html .= '<img alt="' . $name . '" src="' . content_url('uploads/' . rawurlencode($name)) . '">';
			}
			wp_insert_post(array(
				'post_type' => 'page',
				'post_status' => 'publish',
				'post_title' => 'Gallery',
				'post_content' => $html,
			));
		`;
		await runCLI({
			command: 'export-static',
			outfile,
			verbosity: 'quiet',
			blueprint: { steps: [{ step: 'runPHP', code }] },
		});
		const files = new Map<string, string>();
		for await (const file of decodeZip(
			new Blob([await readFile(outfile)]).stream()
		)) {
			if (
				file.name.endsWith('.html') ||
				file.name.startsWith('wp-content/uploads/')
			) {
				files.set(joinPaths('/', file.name), await file.text());
			}
		}
		const gallery = [...files].find(([, html]) =>
			html.includes('Gallery test')
		);
		assert(gallery);
		const [path, html] = gallery;
		const document = JSDOM.fragment(html);
		for (const name of [
			'a b.png',
			'a+b.png',
			'東京.png',
			'大阪.png',
			'cat-300x200.png',
		]) {
			const src = document
				.querySelector(`img[alt="${name}"]`)
				?.getAttribute('src');
			assert(src);
			const url = new URL(src, new URL(path, 'https://example.org/'));
			expect(url.origin).toBe('https://example.org');
			expect(files.get(decodeURIComponent(url.pathname))).toBe(name);
		}
		expect(files.has('/wp-content/uploads/private.png')).toBe(false);
		expect(files.has('/wp-content/uploads/unregistered.png')).toBe(false);
	},
	EXPORT_TIMEOUT
);

test(
	'exported URLs preserve query parameters in CSS and SVG attributes',
	async () => {
		const code = `<?php
			require '/wordpress/wp-load.php';
			$dir = get_stylesheet_directory();
			$url = get_stylesheet_directory_uri() . '/paint.svg?x=1&amp;y=2#paint';
			file_put_contents($dir . '/paint.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>');
			file_put_contents($dir . '/line drawing.svg', <<<SVG
<svg xmlns="http://www.w3.org/2000/svg">
	<use href="$url"/>
	<rect style="fill:url('$url')"/>
</svg>
SVG);
			file_put_contents($dir . '/drawing.css', "a{background:url('line%20drawing.svg?x=1&y=2')}");
			wp_mkdir_p(WPMU_PLUGIN_DIR);
			file_put_contents(WPMU_PLUGIN_DIR . '/drawing.php', <<<'PHP'
<?php
add_action('wp_enqueue_scripts', function () {
	wp_enqueue_style('drawing', get_stylesheet_directory_uri() . '/drawing.css');
});
PHP);
		`;
		await runCLI({
			command: 'export-static',
			outfile,
			verbosity: 'quiet',
			blueprint: { steps: [{ step: 'runPHP', code }] },
		});
		let svg = '';
		let css = '';
		for await (const file of decodeZip(
			new Blob([await readFile(outfile)]).stream()
		)) {
			if (file.name.endsWith('/line%20drawing.svg')) {
				svg = await file.text();
			}
			if (file.name.endsWith('/drawing.css')) {
				css = await file.text();
			}
		}
		expect(decodeURIComponent(css)).toContain('line%20drawing.svg?x=1&y=2');
		const { document } = new JSDOM(svg, { contentType: 'image/svg+xml' })
			.window;
		const url = 'paint.svg?x=1&y=2#paint';
		expect(document.querySelector('use')?.getAttribute('href')).toBe(url);
		expect(document.querySelector('rect')?.getAttribute('style')).toContain(
			url
		);
	},
	EXPORT_TIMEOUT
);

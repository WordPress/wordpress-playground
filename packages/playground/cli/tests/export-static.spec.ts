import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { JSDOM } from 'jsdom';
import { afterEach, assert, beforeEach, expect, test } from 'vitest';
import { decodeZip } from '@php-wasm/stream-compression';
import { joinPaths } from '@php-wasm/util';
import { parseOptionsAndRunCLI, runCLI } from '../src/run-cli';

let directory: string;
let outfile: string;

beforeEach(async () => {
	directory = await mkdtemp(joinPaths(tmpdir(), 'playground-static-'));
	outfile = joinPaths(directory, 'site.zip');
});

afterEach(async () => {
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
		await runCLI({
			command: 'export-static',
			outfile,
			verbosity: 'quiet',
			blueprint: { steps: [{ step: 'runPHP', code }] },
		});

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
	}
);

test('a broken page aborts --export-static and preserves the previous ZIP', async () => {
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
});

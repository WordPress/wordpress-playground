import { BlobReader, TextWriter, ZipReader } from '@zip.js/zip.js';
import { openAsBlob } from 'node:fs';
import { stat } from 'node:fs/promises';
import { test, expect } from '../playground-fixtures';
import type { WebsitePage } from '../website-page';

test('should export wp-content when Download as .zip is clicked', async ({
	website,
}, testInfo) => {
	await website.goto('./?storage=temp');
	await downloadZip(website, testInfo.outputPath('wordpress-playground.zip'));
});

test('static export downloads public HTML and reports missing assets without query strings', async ({
	website,
	wordpress,
}, testInfo) => {
	const blueprint = {
		siteOptions: { blogname: 'Static export fixture' },
		steps: [
			{
				step: 'runPHP',
				code: `<?php
				require '/wordpress/wp-load.php';
				wp_insert_post(array(
					'post_title' => 'Gallery',
					'post_type' => 'page',
					'post_status' => 'publish',
					'post_content' => 'Gallery content<img src="' . content_url('uploads/missing.png?token=private') . '">',
				));
			`,
			},
		],
	};
	await website.goto(
		`./?storage=temp&url=%2F#${encodeURIComponent(JSON.stringify(blueprint))}`
	);
	await expect(wordpress.locator('body')).toContainText(
		'Static export fixture'
	);
	await website.openDockPane('Export');
	const downloading = website.page.waitForEvent('download');
	await website.page
		.getByRole('button', { name: 'Download static .zip' })
		.click();
	const download = await downloading;
	const path = testInfo.outputPath('static-site.zip');
	await download.saveAs(path);
	const status = website.page
		.getByRole('status')
		.filter({ hasText: 'missing.png' });
	await expect(status).toContainText('/wp-content/uploads/missing.png');
	await expect(status).not.toContainText('token=private');
	await expect(status).not.toContainText('/scope:');

	const zip = new ZipReader(new BlobReader(await openAsBlob(path)));
	try {
		const entries = await zip.getEntries();
		const gallery = entries.find(
			(entry) => entry.filename === 'gallery/index.html'
		);
		expect(await gallery?.getData!(new TextWriter())).toContain(
			'Gallery content'
		);
		expect(
			entries.some(
				(entry) =>
					entry.filename.endsWith('.php') ||
					entry.filename.endsWith('.sqlite')
			)
		).toBe(false);
	} finally {
		await zip.close();
	}
});

// Importing a ZIP creates an autosaved site when browser storage is available.
test.describe('Playground ZIP import', { tag: '@storage' }, () => {
	test.describe.configure({ mode: 'default' });

	test('should restore a previously exported wp-content directory', async ({
		website,
		wordpress,
	}, testInfo) => {
		const siteTitle = 'Playwright tests – site title';
		const blueprint = { siteOptions: { blogname: siteTitle } };
		// Specify initial WP URL because the Playground has changed
		// its default WP URL in the past.
		await website.goto(
			`./?storage=temp&url=%2F#${JSON.stringify(blueprint)}`
		);
		await expect(wordpress.locator('body')).toContainText(siteTitle);

		const zipPath = testInfo.outputPath('wordpress-playground.zip');
		await downloadZip(website, zipPath);

		await website.goto('./?storage=temp&url=%2F');
		await expect(wordpress.locator('body')).not.toContainText(siteTitle);

		await website.openDockPane('New Playground');
		await website.page.getByRole('tab', { name: 'Import .zip' }).click();
		await website.page
			.locator('input[type="file"][accept*=".zip"]')
			.setInputFiles(zipPath);

		await expect(wordpress.locator('body')).toContainText(siteTitle);
		// The imported page appears before the initial browser save finishes.
		// Wait for that save before closing the browser context. Browsers without
		// storage support keep the imported site in memory and show Unsaved.
		await expect(
			website.page
				.getByRole('navigation', { name: 'Playground tools' })
				.getByText(/^(Autosaved|Unsaved)$/)
		).toBeVisible();
	});
});

async function downloadZip(website: WebsitePage, zipPath: string) {
	await website.openDockPane('Export');
	const downloadPromise = website.page.waitForEvent('download');
	await website.page
		.getByRole('button', { name: 'Download as .zip' })
		.click();
	const download = await downloadPromise;
	expect(download.suggestedFilename()).toBe('wordpress-playground.zip');
	await download.saveAs(zipPath);
	// Check the file on disk instead of copying the archive into the browser's heap.
	expect((await stat(zipPath)).size).toBeGreaterThan(1000);
}

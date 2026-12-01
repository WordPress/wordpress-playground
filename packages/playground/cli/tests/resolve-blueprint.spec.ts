import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { TextReader, Uint8ArrayWriter, ZipWriter } from '@zip.js/zip.js';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { resolveBlueprint } from '../src/resolve-blueprint';

describe('resolveBlueprint', () => {
	let tempDir: string;

	beforeEach(() => {
		tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'resolve-blueprint-'));
	});

	afterEach(() => {
		vi.restoreAllMocks();
		fs.rmSync(tempDir, { recursive: true, force: true });
	});

	test('should not expose memory surrounding a local ZIP file', async () => {
		const canary = 'CANARY';
		const content = '{}';
		const zip = await createZipWithOversizedEntry(
			'blueprint.json',
			content
		);
		const zipPath = path.join(tempDir, 'blueprint.zip');
		fs.writeFileSync(zipPath, zip);

		// Node.js reads small files into a view of a shared, pooled allocation.
		const padding = zip.byteLength * 2;
		const pool = Buffer.alloc(padding + zip.byteLength + padding, canary);
		pool.set(zip, padding);
		const readFileSync = fs.readFileSync;
		vi.spyOn(fs, 'readFileSync').mockImplementation((file, options) =>
			file === zipPath
				? pool.subarray(padding, padding + zip.byteLength)
				: readFileSync(file, options)
		);

		const blueprint = await resolveBlueprint({
			sourceString: zipPath,
			blueprintMayReadAdjacentFiles: false,
		});
		const file = await blueprint!.read('blueprint.json');
		const text = await file.text();

		expect(text).toContain(content);
		expect(text).not.toContain(canary);
	});
});

/**
 * Creates a ZIP file whose only entry claims to span past the end of the file.
 */
async function createZipWithOversizedEntry(
	name: string,
	content: string
): Promise<Uint8Array> {
	const writer = new ZipWriter(new Uint8ArrayWriter());
	await writer.add(name, new TextReader(content), { level: 0 });
	const zip = await writer.close();

	const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
	const endOfCentralDirectoryOffset = zip.byteLength - 22;
	const centralDirectoryOffset = view.getUint32(
		endOfCentralDirectoryOffset + 16,
		true
	);
	const oversizedLength = zip.byteLength * 2;
	view.setUint32(centralDirectoryOffset + 20, oversizedLength, true);
	view.setUint32(centralDirectoryOffset + 24, oversizedLength, true);
	return zip;
}

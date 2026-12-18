import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { joinPaths } from '@php-wasm/util';

const require = createRequire(import.meta.url);
const { extractMessages } = require('../../../bin/i18n.cjs');

// Contract: one POT collects literal templates across runtime package roots.
// A root/glob or parser change can silently omit worker and Blueprint captions.
it('extracts runtime templates across roots without collecting test fixtures', () => {
	const root = mkdtempSync(joinPaths(tmpdir(), 'progress-extraction-'));
	try {
		for (const pkg of ['client', 'remote', 'blueprints']) {
			mkdirSync(joinPaths(root, pkg));
			writeFileSync(
				joinPaths(root, pkg, 'progress.ts'),
				`
				export type { ForwardDeclaredType };
				__('${pkg} caption %s', 'playground-website');
				__('Other domain', 'other');
			`
			);
			writeFileSync(
				joinPaths(root, pkg, 'progress.spec.ts'),
				`
				__('Fixture caption', 'playground-website');
			`
			);
		}
		const messages: Map<string, { msgid: string }> = extractMessages(
			['**/*.ts'],
			root
		);
		expect([...messages.values()].map(({ msgid }) => msgid).sort()).toEqual(
			['blueprints caption %s', 'client caption %s', 'remote caption %s']
		);
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});

// @vitest-environment jsdom

import type { BlueprintV1Declaration } from '@wp-playground/client';
import {
	applyQueryOverrides,
	resolveBlueprintFromURL,
} from './resolve-blueprint-from-url';

describe('Query API Blueprint', () => {
	it('installs a requested Gutenberg build after the ?plugin= installs', async () => {
		const url = new URL(
			'https://playground.test/?plugin=gutenberg&gutenberg-pr=123'
		);
		const { blueprint } = await resolveBlueprintFromURL(url);
		const { steps } = (await applyQueryOverrides(
			blueprint as BlueprintV1Declaration,
			url.searchParams
		)) as BlueprintV1Declaration;

		const installedResources = steps!
			.filter((step: any) => step?.step === 'installPlugin')
			.map((step: any) => step.pluginData.resource);
		// The stable plugin from wordpress.org first, then the PR build from /tmp.
		expect(installedResources).toEqual(['wordpress.org/plugins', 'vfs']);
	});
});

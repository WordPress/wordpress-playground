// @vitest-environment jsdom
import type { BlueprintV1Declaration } from '@wp-playground/client';
import { applyQueryOverrides } from './resolve-blueprint-from-url';
import {
	getSiteLanguagePreference,
	saveSiteLanguagePreference,
} from './site-language-preference';

async function languageSteps(
	blueprint: BlueprintV1Declaration = {},
	query = ''
) {
	const resolved = (await applyQueryOverrides(
		blueprint,
		new URLSearchParams(query)
	)) as BlueprintV1Declaration;
	return resolved.steps ?? [];
}

describe('new WordPress site language', () => {
	afterEach(() => {
		vi.unstubAllGlobals();
		saveSiteLanguagePreference('browser');
	});

	it('remembers explicit English and lets the browser take over again', async () => {
		saveSiteLanguagePreference('en_US');
		expect(await languageSteps()).toEqual([
			{ step: 'setSiteLanguage', language: 'en_US' },
		]);
		saveSiteLanguagePreference('browser');
		expect(await languageSteps()).toEqual([
			{ step: 'setSiteLanguage', language: 'browser' },
		]);
	});

	it('keeps Blueprint and URL choices ahead of the saved preference', async () => {
		saveSiteLanguagePreference('ja');
		const steps = [{ step: 'setSiteLanguage', language: 'pl_PL' } as const];
		expect(await languageSteps({ steps }, 'language=nl_NL')).toEqual(steps);
		expect(await languageSteps({}, 'language=nl_NL')).toEqual([
			{ step: 'setSiteLanguage', language: 'nl_NL' },
		]);
		expect(getSiteLanguagePreference()).toBe('ja');
	});

	it('skips implicit language setup on WordPress 0.7', async () => {
		expect(await languageSteps({}, 'wp=0.7&php=5.2')).toEqual([]);
		saveSiteLanguagePreference('nl_NL');
		expect(
			await languageSteps({
				preferredVersions: { wp: '0.7', php: 'latest' },
			})
		).toEqual([]);
		expect(await languageSteps({}, 'wp=6.9')).toEqual([
			{ step: 'setSiteLanguage', language: 'nl_NL' },
		]);
	});

	it('avoids implicit translations when offline or networking is disabled', async () => {
		saveSiteLanguagePreference('pt_BR');
		expect(await languageSteps({}, 'networking=no')).toEqual([]);
		vi.stubGlobal('navigator', { onLine: false });
		expect(await languageSteps()).toEqual([]);
		expect(getSiteLanguagePreference()).toBe('pt_BR');
	});

	it('leaves explicit site options and language constants untouched', async () => {
		saveSiteLanguagePreference('de_DE');
		expect(await languageSteps({ siteOptions: { WPLANG: 'ja' } })).toEqual(
			[]
		);
		const steps = [
			{ step: 'defineWpConfigConsts', consts: { WPLANG: 'ja' } } as const,
		];
		expect(await languageSteps({ steps })).toEqual(steps);
	});

	it('preserves the preference when the URL selects browser detection', async () => {
		saveSiteLanguagePreference('en_US');
		expect(await languageSteps({}, 'language=browser')).toEqual([
			{ step: 'setSiteLanguage', language: 'browser' },
		]);
		expect(getSiteLanguagePreference()).toBe('en_US');
	});

	it('allows browser detection in embeds without persistent storage', async () => {
		vi.stubGlobal('localStorage', undefined);
		saveSiteLanguagePreference('ja');
		expect(await languageSteps()).toEqual([
			{ step: 'setSiteLanguage', language: 'browser' },
		]);
	});
});

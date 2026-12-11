import { logger } from '@php-wasm/logger';
import { __, setLocaleData } from '@wordpress/i18n';
import {
	DEFAULT_LOCALE,
	TEXT_DOMAIN,
	getActiveLanguageTag,
	getActiveLocale,
	getProgressTranslations,
	getLocaleFromSearch,
	initializeI18n,
	normalizeLocale,
} from './index';

describe('website i18n', () => {
	beforeEach(async () => {
		vi.stubGlobal(
			'fetch',
			vi.fn(
				async (url) =>
					new Response(
						JSON.stringify(
							String(url).endsWith('/index.json')
								? { es: 'es_ES', 'pt-br': 'pt_BR', de: 'de_DE' }
								: {
										locale_data: {
											messages: {
												'': {
													domain: 'messages',
													lang: 'es_ES',
													'plural-forms':
														'nplurals=2; plural=(n != 1);',
												},
												'Download as .zip': [
													'Descargar como .zip',
												],
											},
										},
									}
						)
					)
			)
		);
		await initializeI18n(DEFAULT_LOCALE);
	});
	afterEach(async () => {
		await initializeI18n(DEFAULT_LOCALE);
		vi.unstubAllGlobals();
	});

	it('normalizes supported WordPress and browser locale formats', () => {
		expect(normalizeLocale('en_US')).toBe('en_US');
		expect(normalizeLocale('es_ES')).toBe('es_ES');
		expect(normalizeLocale(' es-ES ')).toBe('es_ES');
		expect(normalizeLocale('es')).toBe('es_ES');
		expect(normalizeLocale('es-MX')).toBeNull();
		expect(normalizeLocale('pt')).toBe('pt_BR');
		expect(normalizeLocale('pt-BR')).toBe('pt_BR');
		expect(normalizeLocale('de-DE')).toBe('de_DE');
		expect(normalizeLocale('fr_FR')).toBeNull();
		expect(normalizeLocale('constructor')).toBeNull();
		expect(normalizeLocale('   ')).toBeNull();
	});

	it('uses the WordPress language parameter for the website UI', () => {
		expect(getLocaleFromSearch('?locale=pt_BR&language=es_ES')).toBe(
			'es_ES'
		);
		expect(getLocaleFromSearch('?language=pt_BR')).toBe('pt_BR');
		expect(getLocaleFromSearch('?locale=pt_BR')).toBeNull();
		expect(getLocaleFromSearch('?language=es')).toBe('es_ES');
		expect(getLocaleFromSearch('?language=fr_FR')).toBeNull();
	});

	it.each([
		[['fr-FR', 'pt-BR', 'es-ES'], 'pt_BR'],
		[['es-MX', 'pt-BR'], 'es_ES'],
		[['pt', 'es-ES'], 'pt_BR'],
		[['en-GB', 'es-ES'], 'en_US'],
		[['fr-FR', 'ja-JP'], 'en_US'],
	])(
		'matches browser preferences %j to an available catalog',
		async (languages, expected) => {
			vi.stubGlobal('navigator', { languages });
			vi.stubGlobal('window', {
				location: { search: '?language=browser' },
			});
			await expect(initializeI18n()).resolves.toBe(expected);
			expect(window.location.search).toBe('?language=browser');
		}
	);

	it('uses navigator.language when the preference list is empty', async () => {
		vi.stubGlobal('window', {});
		vi.stubGlobal('navigator', { languages: [], language: 'pt-BR' });
		await expect(initializeI18n('browser')).resolves.toBe('pt_BR');
	});

	it('falls back to English without browser preferences', async () => {
		vi.stubGlobal('navigator', undefined);
		await expect(initializeI18n('browser')).resolves.toBe('en_US');
	});

	it('shares the loaded locale data without fetching it again', async () => {
		await initializeI18n('es_ES');
		const requests = vi.mocked(fetch).mock.calls.length;
		__('Download as .zip', TEXT_DOMAIN);
		expect(() => structuredClone(getProgressTranslations())).not.toThrow();
		expect(getProgressTranslations()?.['Download as .zip']).toEqual([
			'Descargar como .zip',
		]);
		expect(vi.mocked(fetch).mock.calls.length).toBe(requests);
		await initializeI18n(DEFAULT_LOCALE);
		expect(getProgressTranslations()).toBeUndefined();
	});

	it('replaces translations cleanly when switching locales without leaking stale strings', async () => {
		await expect(initializeI18n('es_ES')).resolves.toBe('es_ES');
		expect(getActiveLocale()).toBe('es_ES');
		expect(getActiveLanguageTag()).toBe('es-ES');
		if (typeof document !== 'undefined') {
			expect(document.documentElement.lang).toBe('es-ES');
		}

		// Inject a synthetic translation into the active domain to verify
		// switching locales resets the domain instead of merging.
		setLocaleData(
			{ 'Synthetic stale key': ['Cadena obsoleta'] },
			TEXT_DOMAIN
		);
		expect(__('Synthetic stale key', TEXT_DOMAIN)).toBe('Cadena obsoleta');

		await expect(initializeI18n('pt_BR')).resolves.toBe('pt_BR');
		expect(getActiveLocale()).toBe('pt_BR');
		expect(getActiveLanguageTag()).toBe('pt-BR');
		if (typeof document !== 'undefined') {
			expect(document.documentElement.lang).toBe('pt-BR');
		}
		expect(__('Synthetic stale key', TEXT_DOMAIN)).toBe(
			'Synthetic stale key'
		);

		await expect(initializeI18n('en_US')).resolves.toBe('en_US');
		expect(getActiveLocale()).toBe('en_US');
		expect(getActiveLanguageTag()).toBe('en-US');
		if (typeof document !== 'undefined') {
			expect(document.documentElement.lang).toBe('en-US');
		}
		expect(__('Download as .zip', TEXT_DOMAIN)).toBe('Download as .zip');
	});

	it('falls back to English and logs an error when a runtime locale cannot load', async () => {
		const errorSpy = vi
			.spyOn(logger, 'error')
			.mockImplementation(() => undefined);
		try {
			await expect(initializeI18n('es_ES')).resolves.toBe('es_ES');
			const spanishLabel = __('Download as .zip', TEXT_DOMAIN);
			expect(spanishLabel).not.toBe('Download as .zip');

			vi.mocked(fetch).mockResolvedValueOnce(
				new Response(JSON.stringify({ 'pt-br': 'pt_BR' }))
			);
			vi.mocked(fetch).mockResolvedValueOnce(
				new Response('', { status: 503 })
			);
			const locale = await initializeI18n('pt_BR');
			expect(locale).toBe(DEFAULT_LOCALE);
			expect(getActiveLocale()).toBe(DEFAULT_LOCALE);
			if (typeof document !== 'undefined') {
				expect(document.documentElement.lang).toBe('en-US');
			}
			expect(__('Download as .zip', TEXT_DOMAIN)).toBe(
				'Download as .zip'
			);
			expect(errorSpy).toHaveBeenCalledTimes(1);
		} finally {
			errorSpy.mockRestore();
		}
	});
});

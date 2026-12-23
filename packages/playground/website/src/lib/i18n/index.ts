import type { ProgressTranslations } from '@wp-playground/blueprints';
import { findMatchingLocale, getBrowserLanguages } from '@wp-playground/common';
import { logger } from '@php-wasm/logger';
import { resetLocaleData } from '@wordpress/i18n';

export const TEXT_DOMAIN = 'playground-website';
export const DEFAULT_LOCALE = 'en_US';

const DEFAULT_LOCALE_DATA = {
	'': {
		domain: TEXT_DOMAIN,
		lang: DEFAULT_LOCALE,
		'plural-forms': 'nplurals=2; plural=(n != 1);',
	},
};

interface LocaleJson {
	locale_data: Record<
		string,
		Record<string, string[] | Record<string, string>>
	>;
}

let availableLocales = [DEFAULT_LOCALE];
let activeLocale = DEFAULT_LOCALE;
let progressTranslations: ProgressTranslations | undefined;

export async function initializeI18n(requestedLocale?: string) {
	let locale = DEFAULT_LOCALE;
	try {
		const response = await fetch(
			`${import.meta.env.BASE_URL}assets/translations/index.json`,
			{ signal: AbortSignal.timeout(15000) }
		);
		if (!response.ok)
			throw new Error(`Locale discovery failed: HTTP ${response.status}`);
		const locales: Record<string, string> = await response.json();
		availableLocales = [DEFAULT_LOCALE, ...Object.values(locales)];
		locale = requestedLocale
			? normalizeLocale(requestedLocale) || DEFAULT_LOCALE
			: getInitialLocale();
		await loadLocale(locale);
		activeLocale = locale;
	} catch (error) {
		logger.error(
			`Failed to load locale "${locale}", falling back to "${DEFAULT_LOCALE}".`,
			error
		);
		await loadLocale(DEFAULT_LOCALE);
		activeLocale = DEFAULT_LOCALE;
	}
	if (typeof document !== 'undefined') {
		document.documentElement.lang = getActiveLanguageTag();
	}
	return activeLocale;
}

export function getInitialLocale() {
	if (typeof window === 'undefined') {
		return DEFAULT_LOCALE;
	}
	return getLocaleFromSearch(window.location.search) || DEFAULT_LOCALE;
}

export function getLocaleFromSearch(search: string) {
	const params = new URLSearchParams(search);
	return normalizeLocale(params.get('language'));
}

export function normalizeLocale(locale: string | null | undefined) {
	if (!locale) {
		return null;
	}
	if (locale.trim().toLowerCase() === 'browser') {
		return (
			findMatchingLocale(getBrowserLanguages(), availableLocales, true) ??
			DEFAULT_LOCALE
		);
	}
	return findMatchingLocale([locale], availableLocales) ?? null;
}

export function getActiveLocale() {
	return activeLocale;
}

export function getActiveLanguageTag() {
	return activeLocale.replace('_', '-');
}

/** Share the loaded catalog with each runtime without another network request. */
export function getProgressTranslations() {
	return progressTranslations;
}

async function loadLocale(locale: string) {
	if (locale === DEFAULT_LOCALE) {
		progressTranslations = undefined;
		resetLocaleData(DEFAULT_LOCALE_DATA, TEXT_DOMAIN);
		return;
	}

	const response = await fetch(
		`${import.meta.env.BASE_URL}assets/translations/${locale}.json`,
		{ signal: AbortSignal.timeout(15000) }
	);
	if (!response.ok) {
		throw new Error(`Locale download failed: HTTP ${response.status}`);
	}
	const translations: LocaleJson = await response.json();
	const localeData =
		translations.locale_data[TEXT_DOMAIN] ||
		translations.locale_data.messages;
	if (!localeData?.['']) {
		throw new Error(`Invalid locale data: ${locale}`);
	}
	// i18n compiles plural rules into functions. Keep the transport copy as plain JSON.
	progressTranslations = structuredClone(localeData);
	resetLocaleData(localeData, TEXT_DOMAIN);
}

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

let availableLocales: Record<string, string> = {
	'en-us': DEFAULT_LOCALE,
};
let activeLocale = DEFAULT_LOCALE;

export async function initializeI18n(requestedLocale?: string) {
	let locale = DEFAULT_LOCALE;
	try {
		const response = await fetch(
			`${import.meta.env.BASE_URL}assets/translations/index.json`
		);
		if (!response.ok)
			throw new Error(`Locale discovery failed: HTTP ${response.status}`);
		const locales: Record<string, string> = await response.json();
		availableLocales = { 'en-us': DEFAULT_LOCALE };
		for (const wpLocale of Object.values(locales)) {
			availableLocales[wpLocale.toLowerCase().replaceAll('_', '-')] =
				wpLocale;
		}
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
	const normalized = locale.trim().toLowerCase().replace(/_/g, '-');
	if (!normalized) {
		return null;
	}
	if (normalized === 'browser') {
		return getBrowserLocale();
	}
	return availableLocales[normalized] || null;
}

function getBrowserLocale() {
	// Node.js also exposes navigator; only use preferences in a browser.
	if (typeof window === 'undefined' || typeof navigator === 'undefined') {
		return DEFAULT_LOCALE;
	}
	const preferences = navigator.languages?.length
		? navigator.languages
		: [navigator.language];
	for (const preference of preferences) {
		let tag = preference.toLowerCase().replaceAll('_', '-');
		while (tag) {
			const regionalPrefix = tag + '-';
			const match =
				availableLocales[tag] ||
				Object.entries(availableLocales).find(([available]) =>
					available.startsWith(regionalPrefix)
				)?.[1];
			if (match) {
				return match;
			}
			const separator = tag.lastIndexOf('-');
			tag = separator === -1 ? '' : tag.slice(0, separator);
		}
	}
	return DEFAULT_LOCALE;
}

export function getActiveLocale() {
	return activeLocale;
}

export function getActiveLanguageTag() {
	return activeLocale.replace('_', '-');
}

async function loadLocale(locale: string) {
	if (locale === DEFAULT_LOCALE) {
		resetLocaleData(DEFAULT_LOCALE_DATA, TEXT_DOMAIN);
		return;
	}

	const response = await fetch(
		`${import.meta.env.BASE_URL}assets/translations/${locale}.json`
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
	resetLocaleData(localeData, TEXT_DOMAIN);
}

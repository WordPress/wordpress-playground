import { createI18n } from '@wordpress/i18n';

/** Jed locale data for Playground progress captions, without the locale_data wrapper. */
export type ProgressTranslations = Record<
	string,
	string[] | Record<string, string>
>;

/** Translates a literal progress message before its placeholders are formatted. */
export type ProgressTranslator = (message: string, domain?: string) => string;

/** Create a translator scoped to one Playground, keeping concurrent locales independent. */
export function createProgressTranslator(
	translations?: ProgressTranslations
): ProgressTranslator {
	if (!translations) {
		return (message) => message;
	}
	const i18n = createI18n(
		structuredClone(translations),
		'playground-website'
	);
	return (message, domain = 'playground-website') => i18n.__(message, domain);
}

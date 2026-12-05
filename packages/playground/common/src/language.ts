/** Match language preferences against WordPress locales in a core or website catalog. */
export function findMatchingLocale(
	preferences: readonly string[],
	locales: readonly string[],
	allowParentLocales = false
): string | undefined {
	const byTag = new Map(
		locales.map((locale) => [languageTag(locale), locale])
	);
	for (const preference of preferences) {
		let tag = languageTag(preference);
		while (tag) {
			const exact = byTag.get(tag);
			if (exact) {
				return exact;
			}
			const separator = tag.lastIndexOf('-');
			const isBareLanguage = separator === -1;
			if (!isBareLanguage && !allowParentLocales) {
				break;
			}
			const regional = [...byTag.keys()].find((key) =>
				key.startsWith(tag + '-')
			);
			if (regional) {
				// For "es", prefer es_ES even when the catalog lists es_AR first.
				if (isBareLanguage) {
					const region = new Intl.Locale(tag)
						.maximize()
						.region?.toLowerCase();
					return byTag.get(`${tag}-${region}`) ?? byTag.get(regional);
				}
				return byTag.get(regional);
			}
			tag = isBareLanguage ? '' : tag.slice(0, separator);
		}
	}
	return undefined;
}

function languageTag(locale: string) {
	return locale.trim().toLowerCase().replaceAll('_', '-');
}

/** Node.js also exposes navigator. Read preferences only in a browser window or worker. */
export function getBrowserLanguages(): readonly string[] {
	if (
		typeof navigator === 'undefined' ||
		!(typeof window !== 'undefined' || 'WorkerGlobalScope' in globalThis)
	) {
		return [];
	}
	return navigator.languages?.length
		? navigator.languages
		: [navigator.language];
}

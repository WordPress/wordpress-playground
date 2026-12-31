const storageKey = 'playground-wordpress-language';

/** This preference belongs to new WordPress sites, not the Playground UI. */
export function getSiteLanguagePreference(): string {
	try {
		const saved = localStorage.getItem(storageKey);
		if (saved && /^[a-z]{2,3}(?:_[a-zA-Z0-9]+)*$/.test(saved)) {
			return saved;
		}
	} catch {
		// Embedded Playgrounds may not have storage access.
	}
	return 'browser';
}

export function saveSiteLanguagePreference(language: string) {
	try {
		if (language === 'browser') {
			localStorage.removeItem(storageKey);
		} else {
			localStorage.setItem(storageKey, language);
		}
	} catch {
		// The new site still receives the user's choice through its setup URL.
	}
}

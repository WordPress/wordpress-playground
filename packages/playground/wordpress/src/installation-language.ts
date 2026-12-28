import type { PHP, UniversalPHP } from '@php-wasm/universal';
import { logger } from '@php-wasm/logger';
import { joinPaths, phpVar } from '@php-wasm/util';
import {
	findMatchingLocale,
	getBrowserLanguages,
	unzipFile,
} from '@wp-playground/common';

interface CoreTranslation {
	language: string;
	package?: string;
}

/** Preload core translations before the installer creates default content. */
export async function prepareLocalizedInstallation(
	php: PHP,
	language: string
): Promise<{ language: string; title?: string }> {
	const installed = await installWordPressCoreTranslation(php, language);
	if (!installed || installed === 'en_US') {
		return { language: 'en_US' };
	}

	// Use a separate PHP execution so the installer starts with a fresh locale.
	const title = await php.run({
		code: `<?php
			define('WP_INSTALLING', true);
			require ${phpVar(joinPaths(php.documentRoot, 'wp-load.php'))};
			load_default_textdomain(${phpVar(installed)});
			echo __('My Site');
		`,
	});
	return { language: installed, title: title.text };
}

/** Return a locale only once WordPress can use it. A missing pack leaves the site as it was. */
export async function installWordPressCoreTranslation(
	php: UniversalPHP,
	language: string
): Promise<string | undefined> {
	const useBrowser = language === 'browser';
	const preferences = useBrowser ? getBrowserLanguages() : [language];
	if (
		!preferences.length ||
		(!useBrowser && findMatchingLocale(preferences, ['en_US']))
	) {
		return 'en_US';
	}

	const docroot = await php.documentRoot;
	const version = await php.run({
		code: `<?php
			require ${phpVar(joinPaths(docroot, 'wp-includes/version.php'))};
			echo $wp_version;
		`,
	});
	try {
		const translation = await findCoreTranslation(
			version.text,
			preferences,
			useBrowser
		);
		if (!translation) {
			if (useBrowser) {
				return 'en_US';
			}
			throw new Error(
				`No matching translation for WordPress ${version.text}.`
			);
		}
		if (translation.language !== 'en_US') {
			if (!translation.package) {
				throw new Error(
					`Missing translation package for ${translation.language}.`
				);
			}
			const archive = await fetch(translation.package, {
				signal: AbortSignal.timeout(15000),
			});
			if (!archive.ok) {
				throw new Error(
					`Translation download returned HTTP ${archive.status}.`
				);
			}
			await unzipFile(
				php,
				new File([await archive.arrayBuffer()], 'translations.zip'),
				joinPaths(docroot, 'wp-content/languages')
			);
		}
		return translation.language;
	} catch (error) {
		logger.warn(
			`Could not install WordPress language "${language}". Keeping the site language.`,
			error
		);
		return undefined;
	}
}

/** Look up the core package URL for consumers that explicitly require a downloadable pack. */
export async function getWordPressTranslationUrl(
	wpVersion: string,
	language: string
): Promise<string> {
	const translation = await findCoreTranslation(wpVersion, [language], false);
	if (!translation?.package) {
		throw new Error(
			`Failed to get ${language} translation package for WordPress ${wpVersion}.`
		);
	}
	return translation.package;
}

async function findCoreTranslation(
	wpVersion: string,
	preferences: readonly string[],
	useBrowser: boolean
): Promise<CoreTranslation | undefined> {
	const response = await fetch(
		`https://api.wordpress.org/translations/core/1.0/?version=${encodeURIComponent(wpVersion)}`,
		{ signal: AbortSignal.timeout(15000) }
	);
	if (!response.ok) {
		throw new Error(
			`Translation catalog returned HTTP ${response.status}.`
		);
	}
	const { translations } = (await response.json()) as {
		translations: CoreTranslation[];
	};
	const locale = findMatchingLocale(
		preferences,
		['en_US', ...translations.map(({ language }) => language)],
		useBrowser
	);
	return locale === 'en_US'
		? { language: locale }
		: translations.find((translation) => translation.language === locale);
}

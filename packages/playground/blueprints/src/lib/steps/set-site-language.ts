import { createProgressTranslator } from '../progress-translations';
import type { StepHandler } from '.';
import { unzipFile } from '@wp-playground/common';
import { logger } from '@php-wasm/logger';
import { installWordPressCoreTranslation } from '@wp-playground/wordpress';
import { joinPaths, phpVar, Semaphore } from '@php-wasm/util';
/**
 * @inheritDoc setSiteLanguage
 * @hasRunnableExample
 * @example
 *
 * <code>
 * {
 * 		"step": "setSiteLanguage",
 * 		"language": "en_US"
 * }
 * </code>
 */
export interface SetSiteLanguageStep {
	step: 'setSiteLanguage';
	/**
	 * The WordPress locale to set, e.g. 'en_US'. Use 'browser' to select an available
	 * translation using navigator.languages, in preference order, with regional
	 * language fallbacks. Falls back to 'en_US' if no match or browser is unavailable.
	 */
	language: string;
}

export { getWordPressTranslationUrl } from '@wp-playground/wordpress';

/**
 * Sets the site language and download translations.
 */
export const setSiteLanguage: StepHandler<SetSiteLanguageStep> = async (
	playground,
	{ language: requestedLanguage },
	progress
) => {
	const __ = progress?.translate ?? createProgressTranslator();
	progress?.tracker.setCaption(
		progress?.initialCaption || __('Translating', 'playground-website')
	);

	const docroot = await playground.documentRoot;

	const language = await installWordPressCoreTranslation(
		playground,
		requestedLanguage
	);
	if (!language) {
		return;
	}

	await playground.defineConstant('WPLANG', language);
	await playground.run({
		code: `<?php
		require_once ${phpVar(docroot)} . '/wp-load.php';
		update_option('WPLANG', ${phpVar(language)});
		`,
	});

	// US English is bundled with WordPress and has no translation package.
	if (language === 'en_US') {
		return;
	}

	const translations: { url: string; type: 'plugin' | 'theme' }[] = [];

	const pluginListResponse = await playground.run({
		code: `<?php
		require_once('${docroot}/wp-load.php');
		require_once('${docroot}/wp-admin/includes/plugin.php');
		echo json_encode(
			array_values(
				array_map(
					function($plugin) {
						return [
							'slug'    => $plugin['TextDomain'],
							'version' => $plugin['Version']
						];
					},
					array_filter(
						get_plugins(),
						function($plugin) {
							return !empty($plugin['TextDomain']);
						}
					)
				)
			)
		);`,
	});

	const plugins = pluginListResponse.json;
	for (const { slug, version } of plugins) {
		translations.push({
			url: `https://downloads.wordpress.org/translation/plugin/${slug}/${version}/${language}.zip`,
			type: 'plugin',
		});
	}

	const themeListResponse = await playground.run({
		code: `<?php
		require_once('${docroot}/wp-load.php');
		require_once('${docroot}/wp-admin/includes/theme.php');
		echo json_encode(
			array_values(
				array_map(
					function($theme) {
						return [
							'slug'    => $theme->get('TextDomain'),
							'version' => $theme->get('Version')
						];
					},
					wp_get_themes()
				)
			)
		);`,
	});

	const themes = themeListResponse.json;
	for (const { slug, version } of themes) {
		translations.push({
			url: `https://downloads.wordpress.org/translation/theme/${slug}/${version}/${language}.zip`,
			type: 'theme',
		});
	}

	// Fetch translations in parallel
	const fetchQueue = new Semaphore({ concurrency: 5 });
	const translationsQueue = translations.map(({ url, type }) =>
		fetchQueue.run(async () => {
			try {
				const response = await fetch(url, {
					signal: AbortSignal.timeout(15000),
				});
				if (!response.ok) {
					throw new Error(
						`Failed to download translations for ${type}: ${response.statusText}`
					);
				}

				const destination = joinPaths(
					docroot,
					'wp-content/languages',
					type === 'plugin' ? 'plugins' : 'themes'
				);
				await unzipFile(
					playground,
					new File(
						[await response.arrayBuffer()],
						`${language}-${type}.zip`
					),
					destination
				);
			} catch (error) {
				logger.warn(
					`Error downloading translations for ${type}: ${error}`
				);
			}
		})
	);
	await Promise.all(translationsQueue);
};

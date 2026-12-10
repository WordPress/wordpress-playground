#!/usr/bin/env node
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { joinPaths } from '../../../php-wasm/util/src/lib/paths.ts';

const projectUrl = 'https://translate.wordpress.org/projects/meta/playground/';
const projectApiUrl =
	'https://translate.wordpress.org/api/projects/meta/playground/';
const minimumPercentTranslated = 90;

export async function downloadTranslations(outputDirectory, requestedLocale) {
	// Download and validate every catalog before writing any release files.
	const projectResponse = await fetch(projectApiUrl, {
		signal: AbortSignal.timeout(60_000),
	});
	if (!projectResponse.ok) {
		throw new Error(
			`Could not discover translations: HTTP ${projectResponse.status}`
		);
	}
	const project = await projectResponse.json();
	if (!Array.isArray(project.translation_sets)) {
		throw new Error('Invalid translation project response');
	}
	const catalogs = [];
	const locales = {};
	for (const set of project.translation_sets) {
		const matchesRequestedLocale =
			requestedLocale &&
			[set.locale, set.wp_locale].some(
				(locale) =>
					typeof locale === 'string' &&
					locale.toLowerCase().replaceAll('_', '-') ===
						requestedLocale.toLowerCase().replaceAll('_', '-')
			);
		const qualifies =
			set.slug === 'default' &&
			(requestedLocale
				? matchesRequestedLocale
				: Number(set.percent_translated) >= minimumPercentTranslated);
		if (!qualifies) continue;
		const locale = set.wp_locale || set.locale;
		if (typeof locale !== 'string' || typeof set.locale !== 'string') {
			throw new Error('Invalid translation locale');
		}
		new Intl.Locale(locale.replaceAll('_', '-'));
		const url = new URL(
			`${encodeURIComponent(set.locale)}/default/export-translations/`,
			projectUrl
		);
		url.searchParams.set('format', 'jed1x');
		url.searchParams.set('filters[status]', 'current');
		const response = await fetch(url, {
			signal: AbortSignal.timeout(60_000),
		});
		if (!response.ok) {
			throw new Error(
				`Could not download ${locale}: HTTP ${response.status}`
			);
		}
		const catalog = await response.json();
		const messages = catalog.locale_data?.messages;
		if (!messages?.['']?.['plural-forms']) {
			throw new Error(`Invalid Jed catalog for ${locale}`);
		}
		catalogs.push([locale, catalog]);
		locales[set.locale] = locale;
	}
	if (requestedLocale && catalogs.length === 0) {
		throw new Error(
			`No default translation set found for ${requestedLocale}`
		);
	}
	// Replace the generated directory so a later deployment cannot retain preview catalogs.
	await rm(outputDirectory, { recursive: true, force: true });
	await mkdir(outputDirectory, { recursive: true });
	for (const [locale, catalog] of catalogs) {
		await writeFile(
			joinPaths(outputDirectory, `${locale}.json`),
			`${JSON.stringify(catalog)}\n`
		);
		console.log(`Downloaded ${locale} from ${projectUrl}`);
	}
	await writeFile(
		joinPaths(outputDirectory, 'index.json'),
		`${JSON.stringify(locales)}\n`
	);
}

if (
	process.argv[1] &&
	import.meta.url === pathToFileURL(process.argv[1]).href
) {
	const { values, positionals } = parseArgs({
		options: { locale: { type: 'string' } },
		allowPositionals: true,
	});
	if (positionals.length !== 1) {
		throw new Error(
			'Usage: download-translations.mjs <output-directory> [--locale=<locale>]'
		);
	}
	await downloadTranslations(positionals[0], values.locale);
}

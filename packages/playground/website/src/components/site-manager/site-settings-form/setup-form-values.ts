import { getSiteLanguagePreference } from '../../../lib/state/url/site-language-preference';
import type { SiteInfo } from '../../../lib/state/redux/slice-sites';
import type { SiteSettings } from '../../../lib/state/redux/site-management-api-middleware';
import type { SiteFormData } from './unconnected-site-settings-form';

/**
 * Returns the setup that should be shown in the settings form.
 *
 * Site creation resolves the Blueprint and Query API into
 * `metadata.runtimeConfiguration`, which records boot settings such as PHP,
 * WordPress, networking and the language used for a fresh installation.
 * Older sites may only have a language in `originalUrlParams`.
 * The form reads both so it can compare edits with the
 * current setup before applying runtime changes or creating a fresh Playground.
 */
export function getSetupFormDefaultValues(
	siteInfo: SiteInfo
): Partial<SiteFormData> {
	const searchParams = siteInfo.originalUrlParams?.searchParams || {};
	const runtimeConf = siteInfo.metadata?.runtimeConfiguration || {};
	const language =
		runtimeConf.preInstallSteps?.[0]?.language ?? searchParams.language;
	const multisite = searchParams.multisite;
	return {
		// @TODO: Handle an unsupported PHP version coming up here.
		phpVersion: runtimeConf?.phpVersion as any,
		wpVersion: runtimeConf?.wpVersion as any,
		withNetworking: runtimeConf?.networking,
		language:
			typeof language === 'string' && language
				? language
				: getSiteLanguagePreference(),
		multisite: multisite === 'yes',
	};
}

/**
 * Converts setup-form values to the settings shape accepted by the site API.
 *
 * The form names the networking checkbox `withNetworking` to read naturally in
 * the UI layer. Site creation uses `networking`, matching the runtime
 * configuration field stored in site metadata.
 */
export function getSiteSettingsFromFormData(data: SiteFormData): SiteSettings {
	return {
		phpVersion: data.phpVersion,
		wpVersion: data.wpVersion,
		networking: data.withNetworking,
		// Clear any inherited language query when the new site cannot fetch packs.
		language:
			data.wpVersion !== '0.7' &&
			data.withNetworking &&
			globalThis.navigator?.onLine !== false
				? data.language
				: '',
		multisite: data.multisite,
	};
}

import { __ } from '@wordpress/i18n';
import type { SiteFormData } from './unconnected-site-settings-form';

type SiteSettingAction =
	| { action: 'apply' }
	| { action: 'fresh'; getLabel: () => string };

// Classifying every field here makes a new setting a type error until its
// lifecycle behavior is deliberate.
const siteSettingActions: Record<keyof SiteFormData, SiteSettingAction> = {
	phpVersion: { action: 'apply' },
	withNetworking: { action: 'apply' },
	wpVersion: {
		action: 'fresh',
		getLabel: () => __('WordPress version', 'playground-website'),
	},
	language: {
		action: 'fresh',
		getLabel: () => __('Language', 'playground-website'),
	},
	multisite: {
		action: 'fresh',
		getLabel: () => __('Multisite', 'playground-website'),
	},
};

export function getSettingsRequiringFreshPlayground(
	values: SiteFormData,
	defaultValues: SiteFormData
): string[] {
	return Object.keys(siteSettingActions)
		.map((field) => field as keyof SiteFormData)
		.filter((field) => {
			return (
				siteSettingActions[field].action === 'fresh' &&
				values[field] !== defaultValues[field]
			);
		})
		.map((field) => {
			const setting = siteSettingActions[field];
			return setting.action === 'fresh' ? setting.getLabel() : '';
		});
}

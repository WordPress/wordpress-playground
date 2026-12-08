import { describe, expect, it } from 'vitest';
import type { SiteFormData } from './unconnected-site-settings-form';
import { getSettingsRequiringFreshPlayground } from './site-settings-actions';

const defaults: SiteFormData = {
	phpVersion: '8.3',
	wpVersion: '6.8',
	language: '',
	withNetworking: true,
	multisite: false,
};

describe('getSettingsRequiringFreshPlayground', () => {
	it('allows PHP and networking changes on the current Playground', () => {
		expect(
			getSettingsRequiringFreshPlayground(
				{
					...defaults,
					phpVersion: '8.4',
					withNetworking: false,
				},
				defaults
			)
		).toEqual([]);
	});

	it('requires a fresh Playground for a WordPress version change', () => {
		expect(
			getSettingsRequiringFreshPlayground(
				{ ...defaults, wpVersion: '6.7' },
				defaults
			)
		).toEqual(['WordPress version']);
	});

	it('names every setting that prevents applying to the current Playground', () => {
		expect(
			getSettingsRequiringFreshPlayground(
				{
					...defaults,
					wpVersion: '6.7',
					language: 'pl_PL',
					multisite: true,
				},
				defaults
			)
		).toEqual(['WordPress version', 'Language', 'Multisite']);
	});
});

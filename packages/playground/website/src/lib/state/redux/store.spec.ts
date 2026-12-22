// @vitest-environment jsdom

import {
	isYouHaveAutosaveNudgeEnabled,
	setYouHaveAutosaveNudgeEnabled,
} from './store';

it('imports the sites slice before the store', async () => {
	vi.resetModules();
	const { setOPFSSitesLoadingState } = await import('./slice-sites');
	const { default: store } = await import('./store');

	store.dispatch(setOPFSSitesLoadingState('loaded'));
	expect(window.playgroundSites).toBeDefined();
	const sitesAPI = window.playgroundSites;
	store.dispatch(setOPFSSitesLoadingState('loaded'));
	expect(window.playgroundSites).toBe(sitesAPI);
	delete window.playgroundSites;
});

describe('You Have Autosave nudge preference', () => {
	afterEach(() => vi.unstubAllGlobals());

	it('persists both enabled states across readers', () => {
		const values = new Map<string, string>();
		vi.stubGlobal('localStorage', {
			getItem: (key: string) => values.get(key) ?? null,
			setItem: (key: string, value: string) => values.set(key, value),
		});

		expect(isYouHaveAutosaveNudgeEnabled()).toBe(true);
		setYouHaveAutosaveNudgeEnabled(false);
		expect(isYouHaveAutosaveNudgeEnabled()).toBe(false);
		setYouHaveAutosaveNudgeEnabled(true);
		expect(isYouHaveAutosaveNudgeEnabled()).toBe(true);
	});

	it('degrades to a session dismissal when storage is unavailable', () => {
		vi.stubGlobal('localStorage', {
			getItem: () => {
				throw new Error('unavailable');
			},
			setItem: () => {
				throw new Error('unavailable');
			},
		});

		expect(isYouHaveAutosaveNudgeEnabled()).toBe(true);
		expect(() => setYouHaveAutosaveNudgeEnabled(false)).not.toThrow();
	});
});

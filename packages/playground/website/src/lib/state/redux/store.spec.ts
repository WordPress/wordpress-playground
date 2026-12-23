// @vitest-environment jsdom

import {
	isYouHaveAutosaveNudgeEnabled,
	setYouHaveAutosaveNudgeEnabled,
} from './store';

it.each([
	['./store', () => import('./store')],
	['./slice-sites', () => import('./slice-sites')],
	[
		'./site-management-api-middleware',
		() => import('./site-management-api-middleware'),
	],
	['./init-mcp-bridge', () => import('./init-mcp-bridge')],
])(
	'initializes the sites API once when importing %s first',
	async (_, load) => {
		vi.resetModules();
		try {
			await load();
			const { default: store } = await import('./store');
			const { setOPFSSitesLoadingState } = await import('./slice-sites');

			expect(window.playgroundSites).toBeUndefined();
			store.dispatch(setOPFSSitesLoadingState('loaded'));
			const sitesAPI = window.playgroundSites;
			expect(typeof sitesAPI?.list).toBe('function');
			store.dispatch(setOPFSSitesLoadingState('loaded'));
			expect(window.playgroundSites).toBe(sitesAPI);
		} finally {
			delete window.playgroundSites;
		}
	}
);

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

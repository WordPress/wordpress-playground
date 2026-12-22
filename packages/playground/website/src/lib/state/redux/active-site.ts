import type { PlaygroundDispatch, PlaygroundReduxState } from './store';
import type { SiteInfo } from './slice-sites';
import { __internal_uiSlice } from './slice-ui';
import { PlaygroundRoute, redirectTo } from '../url/router';

export const selectActiveSite = (
	state: PlaygroundReduxState
): SiteInfo | undefined =>
	state.ui.activeSite?.slug
		? state.sites.entities[state.ui.activeSite.slug]
		: undefined;

export const setActiveSite = (
	slug: string | undefined,
	options: { updateUrl?: boolean } = {}
) => {
	return (
		dispatch: PlaygroundDispatch,
		getState: () => PlaygroundReduxState
	) => {
		const activeSite = selectActiveSite(getState());
		if (activeSite?.slug === slug) {
			return;
		}
		dispatch(__internal_uiSlice.actions.setActiveSite(slug));
		if (slug && options.updateUrl !== false) {
			const site = getState().sites.entities[slug];
			redirectTo(PlaygroundRoute.site(site));
		}
	};
};

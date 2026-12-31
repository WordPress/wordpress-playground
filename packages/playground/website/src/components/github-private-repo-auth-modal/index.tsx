import { logger } from '@php-wasm/logger';
import { Modal } from '../modal';
import ModalButtons from '../modal/modal-buttons';
import {
	selectActiveSite,
	useAppDispatch,
	useAppSelector,
	type PlaygroundReduxState,
} from '../../lib/state/redux/store';
import {
	clearActiveSiteError,
	setActiveModal,
} from '../../lib/state/redux/slice-ui';
import { updateSite } from '../../lib/state/redux/slice-sites';
import { Icon, Spinner } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { GitHubIcon } from '../../github/github';
import css from '../../github/github-oauth-guard/style.module.css';
import { staticAnalyzeGitHubURL } from '../../github/analyze-github-url';
import { oAuthState } from '../../github/state';
import { connectToGitHub } from '../../github/connect-to-github';
import { approveGitHubRepository } from '../../github/git-auth-helpers';
import { useState } from 'react';
import { useStore } from 'react-redux';

export function GitHubPrivateRepoAuthModal() {
	const dispatch = useAppDispatch();
	const store = useStore<PlaygroundReduxState>();
	const repoUrl = useAppSelector((state) => state.ui.githubAuthRepoUrl);
	const activeSite = useAppSelector(selectActiveSite);
	const [error, setError] = useState<string>();

	if (!repoUrl) {
		return null;
	}

	const { owner, repo } = staticAnalyzeGitHubURL(repoUrl);
	const displayRepoName = owner && repo ? `${owner}/${repo}` : repoUrl;
	const isAuthorizing = oAuthState.value.isAuthorizing;
	const isConnected = !!oAuthState.value.token && !isAuthorizing;
	const closeModal = () => dispatch(setActiveModal(null));
	const allowAccess = async () => {
		approveGitHubRepository(repoUrl);
		closeModal();
		if (!activeSite) {
			return;
		}
		try {
			await dispatch(
				updateSite({
					slug: activeSite.slug,
					changes: { metadata: { whenCreated: Date.now() } },
				})
			);
		} catch (error) {
			logger.error('Failed to restart the Playground', error);
			return;
		}
		if (selectActiveSite(store.getState())?.slug !== activeSite.slug) {
			return;
		}
		dispatch(clearActiveSiteError());
	};

	return (
		<Modal
			title={__(
				'Allow access to a private repository',
				'playground-website'
			)}
			onRequestClose={closeModal}
		>
			<div>
				<p>
					{__(
						'This blueprint requires access to a private GitHub repository:',
						'playground-website'
					)}
				</p>
				<p>
					<strong>
						<code>github.com/{displayRepoName}</code>
					</strong>
				</p>
				<p>
					{__(
						'Allow access only if you trust this blueprint. It can read the files of this repository and send them elsewhere.',
						'playground-website'
					)}
				</p>
				{isConnected ? (
					<ModalButtons
						submitText={__('Allow access', 'playground-website')}
						onCancel={closeModal}
						onSubmit={allowAccess}
					/>
				) : (
					<>
						<p>
							{__(
								'If you have a GitHub account with access to this repository, you can connect it to continue.',
								'playground-website'
							)}
						</p>
						{isAuthorizing ? (
							<div>
								<Spinner />
								<p>
									{__(
										'Authorization popup opened. Continue in the popup to connect your GitHub account.',
										'playground-website'
									)}
								</p>
							</div>
						) : (
							<p>
								<a
									aria-label={__(
										'Connect your GitHub account',
										'playground-website'
									)}
									className={css.githubButton}
									href={new URL(
										'oauth.php',
										window.location.href
									).toString()}
									onClick={async (event) => {
										event.preventDefault();
										await connectToGitHub({
											setError,
											onSuccess: allowAccess,
										});
									}}
								>
									<Icon icon={GitHubIcon} />
									{__(
										'Connect your GitHub account',
										'playground-website'
									)}
								</a>
							</p>
						)}
					</>
				)}
				{error ? <p role="alert">{error}</p> : null}
				<p>
					<small>
						{__(
							'Your access token is stored only in memory and will be cleared when you close this tab.',
							'playground-website'
						)}
					</small>
				</p>
			</div>
		</Modal>
	);
}

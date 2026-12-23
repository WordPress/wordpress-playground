import { logger } from '@php-wasm/logger';
import { removeURLScope } from '@php-wasm/scopes';
import { Button, Icon } from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';
import {
	StaticSiteExportError,
	type StaticSiteSummary,
} from '@wp-playground/tools';
import { download, globe, link } from '@wordpress/icons';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { GitHubIcon } from '../../../github/github';
import { useGitHubExportSession } from '../../../github/github-export-session';
import {
	downloadPlaygroundAsZip,
	downloadStaticSite,
} from '../../../lib/download-playground-as-zip';
import { getSetupUrlFromSite } from '../../../lib/state/playground-identity';
import { setShareExportOpen } from '../../../lib/state/redux/slice-ui';
import {
	useActiveSite,
	useAppDispatch,
	useAppSelector,
} from '../../../lib/state/redux/store';
import { usePlaygroundClient } from '../../../lib/use-playground-client';
import { InlineProgress, PlaygroundBootNotice } from '../../pane-loading';
import { Spinner } from '../../spinner';
import css from './style.module.css';

type Download = 'backup' | 'static';
type DownloadState =
	| { status: 'pending'; kind: Download }
	| { status: 'failed'; kind: Download; message: string }
	| { status: 'exported'; summary: StaticSiteSummary };
type CopyStatus = 'idle' | 'copied' | 'failed';

// The export form pulls in the GitHub/storage stack, so load it only when the
// user opens that option.
const GitHubExportForm = lazy(
	() => import('../../../github/github-export-form/form')
);

export function SiteSharePanel() {
	const activeSite = useActiveSite();
	const playground = usePlaygroundClient();
	const offline = useAppSelector((state) => state.ui.offline);
	const dispatch = useAppDispatch();
	const [downloadState, setDownloadState] = useState<DownloadState>();
	const downloading =
		downloadState?.status === 'pending' && downloadState.kind;
	const failure = downloadState?.status === 'failed' && downloadState;
	const summary =
		downloadState?.status === 'exported' && downloadState.summary;
	const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
	const showGitHubExport = useAppSelector(
		(state) => state.ui.shareExportOpen
	);
	const githubExportSession = useGitHubExportSession();
	const exportButtonRef = useRef<HTMLButtonElement>(null);
	const exportWasOpenRef = useRef(false);

	useEffect(() => {
		return () => {
			dispatch(setShareExportOpen(false));
		};
	}, [dispatch]);

	useEffect(() => {
		if (!showGitHubExport && exportWasOpenRef.current) {
			exportButtonRef.current?.focus();
		}
		exportWasOpenRef.current = showGitHubExport;
	}, [showGitHubExport]);

	async function downloadZip(kind: Download) {
		if (!playground || downloading) {
			return;
		}

		setDownloadState({ status: 'pending', kind });
		try {
			if (kind === 'static') {
				const summary = await downloadStaticSite(playground);
				setDownloadState(
					summary ? { status: 'exported', summary } : undefined
				);
			} else {
				await downloadPlaygroundAsZip(playground);
				setDownloadState(undefined);
			}
		} catch (error) {
			logger.error(`Failed to download Playground ${kind} ZIP`, error);
			setDownloadState({
				status: 'failed',
				kind,
				message:
					kind === 'static'
						? staticExportErrorMessage(error)
						: __(
								'Could not prepare the backup. Try again.',
								'playground-website'
							),
			});
		}
	}

	/** Copies the site's original setup URL, falling back to the current URL. */
	async function copySetupUrl() {
		setCopyStatus('idle');
		try {
			const setupUrl = activeSite
				? getSetupUrlFromSite(
						activeSite,
						window.location.href
					).toString()
				: window.location.href;
			await navigator.clipboard.writeText(setupUrl);
			setCopyStatus('copied');
		} catch {
			setCopyStatus('failed');
		}
	}

	/** Warms the export form chunk before the user opens it. */
	function preloadExportForm() {
		void import('../../../github/github-export-form/form');
	}

	if (showGitHubExport) {
		return (
			<section
				className={`${css.sharePanel} ${css.githubExportPanel}`}
				aria-label={__('Export to GitHub form', 'playground-website')}
			>
				{playground ? (
					<Suspense
						fallback={
							<div className={css.exportLoading}>
								<Spinner />
							</div>
						}
					>
						<GitHubExportForm
							className={css.githubExportForm}
							playground={playground}
							onClose={() => dispatch(setShareExportOpen(false))}
							onExported={(_prUrl, formValues) =>
								githubExportSession.recordExport(formValues)
							}
							initialValues={githubExportSession.values}
							initialFilesBeforeChanges={
								githubExportSession.filesBeforeChanges
							}
							allowZipExport={githubExportSession.allowZipExport}
						/>
					</Suspense>
				) : (
					<PlaygroundBootNotice
						show
						message={__(
							'The Playground is still loading — Export to GitHub will be ready in a moment.',
							'playground-website'
						)}
					/>
				)}
			</section>
		);
	}

	return (
		<section
			className={css.sharePanel}
			aria-label={__('Export options', 'playground-website')}
		>
			<PlaygroundBootNotice
				show={!playground}
				message={__(
					'The Playground is still loading — Download and Export to GitHub will be ready in a moment.',
					'playground-website'
				)}
			/>
			<div className={css.group}>
				<span className={css.groupIcon} aria-hidden="true">
					<Icon icon={download} size={22} />
				</span>
				<div className={css.groupBody}>
					<h3 className={css.groupTitle}>
						{__('Download a copy', 'playground-website')}
					</h3>
					<p className={css.hint}>
						{__(
							'Download your files and database as a ZIP you can import into Playground to keep editing.',
							'playground-website'
						)}
					</p>
					<div className={css.actions}>
						<Button
							variant="primary"
							data-cy="download-as-zip"
							disabled={!playground || !!downloading}
							onClick={() => downloadZip('backup')}
						>
							{downloading === 'backup'
								? __('Preparing .zip…', 'playground-website')
								: __('Download as .zip', 'playground-website')}
						</Button>
						{failure && failure.kind === 'backup' && (
							<p className={css.error} role="alert">
								{failure.message}
							</p>
						)}
					</div>
				</div>
			</div>

			<div className={css.group}>
				<span className={css.groupIcon} aria-hidden="true">
					<Icon icon={globe} size={22} />
				</span>
				<div className={css.groupBody}>
					<h3 className={css.groupTitle}>
						{__('Export a static site', 'playground-website')}
					</h3>
					<p className={css.hint}>
						{__(
							'Download public pages and posts as HTML with linked images, styles, and scripts. This ZIP has no database.',
							'playground-website'
						)}
					</p>
					<div className={css.actions}>
						<Button
							variant="secondary"
							disabled={!playground || !!downloading}
							onClick={() => downloadZip('static')}
						>
							{__('Download static .zip', 'playground-website')}
						</Button>
					</div>
					{failure && failure.kind === 'static' && (
						<p className={css.error} role="alert">
							{failure.message}
						</p>
					)}
					{summary && (
						<div className={css.status} role="status">
							{sprintf(
								/* translators: 1: number of rendered pages, 2: total files in the ZIP. */
								__(
									'Pages exported: %1$d. Files in ZIP: %2$d.',
									'playground-website'
								),
								summary.pages,
								summary.files
							)}
							{summary.missingAssets.length > 0 && (
								<details>
									<summary>
										{sprintf(
											/* translators: %d is the number of missing files. */
											__(
												'Missing linked files: %d',
												'playground-website'
											),
											summary.missingAssets.length
										)}
									</summary>
									<ul>
										{summary.missingAssets.map((path) => (
											<li key={path}>{sitePath(path)}</li>
										))}
									</ul>
								</details>
							)}
						</div>
					)}
					{downloading === 'static' && (
						<InlineProgress
							message={__(
								'Generating static pages…',
								'playground-website'
							)}
						/>
					)}
				</div>
			</div>

			<div className={css.group}>
				<span className={css.groupIcon} aria-hidden="true">
					<Icon icon={link} size={22} />
				</span>
				<div className={css.groupBody}>
					<h3 className={css.groupTitle}>
						{__('Copy original setup link', 'playground-website')}
					</h3>
					<p className={css.hint}>
						{__(
							"Copies a URL that rebuilds this Playground from its original Blueprint on any device. It restores the starting setup only — your edits to files and content aren't included.",
							'playground-website'
						)}
					</p>
					<div className={css.actions}>
						<Button variant="secondary" onClick={copySetupUrl}>
							{copyStatus === 'copied'
								? __('Link copied', 'playground-website')
								: __('Copy link', 'playground-website')}
						</Button>
						{copyStatus !== 'idle' && (
							<p
								className={
									copyStatus === 'failed'
										? css.error
										: css.status
								}
								role={
									copyStatus === 'failed' ? 'alert' : 'status'
								}
							>
								{copyStatus === 'failed'
									? __(
											'Clipboard access was blocked. Please try again.',
											'playground-website'
										)
									: __(
											'Setup URL copied to the clipboard.',
											'playground-website'
										)}
							</p>
						)}
					</div>
				</div>
			</div>

			<div className={css.group}>
				<span className={css.groupIcon} aria-hidden="true">
					<Icon icon={GitHubIcon} size={22} />
				</span>
				<div className={css.groupBody}>
					<h3 className={css.groupTitle}>
						{__('Export to GitHub', 'playground-website')}
					</h3>
					<p className={css.hint}>
						{__(
							'Pushes the current state — including your edits — to a GitHub repository.',
							'playground-website'
						)}
					</p>
					<div className={css.actions}>
						<Button
							ref={exportButtonRef}
							variant="secondary"
							disabled={offline || !playground}
							onMouseEnter={preloadExportForm}
							onFocus={preloadExportForm}
							onClick={() => dispatch(setShareExportOpen(true))}
						>
							{__('Export to GitHub', 'playground-website')}
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
}

function staticExportErrorMessage(error: unknown) {
	if (error instanceof StaticSiteExportError) {
		switch (error.code) {
			case 'page':
				return sprintf(
					/* translators: %s is the path of a page that could not be rendered. */
					__(
						'Could not export %s. Check the link and make sure the page is public.',
						'playground-website'
					),
					sitePath(error.path ?? '/')
				);
			case 'assets':
				return __(
					'WordPress assets are incomplete. Wait for the download or check the Playground logs before retrying.',
					'playground-website'
				);
			case 'active':
				return __(
					'Deactivate StillPress before exporting a static site.',
					'playground-website'
				);
			case 'version':
				return __(
					'Static export requires WordPress 6.5 or newer.',
					'playground-website'
				);
			case 'limit':
				return __(
					'The site exceeds the export limit of 10,000 pages including archives.',
					'playground-website'
				);
			case 'archive':
				return __(
					'The static ZIP was incomplete. Try exporting again.',
					'playground-website'
				);
			case 'runtime':
				return __(
					'Could not load the static exporter. Reload Playground and try again.',
					'playground-website'
				);
		}
	}
	return __(
		'Could not generate the static site. Check the Playground logs for errors.',
		'playground-website'
	);
}

// The browser routes requests through a temporary scope that is absent from the exported site.
function sitePath(path: string) {
	const url = new URL(window.location.origin);
	url.pathname = path;
	return removeURLScope(url).pathname;
}

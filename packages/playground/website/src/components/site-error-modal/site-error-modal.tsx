import { useState } from 'react';
import { Button, TextareaControl } from '@wordpress/components';
import { createInterpolateElement } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import { logger } from '@php-wasm/logger';

import { Modal } from '../modal';
import css from './style.module.css';
import {
	setActiveSite,
	useAppDispatch,
	useAppSelector,
} from '../../lib/state/redux/store';
import { removeClientInfo } from '../../lib/state/redux/slice-clients';
import {
	clearActiveSiteError,
	modalSlugs,
	setDockPaneOpen,
	setDockPaneSection,
	type SerializedBlueprintStepErrorDetails,
	type SerializedSiteErrorDetails,
} from '../../lib/state/redux/slice-ui';
import { useSitesAPI } from '../../lib/state/redux/site-management-api-middleware';
import type {
	SiteErrorModalProps,
	PresentationHelpers,
	BlueprintStepError,
} from './types';
import { getSiteErrorView } from './get-site-error-view';
import {
	isUnfinishedBlueprintRun,
	selectSiteBySlug,
	type SiteInfo,
} from '../../lib/state/redux/slice-sites';
import { useKapaAI } from './use-kapa-ai';
import { PlaygroundRoute, redirectTo } from '../../lib/state/url/router';

export function SiteErrorModal({
	error,
	siteSlug,
	site,
	errorDetails,
}: SiteErrorModalProps) {
	const dispatch = useAppDispatch();
	const sitesAPI = useSitesAPI();
	const siteSlugToReturnToIfBlueprintFails =
		site.metadata.siteSlugToReturnToIfBlueprintFails;
	const siteToReturnToIfBlueprintFails = useAppSelector((state) =>
		siteSlugToReturnToIfBlueprintFails
			? selectSiteBySlug(state, siteSlugToReturnToIfBlueprintFails)
			: undefined
	);
	const isEditingBlueprint = useAppSelector(
		(state) =>
			state.ui.dockPaneIsOpen && state.ui.dockPaneSection === 'blueprint'
	);
	const activeModal = useAppSelector((state) => state.ui.activeModal);
	const {
		isReporting,
		setIsReporting,
		reportText,
		setReportText,
		reportSubmitted,
		submitError,
		isSubmittingReport,
		handleSubmitReport,
	} = useErrorReporting(site);
	const kapaAI = useKapaAI();

	const helpers: PresentationHelpers = {
		deleteSite: async () => {
			try {
				await sitesAPI.delete(siteSlug);
				dispatch(removeClientInfo(siteSlug));
				dispatch(clearActiveSiteError());
			} catch (error) {
				logger.error('Failed to delete site', error);
			}
		},
		reloadPage: () => {
			window.location.reload();
		},
		restartWithoutPr: () => {
			const url = new URL(window.location.href);
			url.searchParams.delete('core-pr');
			window.location.href = url.toString();
		},
		reloadWithoutBlueprint() {
			const currentUrl = new URL(window.location.href);
			const newSiteUrl = new URL(PlaygroundRoute.newSite());
			const paramsToKeep = [
				'mode',
				'url',
				'page-title',
				'mcp',
				'mcp-port',
				'can-save',
				'language',
				'locale',
			];
			for (const param of paramsToKeep) {
				const value = currentUrl.searchParams.get(param);
				if (value !== null) {
					newSiteUrl.searchParams.set(param, value);
				}
			}
			redirectTo(newSiteUrl.toString());
		},
	};

	const blueprintStepError = extractBlueprintStepError(errorDetails);
	const isBlueprintRunFailure = isUnfinishedBlueprintRun(site);
	const isSeamlessMode =
		new URLSearchParams(document.location.search).get('mode') ===
		'seamless';
	const baseView = getSiteErrorView({
		error,
		site,
		blueprintStepError,
		helpers,
		errorDetails,
	});
	const errorMessage =
		typeof errorDetails === 'string' ? errorDetails : errorDetails?.message;
	const recoveryBody =
		error === 'initial-opfs-sync-interrupted' ? (
			<p className={css.errorLead}>
				{__(
					'This Blueprint run stopped before its WordPress files finished saving.',
					'playground-website'
				)}
			</p>
		) : error === 'site-boot-failed' && !blueprintStepError ? (
			errorMessage ? (
				<p className={css.errorLead}>{errorMessage}</p>
			) : (
				<p className={css.errorLead}>
					{__(
						'The Blueprint run did not finish.',
						'playground-website'
					)}
				</p>
			)
		) : (
			baseView.body
		);
	const returnOrStartAction = siteToReturnToIfBlueprintFails ? (
		<Button
			variant={isSeamlessMode ? 'primary' : 'secondary'}
			key="return-to-source"
			onClick={async () => {
				dispatch(setActiveSite(siteToReturnToIfBlueprintFails.slug));
				await discardFailedBlueprintRun();
			}}
		>
			{__('Return to your last Playground', 'playground-website')}
		</Button>
	) : (
		<Button
			variant={isSeamlessMode ? 'primary' : 'secondary'}
			key="start-new-playground"
			onClick={async () => {
				await discardFailedBlueprintRun();
				helpers.reloadWithoutBlueprint();
			}}
		>
			{__('Start a new Playground', 'playground-website')}
		</Button>
	);
	async function discardFailedBlueprintRun() {
		try {
			await sitesAPI.delete(siteSlug);
			dispatch(removeClientInfo(siteSlug));
		} catch (error) {
			logger.error('Failed to discard Blueprint run', error);
		}
	}
	const view = isBlueprintRunFailure
		? {
				...baseView,
				title:
					error === 'site-boot-failed'
						? __('Blueprint run failed', 'playground-website')
						: error === 'initial-opfs-sync-interrupted'
							? __(
									'Blueprint run did not finish',
									'playground-website'
								)
							: baseView.title,
				body: recoveryBody,
				actions: [
					returnOrStartAction,
					!isSeamlessMode ? (
						<Button
							variant="primary"
							key="edit-blueprint"
							onClick={() => {
								dispatch(setDockPaneSection('blueprint'));
								dispatch(setDockPaneOpen(true));
							}}
						>
							{__('Edit Blueprint', 'playground-website')}
						</Button>
					) : null,
				],
			}
		: baseView;

	const detailText = formatErrorDetails(errorDetails);
	const shouldShowKapaButton =
		!view.hideTroubleshootWithAiButton &&
		!isReporting &&
		detailText &&
		kapaAI.isEnabled();
	if (
		isBlueprintRunFailure &&
		(isEditingBlueprint ||
			activeModal === modalSlugs.GITHUB_PRIVATE_REPO_AUTH)
	) {
		return null;
	}

	return (
		<Modal
			title={
				(
					<>
						<span className={css.errorBadge}>
							{view.isDeveloperError
								? __('Blueprint issue', 'playground-website')
								: __('Runtime error', 'playground-website')}
						</span>{' '}
						{view.title ||
							__('Playground crashed', 'playground-website')}
					</>
				) as unknown as string
			}
			onRequestClose={() => {
				if (!isBlueprintRunFailure) {
					dispatch(clearActiveSiteError());
				}
			}}
			isDismissible={!isBlueprintRunFailure}
			shouldCloseOnClickOutside={!isBlueprintRunFailure}
			shouldCloseOnEsc={!isBlueprintRunFailure}
			overlayClassName={css.errorModalOverlay}
			className={css.errorModal}
		>
			<div className={css.errorModalContent}>
				<div className={css.errorModalBody}>
					{view.body}
					{detailText ? (
						<details
							className={css.errorDetails}
							open={view.isDeveloperError}
						>
							<summary>
								{view.detailSummaryOverride ??
									(view.isDeveloperError
										? __(
												'Inspection details',
												'playground-website'
											)
										: __(
												'Error details',
												'playground-website'
											))}
							</summary>
							<pre>{detailText}</pre>
						</details>
					) : null}
					{isReporting && !reportSubmitted && (
						<TextareaControl
							label={__(
								'How can we recreate this error?',
								'playground-website'
							)}
							help={__(
								'Describe what caused the error and how can we recreate it.',
								'playground-website'
							)}
							value={reportText}
							onChange={setReportText}
							autoFocus={true}
						/>
					)}
					{reportSubmitted && !submitError && (
						<p className={css.reportSuccess}>
							{createInterpolateElement(
								__(
									'Your report has been submitted to the <slackLink>Making WordPress #playground-logs Slack channel</slackLink> and will be reviewed by the team.',
									'playground-website'
								),
								{
									slackLink: (
										<a
											aria-label={__(
												'Making WordPress #playground-logs Slack channel',
												'playground-website'
											)}
											href="https://wordpress.slack.com/archives/C06Q5DCKZ3L"
											target="_blank"
											rel="noopener noreferrer"
										/>
									),
								}
							)}
						</p>
					)}
					{submitError && (
						<p>
							{createInterpolateElement(
								__(
									'We were unable to submit the error report. Please try again or open an <githubIssueLink>issue on GitHub</githubIssueLink>.',
									'playground-website'
								),
								{
									githubIssueLink: (
										<a
											aria-label={__(
												'issue on GitHub',
												'playground-website'
											)}
											href="https://github.com/WordPress/wordpress-playground/issues/"
											target="_blank"
											rel="noopener noreferrer"
										/>
									),
								}
							)}
						</p>
					)}
				</div>
				{view.actions.length || !view.isDeveloperError || detailText ? (
					<div className={css.errorModalFooter}>
						{shouldShowKapaButton && (
							<Button
								variant="secondary"
								onClick={() =>
									kapaAI.openWithErrorMessage(detailText!)
								}
							>
								{__(
									'Troubleshoot with AI',
									'playground-website'
								)}
							</Button>
						)}
						{!view.isDeveloperError &&
						!view.hideReportButton &&
						!isReporting &&
						!reportSubmitted ? (
							<Button
								variant="secondary"
								onClick={() => setIsReporting(true)}
							>
								{__('Report this crash', 'playground-website')}
							</Button>
						) : null}
						{isReporting && !reportSubmitted && (
							<>
								<Button
									variant="secondary"
									onClick={() => setIsReporting(false)}
								>
									{__('Cancel', 'playground-website')}
								</Button>
								<Button
									variant="primary"
									onClick={handleSubmitReport}
									isBusy={isSubmittingReport}
									disabled={!reportText || isSubmittingReport}
								>
									{__('Submit report', 'playground-website')}
								</Button>
							</>
						)}
						{(!isReporting || reportSubmitted) &&
							view.actions.map((action: any, index: any) =>
								action ? (
									<div
										key={index}
										className={css.errorActionWrapper}
									>
										{action}
									</div>
								) : null
							)}
					</div>
				) : null}
			</div>
		</Modal>
	);
}

function useErrorReporting(site: SiteInfo) {
	const [isReporting, setIsReporting] = useState(false);
	const [reportText, setReportText] = useState('');
	const [isSubmittingReport, setIsSubmittingReport] = useState(false);
	const [reportSubmitted, setReportSubmitted] = useState(false);
	const [submitError, setSubmitError] = useState('');

	async function handleSubmitReport() {
		setIsSubmittingReport(true);
		const formdata = new FormData();
		formdata.append('description', reportText);
		const logs = logger.getLogs().join('\n');
		if (logs) {
			formdata.append('logs', logs);
		}
		const url = window.location.href;
		if (url) {
			formdata.append('url', url);
		}
		formdata.append(
			'context',
			JSON.stringify({
				...(site.metadata.originalBlueprint as any)?.preferredVersions,
				userAgent: navigator.userAgent,
				...((window.performance as any)?.memory ?? {}),
				window: {
					width: window.innerWidth,
					height: window.innerHeight,
				},
			})
		);
		formdata.append(
			'blueprint',
			JSON.stringify(site.metadata.originalBlueprint)
		);
		try {
			const response = await fetch(
				'https://playground.wordpress.net/logger.php',
				{
					method: 'POST',
					body: formdata,
				}
			);
			setReportSubmitted(true);

			const body = await response.json();
			if (!body.ok) {
				throw new Error(body.error);
			}

			setSubmitError('');
			setReportText('');
		} catch (e) {
			setSubmitError((e as Error).message);
		} finally {
			setIsSubmittingReport(false);
		}
	}

	return {
		isReporting,
		setIsReporting,
		reportText,
		setReportText,
		reportSubmitted,
		submitError,
		isSubmittingReport,
		handleSubmitReport,
	};
}

/**
 * Extracts structured data about the blueprint step error from
 * potentially generic error details.
 */
export function extractBlueprintStepError(
	errorDetails?: SerializedSiteErrorDetails
): BlueprintStepError | undefined {
	if (!errorDetails || typeof errorDetails === 'string') {
		return undefined;
	}

	const maybeBlueprintStepError =
		errorDetails as SerializedBlueprintStepErrorDetails;
	if (maybeBlueprintStepError.type !== 'blueprint-step-error') {
		return undefined;
	}

	const step = maybeBlueprintStepError.step;
	const stepJson = JSON.stringify(step, null, 2);
	const messages = maybeBlueprintStepError.messages || [];
	return {
		stepNumber: maybeBlueprintStepError.stepNumber,
		step,
		stepJson,
		description: describeBlueprintStepAction(step),
		messages,
		rawMessage:
			maybeBlueprintStepError.rawMessage ||
			maybeBlueprintStepError.message ||
			'',
	};
}

/**
 * Turns a blueprint step JSON object into a human readable string.
 *
 * For example, `{ step: 'installPlugin', pluginData: { slug: 'hello-world' } }`
 * becomes "install plugin "hello-world"".
 *
 * @param step - The blueprint step JSON object.
 * @returns The human readable string.
 */
function describeBlueprintStepAction(step: Record<string, unknown>): string {
	const stepName = typeof step?.step === 'string' ? step.step : undefined;
	const readableName = stepName ? humanizeStepName(stepName) : undefined;
	const stepAny = step as Record<string, any>;

	switch (stepName) {
		case 'installPlugin': {
			const slug =
				stepAny?.pluginData?.slug ||
				stepAny?.pluginData?.pluginZipFile?.slug ||
				stepAny?.pluginZipFile?.slug;
			return slug
				? sprintf(
						/* translators: %s: Plugin slug. */
						__('install plugin "%s"', 'playground-website'),
						slug
					)
				: __('install plugin', 'playground-website');
		}
		case 'installTheme': {
			const slug = stepAny?.themeData?.slug || stepAny?.theme?.slug;
			return slug
				? sprintf(
						/* translators: %s: Theme slug. */
						__('install theme "%s"', 'playground-website'),
						slug
					)
				: __('install theme', 'playground-website');
		}
		case 'runPHP':
			return __('run custom PHP code', 'playground-website');
		case 'runSQL':
			return __('run SQL statements', 'playground-website');
		case 'importWxr':
			return __('import WordPress XML content', 'playground-website');
		case 'importWordPressFiles':
			return __('import a WordPress site archive', 'playground-website');
		case 'installMuPlugin':
			return __('install an MU plugin', 'playground-website');
		default:
			return readableName || __('run this step', 'playground-website');
	}
}

/**
 * Convert a camel case step name, such as `installPlugin`, to a human readable
 * string, such as "install plugin".
 */
function humanizeStepName(stepName: string): string {
	const spaced = stepName.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
	return spaced.charAt(0).toLowerCase() + spaced.slice(1);
}

/**
 * Formats SerializedSiteErrorDetails object into a human readable string.
 *
 * @param errorDetails - The error details.
 * @returns The human readable string.
 */
export function formatErrorDetails(
	errorDetails?: SerializedSiteErrorDetails
): string | undefined {
	if (!errorDetails) {
		return undefined;
	}
	if (typeof errorDetails === 'string') {
		return errorDetails.trim();
	}
	return [errorDetails.name, errorDetails.message, errorDetails.stack]
		.filter(Boolean)
		.join('\n\n');
}

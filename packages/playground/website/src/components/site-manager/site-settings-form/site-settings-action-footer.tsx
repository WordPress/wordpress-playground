import {
	Button,
	Dropdown,
	__experimentalVStack as VStack,
} from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import { useEffect, useRef, useState } from 'react';
import {
	MAX_AUTOSAVED_SITES,
	type SitePersistence,
} from '../../../lib/state/redux/site-lifecycle';
import type { SiteFormData } from './unconnected-site-settings-form';
import type { SiteSettingsFormFooterContext } from './unconnected-site-settings-form';
import { getSettingsRequiringFreshPlayground } from './site-settings-actions';
import css from './style.module.css';

type SettingsAction = 'apply' | 'fresh';

export function SiteSettingsActionFooter({
	sitePersistence,
	values,
	defaultValues,
	submit,
	onApply,
	onCreateFresh,
	isPending,
	error,
}: SiteSettingsFormFooterContext & {
	sitePersistence: SitePersistence;
	onApply: (data: SiteFormData) => void | Promise<void>;
	onCreateFresh: (data: SiteFormData) => void | Promise<void>;
	isPending: boolean;
	error?: string;
}) {
	const freshPlaygroundSettings = getSettingsRequiringFreshPlayground(
		values,
		defaultValues
	);
	const applyUnavailableReason = freshPlaygroundSettings.length ? (
		<>
			{_n(
				'Changing this setting requires a fresh Playground:',
				'Changing these settings requires a fresh Playground:',
				freshPlaygroundSettings.length,
				'playground-website'
			)}
			{freshPlaygroundSettings.map((setting) => (
				<span key={setting}>
					<br />
					{setting}
				</span>
			))}
		</>
	) : undefined;
	const canApplyToCurrent = !applyUnavailableReason;
	const [selectedAction, setSelectedAction] =
		useState<SettingsAction>('apply');
	const forcedFreshActionRef = useRef(false);
	const primaryAction =
		selectedAction === 'apply' && canApplyToCurrent ? 'apply' : 'fresh';

	useEffect(() => {
		if (!canApplyToCurrent) {
			if (selectedAction === 'apply') {
				forcedFreshActionRef.current = true;
				setSelectedAction('fresh');
			}
		} else if (forcedFreshActionRef.current) {
			forcedFreshActionRef.current = false;
			setSelectedAction('apply');
		}
	}, [canApplyToCurrent, selectedAction]);

	return (
		<VStack
			justify="flex-end"
			spacing={4}
			style={{ margin: 0 }}
			className={`${css.footer} ${css.formSection}`}
		>
			<div className={css.splitButton}>
				<Button
					type={primaryAction === 'apply' ? 'submit' : 'button'}
					variant="primary"
					className={
						primaryAction === 'apply'
							? css.applyButton
							: css.createFreshButton
					}
					onClick={
						primaryAction === 'apply'
							? undefined
							: () => void submit(onCreateFresh)()
					}
					disabled={isPending}
					isBusy={isPending}
				>
					{primaryAction === 'apply'
						? __('Apply to this Playground', 'playground-website')
						: __('Create a fresh Playground', 'playground-website')}
				</Button>
				<Dropdown
					className={css.splitButtonDropdown}
					focusOnMount={false}
					popoverProps={{
						placement: 'top-end',
						className: css.actionMenuPopover,
					}}
					renderToggle={({ isOpen, onToggle }) => (
						<Button
							type="button"
							variant="primary"
							className={
								primaryAction === 'apply'
									? css.splitButtonToggle
									: `${css.splitButtonToggle} ${css.createFreshButton}`
							}
							onClick={onToggle}
							aria-expanded={isOpen}
							aria-haspopup="menu"
							aria-label={__(
								'More settings actions',
								'playground-website'
							)}
							disabled={isPending}
						>
							<span className={css.caret} aria-hidden="true" />
						</Button>
					)}
					renderContent={({ onClose }) => (
						<SettingsActionMenu
							canApplyToCurrent={canApplyToCurrent}
							applyUnavailableReason={applyUnavailableReason}
							selectedAction={primaryAction}
							sitePersistence={sitePersistence}
							onSelectApply={() => {
								onClose();
								forcedFreshActionRef.current = false;
								setSelectedAction('apply');
							}}
							onSelectCreateFresh={() => {
								onClose();
								forcedFreshActionRef.current = false;
								setSelectedAction('fresh');
							}}
						/>
					)}
				/>
			</div>
			{error && (
				<p className={css.actionError} role="alert">
					{error}
				</p>
			)}
		</VStack>
	);
}

function SettingsActionMenu({
	canApplyToCurrent,
	applyUnavailableReason,
	selectedAction,
	sitePersistence,
	onSelectApply,
	onSelectCreateFresh,
}: {
	canApplyToCurrent: boolean;
	applyUnavailableReason?: React.ReactNode;
	selectedAction: SettingsAction;
	sitePersistence: SitePersistence;
	onSelectApply: () => void;
	onSelectCreateFresh: () => void;
}) {
	const applyRef = useRef<HTMLButtonElement>(null);
	const freshRef = useRef<HTMLButtonElement>(null);
	const items = [applyRef, freshRef];

	useEffect(() => {
		(selectedAction === 'apply' && canApplyToCurrent
			? applyRef
			: freshRef
		).current?.focus();
	}, [canApplyToCurrent, selectedAction]);

	const moveFocus = (event: React.KeyboardEvent, nextIndex: number) => {
		event.preventDefault();
		items[nextIndex].current?.focus();
	};

	return (
		<div
			className={css.actionMenu}
			role="menu"
			onKeyDown={(event) => {
				const currentIndex = items.findIndex(
					(ref) => ref.current === document.activeElement
				);
				if (event.key === 'ArrowDown') {
					moveFocus(event, (currentIndex + 1) % items.length);
				} else if (event.key === 'ArrowUp') {
					moveFocus(
						event,
						(currentIndex - 1 + items.length) % items.length
					);
				} else if (event.key === 'Home') {
					moveFocus(event, 0);
				} else if (event.key === 'End') {
					moveFocus(event, items.length - 1);
				}
			}}
		>
			<button
				ref={applyRef}
				type="button"
				role="menuitem"
				aria-disabled={!!applyUnavailableReason}
				disabled={!!applyUnavailableReason}
				className={`${css.actionMenuItem} ${
					selectedAction === 'apply' && canApplyToCurrent
						? css.selectedApplyMenuItem
						: ''
				}`}
				onClick={onSelectApply}
			>
				<span className={css.actionMenuTitle}>
					{__('Apply to this Playground', 'playground-website')}
				</span>
				{applyUnavailableReason && (
					<span className={css.actionMenuDescription}>
						{applyUnavailableReason}
					</span>
				)}
			</button>
			<button
				ref={freshRef}
				type="button"
				role="menuitem"
				className={`${css.actionMenuItem} ${css.createFreshMenuItem}`}
				onClick={onSelectCreateFresh}
			>
				<span className={css.actionMenuTitle}>
					{__('Create a fresh Playground', 'playground-website')}
				</span>
				<span className={css.actionMenuDescription}>
					{sitePersistence === 'explicit'
						? __(
								'Start a clean site. Your current Playground stays in Saved Playgrounds.',
								'playground-website'
							)
						: sprintf(
								/* translators: %d: Maximum number of autosaved Playgrounds kept in browser storage. */
								__(
									'Start a clean site. Your current Playground stays in Recent autosaves until %d newer autosaves replace it.',
									'playground-website'
								),
								MAX_AUTOSAVED_SITES
							)}
				</span>
			</button>
		</div>
	);
}

export function TemporarySiteSettingsActionFooter({
	isPending,
	error,
}: {
	isPending: boolean;
	error?: string;
}) {
	return (
		<VStack
			justify="flex-end"
			spacing={4}
			style={{ margin: 0 }}
			className={`${css.footer} ${css.formSection}`}
		>
			<p className={css.temporaryWarning}>
				<strong>
					{__(
						'This temporary Playground will be lost forever.',
						'playground-website'
					)}
				</strong>
				<span>
					{__(
						'Continuing permanently discards all of its files and changes.',
						'playground-website'
					)}
				</span>
			</p>
			<Button
				type="submit"
				variant="primary"
				isDestructive
				className={css.temporaryActionButton}
				disabled={isPending}
				isBusy={isPending}
			>
				{__(
					'Discard current work & create a fresh Playground',
					'playground-website'
				)}
			</Button>
			{error && (
				<p className={css.actionError} role="alert">
					{error}
				</p>
			)}
		</VStack>
	);
}

import classNames from 'classnames';
import {
	createContext,
	forwardRef,
	useContext,
	useEffect,
	useId,
	useMemo,
	useState,
} from 'react';
import type {
	CSSProperties,
	MouseEventHandler,
	ReactNode,
	RefObject,
} from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Icon, chevronLeft, close } from '@wordpress/icons';
import css from './style.module.css';

/** A back action always has an accessible label; title-only headers have neither. */
export type DockPaneBackAction =
	| {
			backLabel: string;
			backButtonRef?: RefObject<HTMLButtonElement>;
			focusBackButton?: boolean;
			onBack: MouseEventHandler<HTMLButtonElement>;
	  }
	| {
			backLabel?: undefined;
			backButtonRef?: undefined;
			focusBackButton?: undefined;
			onBack?: undefined;
	  };

export type DockPaneHeaderOverride = DockPaneBackAction & {
	title: string;
	description?: string;
};

export type DockPaneProps = {
	title: string;
	children: ReactNode;
	description?: string;
	headerSubtitle?: ReactNode;
	className?: string;
	style?: CSSProperties;
	isEditor?: boolean;
	isExpanded?: boolean;
	isFixedHeight?: boolean;
	isCompact?: boolean;
	showHeader?: boolean;
	headerAction?: ReactNode;
	headerOverride?: DockPaneHeaderOverride;
	ariaLabel?: string;
	annotatableSection?: string;
	annotationMetadata?: string;
	closeDisabled?: boolean;
	closeTitle?: string;
	onClose?: MouseEventHandler<HTMLButtonElement>;
	onToggleExpanded?: () => void;
};

export type DockPaneExpandControl = {
	isExpanded: boolean;
	toggleExpanded: () => void;
};

const DockPaneEditorHeaderSlotContext = createContext<HTMLElement | null>(null);
const DockPaneExpandContext = createContext<DockPaneExpandControl | null>(null);

/**
 * Shared shell for floating dock panes. It owns the dialog semantics, optional
 * mobile close control, common header, and body slot without choosing content.
 */
export const DockPane = forwardRef<HTMLElement, DockPaneProps>(
	function DockPane(
		{
			title,
			description,
			headerSubtitle,
			children,
			className,
			style,
			isEditor = false,
			isExpanded = false,
			isFixedHeight = false,
			isCompact = false,
			showHeader = true,
			headerAction,
			headerOverride,
			ariaLabel,
			annotatableSection,
			annotationMetadata,
			closeDisabled = false,
			closeTitle,
			onClose,
			onToggleExpanded,
		},
		ref
	) {
		const closeDescriptionId = useId();
		const [editorHeaderSlot, setEditorHeaderSlot] =
			useState<HTMLDivElement | null>(null);
		const expandControl = useMemo<DockPaneExpandControl | null>(
			() =>
				isEditor && onToggleExpanded
					? { isExpanded, toggleExpanded: onToggleExpanded }
					: null,
			[isEditor, isExpanded, onToggleExpanded]
		);
		const displayedTitle = headerOverride?.title ?? title;
		const displayedDescription = headerOverride
			? headerOverride.description
			: description;
		const closeLabel = __('Close', 'playground-website');
		const closeDescription =
			closeTitle && closeTitle !== closeLabel ? closeTitle : undefined;
		const closeButton = onClose ? (
			<button
				type="button"
				className={css.paneClose}
				aria-label={closeLabel}
				aria-describedby={
					closeDescription ? closeDescriptionId : undefined
				}
				title={closeTitle ?? closeLabel}
				disabled={closeDisabled}
				onClick={onClose}
			>
				<Icon icon={close} size={24} />
			</button>
		) : null;

		useEffect(() => {
			if (headerOverride?.focusBackButton) {
				headerOverride.backButtonRef?.current?.focus();
			}
		}, [headerOverride]);

		return (
			<section
				ref={ref}
				className={classNames(
					css.pane,
					{
						[css.paneEditor]: isEditor,
						[css.paneExpanded]: isEditor && isExpanded,
						[css.paneFixedHeight]: isFixedHeight,
						[css.paneCompact]: isCompact,
					},
					className
				)}
				style={style}
				role="dialog"
				tabIndex={-1}
				aria-label={
					ariaLabel ??
					sprintf(
						/* translators: %s: Dock pane title. */
						__('%s pane', 'playground-website'),
						displayedTitle
					)
				}
				oai-annotation-container=""
				oai-annotation-metadata={annotationMetadata}
				oai-annotatable={
					annotatableSection
						? `dock-pane-${annotatableSection}`
						: 'dock-pane'
				}
			>
				{closeButton && closeDescription && (
					<span
						id={closeDescriptionId}
						className={css.visuallyHidden}
					>
						{closeDescription}
					</span>
				)}
				{showHeader && (
					<div className={css.paneHeader}>
						{headerOverride?.onBack && (
							<button
								ref={headerOverride.backButtonRef}
								type="button"
								className={css.paneBack}
								aria-label={headerOverride.backLabel}
								onClick={headerOverride.onBack}
							>
								<Icon icon={chevronLeft} size={20} />
							</button>
						)}
						<div className={css.paneHeaderMain}>
							<div className={css.paneTitleRow}>
								<h2>{displayedTitle}</h2>
								{closeButton}
							</div>
							{!headerOverride && headerSubtitle !== undefined ? (
								<div className={css.paneDescription}>
									{headerSubtitle}
								</div>
							) : (
								displayedDescription && (
									<p className={css.paneDescription}>
										{displayedDescription}
									</p>
								)
							)}
						</div>
						{headerAction}
					</div>
				)}
				{!showHeader && closeButton && (
					<div className={css.paneEditorHeader}>
						<h2>{displayedTitle}</h2>
						<div
							ref={setEditorHeaderSlot}
							className={css.paneEditorHeaderSlot}
						/>
						{closeButton}
					</div>
				)}
				<DockPaneExpandContext.Provider value={expandControl}>
					<DockPaneEditorHeaderSlotContext.Provider
						value={editorHeaderSlot}
					>
						<div className={css.paneBody}>{children}</div>
					</DockPaneEditorHeaderSlotContext.Provider>
				</DockPaneExpandContext.Provider>
			</section>
		);
	}
);

/** Returns the mobile title-row slot exposed by editor Dock panes. */
export function useDockPaneEditorHeaderSlot() {
	return useContext(DockPaneEditorHeaderSlotContext);
}

/** Returns expand/restore controls for desktop editor Dock panes. */
export function useDockPaneExpand() {
	return useContext(DockPaneExpandContext);
}

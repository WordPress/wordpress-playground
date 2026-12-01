import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button as WordPressButton } from '@wordpress/components';
import { useAppUpdate } from '../../lib/pwa-update/use-app-update';
import css from './style.module.css';

const UPDATE_ANNOUNCEMENT =
	'Update available. Restart My WordPress to load the latest version. Actions available.';

type AriaNotifyDocument = Document & {
	ariaNotify?: (message: string) => void;
};

export function AppUpdateGate({ children }: { children: ReactNode }) {
	const appUpdate = useAppUpdate();

	if (!appUpdate.initialCheckCompleted) {
		return <AppUpdateLoading />;
	}

	if (appUpdate.updateRequired) {
		return <AppUpdateRequired />;
	}

	return children;
}

export function AppUpdateNotice({
	suppressed = false,
}: {
	suppressed?: boolean;
} = {}) {
	const appUpdate = useAppUpdate();
	const toastRef = useRef<HTMLDivElement>(null);
	const priorFocusRef = useRef<HTMLElement | null>(null);
	const [liveAnnouncement, setLiveAnnouncement] = useState('');
	const isVisible = appUpdate.showUpdateNotice && !suppressed;

	useEffect(() => {
		if (!isVisible) {
			setLiveAnnouncement('');
			return;
		}

		priorFocusRef.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;

		const ariaNotify = (document as AriaNotifyDocument).ariaNotify;
		if (typeof ariaNotify === 'function') {
			ariaNotify.call(document, UPDATE_ANNOUNCEMENT);
		} else {
			setLiveAnnouncement(UPDATE_ANNOUNCEMENT);
		}
	}, [isVisible, appUpdate.deployedVersion]);

	useEffect(() => {
		const toast = toastRef.current;
		if (!toast) {
			return;
		}
		if (isVisible && typeof toast.showPopover === 'function') {
			try {
				if (!toast.matches(':popover-open')) {
					toast.showPopover();
				}
			} catch {
				// Ignore if already open or unsupported in the current environment.
			}
		}

		return () => {
			if (typeof toast.hidePopover === 'function') {
				try {
					if (toast.matches(':popover-open')) {
						toast.hidePopover();
					}
				} catch {
					// Ignore if already closed.
				}
			}
		};
	}, [isVisible]);

	const handleDismiss = () => {
		const toast = toastRef.current;
		const focusWasInsideToast =
			toast !== null &&
			document.activeElement instanceof Node &&
			toast.contains(document.activeElement);

		appUpdate.dismissUpdate();

		if (
			focusWasInsideToast &&
			priorFocusRef.current &&
			priorFocusRef.current.isConnected
		) {
			priorFocusRef.current.focus();
		}
	};

	return (
		<div
			className={css.noticeRegion}
			role="region"
			aria-label="Notifications"
		>
			<div className={css.visuallyHidden} aria-live="polite">
				{liveAnnouncement}
			</div>
			{isVisible && (
				<div
					ref={toastRef}
					className={css.notice}
					role="status"
					aria-live="off"
					{...({ popover: 'manual' } as Record<string, string>)}
				>
					<div className={css.noticeContent}>
						<strong>Update available</strong>
						<span>
							Restart My WordPress to load the latest version.
						</span>
					</div>
					<div className={css.noticeActions}>
						<WordPressButton
							variant="primary"
							type="button"
							onClick={appUpdate.applyUpdate}
							disabled={appUpdate.isApplying}
							isBusy={appUpdate.isApplying}
						>
							{appUpdate.isApplying
								? 'Updating...'
								: 'Update now'}
						</WordPressButton>
						<WordPressButton
							type="button"
							variant="secondary"
							onClick={handleDismiss}
							disabled={appUpdate.isApplying}
						>
							Later
						</WordPressButton>
					</div>
				</div>
			)}
		</div>
	);
}

function AppUpdateRequired() {
	const appUpdate = useAppUpdate();
	const dialogRef = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) {
			return;
		}
		if (!dialog.open && typeof dialog.showModal === 'function') {
			dialog.showModal();
		}
		// Fallback for browsers without closedby="none" (e.g. Safari): keep
		// the required update gate open when Escape is pressed.
		const onCancel = (event: Event) => {
			event.preventDefault();
		};
		dialog.addEventListener('cancel', onCancel);
		return () => {
			dialog.removeEventListener('cancel', onCancel);
			if (dialog.open) {
				dialog.close();
			}
		};
	}, []);

	return (
		<dialog
			ref={dialogRef}
			className={css.requiredPanel}
			aria-labelledby="app-update-required-title"
			{...({ closedby: 'none' } as Record<string, string>)}
		>
			<p className={css.eyebrow}>New version ready</p>
			<h1 id="app-update-required-title">Update My WordPress</h1>
			<p>
				This installed app is from an older release. Update before
				opening your site so WordPress starts with the current files.
			</p>
			<WordPressButton
				variant="primary"
				type="button"
				autoFocus
				onClick={appUpdate.applyUpdate}
				disabled={appUpdate.isApplying}
				isBusy={appUpdate.isApplying}
			>
				{appUpdate.isApplying ? 'Updating...' : 'Update now'}
			</WordPressButton>
		</dialog>
	);
}

function AppUpdateLoading() {
	return (
		<div className={css.loadingScreen} role="status" aria-live="polite">
			<progress
				aria-label="Loading My WordPress"
				className={css.loadingMark}
			/>
			<span>Loading My WordPress</span>
		</div>
	);
}

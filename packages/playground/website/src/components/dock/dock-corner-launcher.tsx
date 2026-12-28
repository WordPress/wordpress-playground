import classNames from 'classnames';
import type { MouseEventHandler, PointerEventHandler, ReactNode } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import css from './style.module.css';

export type DockCornerSide = 'left' | 'right';

export type DockCornerLauncherProps = {
	side: DockCornerSide;
	children: ReactNode;
	isDragging?: boolean;
	isFolding?: boolean;
	hasNotification?: boolean;
	ariaLabel?: string;
	title?: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	onPointerDown?: PointerEventHandler<HTMLButtonElement>;
	onPointerMove?: PointerEventHandler<HTMLButtonElement>;
	onPointerUp?: PointerEventHandler<HTMLButtonElement>;
	onPointerCancel?: PointerEventHandler<HTMLButtonElement>;
};

/**
 * The minimized dock launcher. It can stay mounted through fold/unfold gestures
 * while the full dock animates into or out of a bottom corner.
 */
export function DockCornerLauncher({
	side,
	children,
	isDragging = false,
	isFolding = false,
	hasNotification = false,
	ariaLabel = __('Show Playground tools', 'playground-website'),
	title = __(
		'Drag out or click to show Playground tools',
		'playground-website'
	),
	onClick,
	onPointerDown,
	onPointerMove,
	onPointerUp,
	onPointerCancel,
}: DockCornerLauncherProps) {
	return (
		<button
			type="button"
			className={classNames(css.dockCorner, {
				[css.dockCornerLeft]: side === 'left',
				[css.dockCornerRight]: side === 'right',
				[css.dockCornerDragging]: isDragging,
			})}
			aria-label={
				hasNotification
					? sprintf(
							/* translators: %s: Label for opening the Playground tools. */
							__('%s — unread updates', 'playground-website'),
							ariaLabel
						)
					: ariaLabel
			}
			title={title}
			disabled={isFolding}
			onPointerDown={onPointerDown}
			onPointerMove={onPointerMove}
			onPointerUp={onPointerUp}
			onPointerCancel={onPointerCancel}
			onClick={onClick}
		>
			<span className={css.dockCornerLogo} aria-hidden="true">
				{children}
			</span>
			{hasNotification && (
				<span className={css.dockItemDot} aria-hidden="true" />
			)}
		</button>
	);
}

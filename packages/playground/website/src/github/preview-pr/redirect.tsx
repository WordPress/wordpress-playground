import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Button, Notice } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { PaneLoading } from '../../components/pane-loading';
import {
	getPrPreviewTarget,
	PrPreviewError,
	resolvePrPreviewUrl,
} from './resolve-pr-preview-url';

/** Resolve PR startup URLs before mounting anything that can boot WordPress. */
export function PrPreviewRedirect({ children }: { children: ReactNode }) {
	const [url] = useState(() => new URL(window.location.href));
	const initialTarget = getPrPreviewTarget(url);
	const hasPr = Boolean(initialTarget);
	const [error, setError] = useState<PrPreviewError>();
	const [attempt, setAttempt] = useState(0);
	useEffect(() => {
		if (!hasPr) {
			return;
		}
		let active = true;
		setError(undefined);
		resolvePrPreviewUrl(url).then(
			(destination) => {
				if (active && destination) {
					window.location.replace(destination);
				}
			},
			(error) => {
				if (active) {
					setError(
						error instanceof PrPreviewError
							? error
							: new PrPreviewError(initialTarget!, error)
					);
				}
			}
		);
		return () => {
			active = false;
		};
	}, [url, attempt, hasPr]);
	const target = error?.target || initialTarget;
	if (!target) return children;
	if (!error)
		return (
			<PaneLoading
				message={__(
					'Loading pull request preview…',
					'playground-website'
				)}
			/>
		);
	return (
		<Notice status="error" isDismissible={false}>
			<p>{error.message}</p>
			<Button
				variant="primary"
				onClick={() => setAttempt((value) => value + 1)}
			>
				{__('Try again', 'playground-website')}
			</Button>{' '}
			<Button
				variant="link"
				href={`https://github.com/WordPress/${target.repo}/pull/${target.pr}`}
			>
				{__('View pull request on GitHub', 'playground-website')}
			</Button>{' '}
			<Button
				variant="link"
				href={
					new URL(
						target.repo === 'gutenberg'
							? './gutenberg.html'
							: './wordpress.html',
						url
					).href
				}
			>
				{__('Choose another pull request', 'playground-website')}
			</Button>
		</Notice>
	);
}

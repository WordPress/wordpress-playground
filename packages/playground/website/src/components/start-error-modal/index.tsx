import { Button } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { LogModal } from '../log-modal';
import { createInterpolateElement, useState } from '@wordpress/element';

import css from './style.module.css';

export const localStorageKey = 'playground-start-error-dont-show-again';

export function StartErrorModal() {
	const [dontShowAgain, setDontShowAgain] = useState(
		localStorage.getItem(localStorageKey) === 'true'
	);

	if (dontShowAgain) {
		return null;
	}

	const dismiss = () => {
		localStorage.setItem(localStorageKey, 'true');
		setDontShowAgain(true);
	};

	const description = (
		<>
			<p>
				{createInterpolateElement(
					/* translators: Preserve both <documentationLink> tags around the link text. */
					__(
						'Oops! There was a problem starting Playground. To figure out what went wrong, please take a look at the error logs provided below. If you see an "Invalid blueprint error," the logs will point out the specific step causing the issue. You can then double-check your blueprint. For more help, you can also <documentationLink>visit our documentation</documentationLink>.',
						'playground-website'
					),
					{
						documentationLink: (
							// The translated sentence supplies the link text.
							// eslint-disable-next-line jsx-a11y/anchor-has-content
							<a
								href="https://wordpress.github.io/wordpress-playground/blueprints/troubleshoot-and-debug/"
								target="_blank"
								rel="noreferrer"
							/>
						),
					}
				)}
			</p>
			<Button
				className={css.startErrorModalDismiss}
				text={__("Don't show again", 'playground-website')}
				onClick={dismiss}
				variant="secondary"
				isSmall={true}
			/>
		</>
	);
	return (
		<LogModal
			title={__('Error', 'playground-website')}
			description={description}
		/>
	);
}

/**
 * Popup-related sandbox tokens are only needed on the visible WordPress frame.
 * The hidden site-thumbnail iframe only renders the front page and does not open
 * checkout or OAuth windows.
 *
 * Returns '' when stripping leaves no tokens: an empty sandbox still restricts
 * the frame, while null would remove the sandbox attribute entirely.
 */
export function sandboxForSiteThumbnailCapture(
	sandbox: string | null
): string | null {
	if (!sandbox) {
		return sandbox;
	}
	// HTML sandbox tokens are separated by ASCII whitespace only and compared
	// ASCII case-insensitively. JavaScript's \s also matches characters such as
	// U+00A0, which would merge tokens the browser treats as unrecognized.
	const stripped = sandbox
		.split(/[\t\n\f\r ]+/)
		.filter(
			(token) =>
				token !== '' &&
				token.toLowerCase() !== 'allow-popups' &&
				token.toLowerCase() !== 'allow-popups-to-escape-sandbox'
		)
		.join(' ');
	return stripped;
}
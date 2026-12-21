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
	const stripped = sandbox
		.split(/\s+/)
		.filter(
			(token) =>
				token &&
				token !== 'allow-popups' &&
				token !== 'allow-popups-to-escape-sandbox'
		)
		.join(' ');
	return stripped;
}
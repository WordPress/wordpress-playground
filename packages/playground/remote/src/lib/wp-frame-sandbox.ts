/**
 * Popup-related sandbox tokens are only needed on the visible WordPress frame.
 * The hidden site-thumbnail iframe only renders the front page and does not open
 * checkout or OAuth windows.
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
	return stripped.length > 0 ? stripped : null;
}
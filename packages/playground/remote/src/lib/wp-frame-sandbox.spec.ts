import { sandboxForSiteThumbnailCapture } from './wp-frame-sandbox';

describe('sandboxForSiteThumbnailCapture', () => {
	it('removes popup sandbox tokens from the WordPress frame attribute', () => {
		expect(
			sandboxForSiteThumbnailCapture(
				'allow-same-origin allow-scripts allow-popups allow-forms allow-downloads allow-modals allow-popups-to-escape-sandbox'
			)
		).toBe(
			'allow-same-origin allow-scripts allow-forms allow-downloads allow-modals'
		);
	});

	it('returns null when only popup tokens were present', () => {
		expect(
			sandboxForSiteThumbnailCapture(
				'allow-popups allow-popups-to-escape-sandbox'
			)
		).toBeNull();
	});

	it('passes through null and empty values', () => {
		expect(sandboxForSiteThumbnailCapture(null)).toBeNull();
		expect(sandboxForSiteThumbnailCapture('')).toBeNull();
	});
});
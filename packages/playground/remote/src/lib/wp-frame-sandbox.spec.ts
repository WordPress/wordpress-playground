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

	it('returns an empty sandbox when only popup tokens were present', () => {
		expect(
			sandboxForSiteThumbnailCapture(
				'allow-popups allow-popups-to-escape-sandbox'
			)
		).toBe('');
	});

	it('preserves null (absent sandbox) and empty sandbox as distinct values', () => {
		expect(sandboxForSiteThumbnailCapture(null)).toBeNull();
		expect(sandboxForSiteThumbnailCapture('')).toBe('');
	});
});
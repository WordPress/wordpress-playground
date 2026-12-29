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

	it('removes popup tokens regardless of ASCII case', () => {
		expect(
			sandboxForSiteThumbnailCapture(
				'Allow-Scripts ALLOW-POPUPS allow-popups-TO-escape-sandbox'
			)
		).toBe('Allow-Scripts');
	});

	it('splits on HTML ASCII whitespace only, not JavaScript whitespace', () => {
		// U+00A0 is not an HTML token separator, so this is one unknown token
		// that must be kept unchanged rather than merged with its neighbors.
		expect(
			sandboxForSiteThumbnailCapture('allow-scripts\u00a0allow-popups')
		).toBe('allow-scripts\u00a0allow-popups');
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
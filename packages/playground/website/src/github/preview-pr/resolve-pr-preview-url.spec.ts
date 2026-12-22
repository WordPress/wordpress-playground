import { resolvePrPreviewUrl } from './resolve-pr-preview-url';

afterEach(() => vi.unstubAllGlobals());

it('leaves normal and Gutenberg branch URLs alone', async () => {
	const fetchMock = vi.fn();
	vi.stubGlobal('fetch', fetchMock);
	expect(
		await resolvePrPreviewUrl(
			new URL(
				'https://playground.wordpress.net/?gutenberg-branch=feature'
			)
		)
	).toBeUndefined();
	expect(fetchMock).not.toHaveBeenCalled();
});

it('rejects a comment link that would repeat PR discovery', async () => {
	vi.stubGlobal(
		'fetch',
		vi.fn(
			async () =>
				new Response(
					JSON.stringify({
						preview_url:
							'https://playground.wordpress.net/?core-pr=123',
					})
				)
		)
	);
	await expect(
		resolvePrPreviewUrl(
			new URL('https://playground.wordpress.net/?core-pr=123')
		)
	).rejects.toThrow('artifact-pinned link');
});

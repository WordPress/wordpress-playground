import { resolvePrPreviewUrl } from './resolve-pr-preview-url';

// Contract: PR startup performs one comment lookup, then follows the published pinned link.
// Regression: retaining the PR parameter on the destination causes another lookup or a loop.
// Independent path: the workflow response and startup URL originate from separate sources.
afterEach(() => vi.unstubAllGlobals());

it.each(['core-pr', 'gutenberg-pr'])(
	'resolves %s once and carries launch options',
	async (parameter) => {
		const artifact =
			'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=456&pr=123';
		const blueprint = {
			steps: [
				{
					step: 'installPlugin',
					pluginData: { resource: 'url', url: artifact },
				},
			],
		};
		const fetchMock = vi.fn(
			async (_input: RequestInfo | URL) =>
				new Response(
					JSON.stringify({
						preview_url:
							'https://playground.wordpress.net/#' +
							encodeURIComponent(JSON.stringify(blueprint)),
					})
				)
		);
		vi.stubGlobal('fetch', fetchMock);
		const destination = new URL(
			(await resolvePrPreviewUrl(
				new URL(
					`https://playground.wordpress.net/?${parameter}=123&language=de_DE&mode=seamless`
				)
			))!
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const request = new URL(String(fetchMock.mock.calls[0][0]));
		expect(request.searchParams.get('repo')).toBe(
			parameter === 'core-pr' ? 'wordpress-develop' : 'gutenberg'
		);
		expect(request.searchParams.get('pr')).toBe('123');
		expect(destination.searchParams.get('language')).toBe('de_DE');
		expect(destination.searchParams.get('mode')).toBe('seamless');
		expect(destination.searchParams.has(parameter)).toBe(false);
		expect(
			JSON.parse(decodeURIComponent(destination.hash.slice(1)))
		).toEqual(blueprint);
	}
);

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

it('reports a missing workflow comment without using the old artifact lookup', async () => {
	const fetchMock = vi.fn(
		async () =>
			new Response(JSON.stringify({ error: 'preview_link_not_found' }), {
				status: 400,
			})
	);
	vi.stubGlobal('fetch', fetchMock);
	await expect(
		resolvePrPreviewUrl(
			new URL('https://playground.wordpress.net/?core-pr=123')
		)
	).rejects.toThrow('preview link is not available yet');
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('keeps both pinned builds when a URL selects Core and Gutenberg PRs', async () => {
	const coreArtifact =
		'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=wordpress-develop&artifact-id=100&pr=123';
	const gutenbergArtifact =
		'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=200&pr=456';
	const install = {
		step: 'installPlugin',
		pluginData: { resource: 'url', url: gutenbergArtifact },
	};
	const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
		const repo = new URL(String(input)).searchParams.get('repo');
		const blueprint =
			repo === 'wordpress-develop'
				? { preferredVersions: { wp: coreArtifact }, steps: [] }
				: { steps: [install] };
		return new Response(
			JSON.stringify({
				preview_url:
					'https://playground.wordpress.net/#' +
					encodeURIComponent(JSON.stringify(blueprint)),
			})
		);
	});
	vi.stubGlobal('fetch', fetchMock);
	const destination = new URL(
		(await resolvePrPreviewUrl(
			new URL(
				'https://playground.wordpress.net/?core-pr=123&gutenberg-pr=456'
			)
		))!
	);
	expect(fetchMock).toHaveBeenCalledTimes(2);
	expect(JSON.parse(decodeURIComponent(destination.hash.slice(1)))).toEqual({
		preferredVersions: { wp: coreArtifact },
		steps: [install],
	});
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

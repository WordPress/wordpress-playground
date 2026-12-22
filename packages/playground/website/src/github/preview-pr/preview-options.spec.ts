import { applyPreviewOptions } from '../../../public/preview-options.js';

// Contract: optional launch settings cannot replace the workflow's selected artifact.
// Regression: rebuilding the Blueprint drops the pinned URL or runs an import after installation.
// Independent path: callers supply settings separately from the workflow's Blueprint.
const artifactUrl =
	'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=456&pr=79908';
const pluginStep = {
	step: 'installPlugin',
	pluginData: { resource: 'url', url: artifactUrl },
	options: { activate: true },
};

it('leaves the published link unchanged without preview options', () => {
	const published =
		'https://playground.wordpress.net/#' +
		encodeURIComponent(JSON.stringify({ steps: [pluginStep] }));
	expect(applyPreviewOptions(published, new URLSearchParams())).toBe(
		published
	);
});

it.each([
	{ preferredVersions: { wp: artifactUrl }, steps: [] },
	{ steps: [pluginStep] },
])(
	'preserves the published Blueprint while applying launch options',
	(blueprint) => {
		const published =
			'https://playground.wordpress.net/#' +
			encodeURIComponent(JSON.stringify(blueprint));
		const destination = new URL(
			applyPreviewOptions(
				published,
				new URLSearchParams({
					language: 'es_ES',
					mode: 'seamless',
					url: '/wp-admin/edit.php',
					'import-site': 'https://example.com/site.zip?token=123',
					'blueprint-url': 'https://example.com/unrelated.json',
					'gutenberg-pr': '111',
				})
			)
		);
		expect(destination.origin).toBe('https://playground.wordpress.net');
		expect(destination.searchParams.get('language')).toBe('es_ES');
		expect(destination.searchParams.get('mode')).toBe('seamless');
		expect(destination.searchParams.has('blueprint-url')).toBe(false);
		expect(destination.searchParams.has('gutenberg-pr')).toBe(false);
		expect(
			JSON.parse(decodeURIComponent(destination.hash.slice(1)))
		).toEqual({
			...blueprint,
			landingPage: '/wp-admin/edit.php',
			steps: [
				{
					step: 'importWordPressFiles',
					wordPressFilesZip: {
						resource: 'url',
						url: 'https://example.com/site.zip?token=123',
					},
				},
				...blueprint.steps,
			],
		});
	}
);

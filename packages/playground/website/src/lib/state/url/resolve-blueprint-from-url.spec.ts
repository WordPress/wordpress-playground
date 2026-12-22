// @vitest-environment jsdom

import type {
	Blueprint,
	BlueprintBundle,
	BlueprintV1Declaration,
	BlueprintV2Declaration,
} from '@wp-playground/client';
import { resolveRuntimeConfiguration } from '@wp-playground/blueprints';
import { InMemoryFilesystem } from '@wp-playground/storage';
import {
	applyQueryOverrides,
	resolveBlueprintFromURL,
} from './resolve-blueprint-from-url';

const createBlueprint = {
	v1: (networking: boolean): Blueprint => ({ features: { networking } }),
	v2: (networkAccess: boolean): Blueprint => ({
		version: 2,
		applicationOptions: {
			'wordpress-playground': { networkAccess },
		},
	}),
};

const readNetworking = (blueprint: Blueprint) =>
	'version' in blueprint
		? (blueprint as BlueprintV2Declaration).applicationOptions?.[
				'wordpress-playground'
			]?.networkAccess
		: (blueprint as BlueprintV1Declaration).features?.networking;

describe('applyQueryOverrides', () => {
	describe.each(['v1', 'v2'] as const)('Blueprint %s', (version) => {
		it.each([
			['yes', true],
			['no', false],
		])(
			'applies networking=%s over the Blueprint',
			async (networking, expected) => {
				const overridden = await applyQueryOverrides(
					createBlueprint[version](!expected),
					new URLSearchParams({ networking })
				);

				expect(readNetworking(overridden)).toBe(expected);
			}
		);

		it('keeps the Blueprint setting when networking is omitted', async () => {
			const overridden = await applyQueryOverrides(
				createBlueprint[version](false),
				new URLSearchParams()
			);

			expect(readNetworking(overridden)).toBe(false);
		});

		it('keeps bundled files when it replaces the declaration', async () => {
			const bundle = new InMemoryFilesystem({
				'blueprint.json': JSON.stringify(
					createBlueprint[version](false)
				),
				'foo.txt': 'bar',
			});

			const overridden = (await applyQueryOverrides(
				bundle,
				new URLSearchParams({ networking: 'yes' })
			)) as BlueprintBundle;

			const declaration = JSON.parse(
				await (await overridden.read('blueprint.json')).text()
			);
			expect(readNetworking(declaration)).toBe(true);
			expect(await (await overridden.read('foo.txt')).text()).toBe('bar');
		});
	});

	// Contract: URL language reaches fresh installation even when other overrides prepend steps.
	// Preview and compatibility overrides independently mutate the compiled step sequence.
	it.each([
		'gutenberg-branch=feature',
		'wp=6.3',
		'wp=6.3&gutenberg-branch=feature',
	])('infers pre-install language with %j', async (overrides) => {
		const overridden = await applyQueryOverrides(
			{ steps: [] },
			new URLSearchParams(`${overrides}&language=de_DE`)
		);
		const configuration = await resolveRuntimeConfiguration(overridden);
		expect(configuration.preInstallSteps).toEqual([
			{ step: 'setSiteLanguage', language: 'de_DE' },
		]);
	});

	it('applies networking to a PHP-only Blueprint v1', async () => {
		const overridden = await applyQueryOverrides(
			{ preferredVersions: { php: '8.3', wp: false } },
			new URLSearchParams({ networking: 'no' })
		);

		expect(overridden).toEqual({
			preferredVersions: { php: '8.3', wp: false },
			features: { networking: false },
		});
	});
});

// Contract: API-created PR sites use the same pinned Blueprint as browser startup.
// Regression: applying query overrides reintroduces the legacy branch-name artifact URL.
// Independent path: URL resolution and query overrides run separately before site creation.
it.each(['core-pr', 'gutenberg-pr'])(
	'resolves %s through comments and retains its pinned artifact',
	async (parameter) => {
		const repo =
			parameter === 'core-pr' ? 'wordpress-develop' : 'gutenberg';
		const artifact = `https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=${repo}&artifact-id=456&pr=123`;
		const published =
			parameter === 'core-pr'
				? { preferredVersions: { wp: artifact }, steps: [] }
				: {
						steps: [
							{
								step: 'installPlugin',
								pluginData: { resource: 'url', url: artifact },
								options: { activate: true },
							},
						],
					};
		const fetchMock = vi.fn(
			async (_input: RequestInfo | URL) =>
				new Response(
					JSON.stringify({
						preview_url:
							'https://playground.wordpress.net/#' +
							encodeURIComponent(JSON.stringify(published)),
					})
				)
		);
		vi.stubGlobal('fetch', fetchMock);
		try {
			const url = new URL(
				`https://playground.wordpress.net/?${parameter}=123&language=de_DE&url=/wp-admin/edit.php${parameter === 'core-pr' ? '&wp=6.3' : ''}`
			);
			const resolved = await resolveBlueprintFromURL(url);
			const blueprint = (await applyQueryOverrides(
				resolved.blueprint,
				url.searchParams
			)) as BlueprintV1Declaration;
			expect(fetchMock).toHaveBeenCalledTimes(1);
			expect(String(fetchMock.mock.calls[0][0])).toContain(
				'preview-link=1'
			);
			expect(blueprint.landingPage).toBe('/wp-admin/edit.php');
			if (parameter === 'core-pr') {
				expect(blueprint.preferredVersions?.wp).toBe(artifact);
			} else {
				expect(blueprint.steps).toEqual(
					expect.arrayContaining(published.steps)
				);
			}
		} finally {
			vi.unstubAllGlobals();
		}
	}
);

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
		'',
		'gutenberg-branch=feature',
		'wp=6.3',
		'wp=6.3&gutenberg-branch=feature',
	])('infers pre-install language with %j', async (overrides) => {
		const overridden = await applyQueryOverrides(
			{},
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

// API-created sites must preserve both pinned builds after applying query overrides.
it('resolves combined PRs and keeps their artifacts when applying launch options', async () => {
	const coreArtifact =
		'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=wordpress-develop&artifact-id=100&pr=123';
	const pluginArtifact =
		'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=200&pr=456';
	const install = {
		step: 'installPlugin',
		pluginData: { resource: 'url', url: pluginArtifact },
	};
	const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
		const repo = new URL(String(input)).searchParams.get('repo');
		const published =
			repo === 'wordpress-develop'
				? { preferredVersions: { wp: coreArtifact }, steps: [] }
				: { steps: [install] };
		return new Response(
			JSON.stringify({
				preview_url:
					'https://playground.wordpress.net/#' +
					encodeURIComponent(JSON.stringify(published)),
			})
		);
	});
	vi.stubGlobal('fetch', fetchMock);
	try {
		const url = new URL(
			'https://playground.wordpress.net/?core-pr=123&gutenberg-pr=456&wp=6.3&language=de_DE&url=/wp-admin/edit.php&import-site=https://example.com/site.zip?token=123'
		);
		url.hash = encodeURIComponent(
			JSON.stringify({
				steps: [{ step: 'runPHP', code: '<?php echo 123;' }],
			})
		);
		const resolved = await resolveBlueprintFromURL(url);
		const blueprint = (await applyQueryOverrides(
			resolved.blueprint,
			url.searchParams
		)) as BlueprintV1Declaration;
		expect(blueprint.preferredVersions?.wp).toBe(coreArtifact);
		expect(blueprint.landingPage).toBe('/wp-admin/edit.php');
		expect(blueprint.steps).toEqual([
			{ step: 'setSiteLanguage', language: 'de_DE' },
			{
				step: 'importWordPressFiles',
				wordPressFilesZip: {
					resource: 'url',
					url: 'https://example.com/site.zip?token=123',
				},
			},
			{ step: 'runPHP', code: '<?php echo 123;' },
			install,
		]);
		expect(fetchMock).toHaveBeenCalledTimes(2);
	} finally {
		vi.unstubAllGlobals();
	}
});

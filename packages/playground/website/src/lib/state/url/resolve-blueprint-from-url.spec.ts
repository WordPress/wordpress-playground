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
	it.each(['gutenberg-pr=123', 'wp=6.3', 'wp=6.3&gutenberg-pr=123'])(
		'infers pre-install language with %j',
		async (overrides) => {
			const overridden = await applyQueryOverrides(
				{ steps: [] },
				new URLSearchParams(`${overrides}&language=de_DE`)
			);
			const configuration = await resolveRuntimeConfiguration(overridden);
			expect(configuration.preInstallSteps).toEqual([
				{ step: 'setSiteLanguage', language: 'de_DE' },
			]);
		}
	);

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

describe('Query API Blueprint', () => {
	it.each([
		'?plugin=gutenberg&gutenberg-pr=123',
		// WordPress 6.3 prepends a wp-config step to the Blueprint.
		'?wp=6.3&plugin=gutenberg&gutenberg-pr=123',
	])(
		'installs a requested Gutenberg build after the ?plugin= installs: %s',
		async (search) => {
			const url = new URL(`https://playground.test/${search}`);
			const { blueprint } = await resolveBlueprintFromURL(url);
			const { steps } = (await applyQueryOverrides(
				blueprint,
				url.searchParams
			)) as BlueprintV1Declaration;

			const installedResources = steps!
				.filter((step: any) => step?.step === 'installPlugin')
				.map((step: any) => step.pluginData.resource);
			// The stable plugin from wordpress.org first, then the PR build from /tmp.
			expect(installedResources).toEqual([
				'wordpress.org/plugins',
				'vfs',
			]);
		}
	);

	it('keeps ?language= first when other overrides prepend steps', async () => {
		const url = new URL(
			'https://playground.test/?wp=6.3&language=de_DE&plugin=gutenberg&gutenberg-pr=123'
		);
		const { blueprint } = await resolveBlueprintFromURL(url);
		const { steps } = (await applyQueryOverrides(
			blueprint,
			url.searchParams
		)) as BlueprintV1Declaration;

		// An initial setSiteLanguage step selects the language used during installation.
		expect(steps![0]).toMatchObject({
			step: 'setSiteLanguage',
			language: 'de_DE',
		});
	});

	it('ignores empty and whitespace-only ?plugin= values', async () => {
		const { blueprint } = await resolveBlueprintFromURL(
			new URL(
				'https://playground.test/?plugin=&plugin=%20&plugin=hello-dolly'
			)
		);
		const installs = (blueprint as BlueprintV1Declaration).steps!.filter(
			(step: any) => step?.step === 'installPlugin'
		);
		expect(installs).toHaveLength(1);
	});
});

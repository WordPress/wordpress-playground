import type {
	BlueprintV1Declaration,
	BlueprintV2Declaration,
	StepDefinition,
	Blueprint,
} from '@wp-playground/client';
import {
	BlueprintReflection,
	__internalGetPluginShorthandReference as getPluginShorthandReference,
	resolveRemoteBlueprint,
} from '@wp-playground/client';
import { parseBlueprint, isMcpServerEnabled } from './router';
import { OverlayFilesystem, InMemoryFilesystem } from '@wp-playground/storage';
import { decodeBlueprintHash } from './decode-blueprint-hash';
import { getDefaultPhpVersionForWordPress } from '../../wordpress-version-compatibility';

export { decodeBlueprintHash };

export type BlueprintSource =
	| {
			type: 'remote-url';
			url: string;
	  }
	| {
			type: 'inline-string';
	  }
	| {
			type: 'none';
	  }
	| {
			type: 'opfs-site';
	  };

export type ResolvedBlueprint = {
	blueprint: Blueprint;
	source: BlueprintSource;
};

const githubBlobOrRawPathPattern = /^\/([^/]+)\/([^/]+)\/(?:blob|raw)\//;

function normalizeBlueprintUrl(remoteUrl: string): string {
	try {
		const parsedUrl = new URL(remoteUrl);
		if (parsedUrl.hostname !== 'github.com') {
			return remoteUrl;
		}
		const rewrittenPath = parsedUrl.pathname.replace(
			githubBlobOrRawPathPattern,
			'/$1/$2/'
		);
		if (rewrittenPath === parsedUrl.pathname) {
			return remoteUrl;
		}
		parsedUrl.pathname = rewrittenPath;
		parsedUrl.hostname = 'raw.githubusercontent.com';
		return parsedUrl.toString();
	} catch {
		return remoteUrl;
	}
}

export async function resolveBlueprintFromURL(
	url: URL,
	defaultBlueprint?: string
): Promise<ResolvedBlueprint> {
	const query = url.searchParams;
	const fragment = decodeBlueprintHash(url.hash || '#');

	/**
	 * If the URL has no parameters or fragment, and a default blueprint is provided,
	 * use the default blueprint.
	 */
	if (
		window.self === window.top &&
		!query.size &&
		!fragment.length &&
		defaultBlueprint
	) {
		return {
			blueprint: await resolveRemoteBlueprint(defaultBlueprint),
			source: {
				type: 'remote-url',
				url: defaultBlueprint,
			},
		};
	} else if (query.has('blueprint-url')) {
		if (isMcpServerEnabled()) {
			throw new Error(
				`Starting a new Playground from a Blueprint is disabled when the MCP server
				is active to prevent potential prompt injection vulnerabilities.
				Please remove the "blueprint-url" query parameter to proceed or
				disable the MCP server by removing the "mcp-port" query parameter.`
			);
		}
		/*
		 * Support passing blueprints via query parameter, e.g.:
		 * ?blueprint-url=https://example.com/blueprint.json
		 */
		const blueprintUrl = normalizeBlueprintUrl(query.get('blueprint-url')!);
		return {
			blueprint: await resolveRemoteBlueprint(blueprintUrl),
			source: {
				type: 'remote-url',
				url: blueprintUrl,
			},
		};
	} else if (fragment.length) {
		if (isMcpServerEnabled()) {
			throw new Error(
				`Starting a new Playground from a Blueprint is disabled when the MCP server
				is active to prevent potential prompt injection vulnerabilities.
				Please remove the Blueprint hash from your URL or
				disable the MCP server by removing the "mcp-port" query parameter.`
			);
		}
		/*
		 * Support passing blueprints in the URI fragment, e.g.:
		 * /#{"landingPage": "/?p=4"}
		 */
		return {
			blueprint: parseBlueprint(fragment),
			source: {
				type: 'inline-string',
			},
		};
	} else {
		const importWxrQueryArg =
			query.get('import-wxr') || query.get('import-content');

		// This Blueprint is intentionally missing most query args (like login).
		// They are added below to ensure they're also applied to Blueprints passed
		// via the hash fragment (#{...}) or via the `blueprint-url` query param.
		return {
			blueprint: {
				steps: [
					...query
						.getAll('plugin')
						.map((plugin) => plugin.trim())
						.filter(Boolean)
						.map(createPluginQueryInstallStep),
					importWxrQueryArg &&
						/^(http(s?)):\/\//i.test(importWxrQueryArg) &&
						({
							step: 'importWxr',
							file: {
								resource: 'url',
								url: importWxrQueryArg,
							},
						} as StepDefinition),
					query.get('import-site') &&
						/^(http(s?)):\/\//i.test(query.get('import-site')!) &&
						({
							step: 'importWordPressFiles',
							wordPressFilesZip: {
								resource: 'url',
								url: query.get('import-site')!,
							},
						} as StepDefinition),
					...query.getAll('theme').map(
						(theme, index, themes) =>
							({
								step: 'installTheme',
								themeData: {
									resource: 'wordpress.org/themes',
									slug: theme,
								},
								options: {
									// Activate only the last theme in the list.
									activate: index === themes.length - 1,
								},
								progress: { weight: 2 },
							}) as StepDefinition
					),
				].filter(Boolean),
			},
			source: {
				type: 'none',
			},
		};
	}
}

/**
 * Applies Query API params to a Blueprint and returns the Blueprint to boot.
 *
 * Blueprint v1 accepts every override, for example `php`, `wp`, `language`,
 * and `networking`. Blueprint v2 accepts only `networking=yes` or
 * `networking=no`. A Blueprint bundle keeps its files; only its
 * `blueprint.json` is replaced.
 */
export async function applyQueryOverrides(
	blueprint: Blueprint,
	query: URLSearchParams
): Promise<Blueprint> {
	const reflection = await BlueprintReflection.create(blueprint);
	let declaration = reflection.getDeclaration();
	const version = reflection.getVersion();
	if (version === 1) {
		declaration = applyQueryOverridesToDeclaration(
			declaration as BlueprintV1Declaration,
			query
		);
	} else if (version === 2) {
		const networking = query.get('networking');
		if (networking !== 'yes' && networking !== 'no') {
			return blueprint;
		}
		const v2 = declaration as BlueprintV2Declaration;
		v2.applicationOptions = {
			...v2.applicationOptions,
			'wordpress-playground': {
				...v2.applicationOptions?.['wordpress-playground'],
				networkAccess: networking === 'yes',
			},
		};
	} else {
		return blueprint;
	}

	const bundle = reflection.getBundle();
	// Replace the declaration, leaving all bundled resources available.
	return bundle
		? new OverlayFilesystem([
				new InMemoryFilesystem({
					'blueprint.json': JSON.stringify(declaration),
				}),
				bundle,
			])
		: declaration;
}

function applyQueryOverridesToDeclaration(
	blueprint: BlueprintV1Declaration,
	query: URLSearchParams
): BlueprintV1Declaration {
	// An explicit setting takes precedence in both directions. Without it,
	// keep the Blueprint's choice or let the runtime use its default.
	const networking = query.get('networking');
	if (networking) {
		(blueprint.features ??= {}).networking = networking === 'yes';
	}

	// PHP-only blueprints opt out of WordPress entirely. Skip the WP-bound
	// query overrides — adding `login`, `enableMultisite`, etc. would
	// trip the compile-time guard that rejects WP-only features when
	// `preferredVersions.wp: false` is set.
	if (blueprint.preferredVersions?.wp === false) {
		return blueprint;
	}
	/**
	 * Allow overriding PHP and WordPress versions defined in a Blueprint
	 * via query params.
	 */
	if (!blueprint.preferredVersions) {
		blueprint.preferredVersions = {} as any;
	}
	blueprint.preferredVersions!.wp =
		query.get('wp') || blueprint.preferredVersions!.wp || 'latest';
	blueprint.preferredVersions!.php =
		(query.get('php') as any) ||
		blueprint.preferredVersions!.php ||
		getDefaultPhpVersionForWordPress(blueprint.preferredVersions!.wp);

	// Multisite
	if (query.get('multisite') === 'yes') {
		if (
			!blueprint?.steps?.find(
				(step) => step && (step as any).step === 'enableMultisite'
			)
		) {
			blueprint.steps?.push({
				step: 'enableMultisite',
			});
		}
	}

	// Login
	if (query.get('login') !== 'no') {
		blueprint.login = true;
	}

	// Landing page
	if (query.get('url')) {
		blueprint.landingPage = query.get('url')!;
	}

	// Handle WordPress core PR preview
	const coreRef = query.get('core-pr');
	if (coreRef) {
		// For WordPress PRs: artifact name is wordpress-build-{PR_NUMBER}
		const artifactName = `wordpress-build-${coreRef}`;
		blueprint.preferredVersions!.wp = `https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=wordpress-develop&workflow=Test%20Build%20Processes&artifact=${artifactName}&pr=${coreRef}`;
	}

	// Handle Gutenberg PR or branch preview
	const gutenbergRef =
		query.get('gutenberg-pr') || query.get('gutenberg-branch');
	if (gutenbergRef) {
		const refType = query.has('gutenberg-pr') ? 'pr' : 'branch';
		const refLabel = query.has('gutenberg-pr') ? 'PR' : 'branch';
		blueprint.steps = blueprint.steps || [];
		// `?plugin=` installs lead a Query API Blueprint. Install the requested build
		// after them so a stable `?plugin=gutenberg` cannot overwrite it. Steps that
		// must run first are prepended below, after this search.
		const pluginQueryInstallCount = blueprint.steps.findIndex(
			(step) => !isPluginQueryInstallStep(step)
		);
		blueprint.steps.splice(
			pluginQueryInstallCount === -1
				? blueprint.steps.length
				: pluginQueryInstallCount,
			0,
			{
				step: 'writeFile',
				path: '/tmp/gutenberg.zip',
				data: {
					resource: 'url',
					url: `/plugin-proxy.php?org=WordPress&repo=gutenberg&workflow=Build%20Gutenberg%20Plugin%20Zip&artifact=gutenberg.zip&${refType}=${gutenbergRef}`,
					caption: `Downloading Gutenberg ${refLabel} ${gutenbergRef}`,
				},
			},
			{
				step: 'installPlugin',
				pluginData: {
					resource: 'vfs',
					path: '/tmp/gutenberg.zip',
				},
			}
		);
	}

	/*
	 * The 6.3 release includes a caching bug where
	 * registered styles aren't enqueued when they
	 * should be. This isn't present in all environments
	 * but it does here in the Playground. For now,
	 * the fix is to define `WP_DEVELOPMENT_MODE = all`
	 * to bypass the style cache.
	 *
	 * @see https://core.trac.wordpress.org/ticket/59056
	 */
	if (blueprint.preferredVersions?.wp === '6.3') {
		blueprint.steps?.unshift({
			step: 'defineWpConfigConsts',
			consts: {
				WP_DEVELOPMENT_MODE: 'all',
			},
		});
	}

	// Apply language last so other overrides cannot precede its pre-install preparation.
	if (query.get('language')) {
		if (
			!blueprint?.steps?.find(
				(step) => step && (step as any).step === 'setSiteLanguage'
			)
		) {
			// An initial language step also selects the language used during installation.
			blueprint.steps?.unshift({
				step: 'setSiteLanguage',
				language: query.get('language')!,
			});
		}
	}

	return blueprint;
}

/**
 * Turns a `?plugin=` value into its install step.
 *
 * A plugin that cannot be installed, e.g. because of a mistyped slug, must not
 * prevent the remaining plugins from installing.
 */
function createPluginQueryInstallStep(plugin: string): StepDefinition {
	return {
		step: 'installPlugin',
		pluginData: getPluginShorthandReference(plugin),
		options: { onError: 'skip-plugin' },
	} as StepDefinition;
}

/**
 * Recognizes the steps `createPluginQueryInstallStep()` creates.
 */
function isPluginQueryInstallStep(step: unknown): boolean {
	return (
		!!step &&
		typeof step === 'object' &&
		(step as StepDefinition).step === 'installPlugin' &&
		(step as { options?: { onError?: string } }).options?.onError ===
			'skip-plugin'
	);
}

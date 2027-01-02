/// <reference types="vitest" />
import { defineConfig } from 'vite';
import type { CommonServerOptions, Plugin, ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { viteTsConfigPaths } from '../../vite-extensions/vite-ts-config-paths';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { viteIgnoreImports } from '../../vite-extensions/vite-ignore-imports';
// eslint-disable-next-line @nx/enforce-module-boundaries
import {
	websiteDevServerHost,
	websiteDevServerPort,
	remoteDevServerHost,
	remoteDevServerPort,
	websiteExtrasDevServerHost,
	websiteExtrasDevServerPort,
} from '../build-config';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { oAuthMiddleware } from './vite.oauth';
import { exec as execCb } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { buildVersionPlugin } from '../../vite-extensions/vite-build-version';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { listAssetsRequiredForOfflineMode } from '../../vite-extensions/vite-list-assets-required-for-offline-mode';
// eslint-disable-next-line @nx/enforce-module-boundaries
import virtualModule from '../../vite-extensions/vite-virtual-module';
// eslint-disable-next-line @nx/enforce-module-boundaries
import viteGlobalExtensions from '../../vite-extensions/vite-global-extensions';
// eslint-disable-next-line @nx/enforce-module-boundaries
import { isomorphicGitBrowserAlias } from '../../vite-extensions/vite-resolve-isomorphic-git';
// eslint-disable-next-line @nx/enforce-module-boundaries
import {
	getStaticReleaseBase,
	staticReleaseOriginCheckPlugin,
} from '../../vite-extensions/vite-static-release';
import { analyticsInjectionPlugin } from './vite-analytics-plugin';
import { safariModulePreloadWorkaround } from './vite-safari-module-preload';

const exec = promisify(execCb);

// Determine if we are running in a devcontainer.
const isDevcontainer = process.env.VITE_DEVCONTAINER === 'true';

// In a devcontainer, bind to 0.0.0.0 so the host can access the server through
// a port that was published using the devcontainer "appPort" configuration.
const serverHost = isDevcontainer ? '0.0.0.0' : websiteDevServerHost;

async function setCodespacesPortPublic(port: number, codespaceName: string) {
	// eslint-disable-next-line no-console
	console.log(`Publishing port ${port}...`);
	const cmd = `gh codespace ports visibility ${port}:public -c ${codespaceName}`;
	for (let i = 0; i < 10; i++) {
		try {
			await exec(cmd);
			return;
		} catch {
			await new Promise((resolve) => setTimeout(resolve, 2000));
		}
	}
}

const proxy: CommonServerOptions['proxy'] = {
	'^/plugin-proxy': {
		target:
			process.env['PLAYGROUND_PLUGIN_PROXY_URL'] ||
			'https://playground.wordpress.net',
		changeOrigin: true,
		secure: true,
	},
};

/**
 * Verification outcomes emitted by the local PR-preview middleware.
 *
 * `available` and `unavailable` describe HTTP-level responses. The remaining
 * values are error names returned by the production plugin proxy.
 */
type PrPreviewMockResult =
	| 'available'
	| 'invalid_pr_number'
	| 'preview_link_not_found'
	| 'rate_limited'
	| 'unavailable';

const prPreviewMockMetadata = {
	'wordpress-develop': {
		title: 'Update the HTML API to preserve text boundaries',
		created_at: '2026-06-12T09:30:00Z',
	},
	gutenberg: {
		title: 'Add a data view for managing reusable blocks',
		created_at: '2026-07-18T14:45:00Z',
	},
};

/**
 * Reserved PR numbers and their independent Core and Gutenberg responses.
 *
 * The numbers are active only when local mocks are enabled. Keeping every
 * scenario here keeps the middleware behavior auditable and easy to compare
 * with the README table.
 */
const prPreviewMockScenarios: Record<
	string,
	Record<'wordpress-develop' | 'gutenberg', PrPreviewMockResult>
> = {
	'900000001': {
		'wordpress-develop': 'available',
		gutenberg: 'invalid_pr_number',
	},
	'900000002': {
		'wordpress-develop': 'invalid_pr_number',
		gutenberg: 'available',
	},
	'900000003': {
		'wordpress-develop': 'available',
		gutenberg: 'available',
	},
	'900000004': {
		'wordpress-develop': 'invalid_pr_number',
		gutenberg: 'invalid_pr_number',
	},
	'900000005': {
		'wordpress-develop': 'unavailable',
		gutenberg: 'invalid_pr_number',
	},
	'900000006': {
		'wordpress-develop': 'invalid_pr_number',
		gutenberg: 'preview_link_not_found',
	},
	'900000007': {
		'wordpress-develop': 'invalid_pr_number',
		gutenberg: 'rate_limited',
	},
	'900000008': {
		'wordpress-develop': 'preview_link_not_found',
		gutenberg: 'invalid_pr_number',
	},
};

const path = (filename: string) => new URL(filename, import.meta.url).pathname;
export default defineConfig(({ command, mode }) => {
	const corsProxyUrl =
		'CORS_PROXY_URL' in process.env
			? process.env.CORS_PROXY_URL
			: mode === 'production'
				? 'https://wordpress-playground-cors-proxy.net/?'
				: '/cors-proxy/?';

	return {
		root: __dirname,
		// Keep the SPA's module graph under /website-server/ so runtime module
		// requests can be proxied to remote without losing the app origin. PHP
		// and native handles need that shared origin; rendered WordPress does not.
		base:
			mode === 'production'
				? (command === 'build' && getStaticReleaseBase()) || '/'
				: '/website-server/',

		assetsInclude: ['**/*.so', '**/*.dat'],

		cacheDir: '../../../node_modules/.vite/packages-playground-website',
		resolve: {
			alias: [isomorphicGitBrowserAlias()],
		},

		css: {
			modules: {
				localsConvention: 'camelCaseOnly',
			},
		},

		preview: {
			port: websiteDevServerPort,
			host: serverHost,
			proxy,
		},

		server: {
			port: websiteDevServerPort,
			// Remote host routing identifies app requests by this fixed port.
			strictPort: true,
			host: serverHost,
			allowedHosts: [
				'playground.test',
				'playground-preview.test',
				// Allow Codespaces forwarded port hosts.
				...(process.env['CODESPACE_NAME'] ? ['.app.github.dev'] : []),
			],
			proxy: {
				...proxy,
				// Proxy CORS requests to the local PHP CORS proxy server.
				// This avoids Private Network Access (PNA) restrictions in Chrome
				// when making cross-origin requests between different local ports.
				'/cors-proxy': {
					target: 'http://127.0.0.1:5263',
					changeOrigin: true,
					rewrite: (path) =>
						path.replace(/^\/cors-proxy\/\?/, '/cors-proxy.php?'),
				},
				// Proxy requests to the website-extras
				'^/website-extras/': {
					target: `http://${websiteExtrasDevServerHost}:${websiteExtrasDevServerPort}`,
					changeOrigin: true,
				},
				// App-origin runtime modules still come from the remote Vite server.
				// Keep the app Host header so it can distinguish these requests from
				// direct WordPress-origin requests, which may not load app documents.
				'^[/]((?!website-server|php-next).)': {
					target: `http://${remoteDevServerHost}:${remoteDevServerPort}`,
					changeOrigin: false,
				},
			},
			fs: {
				strict: false, // Serve files from the other project directories.
			},
		},
		plugins: [
			staticReleaseOriginCheckPlugin(),
			// In a devcontainer, Vite prints container IP instead of host IP.
			// Override the printed URL to show host IP instead (127.0.0.1).
			isDevcontainer
				? {
						name: 'devcontainer-print-urls',
						configureServer(server: ViteDevServer) {
							const codespaceName = process.env['CODESPACE_NAME'];
							const codespacesDomain =
								process.env[
									'GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN'
								];
							server.printUrls = () => {
								const url =
									codespacesDomain && codespaceName
										? `https://${codespaceName}-${websiteDevServerPort}.${codespacesDomain}/website-server/`
										: `http://127.0.0.1:${websiteDevServerPort}/website-server/`;
								server.config.logger.info(
									`  \x1b[32m➜\x1b[0m  \x1b[1mLocal:\x1b[0m   \x1b[36m${url}\x1b[0m`
								);
							};

							// Codespaces ports default to private, breaking CORS.
							// Publish once the tunnel is ready.
							if (codespaceName) {
								server.httpServer?.once('listening', () =>
									setCodespacesPortPublic(
										websiteDevServerPort,
										codespaceName
									)
								);
							}
						},
					}
				: null,
			react({
				jsxRuntime: 'automatic',
			}),
			viteTsConfigPaths({
				root: '../../../',
			}),
			viteIgnoreImports({
				extensions: ['so', 'dat'],
			}),
			...viteGlobalExtensions,
			buildVersionPlugin('website-config'),
			virtualModule({
				name: 'cors-proxy-url',
				content: `
				export const corsProxyUrl = ${JSON.stringify(corsProxyUrl || undefined)};`,
			}),
			// GitHub OAuth flow
			{
				name: 'configure-server',
				configureServer(server: ViteDevServer) {
					// Production serves api.html from the origin root. Preserve that
					// URL in development even though the website uses a Vite base.
					server.middlewares.use((req, res, next) => {
						// User HTML must never execute with the app's OPFS access,
						// including before the app service worker takes control.
						if (
							req.url?.startsWith('/scope:') &&
							(req.method !== 'GET' ||
								req.headers['sec-fetch-dest'] !== 'document')
						) {
							res.statusCode = 404;
							res.end('Not found');
							return;
						}
						if (
							req.url === '/api.html' ||
							req.url?.startsWith('/api.html?')
						) {
							req.url = `/website-server${req.url}`;
						}
						next();
					});
					if (process.env['PLAYGROUND_PR_PREVIEW_MOCKS'] === 'true') {
						registerPrPreviewMockMiddleware(server);
					}
					// Let static playground pages import the local client package in dev.
					server.middlewares.use(
						'/website-server/client/index.js',
						(_, res) => {
							const clientIndexPath = fileURLToPath(
								new URL(
									'../client/src/index.ts',
									import.meta.url
								)
							);
							res.setHeader(
								'Content-Type',
								'application/javascript'
							);
							res.end(
								`export * from ${JSON.stringify(
									`${server.config.base}@fs${clientIndexPath}`
								)};`
							);
						}
					);
					server.middlewares.use(oAuthMiddleware);
				},
			},
			/**
			 * Copy the `.htaccess` file to the `dist` directory.
			 */
			{
				name: 'htaccess-plugin',
				apply: 'build',
				writeBundle({ dir: outputDir }) {
					const htaccessPath = path('.htaccess');

					if (existsSync(htaccessPath) && outputDir) {
						copyFileSync(
							htaccessPath,
							join(outputDir, '.htaccess')
						);
					}
				},
			} as Plugin,
			/**
			 * Generate a list of files needed for the website to function offline.
			 */
			listAssetsRequiredForOfflineMode({
				outputFile: 'assets-required-for-offline-mode.json',
				distDirectoriesToList: ['./', '../remote'],
			}) as Plugin,

			/**
			 * Copy the `builder/index.php` workaround to the `dist/playground/website/builder/` directory.
			 */
			{
				name: 'builder-index-plugin',
				apply: 'build',
				writeBundle({ dir: outputDir }) {
					const indexPath = path('builder/index.php');

					if (existsSync(indexPath) && outputDir) {
						copyFileSync(
							indexPath,
							join(outputDir, 'builder/index.php')
						);
					}
				},
			} as Plugin,
			analyticsInjectionPlugin(),
			safariModulePreloadWorkaround(),
			{
				name: 'inject-commit-id',
				transformIndexHtml(html) {
					try {
						const commitId = require('child_process')
							.execSync('git rev-parse HEAD')
							.toString()
							.trim();
						return html.replace(
							'</head>',
							`<meta name="commit-id" content="${commitId}" />
							</head>`
						);
					} catch (e) {
						// eslint-disable-next-line no-console
						console.error('Failed to inject commit ID', e);
						return html;
					}
				},
			},
		],

		// Configuration for building your library.
		// See: https://vitejs.dev/guide/build.html#library-mode
		build: {
			target: 'esnext',
			sourcemap: true,
			rollupOptions: {
				input: {
					api: fileURLToPath(new URL('./api.html', import.meta.url)),
					index: fileURLToPath(
						new URL('./index.html', import.meta.url)
					),
					'index.html': fileURLToPath(
						new URL('./demos/index.html', import.meta.url)
					),
					'wp-cli.html': fileURLToPath(
						new URL('./demos/wp-cli.html', import.meta.url)
					),
					'sync.html': fileURLToPath(
						new URL('./demos/sync.html', import.meta.url)
					),
					'peer.html': fileURLToPath(
						new URL('./demos/peer.html', import.meta.url)
					),
					'time-traveling.html': fileURLToPath(
						new URL('./demos/time-traveling.html', import.meta.url)
					),
					'builder/builder.html': fileURLToPath(
						new URL('./builder/builder.html', import.meta.url)
					),
				},
				output: {
					manualChunks: (id) => {
						// Split CodeMirror and Lezer packages into separate chunks
						// that will be placed in assets/optional/ directory

						// Check for specific language extensions FIRST, before the general @codemirror.
						// We want to package each of them separately so they can be downloaded on demand
						// and not all together.

						// These are lazy-loaded in code-editor.tsx:
						if (id.includes('node_modules/@codemirror/lang-css')) {
							return 'optional/lang-css';
						}
						if (
							id.includes(
								'node_modules/@codemirror/lang-javascript'
							)
						) {
							return 'optional/lang-javascript';
						}
						if (id.includes('node_modules/@codemirror/lang-json')) {
							return 'optional/lang-json';
						}
						if (id.includes('node_modules/@codemirror/lang-html')) {
							return 'optional/lang-html';
						}
						if (
							id.includes(
								'node_modules/@codemirror/lang-markdown'
							)
						) {
							return 'optional/lang-markdown';
						}
						if (id.includes('node_modules/@codemirror/lang-php')) {
							return 'optional/lang-php';
						}

						// General CodeMirror core packages
						if (id.includes('node_modules/@codemirror/')) {
							return 'optional/vendor-codemirror';
						}

						// Lezer parser packages
						if (id.includes('node_modules/@lezer/')) {
							return 'optional/vendor-lezer';
						}

						// Optional, lazy loaded Blueprint Editor package
						if (id.includes('blueprint-editor')) {
							return 'optional/blueprint-editor';
						}

						// Vite builds api.html and the website in one Rollup graph. In Rollup 4,
						// a manual chunk also claims its static dependencies by default.
						// The Blueprint editor and api.html both depend on OPFS storage, so without
						// this rule the editor chunk claims that shared code. As a result, api.html
						// must preload the large editor and CodeMirror chunks just to use OPFS.
						//
						// The proper fix is to enable `onlyExplicitManualChunks`, which makes manual
						// chunks claim only the modules explicitly assigned to them. With our current
						// imports, that produces circular chunks between the application and CodeMirror
						// code, making their execution order unsafe. We must untangle those imports
						// before enabling the option globally.
						//
						// Until then, assign the API entry to its own manual chunk. This keeps its static
						// dependency graph, including OPFS storage, out of the optional editor chunk.
						// See https://rollupjs.org/configuration-options/#output-onlyexplicitmanualchunks
						if (id.endsWith('/src/lib/boot-playground-api.ts')) {
							return 'opfs-site-storage';
						}
					},
					assetFileNames: (chunkInfo) => {
						// Split Extensions or associated shared files into separate chunks
						// that will be placed in assets/extensions/ directory
						if (
							chunkInfo.names?.[0]?.endsWith('.so') ||
							chunkInfo.names?.[0]?.endsWith('.dat')
						) {
							return 'assets/extensions/[name]-[hash][extname]';
						}

						return 'assets/[name]-[hash][extname]';
					},
				},
				/*
				 * PHP runs in the remote iframe, never in this page. Bundling
				 * the version packages here would only duplicate the 16 loaders
				 * and the 16 .wasm files they resolve with new URL().
				 */
				external: [/^@php-wasm\/web-\d+-\d+$/],
			},
		},

		test: {
			globals: true,
			cache: {
				dir: '../../../node_modules/.vitest',
			},
			environment: 'node',
			include: [
				'src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
				'../../vite-extensions/*.spec.ts',
				'playwright/*.spec.ts',
			],
			reporters: ['default'],
		},
	};
});

/**
 * Registers deterministic PR-preview responses on the website dev server.
 *
 * The middleware intercepts metadata, lookup, and verification requests for the
 * mock PR numbers. Every other plugin-proxy request continues to the normal
 * development proxy, so enabling the mocks does not replace artifact downloads
 * or unrelated plugin-proxy features.
 *
 * Each scenario returns independent WordPress Core and Gutenberg results. This
 * exercises repository detection through the same HTTP boundary used in
 * production while avoiding GitHub credentials, rate limits, and network
 * availability during local UI testing.
 *
 * @param server Vite development server that receives plugin-proxy requests.
 */
function registerPrPreviewMockMiddleware(server: ViteDevServer): void {
	server.config.logger.info(
		'PR preview mocks enabled. See packages/playground/website/README.md for scenario numbers.'
	);
	const baseProxyPath = new URL(
		'plugin-proxy.php',
		new URL(server.config.base, 'http://localhost')
	).pathname;
	server.middlewares.use((req, res, next) => {
		const requestUrl = new URL(req.url || '/', 'http://localhost');
		const isProxyRequest =
			requestUrl.pathname === '/plugin-proxy.php' ||
			requestUrl.pathname === baseProxyPath;
		if (
			!isProxyRequest ||
			(!requestUrl.searchParams.has('verify_only') &&
				!requestUrl.searchParams.has('preview-link') &&
				!requestUrl.searchParams.has('pr-details'))
		) {
			next();
			return;
		}

		const ref = requestUrl.searchParams.get('pr');
		const repo = requestUrl.searchParams.get('repo');
		const scenario = ref ? prPreviewMockScenarios[ref] : undefined;
		if (
			!scenario ||
			(repo !== 'wordpress-develop' && repo !== 'gutenberg')
		) {
			next();
			return;
		}

		const result = scenario[repo];
		const metadata = prPreviewMockMetadata[repo];
		if (
			requestUrl.searchParams.has('pr-details') &&
			(result === 'available' || result === 'preview_link_not_found')
		) {
			res.statusCode = 200;
			res.setHeader('Content-Type', 'application/json');
			res.end(JSON.stringify(metadata));
			return;
		}
		if (result === 'available') {
			res.statusCode = 200;
			res.setHeader('Content-Type', 'application/json');
			const artifactUrl = new URL(
				'https://playground.wordpress.net/plugin-proxy.php'
			);
			artifactUrl.search = new URLSearchParams({
				org: 'WordPress',
				repo,
				'artifact-id': ref!,
				pr: ref!,
			}).toString();
			const blueprint =
				repo === 'wordpress-develop'
					? {
							preferredVersions: { wp: artifactUrl.href },
							login: true,
							landingPage: '/wp-admin',
						}
					: {
							steps: [
								{
									step: 'installPlugin',
									pluginData: {
										resource: 'url',
										url: artifactUrl.href,
									},
									options: { activate: true },
								},
								{ step: 'login' },
							],
							landingPage: '/wp-admin',
						};
			const preview_url =
				'https://playground.wordpress.net/#' +
				encodeURIComponent(JSON.stringify(blueprint));
			res.end(JSON.stringify({ ...metadata, preview_url }));
			return;
		}
		if (result === 'unavailable') {
			res.statusCode = 502;
			res.setHeader('Content-Type', 'text/plain');
			res.end('Bad gateway');
			return;
		}

		res.statusCode = result === 'rate_limited' ? 429 : 400;
		res.setHeader('Content-Type', 'application/json');
		res.end(
			JSON.stringify({
				error: result === 'rate_limited' ? 'Rate limited' : result,
				...(result === 'invalid_pr_number' ? {} : metadata),
			})
		);
	});
}

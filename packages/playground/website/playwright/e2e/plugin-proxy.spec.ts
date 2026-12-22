import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process';
import { once } from 'node:events';
import {
	createServer,
	type IncomingMessage,
	type Server,
	type ServerResponse,
} from 'node:http';
import { expect, test } from '@playwright/test';
import { joinPaths } from '@php-wasm/util';

/**
 * Stable contract: URL mode follows allowed redirects, but rejects an off-list
 * redirect before the destination receives a request.
 * Plausible regression: automatic cURL redirects are re-enabled for URL mode.
 * Independent path: these tests call the real endpoint and record requests
 * received by a separate in-process HTTP server.
 */

test.describe.configure({ mode: 'serial' });
test.skip(
	({ browserName }) => browserName !== 'chromium',
	'This server-side endpoint behavior only needs one Playwright project.'
);

const pluginProxyDocumentRoot = joinPaths(__dirname, '../../public');
const pluginProxyRouter = joinPaths(__dirname, 'plugin-proxy-test-router.php');

let requestDestinations: string[] = [];
let pluginProxyUrl = '';
let upstreamServer: Server | undefined;
let pluginProxyServer: PhpServer | undefined;

test.beforeAll(async () => {
	upstreamServer = createServer(routeUpstreamRequest);
	const upstreamPort = await listenOnAvailablePort(upstreamServer);

	const pluginProxyPort = await getAvailablePort();
	pluginProxyUrl = `http://127.0.0.1:${pluginProxyPort}/plugin-proxy.php`;
	pluginProxyServer = startPhpServer(
		[
			'-d',
			'display_errors=0',
			'-S',
			`127.0.0.1:${pluginProxyPort}`,
			'-t',
			pluginProxyDocumentRoot,
			pluginProxyRouter,
		],
		{
			http_proxy: `http://127.0.0.1:${upstreamPort}`,
			HTTP_PROXY: '',
			https_proxy: '',
			HTTPS_PROXY: '',
			all_proxy: '',
			ALL_PROXY: '',
			no_proxy: '',
			NO_PROXY: '',
		}
	);
	await waitForPhpServer(pluginProxyServer, pluginProxyUrl);
});

test.beforeEach(async () => {
	requestDestinations = [];
});

test.afterAll(async () => {
	await Promise.all([
		stopPhpServer(pluginProxyServer),
		stopHttpServer(upstreamServer),
	]);
});

test('rejects a direct off-allowlist URL without fetching it', async ({
	request,
}) => {
	const response = await request.get(
		urlForTarget('http://example.com/direct')
	);

	expect(response.status()).toBe(403);
	expect(await response.text()).toBe(
		'Error: The specified URL is not allowed.'
	);
	expect(requestDestinations).toEqual([]);
});

/**
 * Stable contract: Forward an upstream Content-Type when it is allowed. When it
 * is filtered out, send the configured default Content-Type instead.
 *
 * Plausible regressions: A filtered header could prevent the default from being
 * sent, or the default could overwrite an allowed upstream header.
 *
 * Independent code path: The PHP fixture calls the production header helper.
 * The test checks the Content-Type on the HTTP response returned to the client.
 */
test('uses a default header only when the matching upstream header is filtered', async ({
	request,
}) => {
	const filteredResponse = await request.get(
		urlForDefaultResponseHeaders({ allowContentType: false })
	);

	expect(filteredResponse.status()).toBe(200);
	expect(filteredResponse.headers()['content-type']).toBe('application/zip');
	expect(await filteredResponse.text()).toBe('body');

	const allowedResponse = await request.get(
		urlForDefaultResponseHeaders({ allowContentType: true })
	);

	expect(allowedResponse.status()).toBe(200);
	expect(allowedResponse.headers()['content-type']).toBe(
		'application/octet-stream'
	);
	expect(await allowedResponse.text()).toBe('body');
});

test('follows absolute and relative redirects within the allowlist', async ({
	request,
}) => {
	const response = await request.get(
		urlForTarget('http://wordpress.org/redirect-chain?original=query')
	);

	expect(response.status()).toBe(200);
	expect(await response.json()).toEqual({
		host: 'w.org',
		method: 'GET',
		body: '',
		query: { source: 'relative', token: 'kept' },
	});
	expect(requestDestinations).toEqual([
		'wordpress.org /redirect-chain',
		'w.org /redirect-relative',
		'w.org /final',
	]);
});

test('rejects an off-allowlist redirect before fetching it', async ({
	request,
}) => {
	const response = await request.fetch(
		urlForTarget('http://wordpress.org/redirect-to-blocked'),
		{ method: 'PATCH', data: 'payload=blocked' }
	);

	expect(response.status()).toBe(403);
	expect(requestDestinations).toEqual(['wordpress.org /redirect-to-blocked']);
});

test('preserves cURL POST redirect behavior', async ({ request }) => {
	const response302 = await request.post(
		urlForTarget('http://wordpress.org/redirect-302'),
		{
			data: 'payload=discarded',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		}
	);
	expect(await response302.json()).toEqual({
		host: 'wordpress.org',
		method: 'GET',
		body: '',
		query: {},
	});

	const response307 = await request.post(
		urlForTarget('http://wordpress.org/redirect-307'),
		{
			data: 'payload=preserved',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
		}
	);
	expect(await response307.json()).toEqual({
		host: 'wordpress.org',
		method: 'POST',
		body: 'payload=preserved',
		query: {},
	});
});

test('forwards other methods with cURL redirect behavior', async ({
	request,
}) => {
	const response302 = await request.fetch(
		urlForTarget('http://wordpress.org/redirect-302'),
		{ method: 'PATCH', data: 'payload=patch' }
	);
	expect(await response302.json()).toEqual({
		host: 'wordpress.org',
		method: 'PATCH',
		body: 'payload=patch',
		query: {},
	});

	const response303 = await request.fetch(
		urlForTarget('http://wordpress.org/redirect-303'),
		{ method: 'PUT', data: 'payload=discarded' }
	);
	expect(await response303.json()).toEqual({
		host: 'wordpress.org',
		method: 'GET',
		body: '',
		query: {},
	});

	const response307 = await request.fetch(
		urlForTarget('http://wordpress.org/redirect-307'),
		{ method: 'DELETE', data: 'payload=delete' }
	);
	expect(await response307.json()).toEqual({
		host: 'wordpress.org',
		method: 'DELETE',
		body: 'payload=delete',
		query: {},
	});
});

test('bounds redirect loops', async ({ request }) => {
	const response = await request.get(
		urlForTarget('http://wordpress.org/loop')
	);

	expect(response.status()).toBe(400);
	expect(await response.json()).toEqual({ error: 'Too many redirects' });
	expect(requestDestinations).toHaveLength(31);
});

/**
 * Contract: an artifact ID selects only that repository-scoped upload.
 * Regression: discovery or fallback selects another run's same-named package.
 * Independent path: the HTTP fixture replaces only GitHub transport, records API
 * requests, and streams the selected archive through the production downloader.
 */
test('downloads the exact artifact for a matching fork without branch discovery', async ({
	request,
}) => {
	const response = await request.get(urlForArtifact('101'));
	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toBe('application/zip');
	expect(await response.text()).toBe('exact artifact archive');
	expect(requestDestinations).toEqual([
		'api.github.com /repos/Automattic/woocommerce-payments/actions/artifacts/101',
		'api.github.com /repos/Automattic/woocommerce-payments/actions/runs/201',
		'api.github.com /repos/Automattic/woocommerce-payments/pulls/10',
		'api.github.com /repos/Automattic/woocommerce-payments/actions/artifacts/101/zip',
		'wordpress.org /artifact-101.zip',
	]);
});

test('verifies the exact artifact and matching PR without downloading', async ({
	request,
}) => {
	const response = await request.get(urlForArtifact('101') + '&verify_only');
	expect(response.status()).toBe(200);
	expect(requestDestinations).toEqual([
		'api.github.com /repos/Automattic/woocommerce-payments/actions/artifacts/101',
		'api.github.com /repos/Automattic/woocommerce-payments/actions/runs/201',
		'api.github.com /repos/Automattic/woocommerce-payments/pulls/10',
	]);
});

[
	['102', 'artifact_expired'],
	['103', 'artifact_invalid'],
	['104', 'Request failed'],
].forEach(([id, error]) => {
	test(`rejects unavailable artifact ${id} without falling back`, async ({
		request,
	}) => {
		const response = await request.get(urlForArtifact(id));
		expect(response.status()).toBe(400);
		expect(await response.json()).toEqual({ error });
		expect(requestDestinations).toEqual([
			`api.github.com /repos/Automattic/woocommerce-payments/actions/artifacts/${id}`,
		]);
	});
});

test('does not resolve an artifact ID in a different repository', async ({
	request,
}) => {
	const url = new URL(urlForArtifact('101'));
	url.searchParams.set('repo', 'other-repository');
	const response = await request.get(url.href);
	expect(response.status()).toBe(400);
	expect(requestDestinations).toEqual([
		'api.github.com /repos/Automattic/other-repository/actions/artifacts/101',
	]);
});

test('rejects invalid exact-artifact query parameters before making API requests', async ({
	request,
}) => {
	for (const [key, value] of [
		['org', 'unlisted'],
		['repo', '../other'],
		['artifact-id', '0'],
		['artifact-id', '101/zip'],
		['artifact-id[]', '101'],
	]) {
		// Use the actual endpoint dispatcher for input validation.
		const url = new URL(pluginProxyUrl);
		url.search = new URL(urlForArtifact('101')).search;
		if (key === 'artifact-id[]') url.searchParams.delete('artifact-id');
		url.searchParams.set(key, value);
		const response = await request.get(url.href);
		expect(response.status()).toBe(400);
	}
	expect(requestDestinations).toEqual([]);
});

/**
 * Contract: supplying a PR number only serves an upload for that PR's current head.
 * Regression: the exact-ID path ignores the PR or trusts a colliding branch name.
 * Independent path: API fixtures supply conflicting repository, branch, SHA, and
 * event metadata; the real downloader must reject them before any archive request.
 */
[
	['another fork on the same branch and SHA', '101', '11'],
	['another branch', '101', '12'],
	['a previous PR commit', '101', '13'],
	['a deleted source repository', '101', '14'],
	['missing artifact workflow metadata', '105', '10'],
	['a push workflow run', '106', '10'],
	['a pull_request_target workflow run', '107', '10'],
	['missing run source metadata', '108', '10'],
].forEach(([scenario, artifact, pr]) => {
	test(`rejects ${scenario} before downloading`, async ({ request }) => {
		// verify_only must enforce the same checks as a download.
		for (const suffix of ['', '&verify_only']) {
			const response = await request.get(
				urlForArtifact(artifact, pr) + suffix
			);
			expect(response.status()).toBe(400);
			expect(await response.json()).toEqual({
				error: 'artifact_pr_mismatch',
			});
		}
		expect(
			requestDestinations.every(
				(path) =>
					path.startsWith('api.github.com ') && !path.endsWith('/zip')
			)
		).toBe(true);
	});
});

test('fails closed when the run or PR cannot be fetched', async ({
	request,
}) => {
	for (const [artifact, pr] of [
		['109', '10'],
		['101', '16'],
	]) {
		const response = await request.get(urlForArtifact(artifact, pr));
		expect(response.status()).toBe(400);
		expect(await response.json()).toEqual({ error: 'Request failed' });
	}
	expect(requestDestinations.every((path) => !path.endsWith('/zip'))).toBe(
		true
	);
});

test('requires a PR number for downloads and verification before any API request', async ({
	request,
}) => {
	const url = new URL(urlForArtifact('101'));
	url.searchParams.delete('pr');
	for (const suffix of ['', '&verify_only']) {
		const response = await request.get(url.href + suffix);
		expect(response.status()).toBe(400);
		expect(await response.json()).toEqual({ error: 'invalid_pr_number' });
	}
	expect(requestDestinations).toEqual([]);
});

test('rejects malformed PR parameters before any API request', async ({
	request,
}) => {
	for (const query of ['pr=0', 'pr=-1', 'pr=10/commits', 'pr=', 'pr[]=10']) {
		const url = new URL(pluginProxyUrl);
		url.search = new URL(urlForArtifact('101')).search + '&' + query;
		const response = await request.get(url.href);
		expect(response.status()).toBe(400);
		expect(await response.json()).toEqual({ error: 'invalid_pr_number' });
	}
	expect(requestDestinations).toEqual([]);
});

// Contract: only repository workflow comments can supply a preview, including on later pages.
// Regression: choosing a user-posted link, Storybook URL, or an old standalone link.
// Independent path: the real PHP parser consumes the transport's GitHub response fixtures.
test('finds a pinned Core preview on the second comment page', async ({
	request,
}) => {
	const response = await request.get(
		previewLinkUrl('wordpress-develop', '10')
	);
	expect(response.ok()).toBe(true);
	expect((await response.json()).preview_url).toBe(corePreviewUrl);
	expect(requestDestinations).toEqual([
		'api.github.com /repos/WordPress/wordpress-develop/pulls/10',
		'api.github.com /repos/WordPress/wordpress-develop/issues/10/comments',
		'api.github.com /repos/WordPress/wordpress-develop/issues/10/comments',
	]);
});

test('finds the Gutenberg preview rather than Storybook', async ({
	request,
}) => {
	const response = await request.get(previewLinkUrl('gutenberg', '10'));
	expect(response.ok()).toBe(true);
	expect((await response.json()).preview_url).toBe(gutenbergPreviewUrl);
});

for (const [scenario, repo, pr] of [
	['user-posted or standalone links', 'wordpress-develop', '11'],
	['legacy PR-number links', 'gutenberg', '12'],
]) {
	test(`rejects ${scenario}`, async ({ request }) => {
		const response = await request.get(previewLinkUrl(repo, pr));
		expect(response.status()).toBe(400);
		expect(await response.json()).toEqual({
			error: 'preview_link_not_found',
		});
	});
}

test('reports a missing PR separately from an unavailable preview comment', async ({
	request,
}) => {
	const response = await request.get(previewLinkUrl('gutenberg', '99'));
	expect(response.status()).toBe(400);
	expect(await response.json()).toEqual({ error: 'invalid_pr_number' });
});

test('repository selection fetches PR metadata without scanning comments', async ({
	request,
}) => {
	const url = new URL(previewLinkUrl('gutenberg', '10'));
	url.searchParams.delete('preview-link');
	url.searchParams.set('pr-details', '1');
	const response = await request.get(url.href);
	expect(response.ok()).toBe(true);
	expect(await response.json()).toEqual({
		title: 'Preview change',
		created_at: '2026-12-01T00:00:00Z',
	});
	expect(requestDestinations).toEqual([
		'api.github.com /repos/WordPress/gutenberg/pulls/10',
	]);
});

const corePreviewUrl =
	'https://playground.wordpress.net/#' +
	encodeURIComponent(
		JSON.stringify({
			preferredVersions: {
				wp: 'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=wordpress-develop&artifact-id=123&pr=10',
			},
			login: true,
		})
	);

const gutenbergPreviewUrl =
	'https://playground.wordpress.net/#' +
	encodeURIComponent(
		JSON.stringify({
			landingPage: '/wp-admin/',
			features: { networking: true },
			steps: [
				{
					step: 'installPlugin',
					pluginData: {
						resource: 'url',
						url: 'https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=gutenberg&artifact-id=456&pr=10',
					},
					options: { activate: true },
				},
				{ step: 'login', username: 'admin', password: 'password' },
			],
		})
	);

function previewLinkUrl(repo: string, pr: string) {
	const url = new URL('/__test-preview-link', pluginProxyUrl);
	url.search = new URLSearchParams({
		'preview-link': '1',
		repo,
		pr,
	}).toString();
	return url.href;
}

function urlForArtifact(id: string, pr = '10') {
	const url = new URL('/__test-github-artifact', pluginProxyUrl);
	url.search = new URLSearchParams({
		org: 'Automattic',
		repo: 'woocommerce-payments',
		'artifact-id': id,
		pr,
	}).toString();
	return url.href;
}

function urlForTarget(targetUrl: string) {
	const url = new URL(pluginProxyUrl);
	url.searchParams.set('url', targetUrl);
	return url.href;
}

function urlForDefaultResponseHeaders({
	allowContentType,
}: {
	allowContentType: boolean;
}) {
	const url = new URL('/__test-default-response-headers', pluginProxyUrl);
	if (allowContentType) {
		url.searchParams.set('allow-content-type', '1');
	}
	return url.href;
}

/**
 * This in-process router is the plugin proxy's fake upstream service. The PHP
 * cURL client reaches it through the http_proxy environment variable, allowing
 * the tests to control redirects and echoed requests without external network
 * calls. Running it in this process also lets each destination be recorded
 * directly in requestDestinations for assertions.
 */
function routeUpstreamRequest(
	request: IncomingMessage,
	response: ServerResponse
) {
	handleUpstreamRequest(request, response).catch((error) => {
		if (!response.headersSent) {
			response.statusCode = 500;
		}
		response.end(error instanceof Error ? error.message : String(error));
	});
}

async function handleUpstreamRequest(
	request: IncomingMessage,
	response: ServerResponse
) {
	const requestUrl = new URL(
		request.url || '/',
		`http://${request.headers.host || '127.0.0.1'}`
	);
	if (requestUrl.pathname === '/__github') {
		const apiUrl = new URL(requestUrl.searchParams.get('url')!);
		requestDestinations.push(`${apiUrl.hostname} ${apiUrl.pathname}`);
		if (apiUrl.pathname.startsWith('/repos/WordPress/')) {
			if (apiUrl.pathname.endsWith('/pulls/99')) {
				response.end(JSON.stringify({ error: 'not_found' }));
				return;
			}
			const isCore = apiUrl.pathname.includes('/wordpress-develop/');
			const missing = apiUrl.pathname.includes('/11');
			const legacy = apiUrl.pathname.includes('/12');
			let body;
			if (apiUrl.pathname.includes('/pulls/')) {
				body = {
					title: 'Preview change',
					created_at: '2026-12-01T00:00:00Z',
					comments: isCore ? 101 : 1,
				};
			} else {
				const comment = (
					login: string,
					url: string,
					updated_at = '2026-12-21T00:00:00Z'
				) => ({
					user: { login },
					updated_at,
					body: `${isCore ? '## Test using WordPress Playground' : '<!-- gutenberg-pr-meta -->'}\n[Preview](${url})`,
				});
				body = legacy
					? [
							comment(
								'github-actions[bot]',
								'https://playground.wordpress.net/?gutenberg-pr=12'
							),
						]
					: isCore
						? apiUrl.searchParams.get('page') === '2' && !missing
							? [
									comment(
										'github-actions[bot]',
										corePreviewUrl
									),
									comment(
										'github-actions[bot]',
										corePreviewUrl.replace(
											'artifact-id%3D123',
											'artifact-id%3D999'
										),
										'2026-12-20T00:00:00Z'
									),
								]
							: [
									...(missing
										? []
										: [
												comment(
													'github-actions[bot]',
													corePreviewUrl.replace(
														'artifact-id%3D123',
														'artifact-id%3D998'
													),
													'2026-12-19T00:00:00Z'
												),
											]),
									comment(
										'contributor',
										missing
											? corePreviewUrl.replace(
													'pr%3D10',
													'pr%3D11'
												)
											: corePreviewUrl
									),
									comment(
										'github-actions[bot]',
										'https://playground.wordpress.net/wordpress.html?pr=11'
									),
								]
						: [
								comment(
									'github-actions[bot]',
									'https://playground.wordpress.net/?blueprint-url=storybook'
								),
								comment(
									'github-actions[bot]',
									gutenbergPreviewUrl
								),
							];
			}
			response.end(
				JSON.stringify({ body: JSON.stringify(body), headers: [] })
			);
			return;
		}

		const runMatch = apiUrl.pathname.match(
			/^\/repos\/Automattic\/woocommerce-payments\/actions\/runs\/(20[1-4])$/
		);
		if (runMatch) {
			const id = runMatch[1];
			response.end(
				JSON.stringify({
					body: JSON.stringify({
						event:
							id === '202'
								? 'push'
								: id === '203'
									? 'pull_request_target'
									: 'pull_request',
						head_repository: id === '204' ? null : { id: 900 },
						head_branch: 'feature',
						head_sha: 'a'.repeat(40),
						pull_requests: [],
					}),
					headers: [],
				})
			);
			return;
		}
		const prMatch = apiUrl.pathname.match(
			/^\/repos\/Automattic\/woocommerce-payments\/pulls\/(1[0-5])$/
		);
		if (prMatch) {
			const pr = prMatch[1];
			response.end(
				JSON.stringify({
					body: JSON.stringify({
						head: {
							repo:
								pr === '14'
									? null
									: { id: pr === '11' ? 901 : 900 },
							ref: pr === '12' ? 'another-branch' : 'feature',
							sha: (pr === '13' ? 'b' : 'a').repeat(40),
						},
					}),
					headers: [],
				})
			);
			return;
		}
		const artifactPath =
			'/repos/Automattic/woocommerce-payments/actions/artifacts/';
		const id = apiUrl.pathname.slice(artifactPath.length);
		response.setHeader('Content-Type', 'application/json');
		if (
			!apiUrl.pathname.startsWith(artifactPath) ||
			![
				'101',
				'102',
				'103',
				'105',
				'106',
				'107',
				'108',
				'109',
				'101/zip',
			].includes(id)
		) {
			response.end(JSON.stringify({ error: 'Request failed' }));
		} else if (id === '101/zip') {
			expect(requestUrl.searchParams.get('follow_location')).toBe('0');
			response.end(
				JSON.stringify({
					body: '',
					headers: [
						'Location: http://wordpress.org/artifact-101.zip',
					],
				})
			);
		} else {
			response.end(
				JSON.stringify({
					body: JSON.stringify({
						id: Number(id),
						name: 'same-name',
						size_in_bytes: id === '103' ? 100 : 4000,
						expired: id === '102',
						workflow_run:
							id === '105'
								? undefined
								: {
										id:
											Number(id) >= 106
												? Number(id) + 96
												: 201,
									},
					}),
					headers: [],
				})
			);
		}
		return;
	}
	if (requestUrl.pathname === '/artifact-101.zip') {
		requestDestinations.push('wordpress.org /artifact-101.zip');
		response.end('exact artifact archive');
		return;
	}
	const host = requestUrl.hostname;
	const path = requestUrl.pathname;
	const body = await readRequestBody(request);
	requestDestinations.push(`${host} ${path}`);

	switch (path) {
		case '/redirect-chain':
			response.writeHead(302, {
				Location: 'http://w.org/redirect-relative?step=2',
			});
			response.end('first intermediate response');
			return;

		case '/redirect-relative':
			response.writeHead(302, {
				Location: '/final?source=relative&token=kept',
			});
			response.end('second intermediate response');
			return;

		case '/redirect-to-blocked':
			response.writeHead(302, {
				Location: 'http://example.com/blocked',
			});
			response.end('blocked intermediate response');
			return;

		case '/redirect-302':
			response.writeHead(302, { Location: '/echo-request' });
			response.end();
			return;

		case '/redirect-303':
			response.writeHead(303, { Location: '/echo-request' });
			response.end();
			return;

		case '/redirect-307':
			response.writeHead(307, { Location: '/echo-request' });
			response.end();
			return;

		case '/loop':
			response.writeHead(302, { Location: '/loop' });
			response.end();
			return;

		case '/final':
		case '/echo-request':
			response.setHeader('Content-Type', 'application/json');
			response.end(
				JSON.stringify({
					host,
					method: request.method || 'GET',
					body,
					query: Object.fromEntries(requestUrl.searchParams),
				})
			);
			return;

		default:
			response.statusCode = 404;
			response.end('Not Found');
	}
}

async function readRequestBody(request: IncomingMessage) {
	const chunks: Buffer[] = [];
	for await (const chunk of request) {
		chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
	}
	return Buffer.concat(chunks).toString();
}

function startPhpServer(args: string[], environment: Record<string, string>) {
	const child = spawn('php', args, {
		env: { ...process.env, ...environment },
		stdio: 'pipe',
	});
	const server: PhpServer = { process: child, output: '' };
	child.stdin.end();
	child.stdout.on('data', (chunk) => {
		server.output += chunk.toString();
	});
	child.stderr.on('data', (chunk) => {
		server.output += chunk.toString();
	});
	child.on('error', (error) => {
		server.spawnError = error;
	});
	return server;
}

async function waitForPhpServer(server: PhpServer, url: string) {
	const deadline = Date.now() + 10_000;
	while (Date.now() < deadline) {
		if (server.spawnError) {
			throw server.spawnError;
		}
		if (hasPhpServerExited(server)) {
			throw new Error(`PHP server exited early:\n${server.output}`);
		}
		try {
			await fetch(url, { signal: AbortSignal.timeout(500) });
			return;
		} catch {
			await sleep(50);
		}
	}
	throw new Error(`Timed out waiting for PHP server:\n${server.output}`);
}

async function stopPhpServer(server: PhpServer | undefined) {
	if (!server || hasPhpServerExited(server)) {
		return;
	}
	const exited = once(server.process, 'exit');
	server.process.kill();
	await Promise.race([exited, sleep(1000)]);
	if (!hasPhpServerExited(server)) {
		const killed = once(server.process, 'exit');
		server.process.kill('SIGKILL');
		await killed;
	}
}

async function stopHttpServer(server: Server | undefined) {
	if (!server?.listening) {
		return;
	}
	await new Promise<void>((resolve, reject) => {
		server.close((error) => (error ? reject(error) : resolve()));
	});
}

function hasPhpServerExited(server: PhpServer) {
	return (
		server.process.exitCode !== null || server.process.signalCode !== null
	);
}

async function getAvailablePort(): Promise<number> {
	const server = createServer();
	const port = await listenOnAvailablePort(server);
	await stopHttpServer(server);
	return port;
}

async function listenOnAvailablePort(server: Server): Promise<number> {
	server.listen(0, '127.0.0.1');
	await once(server, 'listening');
	const address = server.address();
	if (!address || typeof address === 'string') {
		throw new Error('Could not allocate port');
	}
	return address.port;
}

async function sleep(milliseconds: number) {
	await new Promise((resolve) => setTimeout(resolve, milliseconds));
}

type PhpServer = {
	process: ChildProcessWithoutNullStreams;
	output: string;
	spawnError?: Error;
};

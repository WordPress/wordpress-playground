/**
 * Shared tool executor functions.
 *
 * Both the MCP server and WebMCP call these executors so that tool
 * output shapes are defined in exactly one place.  Each transport
 * provides its own ToolClient implementation that normalises I/O
 * differences (e.g. byte decoding).
 */

import type { PlaygroundClient } from '@wp-playground/remote';
import type { PHPRequest } from '@php-wasm/universal';
import type { Address, Email } from 'postal-mime';

/**
 * Minimal client interface consumed by tool executors.
 *
 * - WebMCP implements this by wrapping PlaygroundClient (decoding
 *   response bytes via TextDecoder).
 * - The MCP server implements this by wrapping bridge.sendCommand
 *   (bytes are already decoded at the bridge-client boundary).
 */
export interface ToolClient {
	run(options: {
		code: string;
	}): Promise<{ text: string; errors: string; exitCode: number }>;
	request(options: {
		url: string;
		method: string;
		headers?: Record<string, string>;
		body?: string;
	}): Promise<{
		text: string;
		httpStatusCode: number;
		headers: Record<string, string[]>;
	}>;
	goTo(path: string): Promise<void>;
	getCurrentURL(): Promise<string>;
	readFileAsText(path: string): Promise<string>;
	writeFile(path: string, contents: string): Promise<void>;
	listFiles(path: string): Promise<string[]>;
	mkdirTree(path: string): Promise<void>;
	unlink(path: string): Promise<void>;
	rmdir(path: string, options: { recursive: boolean }): Promise<void>;
	fileExists(path: string): Promise<boolean>;
	listEmails(): Promise<EmailSummary[]>;
}

/**
 * JSON-serializable view of a captured email. Attachment contents are
 * dropped on purpose: they may be megabytes of binary data and would not
 * survive the JSON transport between the browser and the MCP server.
 */
export interface EmailSummary {
	from?: string;
	to?: string[];
	cc?: string[];
	subject?: string;
	date?: string;
	text?: string;
	html?: string;
	attachments: Array<{
		filename: string | null;
		mimeType: string;
		size: number;
	}>;
}

export interface SiteInfo {
	url: string;
	documentRoot: string;
	siteUrl: string;
	wpVersion: string;
	phpVersion: string;
}

async function executeSiteInfo(client: ToolClient): Promise<SiteInfo> {
	const [url, infoText] = await Promise.all([
		client.getCurrentURL(),
		client
			.run({
				code: `<?php
			// Multisite resolves the current site from REQUEST_URI. CLI runs
			// (run()) leave it empty, so supply the site's path for bootstrap
			// and restore the original value on muplugins_loaded, before init
			// where Playground's auto-login redirects when REQUEST_URI is set.
			$playground_site_path = '/';
			$playground_site_url = defined('WP_SITEURL')
				? WP_SITEURL
				: (defined('WP_HOME') ? WP_HOME : '');
			if ($playground_site_url !== '') {
				$playground_site_path = parse_url($playground_site_url, PHP_URL_PATH);
				if (!is_string($playground_site_path) || $playground_site_path === '') {
					$playground_site_path = '/';
				}
				$playground_site_path = '/' . ltrim($playground_site_path, '/');
				if (substr($playground_site_path, -1) !== '/') {
					$playground_site_path .= '/';
				}
			}
			if (empty($_SERVER['REQUEST_URI']) && function_exists('playground_add_action')) {
				$GLOBALS['playground_site_info_original_request_uri'] =
					isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : null;
				function playground_restore_site_info_request_uri() {
					if (!array_key_exists('playground_site_info_original_request_uri', $GLOBALS)) {
						return;
					}
					$original = $GLOBALS['playground_site_info_original_request_uri'];
					unset($GLOBALS['playground_site_info_original_request_uri']);
					if ($original === null) {
						unset($_SERVER['REQUEST_URI']);
					} else {
						$_SERVER['REQUEST_URI'] = $original;
					}
				}
				$_SERVER['REQUEST_URI'] = $playground_site_path;
				playground_add_action(
					'muplugins_loaded',
					'playground_restore_site_info_request_uri',
					-999
				);
			}
			require_once "/wordpress/wp-load.php";
			if (array_key_exists('playground_site_info_original_request_uri', $GLOBALS)) {
				playground_restore_site_info_request_uri();
			}
			echo json_encode([
				"documentRoot" => ABSPATH,
				"wpVersion" => get_bloginfo("version"),
				"siteUrl" => get_site_url(),
				"phpVersion" => phpversion(),
			]);`,
			})
			.then((resp) => resp.text),
	]);

	let info: Partial<Omit<SiteInfo, 'url'>>;
	try {
		info = JSON.parse(infoText);
	} catch {
		info = {};
	}

	return {
		url: String(url),
		documentRoot: info.documentRoot ?? '/wordpress',
		siteUrl: info.siteUrl ?? String(url),
		wpVersion: info.wpVersion ?? 'unknown',
		phpVersion: info.phpVersion ?? 'unknown',
	};
}

export const toolExecutors: Record<
	string,
	(
		client: ToolClient,
		input: Record<string, unknown>,
		signal?: AbortSignal
	) => Promise<unknown>
> = {
	playground_execute_php: (client, input) =>
		client.run({ code: input['code'] as string }),

	playground_request: async (client, input, signal) => {
		const url = input['url'] as string;
		const method = (input['method'] as string) ?? 'GET';
		const headers = {
			...((input['headers'] as Record<string, string>) ?? {}),
		};
		const rawBody = input['body'];
		const body =
			typeof rawBody === 'object' && rawBody !== null
				? JSON.stringify(rawBody)
				: (rawBody as string | undefined);

		try {
			const parsedUrl = new URL(url, 'http://localhost');
			const isRestApi =
				url.includes('/wp-json/') ||
				parsedUrl.searchParams.has('rest_route');

			// Auto-set Content-Type for REST API JSON bodies.
			if (
				isRestApi &&
				body &&
				!Object.keys(headers).some(
					(k) => k.toLowerCase() === 'content-type'
				)
			) {
				headers['Content-Type'] = 'application/json';
			}

			const hasNonce = Object.keys(headers).some(
				(k) => k.toLowerCase() === 'x-wp-nonce'
			);

			if (isRestApi && !hasNonce) {
				// Generate the nonce via a temporary PHP file requested
				// through request() — not run() — so that the cookie
				// store is included and WordPress ties the nonce to
				// the logged-in user.
				const nonceId = Math.random().toString(36).slice(2, 10);
				const noncePath = `/wordpress/wp-content/mcp-nonce-${nonceId}.php`;
				const nonceUrl = `/wp-content/mcp-nonce-${nonceId}.php`;
				const nonceCode =
					"<?php require_once '/wordpress/wp-load.php'; echo wp_create_nonce('wp_rest');";
				signal?.throwIfAborted();
				await client.writeFile(noncePath, nonceCode);
				let nonce = '';
				try {
					signal?.throwIfAborted();
					const nonceResp = await client.request({
						url: nonceUrl,
						method: 'GET',
					});
					nonce = nonceResp.text.trim();
				} finally {
					await client.unlink(noncePath);
				}
				if (nonce && nonce !== '0') {
					headers['X-WP-Nonce'] = nonce;
				}
			}
		} catch {
			// Nonce generation failed — proceed without it.
		}

		// PHP requests already running cannot be interrupted. Stop before the
		// requested mutation if cancellation arrived during nonce preparation.
		signal?.throwIfAborted();
		return await client.request({ url, method, headers, body });
	},

	playground_navigate: async (client, input) => {
		await client.goTo(input['path'] as string);
		return { url: await client.getCurrentURL() };
	},

	playground_get_current_url: async (client) => ({
		url: await client.getCurrentURL(),
	}),

	playground_get_site_info: (client): Promise<SiteInfo> =>
		executeSiteInfo(client),

	playground_read_file: async (client, input) => ({
		contents: await client.readFileAsText(input['path'] as string),
	}),

	playground_write_file: async (client, input) => {
		await client.writeFile(
			input['path'] as string,
			input['contents'] as string
		);
		return { success: true };
	},

	playground_list_files: async (client, input) => ({
		files: await client.listFiles(input['path'] as string),
	}),

	playground_mkdir: async (client, input) => {
		await client.mkdirTree(input['path'] as string);
		return { success: true };
	},

	playground_delete_file: async (client, input) => {
		await client.unlink(input['path'] as string);
		return { success: true };
	},

	playground_delete_directory: async (client, input) => {
		await client.rmdir(input['path'] as string, {
			recursive: (input['recursive'] as boolean) ?? false,
		});
		return { success: true };
	},

	playground_file_exists: async (client, input) => ({
		exists: await client.fileExists(input['path'] as string),
	}),

	playground_list_emails: async (client) => ({
		emails: await client.listEmails(),
	}),
};

/**
 * Wrap a PlaygroundClient as a ToolClient.
 *
 * Most methods pass through directly. `run` and `request` are
 * intercepted to decode PHP/HTTP response bytes into plain strings
 * via TextDecoder, and `listEmails` condenses the captured emails
 * into JSON-serializable summaries.
 */
export function createToolClient(client: PlaygroundClient): ToolClient {
	const decoder = new TextDecoder();
	const overrides: Partial<ToolClient> = {
		async run(options) {
			const resp = await client.run(options);
			return {
				text: decoder.decode(resp.bytes),
				errors: resp.errors,
				exitCode: resp.exitCode,
			};
		},
		async request(options) {
			const resp = await client.request({
				url: options.url,
				method: options.method as PHPRequest['method'],
				headers: options.headers,
				body: options.body,
			});
			return {
				text: decoder.decode(resp.bytes),
				httpStatusCode: resp.httpStatusCode,
				headers: resp.headers,
			};
		},
		async listEmails() {
			const emails = await client.email();
			return emails.map(summarizeEmail);
		},
	};
	return new Proxy(client as unknown as ToolClient, {
		get: (target, prop: string) => {
			const override = (overrides as Record<string, unknown>)[prop];
			if (override !== undefined) {
				return override;
			}
			const val = (target as unknown as Record<string, unknown>)[prop];
			return typeof val === 'function' ? val.bind(target) : val;
		},
	});
}

function summarizeEmail(email: Email): EmailSummary {
	return {
		from: email.from ? formatAddress(email.from) : undefined,
		to: email.to?.map(formatAddress),
		cc: email.cc?.map(formatAddress),
		subject: email.subject,
		date: email.date,
		text: email.text,
		html: email.html,
		attachments: (email.attachments ?? []).map((attachment) => ({
			filename: attachment.filename,
			mimeType: attachment.mimeType,
			size:
				typeof attachment.content === 'string'
					? attachment.content.length
					: (attachment.content?.byteLength ?? 0),
		})),
	};
}

function formatAddress(address: Address): string {
	if (address.group) {
		return `${address.name}: ${address.group
			.map(formatAddress)
			.join(', ')};`;
	}
	if (address.name && address.address) {
		return `${address.name} <${address.address}>`;
	}
	return address.address || address.name || '';
}

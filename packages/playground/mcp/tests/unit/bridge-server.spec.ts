import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest';
import WebSocket from 'ws';
import { once } from 'node:events';
import { request } from 'node:http';
import * as fs from 'node:fs/promises';
import { joinPaths } from '@php-wasm/util';
import { PlaygroundBridge } from '../../src/bridge-server';

vi.mock('node:fs/promises', async (importOriginal) => {
	const actual = await importOriginal<typeof fs>();
	return { ...actual, mkdtemp: vi.fn(actual.mkdtemp) };
});

// Use high random port to avoid conflicts
const getPort = () => 19000 + Math.floor(Math.random() * 1000);

describe('PlaygroundBridge token endpoint', () => {
	let bridge: PlaygroundBridge;

	afterEach(async () => {
		await bridge?.close();
	});

	it('returns a session token for allowed origins', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: { Origin: 'http://localhost:5400' },
		});

		expect(response.status).toBe(200);
		const body = await response.json();
		expect(body.token).toMatch(
			/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
		);
	});

	it('returns the same token on repeated requests', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const headers = { Origin: 'http://localhost:5400' };
		const r1 = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers,
		});
		const r2 = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers,
		});

		const t1 = (await r1.json()).token;
		const t2 = (await r2.json()).token;
		expect(t1).toBe(t2);
	});

	it('rejects token requests from disallowed origins', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: { Origin: 'https://evil.com' },
		});

		expect(response.status).toBe(403);
	});

	it('returns CORS headers matching the request origin', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: { Origin: 'http://127.0.0.1:5400' },
		});

		expect(response.headers.get('access-control-allow-origin')).toBe(
			'http://127.0.0.1:5400'
		);
	});

	it('handles CORS preflight OPTIONS request for disallowed origins', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			method: 'OPTIONS',
			headers: {
				Origin: 'https://evil.com',
				'Access-Control-Request-Method': 'GET',
			},
		});

		expect(response.status).toBe(403);
	});

	it('handles CORS preflight OPTIONS request', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			method: 'OPTIONS',
			headers: {
				Origin: 'http://localhost:5400',
				'Access-Control-Request-Method': 'GET',
			},
		});

		expect(response.status).toBe(204);
		expect(response.headers.get('access-control-allow-origin')).toBe(
			'http://localhost:5400'
		);
		expect(response.headers.get('access-control-allow-methods')).toBe(
			'GET'
		);
	});
});

describe('PlaygroundBridge ZIP transfer', () => {
	it('accepts one upload from an allowed origin and rejects a partial export', async () => {
		const bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer();
		const headers = { Origin: 'http://localhost:5400' };
		vi.spyOn(bridge, 'sendCommand').mockImplementation(
			async (_site, _method, args) => {
				const url = `http://127.0.0.1:${bridge.getPort()}/exports/${args![0]}`;
				expect(
					(
						await fetch(url, {
							method: 'POST',
							headers: { Origin: 'https://example.com' },
						})
					).status
				).toBe(403);
				expect((await fetch(url, { headers })).status).toBe(405);
				const post = { method: 'POST', headers, body: 'partial' };
				expect((await fetch(url, post)).status).toBe(204);
				expect((await fetch(url, post)).status).toBe(404);
				return post.body.length + 1;
			}
		);
		try {
			await expect(bridge.exportZip('site')).rejects.toThrow(
				'Incomplete Playground ZIP transfer'
			);
		} finally {
			await bridge.close();
		}
	});
});

// Exercise transport failures without mocking command dispatch or the upload pipeline.
describe('PlaygroundBridge export lifecycle', () => {
	let bridge: PlaygroundBridge;
	let directories: string[];

	beforeEach(async () => {
		directories = [];
		const { mkdtemp } =
			await vi.importActual<typeof fs>('node:fs/promises');
		vi.mocked(fs.mkdtemp).mockImplementation(async (...args) => {
			const directory = await mkdtemp(...args);
			directories.push(directory);
			return directory;
		});
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer();
	});

	afterEach(async () => {
		await bridge?.close();
		vi.mocked(fs.mkdtemp).mockRestore();
		vi.restoreAllMocks();
		await Promise.all(
			directories.map((directory) =>
				fs.rm(directory, { recursive: true, force: true })
			)
		);
	});

	it.each(['cancel', 'disconnect'] as const)(
		'removes an unfinished upload after %s and accepts a subsequent command',
		async (failure) => {
			const socket = await connectExportTab(bridge);
			const command = once(socket, 'message');
			const controller = new AbortController();
			const exported = bridge.exportZip('site', controller.signal);
			const rejected = expect(exported).rejects.toThrow(
				failure === 'cancel'
					? 'Command cancelled'
					: 'Browser tab disconnected'
			);
			const [data] = await command;
			const { args } = JSON.parse(data.toString());
			const url = `http://127.0.0.1:${bridge.getPort()}/exports/${args[0]}`;
			const upload = request(url, {
				method: 'POST',
				headers: { Origin: 'http://localhost:5400' },
			});
			// Cancellation destroys the HTTP stream; that error is expected here.
			upload.on('error', () => {});
			upload.write('partial archive');
			try {
				await vi.waitFor(async () => {
					const file = joinPaths(
						directories[0],
						'wordpress-playground.zip'
					);
					expect((await fs.stat(file)).size).toBeGreaterThan(0);
				});
				if (failure === 'cancel') {
					controller.abort();
				} else {
					socket.close();
				}
				await rejected;
				await expect(fs.stat(directories[0])).rejects.toMatchObject({
					code: 'ENOENT',
				});
				expect((await fetch(url)).status).toBe(404);

				const activeSocket =
					failure === 'disconnect'
						? await connectExportTab(bridge)
						: socket;
				const nextCommand = once(activeSocket, 'message');
				const nextResult = bridge.sendCommand('site', 'test');
				const [nextData] = await nextCommand;
				const { id } = JSON.parse(nextData.toString());
				activeSocket.send(
					JSON.stringify({ type: 'response', id, value: 'ok' })
				);
				await expect(nextResult).resolves.toBe('ok');
			} finally {
				upload.destroy();
			}
		}
	);

	it('keeps replacement-socket commands alive when the old socket disconnects', async () => {
		const oldSocket = await connectExportTab(bridge);
		const oldCommand = once(oldSocket, 'message');
		const oldResult = bridge.sendCommand('site', 'old');
		const oldRejected = expect(oldResult).rejects.toThrow(
			'Browser tab disconnected'
		);
		await oldCommand;
		const replacement = await connectExportTab(bridge);
		const nextCommand = once(replacement, 'message');
		const nextResult = bridge.sendCommand('site', 'new');
		const [data] = await nextCommand;
		const { id } = JSON.parse(data.toString());
		oldSocket.close();
		await oldRejected;
		expect(bridge.listSites()).toContainEqual(
			expect.objectContaining({ siteId: 'site', isActive: true })
		);
		replacement.send(
			JSON.stringify({ type: 'response', id, value: 'replacement' })
		);
		await expect(nextResult).resolves.toBe('replacement');
	});
});

async function connectExportTab(bridge: PlaygroundBridge) {
	const response = await fetch(
		`http://127.0.0.1:${bridge.getPort()}/bridge-token`,
		{
			headers: { Origin: 'http://localhost:5400' },
		}
	);
	const { token } = await response.json();
	const socket = new WebSocket(
		`ws://127.0.0.1:${bridge.getPort()}?token=${token}`
	);
	await waitForWebSocket(socket, WebSocket.OPEN);
	// A ping after registration acknowledges that the server processed registration,
	// including when this connection replaces another socket with the same tab ID.
	socket.send(
		JSON.stringify({
			type: 'register',
			tabId: 'export-tab',
			sites: [
				{
					slug: 'site',
					name: 'Site',
					storage: 'temporary',
					isActive: true,
				},
			],
		})
	);
	const pong = once(socket, 'pong');
	socket.ping();
	await pong;
	return socket;
}

function waitForWebSocket(
	ws: WebSocket,
	state: typeof WebSocket.OPEN | typeof WebSocket.CLOSED
): Promise<void> {
	return new Promise((resolve, reject) => {
		const timeout = setTimeout(() => reject(new Error('Timeout')), 5000);
		if (ws.readyState === state) {
			clearTimeout(timeout);
			resolve();
			return;
		}
		ws.on('open', () => {
			if (state === WebSocket.OPEN) {
				clearTimeout(timeout);
				resolve();
			}
		});
		ws.on('close', () => {
			clearTimeout(timeout);
			if (state === WebSocket.CLOSED) {
				resolve();
			} else {
				reject(new Error('WebSocket closed unexpectedly'));
			}
		});
		ws.on('error', () => {
			// close event follows
		});
	});
}

describe('PlaygroundBridge token validation', () => {
	let bridge: PlaygroundBridge;

	afterEach(async () => {
		await bridge?.close();
	});

	it('accepts WebSocket connections with a valid token', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const res = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: { Origin: 'http://localhost:5400' },
		});
		const { token } = await res.json();

		const ws = new WebSocket(`ws://127.0.0.1:${port}?token=${token}`);
		await waitForWebSocket(ws, WebSocket.OPEN);
		expect(ws.readyState).toBe(WebSocket.OPEN);
		ws.close();
	});

	it('rejects WebSocket connections without a token', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const ws = new WebSocket(`ws://127.0.0.1:${port}`);
		await waitForWebSocket(ws, WebSocket.CLOSED);
		expect(ws.readyState).toBe(WebSocket.CLOSED);
	});

	it('rejects WebSocket connections with an invalid token', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const ws = new WebSocket(`ws://127.0.0.1:${port}?token=wrong-token`);
		await waitForWebSocket(ws, WebSocket.CLOSED);
		expect(ws.readyState).toBe(WebSocket.CLOSED);
	});
});

describe('Origin allowlist', () => {
	let bridge: PlaygroundBridge;

	afterEach(async () => {
		await bridge?.close();
	});

	it('allows playground.wordpress.net', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: {
				Origin: 'https://playground.wordpress.net',
			},
		});
		expect(response.status).toBe(200);
	});

	it('rejects non-localhost origins', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`, {
			headers: { Origin: 'https://example.com' },
		});
		expect(response.status).toBe(403);
	});

	it('rejects requests without an Origin header', async () => {
		const port = getPort();
		bridge = new PlaygroundBridge();
		await bridge.startWebSocketServer(port);

		const response = await fetch(`http://127.0.0.1:${port}/bridge-token`);
		expect(response.status).toBe(403);
	});
});

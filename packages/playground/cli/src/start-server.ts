import { exec as execCb } from 'child_process';
import { promisify } from 'util';
import type { PHPRequest, StreamedPHPResponse } from '@php-wasm/universal';
import type { Request, Response } from 'express';
import express from 'express';
import type { IncomingMessage, Server, ServerResponse } from 'http';
import type { AddressInfo } from 'net';
import { isIPv4, isIPv6 } from 'net';
import { Readable } from 'stream';
import { pipeline } from 'stream/promises';
import type { RunCLIServer } from './run-cli';
import { logger } from '@php-wasm/logger';

const exec = promisify(execCb);

interface ServerRequestResult {
	response: StreamedPHPResponse;
	processHeaders?: (headers: Record<string, string[]>) => void;
}

export interface ServerOptions {
	port: number;
	/**
	 * The URL WordPress uses for the site. The server answers to the
	 * hostname of this URL, besides `localhost` and IP addresses.
	 */
	siteUrl?: string;
	onBind: (
		server: Server,
		port: number
	) => Promise<RunCLIServer | number | void>;
	/**
	 * Returns the response streams before waiting for headers.
	 */
	handleRequest: (request: PHPRequest) => Promise<ServerRequestResult>;
	/**
	 * Make the forwarded port public when running in GitHub Codespaces.
	 * Codespaces ports are private by default, so only the codespace owner
	 * can reach them.
	 */
	codespacesPublicPort?: boolean;
}

export function isPortInUse(port: number): Promise<boolean> {
	return new Promise((resolve) => {
		if (port === 0) return resolve(false);

		const server = express().listen(port);

		server.once('listening', () => server.close(() => resolve(false)));
		server.once('error', (error: NodeJS.ErrnoException) =>
			resolve(error.code === 'EADDRINUSE')
		);
	});
}

export async function startServer(
	options: ServerOptions
): Promise<RunCLIServer | number | void> {
	const app = express();
	const siteHostname = options.siteUrl
		? new URL(options.siteUrl).hostname
		: undefined;

	const server = await new Promise<
		Server<typeof IncomingMessage, typeof ServerResponse>
	>((resolve, reject) => {
		const server = app
			.listen(options.port, () => {
				const address = server.address();
				if (address === null || typeof address === 'string') {
					reject(new Error('Server address is not available'));
				} else {
					resolve(server);
				}
			})
			.once('error', reject);
	});

	app.use('/', async (req, res) => {
		if (!isAllowedHost(req.headers.host, siteHostname)) {
			res.statusCode = 403;
			res.end(
				'Forbidden: unexpected Host header. ' +
					'Pass --site-url to serve another hostname.'
			);
			return;
		}
		try {
			const phpRequest: PHPRequest = {
				url: req.url,
				headers: parseHeaders(req),
				method: req.method as any,
				body: await bufferRequestBody(req),
			};

			const result = await options.handleRequest(phpRequest);
			await handleStreamedResponse(result, res);
		} catch (error) {
			logger.error(error);
			if (!res.headersSent) {
				res.statusCode = 500;
				res.end('Internal Server Error');
			}
		}
	});

	const address = server.address();
	const port = (address! as AddressInfo).port;

	// Codespaces ports default to private. Publishing one exposes the site to
	// anyone with the URL, so only do it on request.
	const codespaceName = process.env['CODESPACE_NAME'];
	if (codespaceName) {
		if (options.codespacesPublicPort) {
			setCodespacesPortPublic(port, codespaceName);
		} else {
			logger.log(
				`Playground does not change the visibility of port ${port}. To make it public, run: ` +
					`gh codespace ports visibility ${port}:public -c ${codespaceName}`
			);
		}
	}

	try {
		return await options.onBind(server, port);
	} catch (error) {
		// The server is already listening when onBind runs. If onBind
		// throws (e.g., a blueprint file is missing, port allocation
		// races, etc.), the listening socket would otherwise stay open
		// and keep library callers' processes alive. Close it here so
		// callers only need to handle the rejection.
		if (server.listening) {
			await new Promise<void>((resolve) => {
				server.close(() => resolve());
				server.closeAllConnections();
			});
		}
		throw error;
	}
}

/**
 * Tells whether the Host header names this server.
 *
 * A web page can point its own domain name at 127.0.0.1 (DNS rebinding) and
 * then read every response as same-origin. Its requests still carry that
 * domain name in the Host header, so the server only answers to hostnames
 * it expects. An IP address is always expected because DNS rebinding needs
 * a domain name. The port is ignored because port forwarding may change it.
 */
function isAllowedHost(
	hostHeader: string | undefined,
	siteHostname: string | undefined
): boolean {
	if (!hostHeader) return false;

	let hostname: string;
	try {
		hostname = new URL(`http://${hostHeader}`).hostname;
	} catch {
		return false;
	}

	const isIpAddress = isIPv4(hostname) || isIPv6(hostname.slice(1, -1));

	return isIpAddress || hostname === 'localhost' || hostname === siteHostname;
}

/**
 * Handles a StreamedPHPResponse by piping the stdout stream directly
 * to the HTTP response, avoiding buffering the entire response in memory.
 */
async function handleStreamedResponse(
	{ response, processHeaders }: ServerRequestResult,
	res: Response
): Promise<void> {
	// Cancelling stdout tells PHP that the client disconnected. pipeline() does
	// that only for a client that is still connected when the body starts.
	const cancelStdout = () => {
		response.stdout.cancel().catch(() => {
			// PHP crashed. Reading the headers reports the error.
		});
	};
	res.once('close', cancelStdout);
	if (res.destroyed) {
		cancelStdout();
	}

	// Wait for headers to be available
	const [headers, httpStatusCode] = await Promise.all([
		response.headers,
		response.httpStatusCode,
	]);
	processHeaders?.(headers);

	res.off('close', cancelStdout);
	if (res.destroyed) {
		return;
	}

	// Set response headers
	res.statusCode = httpStatusCode;
	for (const key in headers) {
		res.setHeader(key, headers[key]);
	}

	// Cast needed: Web ReadableStream and Node.js ReadableStream types differ
	const nodeStream = Readable.fromWeb(response.stdout as any);
	try {
		await pipeline(nodeStream, res);
	} catch (error: unknown) {
		// Ignore client-disconnect errors. These occur when the browser
		// navigates away or refreshes before the response finishes:
		// - ERR_STREAM_PREMATURE_CLOSE: stream was open but closed early
		// - ERR_STREAM_UNABLE_TO_PIPE: stream was already destroyed
		if (
			error instanceof Error &&
			'code' in error &&
			(error.code === 'ERR_STREAM_PREMATURE_CLOSE' ||
				error.code === 'ERR_STREAM_UNABLE_TO_PIPE')
		) {
			return;
		}
		throw error;
	}
}

const bufferRequestBody = async (req: Request): Promise<Uint8Array> =>
	await new Promise((resolve) => {
		const body: Uint8Array[] = [];
		req.on('data', (chunk) => {
			body.push(chunk);
		});
		req.on('end', () => {
			resolve(new Uint8Array(Buffer.concat(body)));
		});
	});

async function setCodespacesPortPublic(port: number, codespaceName: string) {
	logger.log(`Publishing port ${port}...`);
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

const parseHeaders = (req: Request): Record<string, string> => {
	const requestHeaders: Record<string, string> = {};
	if (req.rawHeaders && req.rawHeaders.length) {
		for (let i = 0; i < req.rawHeaders.length; i += 2) {
			requestHeaders[req.rawHeaders[i].toLowerCase()] =
				req.rawHeaders[i + 1];
		}
	}
	return requestHeaders;
};

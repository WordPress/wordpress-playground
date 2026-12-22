import type { PHPSendmailSpawnedEvent, ProcessOptions } from '@php-wasm/util';
import type { Remote } from './comlink-sync';
import type { Pooled } from './object-pool-proxy';
import type { LimitedPHPApi } from './php-worker';

/**
 * Represents an event related to the PHP request.
 */
export interface PHPRequestEndEvent {
	type: 'request.end';
}

/**
 * Emitted by a filesystem owner when a request using its filesystem through
 * PROXYFS ends.
 */
export interface PHPProxyFSRequestEndEvent {
	type: 'proxyfs.request.end';
}

/**
 * Represents an error event related to the PHP request.
 */
export interface PHPRequestErrorEvent {
	type: 'request.error';
	error: Error;
	source?: 'request' | 'php-wasm';
}

/**
 * Represents a PHP runtime initialization event.
 */
export interface PHPRuntimeInitializedEvent {
	type: 'runtime.initialized';
}

/**
 * Emitted before the exit() method of the PHP Emscripten runtime is called.
 */
export interface PHPRuntimeBeforeExitEvent {
	type: 'runtime.beforeExit';
}

/**
 * Emitted when a filesystem write operation occurs (writeFile, mkdir, rmdir, mv, cp, unlink).
 * This event is used to trigger journal flushing for persistent storage.
 */
export interface PHPFilesystemWriteEvent {
	type: 'filesystem.write';
}

/**
 * Represents an event related to the PHP instance.
 * This is intentionally not an extension of CustomEvent
 * to make it isomorphic between different JavaScript runtimes.
 */
export type PHPEvent =
	| PHPRequestEndEvent
	| PHPProxyFSRequestEndEvent
	| PHPRequestErrorEvent
	| PHPRuntimeInitializedEvent
	| PHPRuntimeBeforeExitEvent
	| PHPFilesystemWriteEvent
	| PHPSendmailSpawnedEvent;

/**
 * A callback function that handles PHP events.
 */
export type PHPEventListener = (event: PHPEvent) => void;

export type UniversalPHP =
	| LimitedPHPApi
	| Remote<LimitedPHPApi>
	| Pooled<LimitedPHPApi>;

export type MessageListener = (
	data: string
) => Promise<string | Uint8Array | void> | string | void;
export interface EventEmitter {
	on(event: string, listener: (...args: any[]) => void): this;
	off(event: string, listener: (...args: any[]) => void): this;
	emit(event: string, ...args: any[]): boolean;
}
export type ChildProcess = EventEmitter & {
	stdout: EventEmitter;
	stderr: EventEmitter;
	stdin: EventEmitter & {
		write: (
			data: Uint8Array,
			encoding: string,
			cb: (err: Error | null) => void
		) => void;
		end: () => void;
	};
};

export type SpawnHandler = (
	command: string,
	args: string[],
	options?: ProcessOptions
) => ChildProcess;

export type HTTPMethod =
	| 'GET'
	| 'POST'
	| 'HEAD'
	| 'OPTIONS'
	| 'PATCH'
	| 'PUT'
	| 'DELETE';
export type PHPRequestHeaders = Record<string, string>;
export interface PHPRequest {
	/**
	 * Request method. Default: `GET`.
	 */
	method?: HTTPMethod;

	/**
	 * Request path or absolute URL.
	 */
	url: string;

	/**
	 * Request headers.
	 */
	headers?: PHPRequestHeaders;

	/**
	 * Request body.
	 * If an object is given, the request will be encoded as multipart
	 * and sent with a `multipart/form-data` header.
	 */
	body?: string | Uint8Array | Record<string, string | Uint8Array | File>;
}

export interface PHPRunOptions {
	/**
	 * Request path following the domain:port part –
	 * after any URL rewriting rules (e.g. apache .htaccess)
	 * have been applied.
	 */
	relativeUri?: string;

	/**
	 * Path of the .php file to execute.
	 */
	scriptPath?: string;

	/**
	 * Request protocol.
	 */
	protocol?: string;

	/**
	 * Request method. Default: `GET`.
	 */
	method?: HTTPMethod;

	/**
	 * Request headers.
	 */
	headers?: PHPRequestHeaders;

	/**
	 * Request body.
	 */
	body?: string | Uint8Array;

	/**
	 * Environment variables to set for this run.
	 */
	env?: Record<string, string>;

	/**
	 * $_SERVER entries to set for this run.
	 */
	$_SERVER?: Record<string, string>;

	/**
	 * The code snippet to eval instead of a php file.
	 */
	code?: string;

	/**
	 * Run on the primary PHP instance instead of any pooled instance.
	 *
	 * Pooled instances see shared paths through a proxy filesystem whose
	 * node cache is not invalidated when the primary deletes a file. A job
	 * that spans several runs and rewrites its own state files must stay on
	 * the primary so every run sees the same filesystem. The run waits for
	 * the primary to become free.
	 */
	usePrimaryPhp?: boolean;
}

/**
 * Output of the PHP.wasm runtime.
 */
export interface PHPOutput {
	/** Exit code of the PHP process. 0 means success, 1 and 2 mean error. */
	exitCode: number;

	/** Stdout data */
	stdout: ArrayBuffer;

	/** Stderr lines */
	stderr: string[];
}

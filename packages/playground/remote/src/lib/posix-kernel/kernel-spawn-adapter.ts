/**
 * Natural FS-shaped facade over the `BrowserKernel` VFS and spawn APIs.
 *
 * The kernel worker owns the VFS once `kernelOwnedFs: true` is set in
 * `boot.ts`. Reads, writes, deletions of one file, listings and stats
 * go through the `BrowserKernel` VFS calls, which the kernel worker
 * answers without a process. `BrowserKernel` has no call to create a
 * directory, rename, copy or delete a tree, so those round-trip through
 * a spawned `coreutils.wasm` multicall binary inside the kernel — the
 * same binary `vfs-builder.ts` symlinks under
 * `/bin/{mkdir,rm,mv,cp,...}`. A spawn costs 30 to 50 ms.
 *
 * Wrapping every kernel.spawn invocation behind a method named for the
 * underlying intent keeps `php-api.ts` readable: it calls
 * `adapter.writeFile(path, data)` rather than constructing argv and
 * juggling stdin/stdout buffers inline. The CLI's `KernelLimitedPHPApi`
 * sits on Node `fs`; the browser version sits on this adapter. Same
 * shape, different storage.
 *
 * Why this lives in its own module:
 *   1. `BrowserKernel.onStdout` / `onStderr` are constructor-time
 *      singletons — there is no per-pid routing. Coordinating with the
 *      capture hook from `boot.ts` is intricate enough that hiding it
 *      here is worth it.
 *   2. Spawns are serialized through `inFlight` so a second
 *      `adapter.writeFile` waits for the first to finish before
 *      installing its capture. Concurrent capture would corrupt both
 *      results.
 *   3. The wasm bytes for `coreutils` and `php` are heavy (megabytes);
 *      caching the `ArrayBuffer` slice on the adapter keeps every spawn
 *      from re-fetching them.
 */

import type { BrowserKernel } from './host-bridge';
import type { CaptureHandler } from './boot';

/** File type bits of `st_mode`, as `<sys/stat.h>` defines them. */
export const S_IFMT = 0o170000;
export const S_IFDIR = 0o040000;
export const S_IFREG = 0o100000;

/**
 * Result of a single captured spawn. `stdout` / `stderr` are the
 * concatenated bytes the program emitted; `exitCode` is the kernel
 * exit status as reported by `kernel.spawn`'s resolved promise.
 */
export interface SpawnResult {
	exitCode: number;
	stdout: Uint8Array;
	stderr: Uint8Array;
}

/**
 * Options accepted by {@link KernelSpawnAdapter.runPhpCli} and the
 * private `spawnCapturing` helper. Mirrors the subset of the CLI's
 * `runtime.spawnCapturing` options reachable from blueprint v1's
 * `run` step.
 */
export interface RunPhpOptions {
	argv: string[];
	stdin?: Uint8Array;
	env?: string[];
	cwd?: string;
}

export interface KernelSpawnAdapterOptions {
	kernel: BrowserKernel;
	coreutilsBytes: ArrayBuffer;
	/** Downloads php.wasm. Runs once, on the first `runPhpCli()`. */
	loadPhpWasm: () => Promise<ArrayBuffer>;
	setCapture: (handler: CaptureHandler | null) => void;
}

export class KernelSpawnAdapter {
	private readonly kernel: BrowserKernel;
	private readonly coreutilsBytes: ArrayBuffer;
	private readonly loadPhpWasm: () => Promise<ArrayBuffer>;
	private phpWasmBytes?: Promise<ArrayBuffer>;
	private readonly setCapture: (h: CaptureHandler | null) => void;
	/**
	 * Serializes spawns. `BrowserKernel`'s `onStdout` / `onStderr` are
	 * constructor-time singletons, so two concurrent spawns would
	 * cross-contaminate captures. Every public method awaits this
	 * promise before installing its handler.
	 */
	private inFlight: Promise<unknown> = Promise.resolve();

	constructor(options: KernelSpawnAdapterOptions) {
		this.kernel = options.kernel;
		this.coreutilsBytes = options.coreutilsBytes;
		this.loadPhpWasm = options.loadPhpWasm;
		this.setCapture = options.setCapture;
	}

	async writeFile(path: string, data: string | Uint8Array): Promise<void> {
		const bytes =
			typeof data === 'string' ? new TextEncoder().encode(data) : data;
		// `writeFileToVfs` applies its mode to an existing file too.
		const existing = await this.kernel.statVfsPath(path);
		await this.kernel.writeFileToVfs(path, bytes, existing?.mode ?? 0o644);
	}

	async readFileAsBuffer(path: string): Promise<Uint8Array> {
		const bytes = await this.kernel.readFileFromVfs(path);
		if (bytes === null) {
			throw new Error(
				`readFileAsBuffer(${path}) failed: No such file or directory`
			);
		}
		return bytes;
	}

	async readFileAsText(path: string): Promise<string> {
		return decodeText(await this.readFileAsBuffer(path));
	}

	/**
	 * `mkdir -p` — also satisfies `mkdirTree`. Spawns only for the
	 * paths that are not directories yet.
	 */
	async mkdir(...paths: string[]): Promise<void> {
		const isDirectory = await Promise.all(
			paths.map((path) => this.isDir(path))
		);
		const missing = paths.filter((_, index) => !isDirectory[index]);
		if (missing.length === 0) {
			return;
		}
		const result = await this.runCoreutils(['mkdir', '-p', ...missing]);
		if (result.exitCode !== 0) {
			throw new Error(
				`mkdir(${missing.join(', ')}) failed (exit=${result.exitCode}): ` +
					decodeText(result.stderr)
			);
		}
	}

	/** Like `rm -f`: a missing path is not an error. */
	async unlink(path: string): Promise<void> {
		await this.kernel.unlinkFileFromVfs(path);
	}

	/**
	 * `mv` with a cross-mount-safe fallback.
	 *
	 * The kernel VFS is a set of mounts (`/` from the image holds
	 * `/var/www/html`; `/tmp`, `/var/*`, … are scratch mounts served by the
	 * in-kernel tmpfs). A move between mounts is cross-device: `rename(2)`
	 * returns `EXDEV`, so coreutils `mv` falls back to copy-then-remove.
	 * That fallback's recursive *source removal* is buggy on large trees and
	 * aborts with
	 * "mv: cannot remove '…/patterns': Directory not empty", leaving the move
	 * half-done (e.g. WordPress theme import via `importWordPressFiles`).
	 *
	 * Instead of detecting the cross-device case up front, we keep the plain
	 * `mv` fast path (an atomic same-mount rename, and the correct semantics
	 * on success) and only recover when it fails.
	 *
	 * `-T` renames onto an empty destination directory instead of moving the
	 * source into it, like classic mode's `FS.rename`. The blueprint `mv`
	 * after `mkdir` of the same path depends on it.
	 *
	 * Recovery is safe because `mv` copies each entry into the destination
	 * *before* unlinking it from the source: whatever `mv` managed to move is
	 * in the destination, and everything it did not is still in the source, so
	 * the two together always hold the complete tree. Copying the source
	 * remainder into the (partial) destination completes it, and removing the
	 * source finishes the move. Standalone `cp -R` and `rm -rf` are reliable in
	 * this coreutils build — only `mv`'s combined cross-device path is not — so
	 * we never overwrite good data with a corrupted source.
	 */
	async mv(fromPath: string, toPath: string): Promise<void> {
		const result = await this.runCoreutils(['mv', '-T', fromPath, toPath]);
		if (result.exitCode === 0) {
			return;
		}

		// `cp -R <dir>/.` merges the source's remaining contents into the
		// destination (created by the failed `mv`, or created here if `mv`
		// failed before making it); a single file copies straight across.
		const cpArgv = (await this.isDir(fromPath))
			? ['cp', '-R', `${fromPath}/.`, toPath]
			: ['cp', fromPath, toPath];
		const cp = await this.runCoreutils(cpArgv);
		if (cp.exitCode !== 0) {
			throw new Error(
				`mv(${fromPath} → ${toPath}) cross-mount recovery failed at ` +
					`cp (exit=${cp.exitCode}): ${decodeText(cp.stderr)} ` +
					`[original mv error: ${decodeText(result.stderr).trim()}]`
			);
		}
		const rm = await this.runCoreutils(['rm', '-rf', fromPath]);
		if (rm.exitCode !== 0) {
			throw new Error(
				`mv(${fromPath} → ${toPath}) cross-mount recovery failed at ` +
					`rm (exit=${rm.exitCode}): ${decodeText(rm.stderr)}`
			);
		}
	}

	async cp(fromPath: string, toPath: string): Promise<void> {
		const result = await this.runCoreutils(['cp', '-R', fromPath, toPath]);
		if (result.exitCode !== 0) {
			throw new Error(
				`cp(${fromPath} → ${toPath}) failed ` +
					`(exit=${result.exitCode}): ${decodeText(result.stderr)}`
			);
		}
	}

	async rmdir(path: string, recursive: boolean): Promise<void> {
		const argv = recursive ? ['rm', '-rf', path] : ['rmdir', path];
		const result = await this.runCoreutils(argv);
		if (result.exitCode !== 0) {
			throw new Error(
				`rmdir(${path}, recursive=${recursive}) failed ` +
					`(exit=${result.exitCode}): ${decodeText(result.stderr)}`
			);
		}
	}

	async listFiles(path: string): Promise<string[]> {
		const entries: Array<{ name: string }> | null =
			await this.kernel.readDirFromVfs(path);
		if (entries === null) {
			throw new Error(`listFiles(${path}) failed: Not a directory`);
		}
		return entries.map((entry) => entry.name).sort();
	}

	async isDir(path: string): Promise<boolean> {
		const stat = await this.kernel.statVfsPath(path);
		return stat !== null && (stat.mode & S_IFMT) === S_IFDIR;
	}

	async isFile(path: string): Promise<boolean> {
		const stat = await this.kernel.statVfsPath(path);
		return stat !== null && (stat.mode & S_IFMT) === S_IFREG;
	}

	async fileExists(path: string): Promise<boolean> {
		return (await this.kernel.statVfsPath(path)) !== null;
	}

	/**
	 * Spawn `php` inside the kernel and capture stdout/stderr/exit. The
	 * CLI's `KernelLimitedPHPApi.run()` calls `runtime.spawnCapturing`
	 * with the same shape; this is the browser equivalent.
	 */
	async runPhpCli(options: RunPhpOptions): Promise<SpawnResult> {
		this.phpWasmBytes ??= this.loadPhpWasm();
		return this.spawnCapturing(await this.phpWasmBytes, options);
	}

	private async runCoreutils(argv: string[]): Promise<SpawnResult> {
		return this.spawnCapturing(this.coreutilsBytes, { argv });
	}

	/**
	 * Core spawn-and-capture primitive. Installs a capture handler that
	 * accumulates stdout/stderr chunks until `kernel.spawn` resolves
	 * with the exit code, then uninstalls and returns the captured
	 * buffers. Serialized through `inFlight` because the capture slot
	 * is global.
	 *
	 * `programBytes` is sliced inside `BrowserKernel.spawn` (see
	 * `kandelo/host/src/browser-kernel-host.ts`) so the same buffer can be
	 * reused for the next spawn — no need to slice here.
	 */
	private async spawnCapturing(
		programBytes: ArrayBuffer,
		options: RunPhpOptions
	): Promise<SpawnResult> {
		const previous = this.inFlight;
		let release: () => void = () => {
			/* replaced below */
		};
		this.inFlight = new Promise<void>((resolve) => {
			release = resolve;
		});
		try {
			await previous.catch(() => {
				/* prior spawn's failure shouldn't poison the queue */
			});

			const stdoutChunks: Uint8Array[] = [];
			const stderrChunks: Uint8Array[] = [];
			this.setCapture((chunk, stream) => {
				if (stream === 'stdout') {
					stdoutChunks.push(chunk);
				} else {
					stderrChunks.push(chunk);
				}
			});
			try {
				const exitCode = await this.kernel.spawn(
					programBytes,
					options.argv,
					{
						env: options.env,
						cwd: options.cwd,
						stdin: options.stdin,
					}
				);
				return {
					exitCode,
					stdout: concatChunks(stdoutChunks),
					stderr: concatChunks(stderrChunks),
				};
			} finally {
				this.setCapture(null);
			}
		} finally {
			release();
		}
	}
}

function decodeText(bytes: Uint8Array): string {
	return new TextDecoder().decode(bytes);
}

function concatChunks(chunks: Uint8Array[]): Uint8Array {
	let total = 0;
	for (const chunk of chunks) {
		total += chunk.length;
	}
	const out = new Uint8Array(total);
	let offset = 0;
	for (const chunk of chunks) {
		out.set(chunk, offset);
		offset += chunk.length;
	}
	return out;
}

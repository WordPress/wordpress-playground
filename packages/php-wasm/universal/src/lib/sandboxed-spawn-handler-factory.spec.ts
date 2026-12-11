import { describe, expect, it, vi } from 'vitest';
import { sandboxedSpawnHandlerFactory } from './sandboxed-spawn-handler-factory';

describe('sandboxedSpawnHandlerFactory', () => {
	it.each(['stderr-first', 'stdout-first'] as const)(
		'waits for both stdout and stderr to drain before exiting (%s)',
		async (closeOrder) => {
			const encoder = new TextEncoder();
			const decoder = new TextDecoder();

			const stdout = createControllableStream();
			const stderr = createControllableStream();

			const reap = vi.fn();
			const fakePhp = {
				chdir: vi.fn(),
				cwd: vi.fn().mockResolvedValue('/'),
				cli: vi.fn().mockResolvedValue({
					stdout: stdout.stream,
					stderr: stderr.stream,
					// Resolve exitCode immediately while streams are still open.
					exitCode: Promise.resolve(42),
				}),
			};

			const spawnHandler = sandboxedSpawnHandlerFactory(async () => ({
				php: fakePhp as any,
				reap,
			}));

			const childProcess = spawnHandler('php', ['-r', 'echo 1;']);

			const stdoutChunks: string[] = [];
			const stderrChunks: string[] = [];
			let exited = false;

			const exitCodePromise = new Promise<number>((resolve) => {
				childProcess.stdout.on('data', (chunk: Uint8Array | string) => {
					stdoutChunks.push(
						typeof chunk === 'string'
							? chunk
							: decoder.decode(chunk)
					);
				});
				childProcess.stderr.on('data', (chunk: Uint8Array | string) => {
					stderrChunks.push(
						typeof chunk === 'string'
							? chunk
							: decoder.decode(chunk)
					);
				});
				childProcess.on('exit', (code: number) => {
					exited = true;
					resolve(code);
				});
			});

			stdout.controller.enqueue(encoder.encode('stdout-head-'));
			stderr.controller.enqueue(encoder.encode('stderr-head-'));

			if (closeOrder === 'stderr-first') {
				stderr.controller.enqueue(encoder.encode('stderr-tail'));
				stderr.controller.close();
				await new Promise((resolve) => setTimeout(resolve, 0));

				expect(exited).toBe(false);
				expect(reap).not.toHaveBeenCalled();

				stdout.controller.enqueue(encoder.encode('stdout-tail'));
				stdout.controller.close();
			} else {
				stdout.controller.enqueue(encoder.encode('stdout-tail'));
				stdout.controller.close();
				await new Promise((resolve) => setTimeout(resolve, 0));

				expect(exited).toBe(false);
				expect(reap).not.toHaveBeenCalled();

				stderr.controller.enqueue(encoder.encode('stderr-tail'));
				stderr.controller.close();
			}

			const exitCode = await exitCodePromise;

			expect(exitCode).toBe(42);
			expect(stdoutChunks.join('')).toBe('stdout-head-stdout-tail');
			expect(stderrChunks.join('')).toBe('stderr-head-stderr-tail');
			expect(reap).toHaveBeenCalledTimes(1);
		}
	);
});

function createControllableStream() {
	let controller!: ReadableStreamDefaultController<Uint8Array>;
	const stream = new ReadableStream<Uint8Array>({
		start(c) {
			controller = c;
		},
	});
	return { stream, controller };
}

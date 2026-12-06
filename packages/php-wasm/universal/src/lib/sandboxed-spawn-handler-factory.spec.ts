import { describe, expect, it, vi } from 'vitest';
import { sandboxedSpawnHandlerFactory } from './sandboxed-spawn-handler-factory';

describe('sandboxedSpawnHandlerFactory', () => {
	it('drains stdout and stderr before exiting and preserves exit code', async () => {
		const encoder = new TextEncoder();
		const decoder = new TextDecoder();

		const stdoutStream = new ReadableStream<Uint8Array>({
			async start(controller) {
				controller.enqueue(encoder.encode('stdout-head-'));
				await new Promise((resolve) => setTimeout(resolve, 25));
				controller.enqueue(encoder.encode('stdout-tail'));
				controller.close();
			},
		});

		const stderrStream = new ReadableStream<Uint8Array>({
			async start(controller) {
				controller.enqueue(encoder.encode('stderr-head-'));
				await new Promise((resolve) => setTimeout(resolve, 35));
				controller.enqueue(encoder.encode('stderr-tail'));
				controller.close();
			},
		});

		const reap = vi.fn();
		const fakePhp = {
			chdir: vi.fn(),
			cwd: vi.fn().mockResolvedValue('/'),
			cli: vi.fn().mockResolvedValue({
				stdout: stdoutStream,
				stderr: stderrStream,
				// Resolve exitCode immediately while streams are still draining.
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
		let exitedBeforeStdoutEnd = false;
		let exitedBeforeStderrEnd = false;

		const exitCode = await new Promise<number>((resolve) => {
			childProcess.stdout.on('data', (chunk: Uint8Array | string) => {
				stdoutChunks.push(
					typeof chunk === 'string' ? chunk : decoder.decode(chunk)
				);
			});
			childProcess.stderr.on('data', (chunk: Uint8Array | string) => {
				stderrChunks.push(
					typeof chunk === 'string' ? chunk : decoder.decode(chunk)
				);
			});
			childProcess.on('exit', (code: number) => {
				exitedBeforeStdoutEnd = !childProcess.stdout.ended;
				exitedBeforeStderrEnd = !childProcess.stderr.ended;
				resolve(code);
			});
		});

		expect(exitCode).toBe(42);
		expect(exitedBeforeStdoutEnd).toBe(false);
		expect(exitedBeforeStderrEnd).toBe(false);
		expect(stdoutChunks.join('')).toBe('stdout-head-stdout-tail');
		expect(stderrChunks.join('')).toBe('stderr-head-stderr-tail');
		expect(reap).toHaveBeenCalledTimes(1);
	});
});

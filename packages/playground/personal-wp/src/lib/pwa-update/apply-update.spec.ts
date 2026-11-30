import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyAppUpdate } from './apply-update';

describe('applyAppUpdate', () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it('reloads immediately when service workers are unavailable', async () => {
		const reload = vi.fn();

		await applyAppUpdate({
			serviceWorker: undefined,
			reload,
		});

		expect(reload).toHaveBeenCalledOnce();
	});

	it('updates the service worker and reloads after controllerchange without leaving timers', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const registration = {
			installing: {},
			update: vi.fn(async () => {}),
		};
		const listeners = new Set<EventListener>();
		const serviceWorker = {
			addEventListener: vi.fn(
				(_type: 'controllerchange', listener: EventListener) => {
					listeners.add(listener);
				}
			),
			removeEventListener: vi.fn(
				(_type: 'controllerchange', listener: EventListener) => {
					listeners.delete(listener);
				}
			),
			getRegistration: vi.fn(async () => registration),
		};

		const updatePromise = applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 1000,
		});
		await Promise.resolve();
		for (const listener of listeners) {
			listener({} as Event);
		}
		await updatePromise;

		expect(registration.update).toHaveBeenCalledOnce();
		expect(reload).toHaveBeenCalledOnce();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('reloads immediately when no service worker is registered', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const serviceWorker = {
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			getRegistration: vi.fn(async () => undefined),
			ready: new Promise<never>(() => {}),
		};

		await applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 3000,
		});

		expect(reload).toHaveBeenCalledOnce();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('reloads immediately when no new worker is installing or waiting after update', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const registration = {
			installing: null,
			waiting: null,
			update: vi.fn(async () => {}),
		};
		const serviceWorker = {
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			getRegistration: vi.fn(async () => registration),
		};

		await applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 3000,
		});

		expect(registration.update).toHaveBeenCalledOnce();
		expect(reload).toHaveBeenCalledOnce();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('reloads immediately when update fails', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const serviceWorker = {
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			getRegistration: vi.fn(async () => ({
				update: vi.fn(async () => {
					throw new Error('update failed');
				}),
			})),
		};

		await applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 3000,
		});

		expect(reload).toHaveBeenCalledOnce();
		expect(vi.getTimerCount()).toBe(0);
	});

	it('reloads after the timeout when ready never resolves and getRegistration is absent', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const serviceWorker = {
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			ready: new Promise<never>(() => {}),
		};

		const updatePromise = applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 50,
		});
		await Promise.resolve();
		await vi.advanceTimersByTimeAsync(50);
		await updatePromise;

		expect(reload).toHaveBeenCalledOnce();
	});

	it('reloads after the timeout when registration update hangs', async () => {
		vi.useFakeTimers();
		const reload = vi.fn();
		const serviceWorker = {
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
			getRegistration: vi.fn(async () => ({
				update: vi.fn(() => new Promise<never>(() => {})),
			})),
		};

		const updatePromise = applyAppUpdate({
			serviceWorker,
			reload,
			timeoutMs: 50,
		});
		await Promise.resolve();
		await vi.advanceTimersByTimeAsync(50);
		await updatePromise;

		expect(reload).toHaveBeenCalledOnce();
	});
});

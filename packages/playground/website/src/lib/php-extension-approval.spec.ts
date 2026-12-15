// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest';
import {
	answerPHPExtensionApproval,
	approvePHPExtensions,
	getPendingPHPExtensionApproval,
} from './php-extension-approval';

vi.mock('./config', () => ({
	getRemoteUrl: () => new URL('/remote.html', window.location.origin),
}));

const extensions = [
	{
		source: {
			format: 'manifest' as const,
			manifestUrl: 'https://foo.test/bar/manifest.json',
		},
	},
];

const trustedExtensions = [
	{
		source: {
			format: 'manifest' as const,
			manifestUrl:
				'https://wordpress.github.io/php-toolkit/foo/manifest.json',
		},
	},
];

describe('approvePHPExtensions', () => {
	afterEach(() => {
		answerPHPExtensionApproval(false);
		vi.restoreAllMocks();
	});

	it('does not ask when the link requests no extension', async () => {
		const approved = await approvePHPExtensions(
			[],
			new AbortController().signal
		);

		expect(approved).toEqual([]);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('returns the extensions only after the user allows them', async () => {
		const approval = approvePHPExtensions(
			extensions,
			new AbortController().signal
		);

		expect(getPendingPHPExtensionApproval()).toEqual({
			manifestUrls: ['https://foo.test/bar/manifest.json'],
			sharesStorageWithOtherPlaygrounds: true,
		});
		answerPHPExtensionApproval(true);

		expect(await approval).toEqual(extensions);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('returns no extension when the user denies them', async () => {
		const approval = approvePHPExtensions(
			extensions,
			new AbortController().signal
		);
		answerPHPExtensionApproval(false);

		expect(await approval).toEqual([]);
	});

	it('denies and closes the request when the boot is aborted', async () => {
		const controller = new AbortController();
		const approval = approvePHPExtensions(extensions, controller.signal);
		controller.abort();

		expect(await approval).toEqual([]);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('denies an open request when another boot asks', async () => {
		const first = approvePHPExtensions(
			extensions,
			new AbortController().signal
		);
		const otherExtensions = [
			{
				source: {
					format: 'manifest' as const,
					manifestUrl: 'https://baz.test/qux/manifest.json',
				},
			},
		];
		const second = approvePHPExtensions(
			otherExtensions,
			new AbortController().signal
		);

		expect(await first).toEqual([]);
		expect(getPendingPHPExtensionApproval()?.manifestUrls).toEqual([
			'https://baz.test/qux/manifest.json',
		]);
		answerPHPExtensionApproval(true);
		expect(await second).toEqual(otherExtensions);
	});

	it('denies an open request when a boot that needs no approval starts', async () => {
		const first = approvePHPExtensions(
			extensions,
			new AbortController().signal
		);
		await approvePHPExtensions(
			trustedExtensions,
			new AbortController().signal
		);

		expect(await first).toEqual([]);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('keeps only the trusted extensions inside an iframe, without asking', async () => {
		vi.spyOn(window, 'top', 'get').mockReturnValue({} as Window);

		const approved = await approvePHPExtensions(
			[...extensions, ...trustedExtensions],
			new AbortController().signal
		);

		expect(approved).toEqual(trustedExtensions);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('loads trusted extensions without asking', async () => {
		const approved = await approvePHPExtensions(
			trustedExtensions,
			new AbortController().signal
		);

		expect(approved).toEqual(trustedExtensions);
		expect(getPendingPHPExtensionApproval()).toBeUndefined();
	});

	it('asks only about the extensions it does not trust', async () => {
		const approval = approvePHPExtensions(
			[...extensions, ...trustedExtensions],
			new AbortController().signal
		);

		expect(getPendingPHPExtensionApproval()?.manifestUrls).toEqual([
			'https://foo.test/bar/manifest.json',
		]);
		answerPHPExtensionApproval(false);

		expect(await approval).toEqual(trustedExtensions);
	});

	it.each([
		'https://wordpress.github.io/php-toolkit/../foo/manifest.json',
		'https://wordpress.github.io/php-toolkit/%2e%2e/foo/manifest.json',
		'https://wordpress.github.io/php-toolkit-foo/manifest.json',
		'https://wordpress.github.io@foo.test/php-toolkit/manifest.json',
		'http://wordpress.github.io/php-toolkit/manifest.json',
	])('asks about %s', async (manifestUrl) => {
		const approval = approvePHPExtensions(
			[{ source: { format: 'manifest', manifestUrl } }],
			new AbortController().signal
		);

		expect(getPendingPHPExtensionApproval()).toBeDefined();
		answerPHPExtensionApproval(false);
		expect(await approval).toEqual([]);
	});
});

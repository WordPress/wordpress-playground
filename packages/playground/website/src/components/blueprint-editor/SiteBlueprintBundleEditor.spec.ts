// @vitest-environment jsdom

import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import {
	afterAll,
	afterEach,
	beforeAll,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from 'vitest';
import { InMemoryFilesystemBackend } from '@wp-playground/storage';
import type { SiteInfo } from '../../lib/state/redux/slice-sites';
import { sitesSlice } from '../../lib/state/redux/slice-sites';
import {
	readSiteBlueprintJson,
	SiteBlueprintBundleEditor,
} from './SiteBlueprintBundleEditor';

const mocks = vi.hoisted(() => ({
	dispatch: vi.fn(),
	initializeAutosaveBlueprint: vi.fn(),
	renderEditor: vi.fn(),
}));

vi.mock('../../lib/state/opfs/opfs-site-storage', () => ({
	opfsSiteStorage: {
		initializeAutosaveBlueprint: mocks.initializeAutosaveBlueprint,
	},
}));

vi.mock('../../lib/state/redux/store', () => ({
	useAppDispatch: () => mocks.dispatch,
	useAppSelector: vi.fn(),
}));

vi.mock('./BlueprintBundleEditor', async () => {
	const { forwardRef } = await import('react');
	return {
		BlueprintBundleEditor: forwardRef(function BlueprintBundleEditorMock(
			props: Record<string, unknown>,
			ref
		) {
			mocks.renderEditor(props, ref);
			return null;
		}),
	};
});

describe('readSiteBlueprintJson', () => {
	it('seeds a minimal Blueprint when no declaration exists', async () => {
		const blueprintJson = await readSiteBlueprintJson(undefined);

		expect(JSON.parse(blueprintJson)).toEqual({
			$schema: 'https://playground.wordpress.net/blueprint-schema.json',
			steps: [],
		});
	});

	it('does not modify a persisted bundle while reading it', async () => {
		const backend = new InMemoryFilesystemBackend();

		await expect(readSiteBlueprintJson(backend)).rejects.toThrow(
			'File not found: /blueprint.json'
		);
		expect(await backend.fileExists('/blueprint.json')).toBe(false);
	});
});

describe('SiteBlueprintBundleEditor', () => {
	let container: HTMLDivElement;
	let root: Root;

	beforeAll(() => {
		vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
	});

	afterAll(() => {
		vi.unstubAllGlobals();
	});

	beforeEach(() => {
		container = document.createElement('div');
		document.body.append(container);
		root = createRoot(container);
		mocks.dispatch.mockReset();
		mocks.initializeAutosaveBlueprint.mockReset();
		mocks.renderEditor.mockReset();
	});

	afterEach(() => {
		act(() => root.unmount());
		container.remove();
	});

	it('updates only Blueprint metadata after storing an autosaved draft', async () => {
		const site = {
			slug: 'autosaved-site',
			metadata: {
				id: 'autosaved-site',
				name: 'Autosaved Playground',
				storage: 'opfs',
				persistence: 'autosave',
				initialOpfsSyncPending: true,
				originalBlueprint: { steps: [] },
				originalBlueprintSource: { type: 'none' },
				runtimeConfiguration: {
					phpVersion: '8.3',
					wpVersion: 'latest',
				},
			},
		} as SiteInfo;
		const metadata = {
			originalBlueprint: new InMemoryFilesystemBackend(),
			originalBlueprintSource: { type: 'opfs-site' as const },
		};
		let finishPersistence!: () => void;
		const persistence = new Promise<SiteInfo>((resolve) => {
			finishPersistence = () =>
				resolve({
					...site,
					metadata: { ...site.metadata, ...metadata },
				});
		});
		mocks.initializeAutosaveBlueprint.mockReturnValue(persistence);

		await act(async () => {
			root.render(createElement(SiteBlueprintBundleEditor, { site }));
		});
		await vi.waitFor(() =>
			expect(mocks.initializeAutosaveBlueprint).toHaveBeenCalledOnce()
		);
		expect(mocks.dispatch).not.toHaveBeenCalled();

		await act(async () => {
			finishPersistence();
			await persistence;
		});

		expect(mocks.dispatch).toHaveBeenCalledOnce();
		expect(mocks.dispatch).toHaveBeenCalledWith(
			sitesSlice.actions.updateSiteMetadata({ slug: site.slug, metadata })
		);
	});
	function autosavedSite(
		originalBlueprint: SiteInfo['metadata']['originalBlueprint']
	) {
		return {
			slug: 'autosaved-site',
			metadata: {
				id: 'autosaved-site',
				name: 'Autosaved Playground',
				storage: 'opfs',
				persistence: 'autosave',
				originalBlueprint,
				originalBlueprintSource: { type: 'none' },
			},
		} as SiteInfo;
	}

	it('opens an incomplete bundle for repair without publishing it to the autosave', async () => {
		const backend = new InMemoryFilesystemBackend();
		const declaration = {
			steps: ['available.txt', 'missing.txt'].map((name) => ({
				step: 'writeFile',
				path: `/wordpress/${name}`,
				data: { resource: 'bundled', path: `./${name}` },
			})),
		};
		await backend.writeFile(
			'/blueprint.json',
			new TextEncoder().encode(JSON.stringify(declaration))
		);
		await backend.writeFile(
			'/available.txt',
			new TextEncoder().encode('original')
		);
		const site = autosavedSite({
			read: (path: string) => backend.read(path),
		});
		await act(async () =>
			root.render(createElement(SiteBlueprintBundleEditor, { site }))
		);
		await vi.waitFor(() => expect(mocks.renderEditor).toHaveBeenCalled());
		const draft = mocks.renderEditor.mock.calls[0][0].filesystem;
		expect(
			JSON.parse(await draft.readFileAsText('/blueprint.json'))
		).toEqual(declaration);
		expect(await draft.readFileAsText('/available.txt')).toBe('original');
		await draft.writeFile('/missing.txt', 'repaired');
		expect(await draft.readFileAsText('/missing.txt')).toBe('repaired');
		expect(await backend.fileExists('/missing.txt')).toBe(false);
		expect(mocks.initializeAutosaveBlueprint).not.toHaveBeenCalled();
		expect(mocks.dispatch).not.toHaveBeenCalled();
	});

	it('retries a failed autosave initialization with a complete draft', async () => {
		const site = autosavedSite({ steps: [] });
		mocks.initializeAutosaveBlueprint
			.mockRejectedValueOnce(new Error('Storage unavailable'))
			.mockResolvedValueOnce(site);
		await act(async () =>
			root.render(createElement(SiteBlueprintBundleEditor, { site }))
		);
		await vi.waitFor(() =>
			expect(container.querySelector('button')).not.toBeNull()
		);
		expect(mocks.renderEditor).not.toHaveBeenCalled();
		await act(async () => container.querySelector('button')!.click());
		await vi.waitFor(() => expect(mocks.renderEditor).toHaveBeenCalled());
		expect(mocks.initializeAutosaveBlueprint).toHaveBeenCalledTimes(2);
	});

	it('copies V2 execution-context archives through the runtime resource contract', async () => {
		const backend = new InMemoryFilesystemBackend();
		const declaration = {
			version: 2,
			plugins: ['./plugin.zip'],
			wordpressVersion: '/wordpress.zip',
			siteOptions: { blogname: '/not-a-resource' },
		};
		await backend.writeFile(
			'/blueprint.json',
			new TextEncoder().encode(JSON.stringify(declaration))
		);
		await backend.writeFile(
			'/wordpress.zip',
			new TextEncoder().encode('wordpress')
		);
		await backend.writeFile(
			'/plugin.zip',
			new TextEncoder().encode('plugin')
		);
		const site = autosavedSite({
			read: (path: string) => backend.read(path),
		});
		mocks.initializeAutosaveBlueprint.mockResolvedValue(site);
		await act(async () =>
			root.render(createElement(SiteBlueprintBundleEditor, { site }))
		);
		await vi.waitFor(() =>
			expect(mocks.initializeAutosaveBlueprint).toHaveBeenCalledOnce()
		);
		const draft = mocks.initializeAutosaveBlueprint.mock.calls[0][2];
		expect(await (await draft.read('/plugin.zip')).text()).toBe('plugin');
		expect(await (await draft.read('/wordpress.zip')).text()).toBe(
			'wordpress'
		);
		expect(
			JSON.parse(await (await draft.read('/blueprint.json')).text())
		).toEqual(declaration);
		expect(await draft.fileExists('/not-a-resource')).toBe(false);
	});

	it('opens an already-loaded autosave bundle without reading metadata again', async () => {
		const backend = new InMemoryFilesystemBackend();
		await backend.writeFile(
			'/blueprint.json',
			new TextEncoder().encode('{"steps":[]}')
		);
		const site = autosavedSite(backend);
		mocks.initializeAutosaveBlueprint.mockRejectedValue(
			new Error('metadata unreadable')
		);
		await act(async () =>
			root.render(createElement(SiteBlueprintBundleEditor, { site }))
		);
		await vi.waitFor(() => expect(mocks.renderEditor).toHaveBeenCalled());
		expect(mocks.initializeAutosaveBlueprint).not.toHaveBeenCalled();
		expect(mocks.renderEditor.mock.calls[0][0].filesystem.backend).toBe(
			backend
		);
	});
});

// @vitest-environment jsdom

import { act, createRef } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import type { EventedFilesystem } from '@wp-playground/storage';
import type * as SliceSitesModule from '../../lib/state/redux/slice-sites';
import type * as SliceUiModule from '../../lib/state/redux/slice-ui';
import {
	BlueprintBundleEditor,
	type BlueprintBundleEditorHandle,
} from './BlueprintBundleEditor';
import { DockPane } from '../dock/dock-pane';

type SiteInfo = SliceSitesModule.SiteInfo;

const EDITED_BLUEPRINT = '{"steps":[{"step":"login"}]}';
const mocks = vi.hoisted(() => ({
	buildUpdatedBlueprintDeclaration: vi.fn(),
	changeCode: undefined as ((code: string) => void) | undefined,
	clientEntities: {} as Record<
		string,
		{ opfsSync?: { status: 'syncing' | 'error' } }
	>,
	createStoredSite: vi.fn(),
	dispatch: vi.fn(),
	fileExplorerProps: undefined as Record<string, unknown> | undefined,
	loggerError: vi.fn(),
	pruneAutosavedSites: vi.fn(),
	removeSite: vi.fn(),
	resolveRuntimeConfiguration: vi.fn(),
	renderedCode: '',
	setActiveSite: vi.fn(),
	setDockPaneOpen: vi.fn(),
	ui: {
		activeSite: { slug: 'test-site' } as { slug: string } | undefined,
		dockPaneIsOpen: true,
		dockPaneSection: 'blueprint' as SliceUiModule.DockPaneSection,
	},
	updateSite: vi.fn(),
}));

vi.mock('@php-wasm/logger', () => ({
	logger: { error: mocks.loggerError },
}));

vi.mock('@wp-playground/blueprints', () => ({
	resolveRuntimeConfiguration: mocks.resolveRuntimeConfiguration,
}));

vi.mock('./git-directory-blueprint', () => ({
	buildUpdatedBlueprintDeclaration: mocks.buildUpdatedBlueprintDeclaration,
}));

vi.mock('@wp-playground/components', async () => {
	const { forwardRef } = await import('react');
	return {
		CodeEditor: forwardRef(
			(
				props: { code: string; onChange: (code: string) => void },
				_ref
			) => {
				mocks.changeCode = props.onChange;
				mocks.renderedCode = props.code;
				return null;
			}
		),
		FileExplorerSidebar: (props: Record<string, unknown>) => {
			mocks.fileExplorerProps = props;
			return null;
		},
	};
});

vi.mock('../../lib/hooks/use-blueprint-url-hash', () => ({
	useBlueprintUrlHash: () => ({ isShareable: true, urlHash: '' }),
}));

vi.mock('../../lib/state/redux/store', () => ({
	useAppDispatch: () => mocks.dispatch,
	useAppSelector: (
		selector: (state: {
			clients: { entities: typeof mocks.clientEntities };
			ui: typeof mocks.ui;
		}) => unknown
	) =>
		selector({
			clients: { entities: mocks.clientEntities },
			ui: mocks.ui,
		}),
	setActiveSite: mocks.setActiveSite,
}));

vi.mock('../../lib/state/redux/slice-sites', async (importOriginal) => ({
	...(await importOriginal<typeof SliceSitesModule>()),
	createStoredSite: mocks.createStoredSite,
	pruneAutosavedSites: mocks.pruneAutosavedSites,
	removeSite: mocks.removeSite,
	updateSite: mocks.updateSite,
}));

vi.mock('../../lib/state/redux/slice-ui', async (importOriginal) => ({
	...(await importOriginal<typeof SliceUiModule>()),
	setDockPaneOpen: mocks.setDockPaneOpen,
}));

describe('BlueprintBundleEditor Run barrier', () => {
	let container: HTMLDivElement;
	let root: Root;
	let filesystem: EventedFilesystem;
	let filesystemBackend: EventedFilesystem['backend'];
	let writeFile: ReturnType<typeof vi.fn>;
	const temporarySite = {
		metadata: {
			initialOpfsSyncPending: false,
			name: 'Temporary Playground',
			originalBlueprint: null,
			storage: 'none',
		},
		slug: 'test-site',
	} as SiteInfo;

	beforeAll(() => {
		vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
	});

	afterAll(() => {
		vi.unstubAllGlobals();
	});

	beforeEach(async () => {
		container = document.createElement('div');
		document.body.append(container);
		root = createRoot(container);
		writeFile = vi.fn();
		filesystemBackend = {} as EventedFilesystem['backend'];
		filesystem = {
			backend: filesystemBackend,
			readFileAsText: vi.fn().mockResolvedValue('{}'),
			writeFile,
		} as unknown as EventedFilesystem;
		mocks.changeCode = undefined;
		mocks.buildUpdatedBlueprintDeclaration.mockReset();
		mocks.clientEntities = {};
		mocks.createStoredSite.mockReset();
		mocks.fileExplorerProps = undefined;
		mocks.dispatch.mockReset();
		mocks.loggerError.mockReset();
		mocks.pruneAutosavedSites.mockReset();
		mocks.removeSite.mockReset();
		mocks.resolveRuntimeConfiguration.mockReset();
		mocks.renderedCode = '';
		mocks.setActiveSite.mockReset();
		mocks.setActiveSite.mockImplementation((slug) => ({
			type: 'set-active-site',
			payload: slug,
		}));
		mocks.setDockPaneOpen.mockReset();
		mocks.setDockPaneOpen.mockImplementation(
			(
				await vi.importActual<typeof SliceUiModule>(
					'../../lib/state/redux/slice-ui'
				)
			).setDockPaneOpen
		);
		mocks.ui = {
			activeSite: { slug: 'test-site' },
			dockPaneIsOpen: true,
			dockPaneSection: 'blueprint',
		};
		mocks.updateSite.mockReset();
	});

	afterEach(() => {
		act(() => root.unmount());
		container.remove();
	});

	it('does not run when the pending edit cannot be saved', async () => {
		let failWrite!: (error: Error) => void;
		writeFile.mockReturnValue(
			new Promise<void>((_resolve, reject) => {
				failWrite = reject;
			})
		);
		const editorRef = await renderEditor();
		act(() => mocks.changeCode!(EDITED_BLUEPRINT));

		let run!: Promise<void>;
		act(() => {
			run = editorRef.current!.runBlueprint();
		});
		await act(async () => Promise.resolve());

		expect(writeFile).toHaveBeenCalledOnce();
		expect(writeFile).toHaveBeenCalledWith(
			'/blueprint.json',
			EDITED_BLUEPRINT
		);
		expect(mocks.resolveRuntimeConfiguration).not.toHaveBeenCalled();

		await act(async () => {
			failWrite(new Error('disk full'));
			await run;
		});

		expect(mocks.resolveRuntimeConfiguration).not.toHaveBeenCalled();
		expect(mocks.dispatch).not.toHaveBeenCalled();
		expect(container.textContent).toContain(
			'Could not save changes. Try again.'
		);
	});

	it('runs an autosaved Blueprint in a new Playground', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		const newSite = createStoredSiteInfo('autosave', 'blueprint-copy');
		const createAction = { type: 'create-stored-site' };
		const pruneAction = { type: 'prune-autosaves' };
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.pruneAutosavedSites.mockReturnValue(pruneAction);
		mocks.dispatch.mockImplementation((action) => {
			if (action === createAction) {
				return Promise.resolve(newSite);
			}
			return action;
		});
		const editorRef = await renderEditor({ site: sourceSite });

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.createStoredSite).toHaveBeenCalledWith(
			sourceSite.metadata.name,
			filesystemBackend,
			undefined,
			{
				persistence: 'autosave',
				siteSlugToReturnToIfBlueprintFails: sourceSite.slug,
			}
		);
		expect(mocks.pruneAutosavedSites).toHaveBeenCalledWith({
			excludeSlugs: [sourceSite.slug, newSite.slug],
		});
		expect(mocks.setDockPaneOpen).toHaveBeenCalledWith(false);
		expect(mocks.setActiveSite).toHaveBeenCalledWith(newSite.slug);
		expect(mocks.resolveRuntimeConfiguration).not.toHaveBeenCalled();
	});

	it('keeps the return target and removes the failed run before pruning on retry', async () => {
		const failedRun = createStoredSiteInfo('autosave', 'failed-run');
		failedRun.metadata.siteSlugToReturnToIfBlueprintFails = 'original-site';
		const replacement = createStoredSiteInfo('autosave', 'replacement');
		const createAction = { type: 'create-stored-site' };
		const activateAction = { type: 'activate-replacement' };
		const removeAction = { type: 'remove-site' };
		const pruneAction = { type: 'prune-autosaves' };
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.setActiveSite.mockReturnValue(activateAction);
		mocks.removeSite.mockReturnValue(removeAction);
		mocks.pruneAutosavedSites.mockReturnValue(pruneAction);
		mocks.dispatch.mockImplementation((action) =>
			action === createAction ? Promise.resolve(replacement) : action
		);
		const editorRef = await renderEditor({ site: failedRun });

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.createStoredSite).toHaveBeenCalledWith(
			failedRun.metadata.name,
			filesystemBackend,
			undefined,
			{
				persistence: 'autosave',
				siteSlugToReturnToIfBlueprintFails: 'original-site',
			}
		);
		expect(mocks.pruneAutosavedSites).toHaveBeenCalledWith({
			excludeSlugs: ['original-site', replacement.slug],
		});
		expect(mocks.removeSite).toHaveBeenCalledWith(failedRun.slug);
		const dispatchedActions = mocks.dispatch.mock.calls.map(
			([action]) => action
		);
		expect(dispatchedActions).toContain(removeAction);
		expect(dispatchedActions).toContain(pruneAction);
		expect(dispatchedActions.indexOf(activateAction)).toBeLessThan(
			dispatchedActions.indexOf(removeAction)
		);
		expect(dispatchedActions.indexOf(removeAction)).toBeLessThan(
			dispatchedActions.indexOf(pruneAction)
		);
	});

	it('does not prune autosaves when the failed run cannot be discarded', async () => {
		const failedRun = createStoredSiteInfo('autosave', 'failed-run');
		failedRun.metadata.siteSlugToReturnToIfBlueprintFails = 'original-site';
		const replacement = createStoredSiteInfo('autosave', 'replacement');
		const createAction = { type: 'create-stored-site' };
		const removeAction = { type: 'remove-site' };
		const pruneAction = { type: 'prune-autosaves' };
		const deletionError = new Error('Could not delete failed run');
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.removeSite.mockReturnValue(removeAction);
		mocks.pruneAutosavedSites.mockReturnValue(pruneAction);
		mocks.dispatch.mockImplementation((action) => {
			if (action === createAction) {
				return Promise.resolve(replacement);
			}
			if (action === removeAction) {
				return Promise.reject(deletionError);
			}
			return action;
		});
		const editorRef = await renderEditor({ site: failedRun });

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.pruneAutosavedSites).not.toHaveBeenCalled();
		expect(mocks.loggerError).toHaveBeenCalledWith(
			'Failed to discard Blueprint run',
			deletionError
		);
	});

	it('queues Run until the source Playground finishes syncing to OPFS', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		const newSite = createStoredSiteInfo('autosave', 'blueprint-copy');
		const createAction = { type: 'create-stored-site' };
		mocks.clientEntities[sourceSite.slug] = {
			opfsSync: { status: 'syncing' },
		};
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.pruneAutosavedSites.mockReturnValue({ type: 'prune-autosaves' });
		mocks.dispatch.mockImplementation((action) =>
			action === createAction ? Promise.resolve(newSite) : action
		);
		await renderEditor({ site: sourceSite });
		const runButton = getRunButton();
		expect(runButton.disabled).toBe(false);

		await act(async () => runButton.click());

		expect(mocks.createStoredSite).not.toHaveBeenCalled();
		expect(runButton.disabled).toBe(true);

		mocks.clientEntities[sourceSite.slug] = {};
		await renderEditor({ site: sourceSite });

		expect(mocks.createStoredSite).toHaveBeenCalledOnce();
		expect(mocks.setActiveSite).toHaveBeenCalledOnce();
		expect(mocks.setActiveSite).toHaveBeenCalledWith(newSite.slug);
	});

	it('cancels a queued Run when OPFS synchronization fails', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		mocks.clientEntities[sourceSite.slug] = {
			opfsSync: { status: 'syncing' },
		};
		await renderEditor({ site: sourceSite });
		const runButton = getRunButton();

		await act(async () => runButton.click());

		mocks.clientEntities[sourceSite.slug] = {
			opfsSync: { status: 'error' },
		};
		await renderEditor({ site: sourceSite });

		expect(mocks.createStoredSite).not.toHaveBeenCalled();
		expect(getRunButton().disabled).toBe(false);
	});

	it('does not block Run on pending-sync metadata alone', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		sourceSite.metadata.initialOpfsSyncPending = true;
		const newSite = createStoredSiteInfo('autosave', 'blueprint-copy');
		const createAction = { type: 'create-stored-site' };
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.pruneAutosavedSites.mockReturnValue({ type: 'prune-autosaves' });
		mocks.dispatch.mockImplementation((action) =>
			action === createAction ? Promise.resolve(newSite) : action
		);
		const editorRef = await renderEditor({ site: sourceSite });

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.createStoredSite).toHaveBeenCalled();
		expect(mocks.setActiveSite).toHaveBeenCalledWith(newSite.slug);
	});

	it('keeps running a temporary Blueprint in the current Playground', async () => {
		const runtimeConfiguration = {
			phpVersion: '8.3',
			wpVersion: 'latest',
		};
		const updateAction = { type: 'update-site' };
		mocks.resolveRuntimeConfiguration.mockResolvedValue(
			runtimeConfiguration
		);
		mocks.updateSite.mockReturnValue(updateAction);
		mocks.dispatch.mockImplementation((action) => action);
		const editorRef = await renderEditor();

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.createStoredSite).not.toHaveBeenCalled();
		expect(mocks.resolveRuntimeConfiguration).toHaveBeenCalledWith(
			filesystem
		);
		expect(mocks.updateSite).toHaveBeenCalledWith({
			slug: temporarySite.slug,
			changes: {
				metadata: {
					originalBlueprintSource: { type: 'none' },
					originalBlueprint: filesystem,
					runtimeConfiguration,
					whenCreated: expect.any(Number),
				},
				originalUrlParams: undefined,
			},
		});
	});

	it('ignores a second run while Playground creation is pending', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		const newSite = createStoredSiteInfo('autosave', 'blueprint-copy');
		const createAction = { type: 'create-stored-site' };
		let finishCreation!: (site: SiteInfo) => void;
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.pruneAutosavedSites.mockReturnValue({ type: 'prune-autosaves' });
		mocks.dispatch.mockImplementation((action) => {
			if (action === createAction) {
				return new Promise<SiteInfo>((resolve) => {
					finishCreation = resolve;
				});
			}
			return action;
		});
		const editorRef = await renderEditor({ site: sourceSite });

		let firstRun!: Promise<void>;
		let secondRun!: Promise<void>;
		act(() => {
			firstRun = editorRef.current!.runBlueprint();
			secondRun = editorRef.current!.runBlueprint();
		});
		await act(async () => Promise.resolve());

		expect(mocks.createStoredSite).toHaveBeenCalledOnce();

		await act(async () => {
			finishCreation(newSite);
			await Promise.all([firstRun, secondRun]);
		});
	});

	it('allows retrying after Playground creation fails', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		const newSite = createStoredSiteInfo('autosave', 'blueprint-copy');
		const createAction = { type: 'create-stored-site' };
		let creationAttempts = 0;
		mocks.createStoredSite.mockReturnValue(createAction);
		mocks.pruneAutosavedSites.mockReturnValue({
			type: 'prune-autosaves',
		});
		mocks.dispatch.mockImplementation((action) => {
			if (action === createAction) {
				creationAttempts++;
				return creationAttempts === 1
					? Promise.reject(new Error('Could not create site'))
					: Promise.resolve(newSite);
			}
			return action;
		});
		const editorRef = await renderEditor({ site: sourceSite });

		await act(async () => editorRef.current!.runBlueprint());

		expect(container.textContent).toContain(
			'Could not create Playground. Try again.'
		);

		await act(async () => editorRef.current!.runBlueprint());

		expect(mocks.createStoredSite).toHaveBeenCalledTimes(2);
		expect(mocks.setActiveSite).toHaveBeenCalledWith(newSite.slug);
	});

	it('shows that stored Blueprints run in a fresh Playground', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		await renderEditor({ site: sourceSite });

		expect(container.textContent).toContain('Run in a new Playground');
		expect(container.textContent).toContain(
			`“${sourceSite.metadata.name}” stays in Recent autosaves.`
		);
		expect(container.textContent).not.toContain('reset site');
		expect(container.textContent).not.toContain('replace all its files');
	});

	it('shows that explicitly saved Playgrounds remain saved', async () => {
		const sourceSite = createStoredSiteInfo('explicit');
		await renderEditor({ site: sourceSite });

		expect(container.textContent).toContain(
			`“${sourceSite.metadata.name}” stays in Saved Playgrounds.`
		);
	});

	it('keeps the existing presentation by default', async () => {
		await renderEditor();

		expect(container.textContent).toContain(
			'Discard current Playground & run Blueprint'
		);
		expect(
			container.querySelector('button.is-destructive')?.textContent
		).toContain('Discard current Playground & run Blueprint');
		expect(container.textContent).not.toContain('Run in a new Playground');
		expect(container.textContent).not.toContain(
			'creates a fresh autosaved Playground'
		);
		expect(container.textContent).not.toContain('Export');
		expect(
			container.querySelector(
				'a[aria-label="See Blueprints documentation"]'
			)
		).toBeNull();
		expect(mocks.fileExplorerProps).not.toHaveProperty('dockPresentation');
	});

	it('can render the Blueprint editor as Dock content', async () => {
		await renderEditor({ dockPresentation: true });

		expect(container.textContent).toContain('Export');
		expect(
			container.querySelector(
				'a[aria-label="See Blueprints documentation"]'
			)
		).not.toBeNull();
		expect(mocks.fileExplorerProps).toMatchObject({
			title: 'Blueprint',
			showBinaryPreviewHeader: false,
			dockPresentation: true,
			useWordPressTooltips: true,
		});
	});

	it('rebuilds the git-mount preview from edited Blueprint JSON', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		sourceSite.metadata.gitDirectorySources = {
			'/wordpress/wp-content/plugins/example': {
				resource: 'git:directory',
				url: 'https://github.com/example/plugin',
				ref: 'main',
			},
		};
		mocks.buildUpdatedBlueprintDeclaration.mockResolvedValue({
			declaration: { steps: [{ step: 'login' }] },
			hasChanges: true,
		});
		await renderEditor({ site: sourceSite });
		mocks.buildUpdatedBlueprintDeclaration.mockClear();

		act(() => mocks.changeCode!(EDITED_BLUEPRINT));

		await vi.waitFor(() => {
			expect(mocks.buildUpdatedBlueprintDeclaration).toHaveBeenCalledWith(
				JSON.parse(EDITED_BLUEPRINT),
				sourceSite.metadata.gitDirectorySources
			);
		});
	});

	it('refreshes the editor when the open git-mount preview changes', async () => {
		const sourceSite = createStoredSiteInfo('autosave');
		sourceSite.metadata.gitDirectorySources = {
			'/wordpress/wp-content/plugins/example': {
				resource: 'git:directory',
				url: 'https://github.com/example/plugin',
				ref: 'main',
			},
		};
		mocks.buildUpdatedBlueprintDeclaration.mockResolvedValue({
			declaration: { marker: 'first' },
			hasChanges: true,
		});
		await renderEditor({ site: sourceSite });
		await vi.waitFor(() => {
			expect(writeFile).toHaveBeenCalledWith(
				'/blueprint-updated.json',
				JSON.stringify({ marker: 'first' }, null, 2)
			);
		});

		act(() => {
			(
				mocks.fileExplorerProps!.onFileOpened as (
					path: string,
					content: string
				) => void
			)('/blueprint-updated.json', 'old preview');
		});
		mocks.buildUpdatedBlueprintDeclaration.mockResolvedValue({
			declaration: { marker: 'second' },
			hasChanges: true,
		});
		const updatedSite = {
			...sourceSite,
			metadata: {
				...sourceSite.metadata,
				gitDirectorySources: {
					...sourceSite.metadata.gitDirectorySources,
					'/wordpress/wp-content/plugins/another': {
						resource: 'git:directory' as const,
						url: 'https://github.com/example/another',
						ref: 'main',
					},
				},
			},
		};

		await renderEditor({ site: updatedSite });

		await vi.waitFor(() => {
			expect(mocks.renderedCode).toBe(
				JSON.stringify({ marker: 'second' }, null, 2)
			);
		});
	});

	it('closes the Dock pane when running a Blueprint on a temporary site', async () => {
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			getRunButton().click();
			await Promise.resolve();
		});

		await vi.waitFor(() => {
			expect(mocks.updateSite).toHaveBeenCalledTimes(1);
		});
		expect(mocks.setDockPaneOpen).toHaveBeenCalledWith(false);
	});

	it('keeps another Dock pane open if the user switches away while a temporary site Run is pending', async () => {
		let resolveRuntime!: (value: Record<string, unknown>) => void;
		mocks.resolveRuntimeConfiguration.mockReturnValue(
			new Promise<Record<string, unknown>>((resolve) => {
				resolveRuntime = resolve;
			})
		);
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			getRunButton().click();
			await Promise.resolve();
		});

		expect(mocks.resolveRuntimeConfiguration).toHaveBeenCalledTimes(1);

		mocks.ui = {
			...mocks.ui,
			dockPaneSection: 'settings',
		};
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			resolveRuntime({});
			await Promise.resolve();
		});

		await vi.waitFor(() => {
			expect(mocks.updateSite).toHaveBeenCalledTimes(1);
		});
		expect(mocks.setDockPaneOpen).not.toHaveBeenCalled();
	});

	it('keeps a reopened Blueprint pane open if the user switches away and back while a temporary site Run is pending', async () => {
		let resolveRuntime!: (value: Record<string, unknown>) => void;
		mocks.resolveRuntimeConfiguration.mockReturnValue(
			new Promise<Record<string, unknown>>((resolve) => {
				resolveRuntime = resolve;
			})
		);
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			getRunButton().click();
			await Promise.resolve();
		});

		expect(mocks.resolveRuntimeConfiguration).toHaveBeenCalledTimes(1);

		mocks.ui = {
			...mocks.ui,
			dockPaneSection: 'settings',
		};
		await renderEditor({ dockPresentation: true, site: temporarySite });

		mocks.ui = {
			...mocks.ui,
			dockPaneSection: 'blueprint',
		};
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			resolveRuntime({});
			await Promise.resolve();
		});

		await vi.waitFor(() => {
			expect(mocks.updateSite).toHaveBeenCalledTimes(1);
		});
		expect(mocks.setDockPaneOpen).not.toHaveBeenCalled();
	});

	it('keeps the Dock pane open when recreating a temporary site fails', async () => {
		const updateSiteAction = { type: 'update-site' };
		mocks.updateSite.mockReturnValue(updateSiteAction);
		mocks.dispatch.mockImplementation((action) => {
			if (action === updateSiteAction) {
				return Promise.reject(new Error('recreate failed'));
			}
			return undefined;
		});
		await renderEditor({ dockPresentation: true, site: temporarySite });

		await act(async () => {
			getRunButton().click();
			await Promise.resolve();
		});

		await vi.waitFor(() => {
			expect(container.textContent).toContain(
				'Could not recreate Playground. Try again.'
			);
		});
		expect(mocks.setDockPaneOpen).not.toHaveBeenCalled();
	});

	it('toggles desktop expand and file sidebar controls inside an editor DockPane', async () => {
		const onToggleExpanded = vi.fn();
		const editorRef = createRef<BlueprintBundleEditorHandle>();
		await act(async () => {
			root.render(
				<DockPane
					title="Blueprint"
					isEditor
					showHeader={false}
					isExpanded={false}
					onToggleExpanded={onToggleExpanded}
				>
					<BlueprintBundleEditor
						ref={editorRef}
						filesystem={filesystem}
						site={temporarySite}
						dockPresentation
					/>
				</DockPane>
			);
			await Promise.resolve();
		});

		const expandButton = container.querySelector<HTMLButtonElement>(
			'button[aria-label="Expand Blueprint editor"]'
		);
		expect(expandButton).not.toBeNull();
		await act(async () => {
			expandButton!.click();
		});
		expect(onToggleExpanded).toHaveBeenCalledTimes(1);

		const sidebarToggle = container.querySelector<HTMLButtonElement>(
			'button[aria-label="Blueprint files"]'
		);
		const sidebar = container.querySelector('aside');
		expect(sidebarToggle).not.toBeNull();
		expect(sidebar?.id).toBeTruthy();
		expect(sidebarToggle!.getAttribute('aria-controls')).toBe(sidebar?.id);
		expect(sidebarToggle!.getAttribute('aria-expanded')).toBe('true');
		expect(container.querySelector('h2')?.textContent).toBeUndefined();

		await act(async () => {
			sidebarToggle!.click();
		});
		expect(sidebarToggle!.getAttribute('aria-expanded')).toBe('false');
		expect(container.querySelector('h2')?.textContent).toBe('Blueprint');
	});

	async function renderEditor({
		dockPresentation = false,
		site = temporarySite,
	}: {
		dockPresentation?: boolean;
		site?: SiteInfo;
	} = {}): Promise<React.RefObject<BlueprintBundleEditorHandle>> {
		const editorRef = createRef<BlueprintBundleEditorHandle>();
		await act(async () => {
			root.render(
				<BlueprintBundleEditor
					ref={editorRef}
					filesystem={filesystem}
					site={site}
					dockPresentation={dockPresentation}
				/>
			);
			await Promise.resolve();
		});
		expect(editorRef.current).not.toBeNull();
		expect(mocks.changeCode).toBeTypeOf('function');
		return editorRef;
	}

	function getRunButton(): HTMLButtonElement {
		const button = container.querySelector<HTMLButtonElement>(
			'button[data-testid="run-blueprint"]'
		);
		if (!button) {
			throw new Error('Run button not found');
		}
		return button;
	}

	function createStoredSiteInfo(
		persistence: 'autosave' | 'explicit',
		slug = 'source-site'
	): SiteInfo {
		return {
			slug,
			metadata: {
				...temporarySite.metadata,
				id: slug,
				name: 'Source Playground',
				persistence,
				storage: 'opfs',
			},
		} as SiteInfo;
	}
});

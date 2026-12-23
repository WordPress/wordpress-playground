import { autocompletion } from '@codemirror/autocomplete';
import { StateField, type Extension } from '@codemirror/state';
import {
	EditorView,
	keymap,
	showTooltip,
	type Tooltip,
} from '@codemirror/view';
import { logger } from '@php-wasm/logger';
import {
	Button,
	DropdownMenu,
	Icon,
	MenuGroup,
	MenuItem,
	Notice,
	Tooltip as WpTooltip,
} from '@wordpress/components';
import { __, _n, sprintf } from '@wordpress/i18n';
import {
	chevronDown,
	download,
	drawerLeft,
	fullscreen,
	help,
	link,
	warning,
} from '@wordpress/icons';
import {
	resolveRuntimeConfiguration,
	type BlueprintValidationResult,
} from '@wp-playground/blueprints';
import type {
	AsyncWritableFilesystem,
	EventedFilesystem,
} from '@wp-playground/storage';
import { BlobWriter, Uint8ArrayReader, ZipWriter } from '@zip.js/zip.js';
import classNames from 'classnames';
import { createPortal } from 'react-dom';
import {
	forwardRef,
	useCallback,
	useEffect,
	useId,
	useImperativeHandle,
	useMemo,
	useRef,
	useState,
} from 'react';
import {
	CodeEditor,
	FileExplorerSidebar,
	type CodeEditorHandle,
	type FileExplorerSidebarHandle,
} from '@wp-playground/components';
import { buildUpdatedBlueprintDeclaration } from './git-directory-blueprint';
import {
	formatEditor,
	getStringNodeAtPosition,
	jsonSchemaCompletion,
} from './json-schema-editor/jsonSchemaCompletion';
import { createBlueprintLinter } from './json-schema-editor/blueprint-linter';
import {
	inferLanguageFromBlueprint,
	type SupportedLanguage,
} from './infer-language-from-blueprint';
import { StringEditorModal } from './string-editor-modal';
import { useBlueprintUrlHash } from '../../lib/hooks/use-blueprint-url-hash';
import { useDebouncedCallback } from '../../lib/hooks/use-debounced-callback';
import { removeClientInfo } from '../../lib/state/redux/slice-clients';
import {
	createStoredSite,
	isAutosavedSite,
	isUnfinishedBlueprintRun,
	isStoredSite,
	pruneAutosavedSites,
	removeSite,
	type SiteInfo,
	updateSite,
} from '../../lib/state/redux/slice-sites';
import {
	setActiveSite,
	useAppDispatch,
	useAppSelector,
} from '../../lib/state/redux/store';
import {
	setDockOperationNotice,
	setDockPaneOpen,
} from '../../lib/state/redux/slice-ui';
import { useDockPaneExpand } from '../dock/dock-pane';
import { MenuItemWithDescription } from '../menu-item-with-description';
import styles from './blueprint-bundle-editor.module.css';
import hideRootStyles from './hide-root.module.css';
import validationStyles from './validation-panel.module.css';

const BLUEPRINT_JSON_PATH = '/blueprint.json';
/**
 * A read-only companion file this editor generates automatically, showing
 * the Blueprint plus any plugins/themes mounted live via the Files
 * browser's "Mount via git…" action — kept fresh so the user can open it
 * and compare against `blueprint.json`, without this editor ever having to
 * mutate the site's stored Blueprint in place (which would be unsafe or
 * impossible for some Blueprint shapes — see `buildUpdatedBlueprintDeclaration`).
 */
const GIT_MOUNTS_PREVIEW_PATH = '/blueprint-updated.json';

/**
 * Format a validation error into a human-readable message for the error panel
 */
function formatValidationError(error: {
	keyword: string;
	message?: string;
	params?: Record<string, unknown>;
	instancePath: string;
}): string {
	// Provide better messages based on error type
	if (error.keyword === 'additionalProperties' && error.params) {
		const prop = error.params.additionalProperty;
		return sprintf(
			/* translators: %s: Property name in Blueprint JSON. */
			__('Unknown property "%s"', 'playground-website'),
			prop
		);
	}
	if (error.keyword === 'required' && error.params) {
		const prop = error.params.missingProperty;
		return sprintf(
			/* translators: %s: Required property name in Blueprint JSON. */
			__('Missing required property "%s"', 'playground-website'),
			prop
		);
	}
	if (error.keyword === 'enum' && error.params) {
		const allowed = error.params.allowedValues;
		if (Array.isArray(allowed)) {
			return sprintf(
				/* translators: %s: Comma-separated list of allowed values. */
				__('Value must be one of: %s', 'playground-website'),
				allowed.join(', ')
			);
		}
	}
	if (error.keyword === 'type' && error.params) {
		const expected = error.params.type;
		return sprintf(
			/* translators: %s: Expected JSON value type (e.g. "string", "object"). */
			__('Expected %s', 'playground-website'),
			expected
		);
	}
	return error.message || __('Validation error', 'playground-website');
}

interface StringEditorState {
	isOpen: boolean;
	initialValue: string;
	language: SupportedLanguage;
	contentStart: number;
	contentEnd: number;
}

/**
 * Create the string editor toolbar tooltip extension
 */
function createStringEditorTooltip(openStringEditor: () => boolean): Extension {
	const stringEditorTooltipField = StateField.define<Tooltip | null>({
		create() {
			return null;
		},
		update(_tooltip, tr) {
			const pos = tr.state.selection.main.head;
			const stringInfo = getStringNodeAtPosition(tr.state.doc, pos);

			if (!stringInfo) {
				return null;
			}

			// Only show the button if the string can be JSON-parsed
			try {
				JSON.parse(`"${stringInfo.rawValue}"`);
			} catch {
				return null;
			}

			return {
				pos: stringInfo.contentStart,
				above: true,
				strictSide: true,
				arrow: false,
				create: (view: EditorView) => {
					const dom = document.createElement('div');
					dom.className = 'cm-string-editor-toolbar';

					const button = document.createElement('button');
					button.className = 'cm-string-editor-button';
					button.textContent = `✎ ${__('Multiline edit', 'playground-website')}`;
					button.title = __(
						'Edit string (Cmd/Ctrl+E)',
						'playground-website'
					);
					button.onmousedown = (e) => {
						e.preventDefault();
						e.stopPropagation();
						openStringEditor();
					};

					dom.appendChild(button);

					// Keep the toolbar visible during horizontal scroll
					const updatePosition = () => {
						const tooltip = dom.parentElement;
						if (!tooltip) return;

						const scrollContainer = view.scrollDOM;
						const containerRect =
							scrollContainer.getBoundingClientRect();
						const tooltipRect = tooltip.getBoundingClientRect();

						// If tooltip would be to the left of the visible area, translate it right
						const minLeft = containerRect.left + 8; // 8px padding from edge
						if (tooltipRect.left < minLeft) {
							const offset = minLeft - tooltipRect.left;
							dom.style.transform = `translateX(${offset}px)`;
						} else {
							dom.style.transform = '';
						}
					};

					const scrollHandler = () => updatePosition();

					return {
						dom,
						mount: () => {
							view.scrollDOM.addEventListener(
								'scroll',
								scrollHandler
							);
							// Initial position check
							requestAnimationFrame(updatePosition);
						},
						destroy: () => {
							view.scrollDOM.removeEventListener(
								'scroll',
								scrollHandler
							);
						},
					};
				},
			};
		},
		provide: (field) =>
			showTooltip.compute([field], (state) => state.field(field)),
	});

	return [
		stringEditorTooltipField,
		// Styles for the string editor toolbar
		EditorView.baseTheme({
			'.cm-tooltip': {
				border: 'none',
				backgroundColor: 'transparent',
			},
			'.cm-string-editor-toolbar.cm-string-editor-toolbar': {
				display: 'flex',
				alignItems: 'center',
				padding: '0',
				background: '#1e1e1e',
				borderRadius: '6px',
				boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
			},
			'.cm-string-editor-button': {
				display: 'inline-flex',
				alignItems: 'center',
				gap: '4px',
				height: '24px',
				padding: '0 10px',
				border: 'none',
				borderRadius: '4px',
				background: 'transparent',
				color: '#fff',
				cursor: 'pointer',
				fontSize: '12px',
				fontFamily: 'system-ui, sans-serif',
				lineHeight: '1',
				transition: 'background 0.15s',
			},
			'.cm-string-editor-button:hover': {
				background: 'rgba(255,255,255,0.15)',
			},
		}),
	];
}

const PlayIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		viewBox="0 0 32 32"
		width="18"
		height="18"
		aria-hidden="true"
	>
		<circle
			cx="16"
			cy="16"
			r="12"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
		/>
		<path
			d="M13 11v10l8-5-8-5z"
			fill="currentColor"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinejoin="round"
		/>
	</svg>
);

/**
 * Inner editor that assumes the filesystem never changes.
 */
export type BlueprintBundleEditorProps = {
	filesystem: EventedFilesystem;
	className?: string;
	site?: SiteInfo;
	autoRunToken?: number;
	readOnly?: boolean;
	dockPresentation?: boolean;
	/** Mobile Dock title row where Browse and Export should be rendered. */
	mobileHeaderTarget?: Element | null;
};

export interface BlueprintBundleEditorHandle {
	downloadBundle: () => Promise<void>;
	getBundle: () => Promise<AsyncWritableFilesystem | null>;
	runBlueprint: () => Promise<void>;
}

export const BlueprintBundleEditor = forwardRef<
	BlueprintBundleEditorHandle,
	BlueprintBundleEditorProps
>(function BlueprintFilesystemEditor(
	{
		filesystem,
		className,
		site,
		autoRunToken,
		readOnly,
		dockPresentation = false,
		mobileHeaderTarget = null,
	},
	ref
) {
	const [selectedDirPath, setSelectedDirPath] = useState<string | null>('/');
	const [currentPath, setCurrentPath] = useState<string | null>(null);
	const [code, setCode] = useState<string>('');
	const [saveError, setSaveError] = useState<string | null>(null);
	const [showExplorerOnMobile, setShowExplorerOnMobile] =
		useState<boolean>(false);
	const [isSidebarCollapsedOnDesktop, setIsSidebarCollapsedOnDesktop] =
		useState<boolean>(false);
	const sidebarId = useId();
	const paneExpand = useDockPaneExpand();
	const [messageContent, setMessageContent] = useState<
		string | JSX.Element | null
	>(null);
	const [displayPath, setDisplayPath] = useState<string | null>(null);
	const [isRunningBlueprint, setIsRunningBlueprint] = useState(false);
	const [queuedRunSiteSlug, setQueuedRunSiteSlug] = useState<string | null>(
		null
	);
	const isWaitingToRun = queuedRunSiteSlug !== null;
	const isBlueprintRunPending = isRunningBlueprint || isWaitingToRun;
	const [validationResult, setValidationResult] =
		useState<BlueprintValidationResult | null>(null);
	const hasValidationErrors =
		validationResult !== null && !validationResult.valid;
	const storedSiteSlug = site && isStoredSite(site) ? site.slug : undefined;
	const siteIsUnfinishedBlueprintRun =
		!!site && isUnfinishedBlueprintRun(site);
	// initialOpfsSyncPending can remain set after a failed boot. Queue only while
	// the live client reports a copy; cancel on an explicit sync error.
	const opfsSyncStatus = useAppSelector((state) => {
		if (!storedSiteSlug) {
			return undefined;
		}
		return state.clients.entities[storedSiteSlug]?.opfsSync?.status;
	});
	// Track whether this Blueprint Dock pane stays continuously active so an
	// async Run only closes the Dock for the pane session that started it.
	const isBlueprintDockPaneActive = useAppSelector(
		(state) =>
			dockPresentation &&
			state.ui.dockPaneIsOpen &&
			state.ui.dockPaneSection === 'blueprint' &&
			state.ui.activeSite?.slug === site?.slug
	);
	const isBlueprintDockPaneActiveRef = useRef(isBlueprintDockPaneActive);
	const blueprintDockSessionRef = useRef(0);
	useEffect(() => {
		if (
			isBlueprintDockPaneActiveRef.current !== isBlueprintDockPaneActive
		) {
			isBlueprintDockPaneActiveRef.current = isBlueprintDockPaneActive;
			blueprintDockSessionRef.current += 1;
		}
		return () => {
			isBlueprintDockPaneActiveRef.current = false;
			blueprintDockSessionRef.current += 1;
		};
	}, [isBlueprintDockPaneActive]);
	const [stringEditorState, setStringEditorState] =
		useState<StringEditorState>({
			isOpen: false,
			initialValue: '',
			language: 'plaintext',
			contentStart: 0,
			contentEnd: 0,
		});

	// Use the URL hash hook to track shareability and compute URL hash
	const { urlHash, isShareable: isBundleShareable } = useBlueprintUrlHash(
		filesystem as EventedFilesystem,
		currentPath === BLUEPRINT_JSON_PATH ? code : '',
		{ disabled: readOnly || currentPath !== BLUEPRINT_JSON_PATH }
	);
	const newUrl = useMemo(() => {
		if (readOnly) {
			return false;
		}
		const url = new URL(window.location.href);
		if (urlHash) {
			url.hash = urlHash;
		} else if (url.hash) {
			url.hash = '';
		} else {
			return false;
		}
		return url.toString();
	}, [urlHash, readOnly]);

	const editorRef = useRef<CodeEditorHandle | null>(null);
	// Store the CodeMirror EditorView for string editor operations
	const cmViewRef = useRef<EditorView | null>(null);
	const sidebarRef = useRef<FileExplorerSidebarHandle | null>(null);
	// Guards the git-mounts preview write below against writing a stale
	// declaration if two runs of that effect overlap (e.g. a mount and a
	// rename happening close together).
	const previewWriteSeqRef = useRef(0);
	const previewWriteBarrierRef = useRef<Promise<void>>(Promise.resolve());
	const latestBlueprintDeclarationRef = useRef<unknown>(undefined);
	/**
	 * `flush()` starts the latest delayed save. This ordered promise also includes
	 * earlier in-flight writes, so Run can wait before reading the Blueprint bundle.
	 */
	const saveBarrierRef = useRef<Promise<boolean>>(Promise.resolve(true));
	const runInProgressRef = useRef(false);
	const dispatch = useAppDispatch();

	// Save file to filesystem
	const saveFile = useDebouncedCallback(enqueueSave, 200, [filesystem]);

	function enqueueSave(path: string, content: string): Promise<boolean> {
		saveBarrierRef.current = saveBarrierRef.current.then(async () => {
			try {
				await filesystem.writeFile(path, content);
				setSaveError(null);
				return true;
			} catch (error) {
				logger.error('Failed to save file', error);
				setSaveError(
					__(
						'Could not save changes. Try again.',
						'playground-website'
					)
				);
				return false;
			}
		});
		return saveBarrierRef.current;
	}

	const handleCodeChange = useCallback(
		(newCode: string) => {
			if (
				readOnly ||
				isBlueprintRunPending ||
				currentPath === GIT_MOUNTS_PREVIEW_PATH
			) {
				return;
			}
			setCode(newCode);
			if (currentPath) {
				saveFile(currentPath, newCode);
			}
		},
		[currentPath, isBlueprintRunPending, readOnly, saveFile]
	);

	// Load initial blueprint.json and focus tree
	useEffect(() => {
		let cancelled = false;
		latestBlueprintDeclarationRef.current = undefined;
		(async () => {
			try {
				const blueprintJsonContent =
					await filesystem.readFileAsText(BLUEPRINT_JSON_PATH);
				if (cancelled) return;
				try {
					latestBlueprintDeclarationRef.current =
						JSON.parse(blueprintJsonContent);
				} catch {
					latestBlueprintDeclarationRef.current = undefined;
				}
				setCurrentPath(BLUEPRINT_JSON_PATH);
				setDisplayPath(BLUEPRINT_JSON_PATH);
				setCode(blueprintJsonContent);
				setSaveError(null);
				setMessageContent(null);
				setShowExplorerOnMobile(false);
			} catch (error) {
				logger.error('Could not open blueprint.json', error);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [filesystem]);

	// Keep a `/blueprint-updated.json` preview in sync whenever a
	// plugin/theme is mounted live (or renamed) via the Files browser's
	// "Mount via git…" action, so it's there to compare against
	// `blueprint.json` even if this editor was already open when that
	// happened.
	const currentBlueprintCode =
		currentPath === BLUEPRINT_JSON_PATH ? code : undefined;
	useEffect(() => {
		const gitDirectorySources = site?.metadata.gitDirectorySources;
		if (!site || !gitDirectorySources) {
			return;
		}
		// Claim this run's turn immediately (synchronously): if a newer run
		// starts before this one's write happens, its check below will see
		// a mismatch and skip writing a now-stale declaration.
		const seq = ++previewWriteSeqRef.current;
		let cancelled = false;
		(async () => {
			try {
				if (currentBlueprintCode !== undefined) {
					try {
						latestBlueprintDeclarationRef.current =
							JSON.parse(currentBlueprintCode);
					} catch {
						return;
					}
				}
				const { declaration, hasChanges } =
					await buildUpdatedBlueprintDeclaration(
						latestBlueprintDeclarationRef.current ??
							site.metadata.originalBlueprint,
						gitDirectorySources
					);
				if (
					!hasChanges ||
					cancelled ||
					previewWriteSeqRef.current !== seq
				) {
					return;
				}
				const previewContent = JSON.stringify(declaration, null, 2);
				previewWriteBarrierRef.current = previewWriteBarrierRef.current
					.catch(() => undefined)
					.then(async () => {
						if (cancelled || previewWriteSeqRef.current !== seq) {
							return;
						}
						await filesystem.writeFile(
							GIT_MOUNTS_PREVIEW_PATH,
							previewContent
						);
						if (previewWriteSeqRef.current !== seq) {
							return;
						}
						if (currentPath === GIT_MOUNTS_PREVIEW_PATH) {
							setCode(previewContent);
						}
						await sidebarRef.current?.refreshPath('/');
					});
				await previewWriteBarrierRef.current;
			} catch (error) {
				logger.error(
					'Failed to write the Blueprint preview with git mounts',
					error
				);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [
		filesystem,
		currentBlueprintCode,
		currentPath,
		site?.metadata.originalBlueprint,
		site?.metadata.gitDirectorySources,
	]);

	// Sync the URL hash from the hook to the browser's location
	useEffect(() => {
		if (false !== newUrl) {
			window.history.replaceState(null, '', newUrl.toString());
		}
	}, [newUrl]);

	const handleRunBlueprint = useCallback(async () => {
		if (
			!site ||
			readOnly ||
			hasValidationErrors ||
			runInProgressRef.current
		) {
			return;
		}
		if (opfsSyncStatus === 'syncing') {
			setQueuedRunSiteSlug(site.slug);
			return;
		}
		runInProgressRef.current = true;
		const runInNewPlayground = isStoredSite(site);
		const startedBlueprintDockSession = isBlueprintDockPaneActiveRef.current
			? blueprintDockSessionRef.current
			: null;
		try {
			setIsRunningBlueprint(true);
			saveFile.flush();
			if (!(await saveBarrierRef.current)) {
				return;
			}
			setSaveError(null);
			if (runInNewPlayground) {
				dispatch(
					setDockOperationNotice({
						status: 'success',
						title: __(
							'Blueprint is running in a new Playground',
							'playground-website'
						),
						message: __(
							'Opening the new Playground now.',
							'playground-website'
						),
					})
				);
			} else {
				dispatch(
					setDockOperationNotice({
						status: 'success',
						title: __('Blueprint is running', 'playground-website'),
						message: __(
							'Recreating this Playground now.',
							'playground-website'
						),
					})
				);
			}
			if (runInNewPlayground) {
				const siteSlugToReturnToIfBlueprintFails =
					site.metadata.siteSlugToReturnToIfBlueprintFails ??
					site.slug;
				const newSite = await dispatch(
					createStoredSite(
						site.metadata.name,
						filesystem.backend,
						undefined,
						{
							persistence: 'autosave',
							siteSlugToReturnToIfBlueprintFails,
						}
					)
				);
				dispatch(setDockPaneOpen(false));
				dispatch(setActiveSite(newSite.slug));
				if (siteIsUnfinishedBlueprintRun) {
					try {
						await dispatch(removeSite(site.slug));
					} catch (error) {
						logger.error('Failed to discard Blueprint run', error);
						// Pruning while the failed run still counts toward the limit
						// could discard an unrelated Playground.
						return;
					}
				}
				await dispatch(
					pruneAutosavedSites({
						excludeSlugs: [
							siteSlugToReturnToIfBlueprintFails,
							newSite.slug,
						],
					})
				);
				return;
			}
			const runtimeConfiguration = await resolveRuntimeConfiguration(
				filesystem as any
			);
			const changes = {
				metadata: {
					originalBlueprintSource: { type: 'none' as const },
					originalBlueprint: filesystem,
					runtimeConfiguration,
					whenCreated: Date.now(),
				},
				originalUrlParams: undefined,
			};
			dispatch(removeClientInfo(site.slug));
			await dispatch(
				updateSite({
					slug: site.slug,
					changes,
				})
			);
			// Only dismiss the Dock if the user stayed in the same Blueprint
			// pane session; switching panes while Run is in flight should keep
			// the newly opened pane visible.
			const isSameBlueprintDockSession =
				startedBlueprintDockSession !== null &&
				isBlueprintDockPaneActiveRef.current &&
				blueprintDockSessionRef.current === startedBlueprintDockSession;
			if (isSameBlueprintDockSession) {
				dispatch(setDockPaneOpen(false));
			}
		} catch (error) {
			logger.error('Failed to run Blueprint', error);
			setSaveError(
				runInNewPlayground
					? __(
							'Could not create Playground. Try again.',
							'playground-website'
						)
					: __(
							'Could not recreate Playground. Try again.',
							'playground-website'
						)
			);
		} finally {
			runInProgressRef.current = false;
			setIsRunningBlueprint(false);
		}
	}, [
		dispatch,
		filesystem,
		hasValidationErrors,
		siteIsUnfinishedBlueprintRun,
		opfsSyncStatus,
		readOnly,
		saveFile,
		site,
	]);

	// A queued Run belongs to the current editor. Resume when no live sync remains;
	// cancel on a sync error or when the editor changes sites.
	useEffect(() => {
		if (queuedRunSiteSlug === null) {
			return;
		}
		if (!site || site.slug !== queuedRunSiteSlug) {
			setQueuedRunSiteSlug(null);
			return;
		}
		if (opfsSyncStatus === 'syncing') {
			return;
		}
		setQueuedRunSiteSlug(null);
		if (opfsSyncStatus === 'error') {
			return;
		}
		void handleRunBlueprint();
	}, [handleRunBlueprint, opfsSyncStatus, queuedRunSiteSlug, site]);

	// autorun token hook
	useEffect(() => {
		if (autoRunToken === undefined) return;
		void handleRunBlueprint();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [autoRunToken]);

	const handleFileOpened = useCallback(
		(path: string, content: string, shouldFocus = true) => {
			setCurrentPath(path);
			setCode(content);
			setDisplayPath(path);
			setMessageContent(null);
			setSaveError(null);
			setShowExplorerOnMobile(false);

			if (shouldFocus) {
				setTimeout(() => editorRef.current?.focus(), 20);
			}
		},
		[]
	);

	const handleClearSelection = useCallback(() => {
		setCurrentPath(null);
		setCode('');
		setMessageContent(null);
		setDisplayPath(null);
		setSaveError(null);
	}, []);

	// Open the string editor modal for the string at the current cursor position
	const openStringEditor = useCallback(() => {
		const view = cmViewRef.current;
		if (!view) return false;

		const pos = view.state.selection.main.head;
		const stringInfo = getStringNodeAtPosition(view.state.doc, pos);

		if (!stringInfo) return false;

		let parsedValue: string;
		try {
			parsedValue = JSON.parse(`"${stringInfo.rawValue}"`);
		} catch {
			return false;
		}

		const language = inferLanguageFromBlueprint(
			stringInfo.path,
			stringInfo.stepType,
			parsedValue
		);

		setStringEditorState({
			isOpen: true,
			initialValue: parsedValue,
			language,
			contentStart: stringInfo.contentStart,
			contentEnd: stringInfo.contentEnd,
		});

		return true;
	}, []);

	// Handle saving from the string editor modal
	const handleStringEditorSave = useCallback(
		(newValue: string) => {
			if (readOnly || isBlueprintRunPending) {
				return;
			}
			const view = cmViewRef.current;
			if (!view) return;

			// JSON.stringify adds surrounding quotes, so we strip them
			const escapedValue = JSON.stringify(newValue).slice(1, -1);

			view.dispatch({
				changes: {
					from: stringEditorState.contentStart,
					to: stringEditorState.contentEnd,
					insert: escapedValue,
				},
			});

			// Format the document after the change
			setTimeout(() => formatEditor(view), 0);
		},
		[
			isBlueprintRunPending,
			readOnly,
			stringEditorState.contentEnd,
			stringEditorState.contentStart,
		]
	);

	const closeStringEditor = useCallback(() => {
		setStringEditorState((prev) => ({ ...prev, isOpen: false }));
		// Refocus the main editor
		setTimeout(() => editorRef.current?.focus(), 0);
	}, []);

	const handleShowMessage = useCallback(
		(path: string | null, message: string | JSX.Element) => {
			setCurrentPath(null);
			setDisplayPath((prev) => path ?? prev);

			if (typeof message === 'string') {
				setCode(message);
				setMessageContent(null);
			} else {
				setCode('');
				setMessageContent(message);
			}

			setSaveError(null);
			setShowExplorerOnMobile(false);
		},
		[]
	);

	const handleValidationChange = useCallback(
		(result: BlueprintValidationResult | null) => {
			setValidationResult(result);
		},
		[]
	);

	const blueprintSchemaExtensions = useMemo(
		() => [
			autocompletion({
				override: [jsonSchemaCompletion],
				activateOnTyping: true,
				closeOnBlur: false,
			}),
			createBlueprintLinter(handleValidationChange),
			// Capture the EditorView reference for string editor operations
			EditorView.updateListener.of((update) => {
				cmViewRef.current = update.view;
			}),
			// Keyboard shortcut to open string editor
			keymap.of([
				{
					key: 'Mod-e',
					preventDefault: true,
					run: () => openStringEditor(),
				},
			]),
			// String editor toolbar tooltip
			createStringEditorTooltip(openStringEditor),
		],
		[handleValidationChange, openStringEditor]
	);

	const handleDownloadBundle = useCallback(async () => {
		try {
			const zipWriter = new ZipWriter(new BlobWriter('application/zip'));
			const addEntries = async (dirPath: string, prefix: string) => {
				const entries = await filesystem.listFiles(dirPath);
				for (const name of entries) {
					const absPath =
						dirPath === '/' ? `/${name}` : `${dirPath}/${name}`;
					const relative = prefix ? `${prefix}${name}` : name;
					if (await filesystem.isDir(absPath)) {
						await addEntries(
							absPath,
							relative.length ? `${relative}/` : ''
						);
					} else {
						const file = await filesystem.read(absPath);
						const buffer = new Uint8Array(await file.arrayBuffer());
						await zipWriter.add(
							relative || name,
							new Uint8ArrayReader(buffer)
						);
					}
				}
			};
			await addEntries('/', '');
			const blob = await zipWriter.close();
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement('a');
			anchor.href = url;
			anchor.download = 'blueprint-bundle.zip';
			document.body.appendChild(anchor);
			anchor.click();
			document.body.removeChild(anchor);
			setTimeout(() => URL.revokeObjectURL(url), 60_000);
			dispatch(
				setDockOperationNotice({
					status: 'success',
					title: __('Blueprint downloaded', 'playground-website'),
				})
			);
		} catch (error) {
			logger.error('Failed to download bundle', error);
			setSaveError(
				__(
					'Could not download bundle. Try again.',
					'playground-website'
				)
			);
		}
	}, [filesystem, dispatch]);

	const handleShareBlueprint = async () => {
		if (false === newUrl) {
			alert(
				__(
					'Linking to blueprint bundles is not supported yet. Only single-file blueprints can be shared via link.',
					'playground-website'
				)
			);
			return;
		}
		try {
			await navigator.clipboard.writeText(newUrl);

			dispatch(
				setDockOperationNotice({
					status: 'success',
					title: __('Link copied to clipboard', 'playground-website'),
				})
			);
		} catch (error) {
			logger.error('Failed to share blueprint', error);
			setSaveError(
				__('Could not copy link. Try again.', 'playground-website')
			);
		}
	};

	useImperativeHandle(
		ref,
		() => ({
			downloadBundle: handleDownloadBundle,
			getBundle: async () => filesystem,
			runBlueprint: handleRunBlueprint,
		}),
		[handleDownloadBundle, filesystem, handleRunBlueprint]
	);

	const isAutosaved = site ? isAutosavedSite(site) : false;
	const isStored = site ? isStoredSite(site) : false;
	const disableRunButton =
		isBlueprintRunPending || !site || hasValidationErrors;
	const mobileExplorerToggle = (
		<Button
			className={styles.mobileToggle}
			variant="secondary"
			onClick={() => setShowExplorerOnMobile((previous) => !previous)}
		>
			{showExplorerOnMobile
				? __('Hide files', 'playground-website')
				: __('Browse files', 'playground-website')}
		</Button>
	);
	const dockExportDropdown = (
		<DropdownMenu
			className={styles.editorExport}
			icon={null}
			label={__('Export', 'playground-website')}
			toggleProps={{
				variant: 'secondary',
				className: classNames(
					styles.editorToolbarButton,
					styles.editorExportToggle
				),
				showTooltip: false,
				children: (
					<>
						{__('Export', 'playground-website')}
						<Icon icon={chevronDown} size={16} />
					</>
				),
			}}
			popoverProps={{
				placement: 'bottom-end',
			}}
		>
			{({ onClose }) => (
				<MenuGroup className={styles.editorExportMenu}>
					<MenuItemWithDescription
						icon={link}
						info={
							!isBundleShareable
								? __(
										"Multi-file Blueprints can't be shared as a URL — download a .zip file instead.",
										'playground-website'
									)
								: undefined
						}
						aria-disabled={!isBundleShareable}
						onClick={
							isBundleShareable
								? () => {
										handleShareBlueprint();
										onClose();
									}
								: undefined
						}
					>
						{__('Copy Blueprint URL', 'playground-website')}
					</MenuItemWithDescription>
					{/* Start on the available action. ArrowUp still reaches the
					    unavailable item's explanation. */}
					<MenuItem
						icon={download}
						autoFocus={!isBundleShareable}
						onClick={() => {
							handleDownloadBundle();
							onClose();
						}}
					>
						{__('Download .zip', 'playground-website')}
					</MenuItem>
				</MenuGroup>
			)}
		</DropdownMenu>
	);
	const dockDocsLink = (
		<WpTooltip
			text={__('See Blueprints documentation', 'playground-website')}
			delay={0}
			placement="top"
		>
			<a
				className={styles.editorDocsLink}
				href="https://wordpress.github.io/wordpress-playground/blueprints"
				target="_blank"
				rel="noreferrer"
				aria-label={__(
					'See Blueprints documentation',
					'playground-website'
				)}
			>
				<Icon icon={help} size={24} />
			</a>
		</WpTooltip>
	);
	const desktopSidebarToggle = dockPresentation ? (
		<div className={styles.editorHeaderLeading}>
			<WpTooltip
				text={
					isSidebarCollapsedOnDesktop
						? __('Show files', 'playground-website')
						: __('Hide files', 'playground-website')
				}
				delay={0}
				placement="top"
			>
				<button
					type="button"
					className={classNames(
						styles.editorIconButton,
						styles.desktopSidebarToggle
					)}
					aria-label={__('Blueprint files', 'playground-website')}
					aria-expanded={!isSidebarCollapsedOnDesktop}
					aria-controls={sidebarId}
					onClick={() =>
						setIsSidebarCollapsedOnDesktop(
							(collapsed) => !collapsed
						)
					}
				>
					<Icon icon={drawerLeft} size={20} />
				</button>
			</WpTooltip>
			{isSidebarCollapsedOnDesktop && (
				<h2 className={styles.desktopCollapsedTitle}>
					{__('Blueprint', 'playground-website')}
				</h2>
			)}
		</div>
	) : null;
	const desktopExpandToggle =
		dockPresentation && paneExpand ? (
			<WpTooltip
				text={
					paneExpand.isExpanded
						? __('Restore editor size', 'playground-website')
						: __('Expand Blueprint editor', 'playground-website')
				}
				delay={0}
				placement="top"
			>
				<button
					type="button"
					className={classNames(
						styles.editorIconButton,
						styles.desktopExpandToggle
					)}
					aria-label={__(
						'Expand Blueprint editor',
						'playground-website'
					)}
					aria-pressed={paneExpand.isExpanded}
					onClick={paneExpand.toggleExpanded}
				>
					<Icon icon={fullscreen} size={20} />
				</button>
			</WpTooltip>
		) : null;
	const mobileHeaderActions = mobileHeaderTarget
		? createPortal(
				<div
					className={styles.editorHeaderSlotActions}
					data-dock-pane-header-actions
				>
					<div
						className={styles.editorHeaderHelp}
						data-dock-pane-header-help
					>
						{dockDocsLink}
					</div>
					<div
						className={styles.editorHeaderFileActions}
						data-dock-pane-header-utilities
					>
						{mobileExplorerToggle}
						{dockExportDropdown}
					</div>
				</div>,
				mobileHeaderTarget
			)
		: null;
	return (
		<>
			{mobileHeaderActions}
			<div
				className={classNames(styles.container, className, {
					[styles.dockPresentation]: dockPresentation,
				})}
			>
				<div
					className={classNames(styles.content, {
						[styles.sidebarOpen]: showExplorerOnMobile,
						[styles.sidebarCollapsed]:
							dockPresentation && isSidebarCollapsedOnDesktop,
					})}
				>
					<div
						className={styles.mobileOverlay}
						onClick={() => setShowExplorerOnMobile(false)}
					/>
					<aside
						id={sidebarId}
						className={classNames(
							styles.sidebarWrapper,
							hideRootStyles.hideRoot
						)}
					>
						<FileExplorerSidebar
							ref={sidebarRef}
							filesystem={filesystem}
							currentPath={currentPath}
							selectedDirPath={selectedDirPath}
							setSelectedDirPath={setSelectedDirPath}
							onFileOpened={handleFileOpened}
							onSelectionCleared={handleClearSelection}
							onShowMessage={handleShowMessage}
							documentRoot="/"
							readOnly={readOnly || isBlueprintRunPending}
							{...(dockPresentation
								? {
										title: __(
											'Blueprint',
											'playground-website'
										),
										mobileSubsectionTitle: __(
											'Files',
											'playground-website'
										),
										showBinaryPreviewHeader: false,
										dockPresentation: true,
										useWordPressTooltips: true,
									}
								: {})}
						/>
					</aside>
					<section className={styles.editorWrapper}>
						<div className={styles.editorHeader}>
							{dockPresentation &&
								!mobileHeaderTarget &&
								desktopSidebarToggle}
							{!dockPresentation && mobileExplorerToggle}
							{!dockPresentation && (
								<div
									className={classNames(styles.editorPath, {
										[styles.editorPathPlaceholder]:
											!currentPath?.length,
									})}
								>
									{displayPath ||
										selectedDirPath ||
										__(
											'Browse files under /',
											'playground-website'
										)}
								</div>
							)}

							<div
								className={classNames(
									styles.editorHeaderActions,
									{
										[styles.editorHeaderActionsWithPortaledUtilities]:
											mobileHeaderTarget,
									}
								)}
							>
								{dockPresentation &&
									!mobileHeaderTarget &&
									mobileExplorerToggle}
								{dockPresentation ? (
									!mobileHeaderTarget && (
										<>
											{dockDocsLink}
											{desktopExpandToggle}
											{dockExportDropdown}
										</>
									)
								) : (
									<>
										<Button
											variant="tertiary"
											className={
												styles.editorToolbarButton
											}
											onClick={handleShareBlueprint}
											title={__(
												'Copy link to blueprint',
												'playground-website'
											)}
											aria-label={__(
												'Copy link to blueprint',
												'playground-website'
											)}
											disabled={!isBundleShareable}
										>
											<Icon icon={link} />
										</Button>
										<Button
											variant="tertiary"
											className={
												styles.editorToolbarButton
											}
											onClick={handleDownloadBundle}
											title={__(
												'Download bundle',
												'playground-website'
											)}
										>
											<Icon icon={download} />
										</Button>
									</>
								)}
								{!readOnly && (
									<Button
										variant="primary"
										isDestructive={!isStored}
										className={classNames(
											styles.editorToolbarButton,
											{
												[validationStyles.runButtonDisabled]:
													hasValidationErrors,
											}
										)}
										onClick={handleRunBlueprint}
										isBusy={isBlueprintRunPending}
										disabled={disableRunButton}
										data-testid="run-blueprint"
										title={
											hasValidationErrors
												? __(
														'Fix validation errors before running',
														'playground-website'
													)
												: undefined
										}
									>
										<PlayIcon
											className={
												styles.editorToolbarPlayIcon
											}
										/>
										{isWaitingToRun
											? __(
													'Finishing Playground sync…',
													'playground-website'
												)
											: isStored
												? __(
														'Run in a new Playground',
														'playground-website'
													)
												: __(
														'Discard current Playground & run Blueprint',
														'playground-website'
													)}
									</Button>
								)}
							</div>
						</div>
						{saveError ? (
							<div style={{ padding: '8px 16px' }}>
								<Notice status="error" isDismissible={false}>
									{saveError}
								</Notice>
							</div>
						) : null}
						{!dockPresentation &&
						!readOnly &&
						!isBundleShareable ? (
							<div style={{ padding: '8px 16px' }}>
								<Notice status="warning" isDismissible={false}>
									{__(
										'This Blueprint bundle contains multiple files and cannot be shared via URL. Use the download button to export the bundle as a .zip file.',
										'playground-website'
									)}
								</Notice>
							</div>
						) : null}
						{isStored &&
						site &&
						(opfsSyncStatus === 'syncing' ||
							!siteIsUnfinishedBlueprintRun) ? (
							<p className={styles.runHint}>
								<Icon icon={warning} size={18} />
								<span>
									{isWaitingToRun
										? __(
												'Run will wait for this Playground to finish saving.',
												'playground-website'
											)
										: isAutosaved
											? sprintf(
													/* translators: %s: Name of the current Playground. */
													__(
														'Running this Blueprint creates a fresh autosaved Playground. “%s” stays in Recent autosaves.',
														'playground-website'
													),
													site?.metadata.name
												)
											: sprintf(
													/* translators: %s: Name of the current Playground. */
													__(
														'Running this Blueprint creates a fresh autosaved Playground. “%s” stays in Saved Playgrounds.',
														'playground-website'
													),
													site?.metadata.name
												)}
								</span>
							</p>
						) : null}
						{currentPath || code || messageContent ? (
							messageContent ? (
								<div className={styles.messageArea}>
									{messageContent}
								</div>
							) : (
								<>
									<CodeEditor
										ref={editorRef}
										code={code}
										onChange={handleCodeChange}
										currentPath={currentPath}
										className={styles.editor}
										readOnly={
											readOnly ||
											isBlueprintRunPending ||
											currentPath ===
												GIT_MOUNTS_PREVIEW_PATH
										}
										additionalExtensions={
											currentPath === BLUEPRINT_JSON_PATH
												? blueprintSchemaExtensions
												: undefined
										}
									/>
									{currentPath === BLUEPRINT_JSON_PATH &&
										hasValidationErrors &&
										!validationResult.valid && (
											<div
												className={
													validationStyles.validationPanel
												}
											>
												<div
													className={
														validationStyles.validationHeader
													}
												>
													<span
														className={
															validationStyles.validationIcon
														}
													>
														<svg
															viewBox="0 0 20 20"
															fill="currentColor"
														>
															<path
																fillRule="evenodd"
																d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
																clipRule="evenodd"
															/>
														</svg>
													</span>
													{sprintf(
														/* translators: %d: Number of Blueprint JSON validation errors. */
														_n(
															'%d validation error',
															'%d validation errors',
															validationResult
																.errors.length,
															'playground-website'
														),
														validationResult.errors
															.length
													)}
												</div>
												<ul
													className={
														validationStyles.validationErrors
													}
												>
													{validationResult.errors.map(
														(error, index) => (
															<li
																key={index}
																className={
																	validationStyles.validationError
																}
															>
																{error.instancePath && (
																	<span
																		className={
																			validationStyles.errorPath
																		}
																	>
																		{
																			error.instancePath
																		}
																	</span>
																)}
																<span
																	className={
																		validationStyles.errorMessage
																	}
																>
																	{formatValidationError(
																		error
																	)}
																</span>
															</li>
														)
													)}
												</ul>
											</div>
										)}
								</>
							)
						) : (
							<div className={styles.placeholder}>
								{__(
									'Select a file to view or edit its contents.',
									'playground-website'
								)}
							</div>
						)}
					</section>
				</div>
			</div>
			<StringEditorModal
				isOpen={stringEditorState.isOpen}
				initialValue={stringEditorState.initialValue}
				language={stringEditorState.language}
				onSave={handleStringEditorSave}
				onClose={closeStringEditor}
			/>
		</>
	);
});

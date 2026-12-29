import { logger } from '@php-wasm/logger';
import { __ } from '@wordpress/i18n';
import { Notice } from '@wordpress/components';
import { dirname, ensureAbsolutePath } from '@php-wasm/util';
import {
	type Blueprint,
	type BlueprintV2Declaration,
	BlueprintReflection,
	getBlueprintV2ResourceReferences,
} from '@wp-playground/blueprints';
import {
	type AsyncWritableFilesystem,
	copyFilesystem,
	EventedFilesystem,
	InMemoryFilesystemBackend,
	type WritableFilesystemBackend,
} from '@wp-playground/storage';
import classNames from 'classnames';
import {
	forwardRef,
	useEffect,
	useImperativeHandle,
	useRef,
	useState,
} from 'react';
import { opfsSiteStorage } from '../../lib/state/opfs/opfs-site-storage';
import {
	isAutosavedSite,
	isExplicitlySavedSite,
	type SiteInfo,
	sitesSlice,
} from '../../lib/state/redux/slice-sites';
import { useAppDispatch } from '../../lib/state/redux/store';
import { PaneLoading } from '../pane-loading';
import styles from './blueprint-bundle-editor.module.css';
import {
	type BlueprintBundleEditorHandle,
	BlueprintBundleEditor,
} from './BlueprintBundleEditor';

/**
 * Check if an object implements the writable filesystem backend interface.
 */
function isFilesystemBackend(obj: unknown): obj is WritableFilesystemBackend {
	return (
		typeof obj === 'object' &&
		obj !== null &&
		'listFiles' in obj &&
		'isDir' in obj &&
		'read' in obj &&
		'fileExists' in obj &&
		'writeFile' in obj &&
		'mkdir' in obj &&
		'rmdir' in obj &&
		'mv' in obj &&
		'unlink' in obj &&
		'clear' in obj
	);
}

/**
 * Populate a filesystem with the contents of a Blueprint.
 * Writes blueprint.json and all bundled resources.
 */
async function populateFilesystemFromBlueprint(
	fs: EventedFilesystem,
	blueprint: Blueprint,
	requireCompleteBundle: boolean
): Promise<void> {
	const reflection = await BlueprintReflection.create(blueprint);
	const declaration = reflection.getDeclaration();
	const bundle = reflection.getBundle();

	await fs.writeFile('/blueprint.json', JSON.stringify(declaration, null, 2));

	if (bundle || requireCompleteBundle) {
		let resourceReferences: unknown = declaration;
		if (reflection.getVersion() === 2) {
			try {
				resourceReferences = getBlueprintV2ResourceReferences(
					declaration as BlueprintV2Declaration
				);
			} catch (error) {
				// An incomplete or unsupported V2 declaration can still be edited
				// in memory, but do not publish it as an authoritative bundle.
				if (requireCompleteBundle) {
					throw error;
				}
			}
		}
		for (const absolutePath of collectBundledResourcePaths(
			resourceReferences
		)) {
			// For each path referenced in the blueprint, try to read the
			// accompanying file from the bundle. A draft can be incomplete, but
			// publishing it as the autosave source requires all referenced files.
			let content: Uint8Array;
			try {
				if (!bundle) {
					throw new Error(
						`Missing Blueprint bundle for ${absolutePath}`
					);
				}
				const file = await bundle.read(absolutePath);
				content = new Uint8Array(await file.arrayBuffer());
			} catch (error) {
				if (requireCompleteBundle) {
					throw error;
				}
				continue;
			}
			const parent = dirname(absolutePath);
			if (!(await fs.fileExists(parent))) {
				await fs.mkdir(parent, { recursive: true });
			}
			await fs.writeFile(absolutePath, content);
		}
	}
}

/**
 * A minimal valid Blueprint. Every Playground starts from some Blueprint, so the
 * editor should never open empty — when a site has no Blueprint on record we seed
 * this stub so there is always a `blueprint.json` to view and edit.
 */
const STUB_BLUEPRINT_JSON = `${JSON.stringify(
	{
		$schema: 'https://playground.wordpress.net/blueprint-schema.json',
		steps: [],
	},
	null,
	2
)}\n`;

/**
 * Reads a site's `blueprint.json` as text without changing its stored bundle.
 * Used to seed compact Blueprint authoring surfaces.
 */
export async function readSiteBlueprintJson(
	originalBlueprint: SiteInfo['metadata']['originalBlueprint']
): Promise<string> {
	const fs = await createFilesystemFromOriginalBlueprint(originalBlueprint, {
		seedMissingBlueprintJson: !isFilesystemBackend(originalBlueprint),
	});
	return fs.readFileAsText('/blueprint.json');
}

/**
 * Returns an editable filesystem for a site's Blueprint declaration or bundle.
 *
 * Bundle backends can be used directly or copied into an isolated draft.
 * Declaration-only Blueprints are copied into a fresh in-memory filesystem so
 * the editor always works with files. Editable filesystems get a stub
 * `blueprint.json` when needed; non-editing callers can leave a persisted
 * bundle untouched instead.
 */
async function createFilesystemFromOriginalBlueprint(
	originalBlueprint: SiteInfo['metadata']['originalBlueprint'],
	options: {
		/**
		 * Whether a filesystem-backed bundle may be seeded with a missing
		 * `blueprint.json`. Non-editing callers leave persisted bundles untouched.
		 */
		seedMissingBlueprintJson?: boolean;
		/**
		 * Whether a filesystem-backed bundle must be copied before editing.
		 * Explicitly saved Playgrounds use a private draft so typing cannot
		 * change the Blueprint stored with the preserved Playground.
		 */
		copyFilesystemBackend?: boolean;
		requireCompleteBundle?: boolean;
	} = {}
): Promise<EventedFilesystem> {
	const {
		seedMissingBlueprintJson = true,
		copyFilesystemBackend = false,
		requireCompleteBundle = false,
	} = options;
	// A filesystem-backed bundle can be edited directly or copied before use.
	// Either path preserves every bundled file instead of reconstructing the
	// bundle from Blueprint JSON references.
	if (isFilesystemBackend(originalBlueprint)) {
		const backend = copyFilesystemBackend
			? new InMemoryFilesystemBackend()
			: originalBlueprint;
		if (copyFilesystemBackend) {
			await copyFilesystem(originalBlueprint, backend);
		}
		const fs = new EventedFilesystem(backend);
		if (seedMissingBlueprintJson) {
			await ensureBlueprintJson(fs);
		}
		return fs;
	}

	// Otherwise, populate an in-memory filesystem with the Blueprint JSON.
	const fs = new EventedFilesystem(new InMemoryFilesystemBackend());
	if (originalBlueprint) {
		await populateFilesystemFromBlueprint(
			fs,
			originalBlueprint as Blueprint,
			requireCompleteBundle
		);
	}
	await ensureBlueprintJson(fs);
	return fs;
}

/**
 * Guarantees the editor always has a `blueprint.json` to show. A bundle (or a
 * declaration-only Blueprint) that somehow carries none would otherwise render
 * the editor empty.
 */
async function ensureBlueprintJson(fs: EventedFilesystem): Promise<void> {
	if (!(await fs.fileExists('/blueprint.json'))) {
		await fs.writeFile('/blueprint.json', STUB_BLUEPRINT_JSON);
	}
}

function collectBundledResourcePaths(value: unknown): Set<string> {
	const accumulator = new Set<string>();
	const stack: unknown[] = [value];
	while (stack.length) {
		const current = stack.pop();
		if (!current || typeof current !== 'object') {
			continue;
		}

		if (Array.isArray(current)) {
			for (const item of current) {
				stack.push(item);
			}
			continue;
		}

		const candidate = current as { resource?: unknown; path?: unknown };
		if (
			candidate.resource === 'bundled' &&
			typeof candidate.path === 'string'
		) {
			accumulator.add(ensureAbsolutePath(candidate.path));
		}

		for (const child of Object.values(current)) {
			stack.push(child);
		}
	}

	return accumulator;
}

export interface SiteBlueprintBundleEditorHandle {
	downloadBundle: () => Promise<void>;
	getBundle: () => Promise<AsyncWritableFilesystem | null>;
}

type SiteBlueprintBundleEditorProps = {
	className?: string;
	site: SiteInfo;
	dockPresentation?: boolean;
	mobileHeaderTarget?: Element | null;
};

/**
 * Shell component – handles filesystem acquisition, then mounts the inner
 * editor with a stable filesystem instance.
 */
export const SiteBlueprintBundleEditor = forwardRef<
	SiteBlueprintBundleEditorHandle,
	SiteBlueprintBundleEditorProps
>(function SiteBlueprintBundleEditor(
	{ className, site, dockPresentation = false, mobileHeaderTarget = null },
	ref
) {
	const dispatch = useAppDispatch();
	const [filesystem, setFilesystem] = useState<EventedFilesystem | null>(
		null
	);

	const [initializationError, setInitializationError] = useState(false);
	const [loadAttempt, setLoadAttempt] = useState(0);
	const innerEditorRef = useRef<BlueprintBundleEditorHandle | null>(null);

	// Autosaves edit their own persisted Blueprint draft so changes survive a
	// reload. Running that draft copies it into a fresh Playground instead of
	// replacing the autosave's WordPress files. Explicit saves use an in-memory
	// draft so editing cannot change the preserved Blueprint.
	const isAutosaved = isAutosavedSite(site);
	const isExplicitlySaved = isExplicitlySavedSite(site);

	useEffect(() => {
		let cancelled = false;
		const setFilesystemIfMounted = (fs: EventedFilesystem) => {
			if (!cancelled) {
				setFilesystem(fs);
			}
		};

		const bootstrap = async () => {
			setInitializationError(false);
			let editorSite = site;
			if (isAutosaved && opfsSiteStorage) {
				const originalBlueprint = site.metadata.originalBlueprint;
				// An already-loaded writable bundle needs no metadata read to edit it.
				if (isFilesystemBackend(originalBlueprint)) {
					setFilesystemIfMounted(
						await createFilesystemFromOriginalBlueprint(
							originalBlueprint
						)
					);
					return;
				}
				const draft = await createFilesystemFromOriginalBlueprint(
					originalBlueprint,
					{ requireCompleteBundle: true }
				);
				if (cancelled) {
					return;
				}

				editorSite = await opfsSiteStorage.initializeAutosaveBlueprint(
					site.slug,
					site.metadata.id,
					draft.backend
				);
				if (cancelled) {
					return;
				}

				const {
					originalBlueprint: storedBlueprint,
					originalBlueprintSource,
				} = editorSite.metadata;
				if (
					originalBlueprintSource?.type === 'opfs-site' &&
					isFilesystemBackend(storedBlueprint)
				) {
					dispatch(
						sitesSlice.actions.updateSiteMetadata({
							slug: site.slug,
							metadata: {
								originalBlueprint: storedBlueprint,
								originalBlueprintSource,
							},
						})
					);
				} else {
					setFilesystemIfMounted(draft);
					return;
				}
			}

			setFilesystemIfMounted(
				await createFilesystemFromOriginalBlueprint(
					editorSite.metadata.originalBlueprint,
					{
						copyFilesystemBackend:
							isExplicitlySavedSite(editorSite),
					}
				)
			);
		};

		bootstrap().catch((error) => {
			if (cancelled) {
				return;
			}
			logger.error(
				'Failed to initialize Blueprint editor filesystem',
				error
			);
			setInitializationError(true);
		});
		return () => {
			cancelled = true;
		};
		// Rebuild the editor filesystem only when it switches to a different site
		// or lifecycle. Usage metadata such as `whenLastUsed` can change while the
		// user is editing and should not remount the editor.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [dispatch, site.slug, isAutosaved, isExplicitlySaved, loadAttempt]);

	useImperativeHandle(
		ref,
		() => ({
			downloadBundle: () =>
				innerEditorRef.current?.downloadBundle() ?? Promise.resolve(),
			getBundle: () =>
				innerEditorRef.current?.getBundle() ?? Promise.resolve(null),
		}),
		[]
	);

	return (
		<div className={classNames(styles.container, className)}>
			{filesystem ? (
				<BlueprintBundleEditor
					ref={innerEditorRef}
					filesystem={filesystem}
					site={site}
					className={className}
					dockPresentation={dockPresentation}
					mobileHeaderTarget={mobileHeaderTarget}
				/>
			) : initializationError ? (
				<Notice
					status="error"
					isDismissible={false}
					actions={[
						{
							label: __('Retry', 'playground-website'),
							onClick: () =>
								setLoadAttempt((attempt) => attempt + 1),
						},
					]}
				>
					{__(
						'Could not load the Blueprint editor. Please try again.',
						'playground-website'
					)}
				</Notice>
			) : (
				<PaneLoading
					message={__(
						'Loading the Blueprint editor…',
						'playground-website'
					)}
				/>
			)}
		</div>
	);
});

export default SiteBlueprintBundleEditor;

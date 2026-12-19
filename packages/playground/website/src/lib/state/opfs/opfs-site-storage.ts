/**
 * NOTE: This module should probably become a separate package
 * or be added to an existing separate package like @playground/storage,
 * but while we are iterating on the web app redesign,
 * let's keep this module with the web app.
 */

import metadataWorkerUrl from './opfs-site-storage-worker-for-safari?worker&url';
import type {
	SiteInfo,
	SiteMetadata,
	SiteMetadataChanges,
} from '../redux/slice-sites';
import type { OriginalUrlParams } from '../original-url-params';
import { logger } from '@php-wasm/logger';
import { joinPaths } from '@php-wasm/util';
import type { TraversableFilesystemBackend } from '@wp-playground/storage';
import { BlobReader, BlobWriter, ZipWriter } from '@zip.js/zip.js';
import type { Ignore } from 'ignore';
import ignore from 'ignore';
import {
	type ExtraLibrary,
	type PHPConstants,
	getBlueprintDeclaration,
} from '@wp-playground/blueprints';
import type { AllPHPVersion } from '@php-wasm/universal';
import { RecommendedPHPVersion } from '@wp-playground/common';
import {
	BUNDLE_DIR_NAME,
	loadPersistedBlueprintBundle,
	loadPersistedBlueprintBundleFromPath,
	persistBlueprintBundle,
} from './opfs-blueprint-bundle-storage';
import {
	OPFS_SITES_ROOT_PATH,
	getCandidateDirectoryNamesForSlug,
	getDirectoryNameForSlug,
} from './opfs-site-path';
export {
	getDirectoryNameForSlug,
	getDirectoryPathForSlug,
} from './opfs-site-path';

// TODO: Decide on metadata filename
const SITE_METADATA_FILENAME = 'wp-runtime.json';
const ABANDONED_AUTOSAVE_AGE_MS = 24 * 60 * 60 * 1000;
const INITIAL_SYNC_LOCK_PREFIX = 'wordpress-playground:initial-opfs-sync:';
// 0o40755 = 0o40000 | 0o755; ZIP stores it in externalFileAttributes' upper 16 bits.
const ZIP_DIRECTORY_EXTERNAL_FILE_ATTRIBUTES = 0o40755 << 16;

// Use a symbol to mark legacy site metadata to avoid serializing it to JSON.
// @TODO: Remove this backcompat code after 2024-12-01.
export const legacyOpfsPathSymbol = Symbol('legacyOpfsPath');

/**
 * StoredSiteMetadata is the data structure that is written to disk.
 *
 * It's different from SiteInfo:
 * * It extends SiteMetadata instead of embedding it.
 * * It adds slug to SiteMetadata so we can recover it after a page reload.
 * * It keeps the setup URL params that settings and sharing panes need after reload.
 * * It's not concerned with any other extra information stored in SiteInfo by
 *   the redux store.
 *
 * I'm not yet sure whether that's the right approach. Let's keep going and find out as the
 * design matures.
 */
export interface StoredSiteMetadata extends SiteMetadata {
	slug: string;
	originalUrlParams?: OriginalUrlParams;
}

export interface SiteListingProgress {
	processed: number;
	total: number;
	failures: Array<{ directory: string; error: string }>;
}

type StoredSiteChanges = {
	metadata?: SiteMetadataChanges;
	originalUrlParams?: OriginalUrlParams;
};

export interface ExportSavedSiteAsZipOptions {
	/**
	 * Gitignore-style exclusion patterns applied relative to the saved site root.
	 * Patterns starting with `!` re-include paths.
	 */
	excludePatterns?: readonly string[];
}

let opfsSitesRoot: FileSystemDirectoryHandle | undefined = undefined;
try {
	opfsSitesRoot = await navigator.storage.getDirectory();
	for (const path of OPFS_SITES_ROOT_PATH.replace(/^\//, '').split('/')) {
		opfsSitesRoot = await opfsSitesRoot.getDirectoryHandle(path, {
			create: true,
		});
	}
} catch {
	// Ignore. OPFS is not supported in this environment.
}

class OpfsSiteStorage {
	private readonly root: FileSystemDirectoryHandle;
	// Automatic allocation scans must not immediately retry records that listing could not read.
	// An explicit list/reload retries them; direct reads and exports remain independent.
	private readonly unreadableMetadataDirectories = new Set<string>();
	constructor(root: FileSystemDirectoryHandle) {
		this.root = root;
	}

	/**
	 * Creates an OPFS site directory and stores its reloadable metadata.
	 */
	async create(
		slug: string,
		metadata: SiteMetadata,
		originalUrlParams?: OriginalUrlParams
	): Promise<void> {
		const newSiteDirName = getDirectoryNameForSlug(slug);
		const existingSiteDirName = await this.findExistingSiteDirName(slug);
		if (existingSiteDirName) {
			throw new Error(`Site with slug '${slug}' already exists.`);
		}
		// A new site's files may remain in MEMFS long after metadata is written.
		// Keep cleanup away for this document's lifetime, including background
		// sync and retries. Other documents cannot boot a pending stored site.
		// The browser releases this lock when the document goes away.
		if (navigator.locks) {
			await new Promise<void>((resolve, reject) => {
				void navigator.locks
					.request(
						`${INITIAL_SYNC_LOCK_PREFIX}${slug}`,
						{ mode: 'shared' },
						() => {
							resolve();
							return new Promise<void>(() => {});
						}
					)
					.catch(reject);
			});
		}
		await this.root.getDirectoryHandle(newSiteDirName, {
			create: true,
		});
		await writeOpfsFile(
			getSiteMetadataPath(newSiteDirName),
			await metadataToStoredFormat(slug, metadata, originalUrlParams)
		);
	}

	/**
	 * Merges changes into a stored site's latest OPFS metadata.
	 *
	 * Every tab has its own Redux snapshot, so replacing the complete metadata
	 * object can restore stale fields written by another tab. The Web Lock keeps
	 * the read, merge, and write in one origin-wide transaction. Callers receive
	 * the merged site so their local state also includes changes from other tabs.
	 *
	 * Browsers without the Web Locks API still perform the same merge, but cannot
	 * prevent another tab from writing between the read and write.
	 *
	 * @param slug Slug of the stored site to update.
	 * @param changes Metadata and setup URL fields to merge.
	 * @returns The merged site information written to OPFS.
	 */
	async update(slug: string, changes: StoredSiteChanges): Promise<SiteInfo> {
		return await withSiteMetadataLock(slug, async () => {
			const siteDirName = await this.findExistingSiteDirName(slug);
			if (!siteDirName) {
				throw new Error(`Site with slug '${slug}' does not exist.`);
			}

			const siteDirectory =
				await this.root.getDirectoryHandle(siteDirName);
			const currentSite = await this.readSiteFromDirHandle(siteDirectory);
			const updatedSite: SiteInfo = {
				...currentSite,
				...changes,
				metadata: {
					...currentSite.metadata,
					...changes.metadata,
					runtimeConfiguration: {
						...currentSite.metadata.runtimeConfiguration,
						...changes.metadata?.runtimeConfiguration,
					},
				},
			};

			await writeOpfsFile(
				getSiteMetadataPath(siteDirName),
				await metadataToStoredFormat(
					slug,
					updatedSite.metadata,
					updatedSite.originalUrlParams
				)
			);
			return updatedSite;
		});
	}

	/**
	 * Publishes an autosave's prepared draft only while its declaration is authoritative.
	 * The metadata lock covers both copying and publishing, so a second editor
	 * gets the existing bundle even if it prepared a draft from older metadata.
	 */
	async initializeAutosaveBlueprint(
		slug: string,
		siteId: string,
		draft?: TraversableFilesystemBackend
	): Promise<SiteInfo> {
		return await withSiteMetadataLock(slug, async () => {
			const siteDirName = await this.findExistingSiteDirName(slug);
			if (!siteDirName) {
				throw new Error(`Site with slug '${slug}' does not exist.`);
			}
			const directory = await this.root.getDirectoryHandle(siteDirName);
			const site = await this.readSiteFromDirHandle(directory);
			const metadata = site.metadata;
			if (metadata.id !== siteId) {
				throw new Error(`Site with slug '${slug}' was replaced.`);
			}
			const canPublishDraft =
				!!navigator.locks &&
				metadata.storage === 'opfs' &&
				metadata.persistence === 'autosave' &&
				!metadata.opfsSiteRemovalPending &&
				metadata.originalBlueprintSource?.type !== 'opfs-site';
			// Without Web Locks an unconverted declaration can still be edited in memory.
			if (!draft || !canPublishDraft) {
				return site;
			}

			metadata.originalBlueprint = await persistBlueprintBundle(
				directory,
				draft
			);
			metadata.originalBlueprintSource = { type: 'opfs-site' };
			await writeOpfsFile(
				getSiteMetadataPath(siteDirName),
				await metadataToStoredFormat(
					slug,
					metadata,
					site.originalUrlParams
				)
			);
			return site;
		});
	}

	/** Loads sites and reports unreadable directories without hiding their existence. */
	async list(
		onProgress?: (progress: SiteListingProgress) => void
	): Promise<SiteInfo[]> {
		this.unreadableMetadataDirectories.clear();
		const sites: SiteInfo[] = [];
		const progress: SiteListingProgress = {
			processed: 0,
			total: 0,
			failures: [],
		};
		const started = performance.now();
		let operation = 'enumerating directories';
		let operationStarted = started;
		const durations = new Map<string, number>();
		const elapsed = () => Math.round(performance.now() - started);
		const report = () =>
			onProgress?.({ ...progress, failures: [...progress.failures] });
		const measure = async <T>(
			stage: string,
			directory: string,
			run: () => Promise<T>
		) => {
			operation = `${stage} (${directory})`;
			operationStarted = performance.now();
			try {
				return await run();
			} finally {
				const duration = performance.now() - operationStarted;
				durations.set(stage, (durations.get(stage) ?? 0) + duration);
				if (duration >= 1000) {
					logger.warn(
						`Saved Playgrounds: ${operation} took ${Math.round(duration)} ms.`
					);
				}
			}
		};
		logger.info('Saved Playgrounds: loading started.');
		const heartbeat = setInterval(() => {
			logger.warn(
				`Saved Playgrounds: ${progress.processed}/${progress.total} processed after ${elapsed()} ms; ` +
					`${operation} pending for ${Math.round(performance.now() - operationStarted)} ms.`
			);
		}, 5000);
		try {
			// Finish iteration before cleanup mutates the directory.
			const entries: FileSystemDirectoryHandle[] = [];
			for await (const entry of this.root.values()) {
				if (entry.kind === 'directory') entries.push(entry);
			}
			progress.total = entries.length;
			logger.info(
				`Saved Playgrounds: found ${entries.length} directories in ${elapsed()} ms.`
			);
			report();
			for (const entry of entries) {
				try {
					const metadata = await measure(
						'metadata loading',
						entry.name,
						async () => {
							try {
								return await this.readStoredSiteMetadata(entry);
							} catch (error) {
								this.unreadableMetadataDirectories.add(
									entry.name
								);
								throw error;
							}
						}
					);
					const removed = await measure(
						'autosave cleanup',
						entry.name,
						() =>
							this.removeAbandonedAutosave(entry, metadata).catch(
								(error) => {
									logger.warn(
										`Unable to clean up autosave ${entry.name}:`,
										error
									);
									return false;
								}
							)
					);
					if (!removed) {
						const site = await measure(
							'Blueprint loading',
							entry.name,
							() => this.readSiteFromDirHandle(entry, metadata)
						);
						if (site) sites.push(site);
					}
				} catch (error) {
					// Keep diagnostics separate from SiteInfo: malformed records cannot be booted safely.
					const reason =
						error instanceof Error ? error.name : 'UnknownError';
					progress.failures.push({
						directory: entry.name,
						error: reason,
					});
					logger.error(
						`Saved Playgrounds: unable to read ${entry.name} (${reason}).`
					);
				} finally {
					progress.processed++;
					report();
				}
			}
			return sites;
		} finally {
			clearInterval(heartbeat);
			logger.info(
				`Saved Playgrounds: listing ended after ${elapsed()} ms; ` +
					`${progress.processed}/${progress.total} processed, ${sites.length} loaded, ` +
					`${progress.failures.length} unreadable. Stage timings (ms): ${JSON.stringify(Object.fromEntries([...durations].map(([stage, duration]) => [stage, Math.round(duration)])))}`
			);
		}
	}

	/**
	 * Lists persisted site metadata without loading Blueprint bundles.
	 * Skips records that failed the last full listing until an explicit listing retries them.
	 */
	async listMetadata(): Promise<SiteInfo[]> {
		const sites: SiteInfo[] = [];
		for await (const entry of this.root.values()) {
			if (
				entry.kind === 'directory' &&
				!this.unreadableMetadataDirectories.has(entry.name)
			) {
				try {
					const site = await this.readStoredSiteMetadata(entry);
					sites.push(site);
				} catch (error) {
					logger.error(`Error reading site ${entry.name}:`, error);
				}
			}
		}
		return sites;
	}

	async read(slug: string): Promise<SiteInfo | undefined> {
		const siteDirName = await this.findExistingSiteDirName(slug);
		if (!siteDirName) {
			return undefined;
		}
		return await this.readSite(siteDirName);
	}

	/**
	 * Returns a ZIP for a saved OPFS Playground that is actually exportable.
	 *
	 * WordPress-looking files prove nothing. `wp-config.php`, plugins, uploads,
	 * or a SQLite database can be leftovers from an interrupted save. The only
	 * authority here is `wp-runtime.json`, and even that is not enough if it says
	 * the first OPFS sync is still pending or an in-place reset is unfinished.
	 * Do not add file-based heuristics here.
	 *
	 * Return `undefined` for those cases. A missing ZIP is correct; a ZIP of
	 * half-written or mismatched files is just corrupt output with a nicer file
	 * extension.
	 */
	async exportSavedSiteAsZip(
		slug: string,
		options: ExportSavedSiteAsZipOptions = {}
	): Promise<Blob | undefined> {
		const siteDirectory = await this.getSavedSiteDirectory(slug);
		if (!siteDirectory) {
			return undefined;
		}
		return await zipDirectory(siteDirectory, options.excludePatterns);
	}

	/**
	 * Opens the saved-site directory only if its metadata says the files are complete.
	 *
	 * This intentionally re-reads `wp-runtime.json` after `findExistingSiteDirName()`.
	 * The earlier lookup finds a candidate. This method verifies the candidate still
	 * exists, still has metadata, and is not marked as half-saved or mid-reset.
	 */
	private async getSavedSiteDirectory(
		slug: string
	): Promise<FileSystemDirectoryHandle | undefined> {
		const siteDirName = await this.findExistingSiteDirName(slug);
		if (!siteDirName) {
			return undefined;
		}
		try {
			const siteDirectory =
				await this.root.getDirectoryHandle(siteDirName);
			const site = await this.readStoredSiteMetadata(siteDirectory);
			// If bootSiteClient() refuses to mount these files, export must
			// refuse them too. Otherwise we hand callers a ZIP of files we
			// already know are incomplete or being replaced.
			if (
				site.metadata.initialOpfsSyncPending === true ||
				site.metadata.opfsSiteRemovalPending === true
			) {
				return undefined;
			}
			return siteDirectory;
		} catch (error) {
			// The first lookup only proved the metadata existed at that
			// instant. Another tab can delete the directory or wp-runtime.json
			// before export starts. That is not an exportable Playground.
			if (isMissingOpfsEntry(error)) {
				return undefined;
			}
			throw error;
		}
	}

	private async readSite(siteDirName: string) {
		const siteDirectory = await this.root.getDirectoryHandle(siteDirName);
		if (!siteDirectory) {
			return undefined;
		}
		return this.readSiteFromDirHandle(siteDirectory);
	}

	private async readSiteFromDirHandle(
		siteDirectory: FileSystemDirectoryHandle,
		siteInfo?: SiteInfo
	) {
		siteInfo ??= await this.readStoredSiteMetadata(siteDirectory);
		const sitePath = joinPaths(OPFS_SITES_ROOT_PATH, siteDirectory.name);
		const isLegacyDirectoryName =
			siteDirectory.name !== getDirectoryNameForSlug(siteInfo.slug);
		if (isLegacyDirectoryName) {
			(siteInfo.metadata as any)[legacyOpfsPathSymbol] = sitePath;
		}

		// If the blueprint source points to the bundle directory, load from there.
		// This allows the site to access bundled resources, not just the JSON declaration.
		if (siteInfo.metadata.originalBlueprintSource?.type === 'opfs-site') {
			const slug = siteInfo.slug;
			// Bundle-backed metadata does not contain a fallback declaration.
			// Propagate failures so listing can expose the site as unavailable and retryable.
			siteInfo.metadata.originalBlueprint = await readWithTimeout(() =>
				isLegacyDirectoryName
					? loadPersistedBlueprintBundleFromPath(sitePath)
					: loadPersistedBlueprintBundle(slug)
			);
		}

		return siteInfo;
	}

	/**
	 * Reads the saved Playground metadata file from an OPFS site directory.
	 *
	 * Keep site loading and ZIP export on this same parser. If the metadata format
	 * changes, both paths need to agree on what the saved site state means.
	 */
	private async readStoredSiteMetadata(
		siteDirectory: FileSystemDirectoryHandle
	) {
		// A suspended tab or browser storage issue must not hold up every other site.
		return await readWithTimeout(async () => {
			const siteInfoFileHandle = await siteDirectory.getFileHandle(
				SITE_METADATA_FILENAME
			);
			const file = await siteInfoFileHandle.getFile();
			return storedFormatToMetadata(await file.text());
		});
	}

	async delete(slug: string): Promise<void> {
		const siteDirName = await this.findExistingSiteDirName(slug);
		if (!siteDirName) {
			throw new Error(`Site with slug '${slug}' does not exist.`);
		}
		await this.root.removeEntry(siteDirName, { recursive: true });
	}

	/**
	 * Removes WordPress files from an OPFS-backed site while preserving the
	 * site metadata file and the editable Blueprint bundle directory.
	 *
	 * Boot uses this to finish same-site resets interrupted under older Playground
	 * builds. Keep the metadata file and editable Blueprint bundle; delete
	 * everything else because those entries belong to the previous setup.
	 */
	async removeWordPressFilesKeepMetadata(slug: string): Promise<void> {
		const siteDirName = await this.findExistingSiteDirName(slug);
		if (!siteDirName) {
			throw new Error(`Site with slug '${slug}' does not exist.`);
		}
		const siteDirectory = await this.root.getDirectoryHandle(siteDirName);
		const namesToDelete: string[] = [];
		for await (const [name] of siteDirectory.entries()) {
			// The next boot still needs the site metadata and the edited
			// Blueprint bundle. Everything else belongs to the old WordPress
			// tree and must be removed before the new setup runs.
			if (name === SITE_METADATA_FILENAME || name === BUNDLE_DIR_NAME) {
				continue;
			}
			namesToDelete.push(name);
		}
		// Collect names before deleting. Some File System Access implementations
		// are brittle when a directory is mutated while its iterator is active.
		for (const name of namesToDelete) {
			await siteDirectory.removeEntry(name, { recursive: true });
		}
	}

	/**
	 * Finds the directory containing a persisted site's metadata.
	 *
	 * A failed save can leave behind an encoded directory without
	 * `wp-runtime.json`. That partial directory must not hide a legacy directory
	 * that still contains the saved site for the same slug.
	 */
	private async findExistingSiteDirName(slug: string) {
		for (const siteDirName of getCandidateDirectoryNamesForSlug(slug)) {
			const siteDirectory = await getDirectoryHandleIfExists(
				this.root,
				siteDirName
			);
			if (
				siteDirectory &&
				(await opfsFileExists(siteDirectory, SITE_METADATA_FILENAME))
			) {
				return siteDirName;
			}
		}

		return undefined;
	}
	/**
	 * Never infer abandonment from the pending flag alone: a live tab may still
	 * be installing WordPress in memory. Recheck under both the initial-sync
	 * lock and the metadata lock so a concurrent save cannot become explicit
	 * between the check and deletion. Without Web Locks, leave the site alone.
	 */
	private async removeAbandonedAutosave(
		directory: FileSystemDirectoryHandle,
		site: SiteInfo
	) {
		if (!navigator.locks) {
			return false;
		}
		if (!isAbandonedAutosave(site)) {
			return false;
		}
		return await navigator.locks.request(
			`${INITIAL_SYNC_LOCK_PREFIX}${site.slug}`,
			{ ifAvailable: true },
			async (lock) => {
				if (!lock) {
					return false;
				}
				// Listing must not wait for another tab's metadata transaction.
				return await navigator.locks.request(
					`wordpress-playground:site-metadata:${site.slug}`,
					{ ifAvailable: true },
					async (metadataLock) => {
						if (!metadataLock) {
							logger.info(
								`Saved Playgrounds: skipped cleanup of ${directory.name}; metadata lock busy.`
							);
							return false;
						}
						if (
							!isAbandonedAutosave(
								await this.readStoredSiteMetadata(directory)
							)
						) {
							return false;
						}
						for await (const entry of directory.values()) {
							// Preserve partial copies and Blueprint bundles, even empty ones.
							if (
								entry.kind !== 'file' ||
								entry.name !== SITE_METADATA_FILENAME
							) {
								return false;
							}
						}
						await this.root.removeEntry(directory.name, {
							recursive: true,
						});
						return true;
					}
				);
			}
		);
	}
}

export const opfsSiteStorage: OpfsSiteStorage | undefined = opfsSitesRoot
	? new OpfsSiteStorage(opfsSitesRoot)
	: undefined;

export const isOpfsAvailable = !!opfsSiteStorage;

/** Bounds read-only storage work; a late result cannot mutate or replace site data. */
async function readWithTimeout<T>(read: () => Promise<T>): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			read(),
			new Promise<never>((_, reject) => {
				timer = setTimeout(
					() =>
						reject(
							new DOMException(
								'Browser storage did not respond within 10 seconds.',
								'TimeoutError'
							)
						),
					10000
				);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}

function isAbandonedAutosave(site: SiteInfo) {
	const lastUsed = site.metadata.whenLastUsed ?? site.metadata.whenCreated;
	return (
		site.metadata.storage === 'opfs' &&
		site.metadata.persistence === 'autosave' &&
		site.metadata.initialOpfsSyncPending === true &&
		site.metadata.opfsSiteRemovalPending !== true &&
		typeof lastUsed === 'number' &&
		Number.isFinite(lastUsed) &&
		lastUsed > 0 &&
		lastUsed <= Date.now() - ABANDONED_AUTOSAVE_AGE_MS
	);
}

/**
 * Runs a site metadata transaction under an origin-wide exclusive lock.
 *
 * Web Locks coordinate same-origin tabs and workers. The callback begins only
 * after an earlier transaction for the same site finishes, and the browser
 * releases the lock when the callback settles. Different sites use different
 * lock names and remain independent.
 *
 * @param slug Slug used to identify the site transaction.
 * @param transaction Read, merge, and write operation to serialize.
 * @returns The transaction result.
 */
async function withSiteMetadataLock<T>(
	slug: string,
	transaction: () => Promise<T>
): Promise<T> {
	if (!navigator.locks) {
		return await transaction();
	}
	return await navigator.locks.request(
		`wordpress-playground:site-metadata:${slug}`,
		transaction
	);
}

function getSiteMetadataPath(siteDirName: string) {
	return joinPaths(OPFS_SITES_ROOT_PATH, siteDirName, SITE_METADATA_FILENAME);
}

async function metadataToStoredFormat(
	slug: string,
	{ originalBlueprint, originalBlueprintSource, ...metadata }: SiteMetadata,
	originalUrlParams?: OriginalUrlParams
): Promise<string> {
	return JSON.stringify(
		{
			slug,
			originalUrlParams,
			originalBlueprintSource,
			/**
			 * Site metadata stores Blueprint declaration JSON, not arbitrary
			 * bundle files. When the source is not `opfs-site`, saving records
			 * `blueprint.json` only; bundled resource files are not copied into
			 * the metadata file. Autosaved Playgrounds persist editable bundle
			 * files beside WordPress files, so metadata points at that OPFS
			 * bundle directory instead of duplicating the declaration here.
			 */
			originalBlueprint:
				originalBlueprintSource?.type === 'opfs-site'
					? undefined
					: await getBlueprintDeclaration(originalBlueprint as any),
			...metadata,
		},
		undefined,
		'  '
	);
}

function storedFormatToMetadata(data: string) {
	const { slug, originalUrlParams, ...metadata } = JSON.parse(
		data
	) as StoredSiteMetadata;

	/**
	 * Migrate the legacy runtimeConfiguration data format to the new, flat one.
	 */
	if ('preferredVersions' in metadata.runtimeConfiguration) {
		const legacyConfig = metadata.runtimeConfiguration as {
			/**
			 * The preferred PHP and WordPress versions to use.
			 */
			preferredVersions?: {
				/**
				 * The preferred PHP version to use.
				 * If not specified, the latest supported version will be used
				 */
				php: AllPHPVersion | 'latest';
				/**
				 * The preferred WordPress version to use.
				 * If not specified, the latest supported version will be used
				 */
				wp: string | 'latest';
			};
			features?: {
				intl?: boolean;
				/** Should boot with support for network request via wp_safe_remote_get? */
				networking?: boolean;
			};
			/**
			 * Extra libraries to preload into the Playground instance.
			 */
			extraLibraries?: ExtraLibrary[];
			/**
			 * PHP Constants to define on every request
			 */
			constants?: PHPConstants;
		};

		metadata.runtimeConfiguration = {
			phpVersion:
				(legacyConfig.preferredVersions?.php as AllPHPVersion) ??
				RecommendedPHPVersion,
			wpVersion: legacyConfig.preferredVersions?.wp ?? 'latest',
			intl: legacyConfig.features?.intl ?? false,
			networking: legacyConfig.features?.networking ?? true,
			extraLibraries: legacyConfig.extraLibraries as any[],
			constants: legacyConfig.constants ?? {},
		};
	}

	return {
		slug,
		originalUrlParams,
		metadata,
	};
}

async function getDirectoryHandleIfExists(
	handle: FileSystemDirectoryHandle,
	name: string
) {
	try {
		return await handle.getDirectoryHandle(name);
	} catch (error) {
		if (isMissingOpfsEntry(error)) {
			return undefined;
		}
		throw error;
	}
}

async function opfsFileExists(handle: FileSystemDirectoryHandle, name: string) {
	try {
		await handle.getFileHandle(name);
		return true;
	} catch (error) {
		if (isMissingOpfsEntry(error)) {
			return false;
		}
		throw error;
	}
}

function isMissingOpfsEntry(error: unknown) {
	const name = (error as DOMException | undefined)?.name;
	return name === 'NotFoundError' || name === 'TypeMismatchError';
}

/**
 * Writes an OPFS directory into a ZIP Blob.
 *
 * Return the Blob. Do not turn it into a `Uint8Array`: download and upload
 * callers can use the Blob directly, and converting it copies the whole archive
 * for no useful reason.
 */
async function zipDirectory(
	directory: FileSystemDirectoryHandle,
	excludePatterns: readonly string[] = []
) {
	const zipWriter = new ZipWriter(new BlobWriter('application/zip'));
	const pathMatcher = ignore().add(excludePatterns);
	try {
		await addDirectoryEntries(zipWriter, directory, '', pathMatcher);
		return await zipWriter.close();
	} catch (error) {
		await zipWriter.close().catch(() => undefined);
		throw error;
	}
}

/**
 * Adds every file and empty directory below `directory` to `zipWriter`.
 *
 * Directory entries are explicit because empty directories otherwise disappear
 * from ZIP archives. Files go through `BlobReader` so zip.js reads from the
 * browser `File` object instead of us first copying each file into memory.
 */
async function addDirectoryEntries(
	zipWriter: ZipWriter<Blob>,
	directory: FileSystemDirectoryHandle,
	relativeDirPath: string,
	pathMatcher: Ignore
) {
	for await (const [name, entry] of directory.entries()) {
		const relativePath = relativeDirPath
			? joinPaths(relativeDirPath, name)
			: name;

		if (entry.kind === 'directory') {
			const archivePath = `${relativePath}/`;
			// Descendants cannot be re-included while their parent remains ignored.
			if (pathMatcher.ignores(archivePath)) {
				continue;
			}
			await zipWriter.add(archivePath, undefined, {
				directory: true,
				externalFileAttributes: ZIP_DIRECTORY_EXTERNAL_FILE_ATTRIBUTES,
			});
			await addDirectoryEntries(
				zipWriter,
				entry,
				relativePath,
				pathMatcher
			);
		} else {
			if (pathMatcher.ignores(relativePath)) {
				continue;
			}
			await zipWriter.add(
				relativePath,
				new BlobReader(await entry.getFile())
			);
		}
	}
}

const lastWriteByPath = new Map<string, Promise<void>>();

/**
 * Writes file content to OPFS after earlier writes to the same path finish.
 *
 * OPFS sync access handles are exclusive. Starting two workers for the same
 * metadata file can therefore make one worker fail with
 * `NoModificationAllowedError`. Chaining writes by path prevents that race
 * without making metadata writes for unrelated Playgrounds wait.
 *
 * A rejected write does not block later writes. The completed chain is removed
 * only while it remains the newest write for its path, so an earlier write
 * cannot discard a later write that is already waiting.
 *
 * @param path Absolute OPFS path to write.
 * @param content Complete file content that should replace the current file.
 */
async function writeOpfsFile(path: string, content: string): Promise<void> {
	const previousWrite = lastWriteByPath.get(path);
	const write = (previousWrite ?? Promise.resolve())
		.catch(() => undefined)
		.then(() => writeOpfsFileInWorker(path, content));
	lastWriteByPath.set(path, write);

	try {
		await write;
	} finally {
		if (lastWriteByPath.get(path) === write) {
			lastWriteByPath.delete(path);
		}
	}
}

/**
 * Runs one OPFS file write in the metadata worker.
 *
 * Safari requires the synchronous OPFS access handle used by this worker. The
 * worker reports structured failures through its message channel and is always
 * terminated after completion, failure, or timeout.
 *
 * @param path Absolute OPFS path to write.
 * @param content Complete file content that should replace the current file.
 */
async function writeOpfsFileInWorker(
	path: string,
	content: string
): Promise<void> {
	const worker = new Worker(metadataWorkerUrl, { type: 'module' });

	const channel = new MessageChannel();
	const promiseToWrite = new Promise<void>((resolve, reject) => {
		worker.postMessage({ path, content }, { transfer: [channel.port2] });
		channel.port1.onmessage = function (event: MessageEvent) {
			if (event.data === 'done') {
				resolve();
			} else if (event.data?.type === 'error') {
				logger.error('Error in OPFS write worker.', event.data);
				reject(
					new Error(
						`The browser storage worker failed while writing ${path}. See the preceding OPFS worker log for details.`,
						{ cause: event.data.error }
					)
				);
			} else {
				reject(
					new Error(
						`Unexpected message from OPFS write worker: ${event.data}`
					)
				);
			}
		};
		worker.onerror = (event) => {
			const detail =
				event instanceof ErrorEvent && event.message
					? ` ${event.message}`
					: '';
			reject(
				new Error(
					`The browser storage worker failed while writing ${path} at ${metadataWorkerUrl}.${detail}`
				)
			);
		};
	});
	let timeoutId: ReturnType<typeof setTimeout>;
	const promiseToTimeout = new Promise<void>((resolve, reject) => {
		timeoutId = setTimeout(
			() =>
				reject(
					new Error(
						`The browser storage worker did not finish writing ${path} within 5 seconds.`
					)
				),
			5000
		);
	});

	return Promise.race<void>([promiseToWrite, promiseToTimeout]).finally(
		() => {
			clearTimeout(timeoutId);
			worker.terminate();
		}
	);
}

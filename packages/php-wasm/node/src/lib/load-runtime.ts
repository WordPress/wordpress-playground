import {
	type AllPHPVersion,
	type SupportedPHPVersion,
	type EmscriptenOptions,
	type PHPRuntime,
	type FileLockManager,
	loadPHPRuntime,
	FSHelpers,
	createLegacyPhpIniPreRunStep,
	isLegacyPHPVersion,
	ProcessIdAllocator,
} from '@php-wasm/universal';
import type { WasmUserSpaceAPI, WasmUserSpaceContext } from './wasm-user-space';
import { bindUserSpace } from './wasm-user-space';
import fs from 'fs';
import { platform } from 'os';
import path from 'path';
import { getPHPLoaderModule } from '.';
import { createFileLockManager } from './create-file-lock-manager';
import { withNetworking } from './networking/with-networking';
import {
	withPHPExtensions,
	type PHPExtension,
	type XdebugOptions,
} from './extensions/load-extensions';
import { dirname, joinPaths, toPosixPath } from '@php-wasm/util';
import { jspi } from 'wasm-feature-detect';

export interface PHPLoaderOptions {
	followSymlinks?: boolean;
	/**
	 * PHP extensions to install before the runtime starts.
	 *
	 * Use built-in names such as `intl`, `xdebug`, `redis`, and `memcached`,
	 * or pass an external JSPI extension source such as a manifest.
	 */
	extensions?: PHPExtension[];
	/**
	 * @deprecated Use `extensions: ['xdebug']` or
	 * `extensions: [{ name: 'xdebug', options }]` instead.
	 */
	withXdebug?: boolean | XdebugOptions;
	/**
	 * @deprecated Use `extensions: ['intl']` instead.
	 */
	withIntl?: boolean;
	/**
	 * @deprecated Use `extensions: ['redis']` instead.
	 */
	withRedis?: boolean;
	/**
	 * @deprecated Use `extensions: ['memcached']` instead.
	 */
	withMemcached?: boolean;
}

export type PHPLoaderOptionsForNode = PHPLoaderOptions & {
	/**
	 * A file lock manager to coordinate file locks between
	 * multiple php-wasm instances and other OS processes.
	 * When native locking is unavailable, the Node adapter passes device/inode
	 * keys instead of filesystem paths. The manager must treat those as opaque
	 * lock keys so hard links to the same file share locks.
	 */
	fileLockManager?: FileLockManager;
	emscriptenOptions?: EmscriptenOptions & {
		/**
		 * The process ID for the PHP runtime.
		 *
		 * This is used to distinguish between php-wasm processes for the
		 * purpose of file locking and more informative trace messages.
		 *
		 * This ID is optional when running a single php-wasm process.
		 */
		processId?: number;

		/**
		 * Factory called during WASM initialization to create
		 * user-space syscall implementations (flock, fcntl, etc.)
		 * for a PHP process. Receives process context (PID,
		 * constants, errno codes) and returns the bound syscall
		 * functions.
		 */
		bindUserSpace?: (
			userSpaceContext: WasmUserSpaceContext
		) => WasmUserSpaceAPI;

		/**
		 * An optional function to collect trace messages.
		 *
		 * @param processId - The process ID of the PHP runtime.
		 * @param format - A printf-style format string.
		 * @param args - Arguments to the format string.
		 */
		trace?: (processId: number, format: string, ...args: any[]) => void;

		/**
		 * An optional path used to a real, native directory
		 * to be mounted as the php-wasm /internal directory.
		 */
		nativeInternalDirPath?: string;
	};
};

/**
 * In order to make loadNodeRuntime easier to use in testing,
 * we provide default processIds for runtimes when none was provided.
 * !! Do not assign default process IDs in production code.
 * Otherwise, runtimes in different worker threads might end
 * up with the same process ID, which could break file locking
 * and lead to database corruption.
 */
const dangerousDefaultProcessIdAllocator = (process.env as any).VITEST
	? new ProcessIdAllocator()
	: undefined;

/**
 * Does what load() does, but synchronously returns
 * an object with the PHP instance and a promise that
 * resolves when the PHP instance is ready.
 *
 * @see load
 */
export async function loadNodeRuntime(
	phpVersion: AllPHPVersion,
	options: PHPLoaderOptionsForNode = {}
) {
	const processId =
		options.emscriptenOptions?.processId ??
		// !! Only assign a default process ID during test.
		// Otherwise, multiple workers with duplicate process IDs
		// could break file locking and lead to database corruption.
		((process.env as any).VITEST
			? dangerousDefaultProcessIdAllocator!.claim()
			: undefined);

	const isLegacy = isLegacyPHPVersion(phpVersion);
	const phpWasmAsyncMode = (await jspi()) ? 'jspi' : 'asyncify';
	const requestedExtensions = [...(options.extensions ?? [])];

	/*
	 * Keep the deprecated `with*` options as aliases for built-in extension
	 * requests. If callers already requested the same built-in through
	 * `extensions`, do not add it again.
	 */
	if (options.withIntl && !hasBuiltInExtension(requestedExtensions, 'intl')) {
		requestedExtensions.push('intl');
	}
	if (
		options.withRedis &&
		!hasBuiltInExtension(requestedExtensions, 'redis')
	) {
		requestedExtensions.push('redis');
	}
	if (
		options.withMemcached &&
		!hasBuiltInExtension(requestedExtensions, 'memcached')
	) {
		requestedExtensions.push('memcached');
	}

	if (
		options.withXdebug &&
		!hasBuiltInExtension(requestedExtensions, 'xdebug')
	) {
		requestedExtensions.push(
			typeof options.withXdebug === 'object'
				? { name: 'xdebug', options: options.withXdebug }
				: 'xdebug'
		);
	}

	let emscriptenOptions: EmscriptenOptions = {
		/**
		 * Emscripten default behavior is to kill the process when
		 * the WASM program calls `exit()`. We want to throw an
		 * exception instead.
		 */
		quit: function (code, error) {
			throw error;
		},
		bindUserSpace: (userSpaceContext: WasmUserSpaceContext) => {
			const fileLockManager = createFileLockManager(
				options.fileLockManager
			);
			return bindUserSpace({ fileLockManager }, userSpaceContext);
		},
		...(options.emscriptenOptions || {}),
		phpWasmAsyncMode,
		processId,
		// For legacy PHP: pre-create php.ini via a preRun step. See
		// createLegacyPhpIniPreRunStep for why this must run before
		// the PHP SAPI starts. Merge with any caller-provided preRun
		// hooks (the spread above may have set them).
		...(isLegacy
			? {
					preRun: [
						createLegacyPhpIniPreRunStep(),
						...((options.emscriptenOptions as any)?.preRun ?? []),
					],
				}
			: {}),
		onRuntimeInitialized: (phpRuntime: PHPRuntime) => {
			// Node.js omits "." and ".." from readdirSync(), unlike MEMFS and native PHP.
			const nodeFs = phpRuntime.FS.filesystems.NODEFS;
			const originalNodeFsReaddir = nodeFs.node_ops.readdir;
			nodeFs.node_ops.readdir = (node: any) => {
				const entries = originalNodeFsReaddir.call(
					nodeFs.node_ops,
					node
				);
				return entries.includes('.')
					? entries
					: ['.', '..', ...entries];
			};

			if (platform() === 'win32') {
				// LockFileEx rejects append-only handles. Request read access
				// on the host handle while preserving O_APPEND and keeping
				// the PHP stream write-only. These are Emscripten flags.
				const O_APPEND = 1024;
				const O_WRONLY = 1;
				const O_RDWR = 2;
				const originalOpen = nodeFs.stream_ops.open;
				nodeFs.stream_ops.open = (stream: { flags: number }) => {
					const flags = stream.flags;
					if (!(flags & O_APPEND) || !(flags & O_WRONLY)) {
						return originalOpen(stream);
					}
					try {
						stream.flags = (flags & ~O_WRONLY) | O_RDWR;
						return originalOpen(stream);
					} catch (error) {
						// A write-only ACL must still allow ordinary appends.
						if (
							!error ||
							typeof error !== 'object' ||
							!('errno' in error) ||
							error.errno !==
								nodeFs.convertNodeCode({ code: 'EACCES' })
						) {
							throw error;
						}
					} finally {
						stream.flags = flags;
					}
					return originalOpen(stream);
				};

				const nameArgumentIndexes = {
					lookup: 1,
					mknod: 1,
					rename: 2,
					unlink: 1,
					rmdir: 1,
					symlink: 1,
				} as const;
				for (const [operation, nameIndex] of Object.entries(
					nameArgumentIndexes
				)) {
					const originalOperation = nodeFs.node_ops[operation];
					nodeFs.node_ops[operation] = (...args: any[]) => {
						if (args[nameIndex].includes('\\')) {
							throw new phpRuntime.FS.ErrnoError(44);
						}
						return originalOperation.apply(nodeFs.node_ops, args);
					};
				}
			}

			/**
			 * When users mount a directory using the `mount` function,
			 * the directory becomes accessible in the Emscripten's filesystem.
			 * But if the directory contains symlinks to directories that
			 * are not mounted, the symlinks will not be accessible to Emscripten.
			 *
			 * To work around this, we intercept the `readlink` function and
			 * mount the OS directory on demand.
			 *
			 * If a link path is missing from the Emscripten's filesystem
			 * and the link path exists on the OS filesystem, create the directory
			 * in the Emscripten's filesystem and mount the OS directory
			 * to the Emscripten filesystem.
			 *
			 * The directory is mounted to the `/internal/symlinks` directory to avoid
			 * conflicts with existing VFS directories.
			 * We can set a arbitrary mount path because readlink is the source of truth
			 * for the path and Emscripten will accept it as if it was the real link path.
			 */
			if (options?.followSymlinks === true) {
				phpRuntime.FS.filesystems.NODEFS.node_ops.readlink = (
					node: any
				) => {
					const absoluteSourcePath =
						phpRuntime.FS.filesystems.NODEFS.tryFSOperation(() =>
							fs.realpathSync(
								phpRuntime.FS.filesystems.NODEFS.realPath(node)
							)
						);

					const normalizedPath =
						platform() === 'win32'
							? toPosixPath(absoluteSourcePath)
							: absoluteSourcePath;
					const symlinkMountPath = joinPaths(
						`/internal/symlinks`,
						normalizedPath
					);
					if (fs.existsSync(absoluteSourcePath)) {
						const sourceStat = fs.statSync(absoluteSourcePath);
						if (
							!FSHelpers.fileExists(
								phpRuntime.FS,
								symlinkMountPath
							)
						) {
							if (sourceStat.isDirectory()) {
								phpRuntime.FS.mkdirTree(symlinkMountPath);
							} else if (sourceStat.isFile()) {
								phpRuntime.FS.mkdirTree(
									dirname(symlinkMountPath)
								);
								phpRuntime.FS.writeFile(symlinkMountPath, '');
							} else {
								throw new Error(
									'Unsupported file type. PHP-wasm supports only symlinks that link to files, directories, or symlinks.'
								);
							}
						}

						/**
						 * For file symlinks, mount the parent directory instead
						 * of just the file. When PHP resolves __DIR__ inside a
						 * mounted file, it gets the parent path — which would be
						 * an empty MEMFS directory if only the file were mounted.
						 * Mounting the parent directory ensures sibling files
						 * (e.g. wp-includes/version.php next to wp-load.php)
						 * are accessible.
						 *
						 * @TODO: Upward traversal beyond the parent directory
						 * (e.g. __DIR__ . '/../../') still lands in empty MEMFS
						 * scaffolding. We need to figure out how to mount enough
						 * of the host filesystem to support ../../ paths in the
						 * PHP files brought in through symlinks, without mounting
						 * the entire host root.
						 */
						const mountPath = sourceStat.isFile()
							? dirname(symlinkMountPath)
							: symlinkMountPath;
						const mountRoot = sourceStat.isFile()
							? path.dirname(absoluteSourcePath)
							: absoluteSourcePath;

						const mountNode =
							phpRuntime.FS.lookupPath(mountPath).node;

						/**
						 * If another PHP instance has already resolved a symlink
						 * to the same absolute path, a corresponding mount point
						 * will exist in the shared filesystem, but we do not know
						 * whether the target path has been mounted to this PHP's
						 * VFS. If the VFS node at the mount path has its own path
						 * as the mount point, we know there is a mount there.
						 */
						const isMounted =
							mountNode.mount.mountpoint === mountPath;

						if (!isMounted) {
							phpRuntime.FS.mount(
								phpRuntime.FS.filesystems.NODEFS,
								{ root: mountRoot },
								mountPath
							);
						}
					}
					return symlinkMountPath;
				};
			}

			/**
			 * Emscripten automatically detects the filesystem for a given path,
			 * and because the root path always uses the MEMFS filesystem, `statfs`
			 * will return the default hardcoded value for MEMFS instead of the
			 * actual disk space.
			 *
			 * To ensure `statfs` works in the Node version of PHP-WASM,
			 * we need to add `statfs` from NODEFS to the root FS.
			 * Otherwise, `statfs` is undefined in the root FS and the NODEFS
			 * implementation wouldn't be used for paths that exist in MEMFS.
			 *
			 * The only place `statfs` is used in PHP are the `disk_total_space`
			 * and `disk_free_space` functions.
			 * Both functions return the disk space for a given disk partition.
			 * If a subdirectory is passed, the function will return the disk space
			 * for its partition.
			 */
			phpRuntime.FS.root.node_ops = {
				...phpRuntime.FS.root.node_ops,
				statfs: phpRuntime.FS.filesystems.NODEFS.node_ops.statfs,
			};

			/**
			 * By default FS.root node value of `mount.opts.root` is `undefined`.
			 * As a result `FS.lookupPath` will return a node with a `undefined`
			 * `mount.opts.root` path when looking up the `/` path using `FS.lookupPath`.
			 *
			 * The `NODEFS.realPath` function works with `undefined` because it uses
			 * `path.join` to build the path and for the `[undefined]` it will
			 * return the `.` path.
			 *
			 * Because the `node.mount.opts.root` path is `undefined`,
			 * `fs.statfsSync` will throw an error when trying to get the
			 * disk space for an undefined path.
			 * For the `/` path to correctly resolve, we must set the
			 * `mount.opts.root` path to the current working directory.
			 *
			 * We chose the current working directory over `/` because
			 * NODERAWFS defines the root path as `.`.
			 * Emscripten reference to setting the root path in NODERAWFS:
			 * https://github.com/emscripten-core/emscripten/pull/19400/files#diff-456b6256111c90ca5e6bdb583ab87108cd51cbbefc812c4785ea315c0728b3a8R11
			 */
			phpRuntime.FS.root.mount.opts.root = '.';
		},
	};

	if (isLegacy && requestedExtensions.length) {
		throw new Error(
			`Extensions (xdebug, intl, redis, memcached) are not ` +
				`available for legacy PHP ${phpVersion}.`
		);
	}

	if (!isLegacy) {
		const modernVersion = phpVersion as SupportedPHPVersion;
		emscriptenOptions = await withPHPExtensions(
			modernVersion,
			phpWasmAsyncMode,
			emscriptenOptions,
			requestedExtensions
		);
	}

	emscriptenOptions = await withNetworking(emscriptenOptions);

	const phpLoaderModule = await getPHPLoaderModule(phpVersion);

	const runtimeId = await loadPHPRuntime(phpLoaderModule, emscriptenOptions);
	return runtimeId;
}

/**
 * Checks whether a built-in extension has already been requested.
 *
 * This keeps deprecated `with*` flags backwards compatible without installing
 * the same built-in twice when callers also pass the newer `extensions` array.
 * External extension sources are ignored because their names are resolved later
 * from bytes, URLs, or manifests.
 */
function hasBuiltInExtension(
	extensions: PHPExtension[],
	name: string
): boolean {
	return extensions.some((extension) => {
		if (typeof extension === 'string') {
			return extension === name;
		}
		return !('source' in extension) && extension.name === name;
	});
}

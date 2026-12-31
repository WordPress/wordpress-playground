import { basename, isParentOf, joinPaths } from '@php-wasm/util';

const EACCES = 2;
const O_WRONLY = 1;
const O_RDWR = 2;
const O_CREAT = 64;
const O_TRUNC = 512;
const O_APPEND = 1024;
const WRITE_FLAGS = O_WRONLY | O_RDWR | O_CREAT | O_TRUNC | O_APPEND;

let hostChangeDepth = 0;

/**
 * Runs a filesystem change on behalf of the host, which may change the
 * PHP configuration. Only the synchronous part of the callback runs as
 * the host. JavaScript runs on one thread, so PHP code cannot run
 * during that part.
 */
export function asHost<T>(callback: () => T): T {
	hostChangeDepth++;
	try {
		return callback();
	} finally {
		hostChangeDepth--;
	}
}

/**
 * Prevents PHP code from changing the files PHP reads as configuration
 * when a runtime starts: php.ini and the `PHP_INI_SCAN_DIR` directories.
 * Runtime rotation starts a new runtime from these files, so a change
 * would let PHP code override settings such as `disable_functions`.
 *
 * PHP code reaches the filesystem only through these `FS` functions.
 * Each one refuses, with EACCES, a change to a configuration path or to
 * a path inside a configuration directory. Moving, deleting, or changing
 * the permissions of an ancestor is refused too: it would hide the
 * configuration from the next runtime. Creating an ancestor that exists
 * keeps its EEXIST error, which `FS.mkdirTree()` expects.
 */
export function protectPHPConfiguration(FS: any, configurationPaths: string[]) {
	const { open, rename, unlink, rmdir, mknod, symlink, doSetAttr } = FS;

	const isConfiguration = (path: string) =>
		configurationPaths.some((configurationPath) =>
			isParentOf(configurationPath, path)
		);
	const isConfigurationOrAncestor = (path: string) =>
		isConfiguration(path) ||
		configurationPaths.some((configurationPath) =>
			isParentOf(path, configurationPath)
		);

	const refuse = (
		isProtected: (path: string) => boolean,
		...paths: (string | null)[]
	) => {
		if (hostChangeDepth > 0) {
			return;
		}
		if (paths.some((path) => path !== null && isProtected(path))) {
			throw new FS.ErrnoError(EACCES);
		}
	};

	const entryPath = (path: string) => {
		try {
			const parent = FS.lookupPath(path, { parent: true }).node;
			return joinPaths(FS.getPath(parent), basename(path));
		} catch {
			return null;
		}
	};

	const targetPath = (path: string) => {
		try {
			return FS.getPath(FS.lookupPath(path, { follow: true }).node);
		} catch {
			return null;
		}
	};

	FS.open = (path: string, flags: string | number, ...rest: unknown[]) => {
		const opensForWriting =
			typeof flags === 'string'
				? flags !== 'r'
				: (flags & WRITE_FLAGS) !== 0;
		if (opensForWriting) {
			refuse(isConfiguration, entryPath(path), targetPath(path));
		}
		return open(path, flags, ...rest);
	};
	FS.rename = (oldPath: string, newPath: string) => {
		refuse(
			isConfigurationOrAncestor,
			entryPath(oldPath),
			entryPath(newPath)
		);
		return rename(oldPath, newPath);
	};
	FS.unlink = (path: string) => {
		refuse(isConfigurationOrAncestor, entryPath(path));
		return unlink(path);
	};
	FS.rmdir = (path: string) => {
		refuse(isConfigurationOrAncestor, entryPath(path));
		return rmdir(path);
	};
	FS.mknod = (path: string, ...rest: unknown[]) => {
		refuse(isConfiguration, entryPath(path));
		return mknod(path, ...rest);
	};
	FS.symlink = (target: string, linkPath: string) => {
		refuse(isConfiguration, entryPath(linkPath));
		return symlink(target, linkPath);
	};
	FS.doSetAttr = (stream: unknown, node: unknown, attributes: unknown) => {
		refuse(isConfigurationOrAncestor, FS.getPath(node));
		return doSetAttr(stream, node, attributes);
	};
}

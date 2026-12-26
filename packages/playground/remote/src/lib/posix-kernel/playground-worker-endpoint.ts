/**
 * Comlink worker endpoint for the `--experimental-posix-kernel`
 * browser mode. Parallel to `playground-worker-endpoint-blueprints.ts`,
 * but the engine behind every method is the kandelo
 * (nginx + php-fpm in a Web Worker) instead of the in-process
 * `PHPRequestHandler` + `@php-wasm/web` runtime.
 *
 * Intentionally **does not** extend `PlaygroundWorkerEndpoint` /
 * `PHPWorker`. Those base classes are wired to PHP-WASM constructs
 * (`PHPRequestHandler`, `PHP`, `proxyFileSystem`, mount plumbing) the
 * kernel does not use. We stand up a fresh class that implements only
 * the API surface `boot-playground-remote.ts` (kernel-mode) consumes:
 * `boot / requestStreamed / onDownloadProgress / onMessage /
 * addEventListener / removeEventListener / absoluteUrl`.
 *
 * `isReady` and `isConnected` are NOT methods on this class — they are
 * intercepted by `exposeAPI`'s internal proxy and resolve against
 * promises wired to the `setApiReady` / `setApiError` callbacks
 * returned from `exposeAPI`. `boot()` calls those callbacks once the
 * kernel is up so the iframe-side `await kernelWorkerApi.isReady()`
 * unblocks.
 *
 * `requestStreamed()` round-trips a `PHPRequest` through the kernel's
 * MessagePort bridge into nginx, then wraps the bridge's
 * `HttpResponse` back into a `StreamedPHPResponse` so the existing
 * `streamToPort()` machinery in
 * `boot-playground-remote.ts:requestStreamed` keeps working without
 * changes.
 *
 * `boot()` orchestrates the full chain:
 *
 *   1. Download WordPress + SQLite zips via {@link prepareWordPressZips}
 *      (the {@link EmscriptenDownloadMonitor} feeds
 *      `onDownloadProgress`).
 *   2. Build an in-memory VFS image with {@link buildVfsImage}.
 *   3. Fetch `kernel.wasm` (resolved through the `@kernel-wasm` alias).
 *   4. Boot the kernel via {@link bootKernelWordPress}.
 *   5. Drive `wp-admin/install.php` once if WordPress isn't installed
 *      yet (port of the CLI's `ensureWordPressInstalled`).
 */
import { EmscriptenDownloadMonitor } from '@php-wasm/progress';
import { exposeAPI } from '@php-wasm/web';
import type { SyncProgressCallback } from '@php-wasm/web';
import {
	PHPResponse,
	StreamedPHPResponse,
	type PHPRequest,
} from '@php-wasm/universal';
import { removeURLScope, setURLScope } from '@php-wasm/scopes';
import { logger } from '@php-wasm/logger';
import { basename, dirname, isParentOf, joinPaths } from '@php-wasm/util';
import type { MessageListener } from '@php-wasm/universal';
import { directoryHandleFromMountDevice } from '@wp-playground/storage';
import type { WordPressInstallMode } from '@wp-playground/wordpress';

import { bootKernelWordPress, type KernelBootResult } from './boot';
import {
	prepareWordPressZips,
	type PrepareWordPressZipsOptions,
} from './prepare-wordpress';
import {
	buildVfsImage,
	downloadServerBinaries,
	serverDaemons,
} from './vfs-builder';
import {
	KernelSpawnAdapter,
	S_IFDIR,
	S_IFMT,
	S_IFREG,
} from './kernel-spawn-adapter';
import { KernelLimitedPHPApi } from './php-api';
import { CookieJar } from './cookie-jar';
import type { BrowserKernel, HttpRequest, HttpResponse } from './host-bridge';
import type { MountDescriptor } from '../playground-worker-endpoint';
import {
	LatestMinifiedWordPressVersion,
	MinifiedWordPressVersions,
	MinifiedWordPressVersionsList,
} from '@wp-playground/wordpress-builds';

/* @ts-ignore */
import { corsProxyUrl as defaultCorsProxyUrl } from 'virtual:cors-proxy-url';
import kernelWasmUrl from '@kernel-wasm?url';
import coreutilsUrl from '@kernel-binary/programs/wasm32/coreutils.wasm?url';
import phpWasmUrl from '@kernel-binary/programs/wasm32/php/php.wasm?url';

import { wordPressSiteUrl } from '../config';

// Tell the iframe-side boot we're alive even before Comlink is wired.
// Mirrors the classic worker's first line — `boot-playground-remote.ts`
// blocks on this message in `spawnPHPWorkerThread`.
self.postMessage('worker-script-started');

const downloadMonitor = new EmscriptenDownloadMonitor();

const S_IFLNK = 0o120000;

/** Where `wp-config.php` in `vfs-builder.ts` points `DB_DIR` and `DB_FILE`. */
const WORDPRESS_DATABASE_PATH =
	'/var/www/html/wp-content/database/wordpress.db';

/**
 * Methods on `KernelLimitedPHPApi` that the endpoint forwards to over
 * Comlink. The list is derived once and used for both the pre-boot
 * stubs (which throw a clear error) and the post-boot rebinding (which
 * routes the call into the concrete `KernelLimitedPHPApi` instance).
 *
 * Mirrors the `LimitedPHPApi` type at
 * `packages/php-wasm/universal/src/lib/php-worker.ts`. If a method
 * gets added to that surface, it has to be added here too. The
 * `satisfies` guard only rejects names that `KernelLimitedPHPApi` does
 * not have; it does not catch an omitted method.
 */
const LIMITED_PHP_API_METHODS = [
	'mkdir',
	'mkdirTree',
	'readFileAsText',
	'readFileAsBuffer',
	'writeFile',
	'unlink',
	'mv',
	'cp',
	'rmdir',
	'listFiles',
	'isDir',
	'fileExists',
	'chdir',
	'defineConstant',
	'run',
	'runStream',
	'request',
] as const satisfies ReadonlyArray<keyof KernelLimitedPHPApi>;

type LimitedPHPApiMethod = (typeof LIMITED_PHP_API_METHODS)[number];

/**
 * Boot options accepted by the kernel-mode worker. We only consume a
 * subset of the classic `WorkerBootOptions` because the kernel-mode
 * handler doesn't take a PHP version or blueprints; it stands up a
 * default WordPress install.
 */
export interface KernelWorkerBootOptions {
	scope: string;
	/** Forwarded to {@link resolveWordPressRelease}. Default `'latest'`. */
	wpVersion?: string;
	/** Defaults to `LatestSqliteDriverVersion` in `prepareWordPressZips`. */
	sqliteDriverVersion?: 'trunk' | 'v2.1.16' | 'v3.0.0-rc.3-php52';
	/** Optional override for the build-time CORS proxy URL. */
	corsProxyUrl?: string;
	/**
	 * How to handle WordPress installation, mirroring the classic
	 * worker's `WorkerBootOptions.wordpressInstallMode` (see
	 * `../playground-worker-endpoint-blueprints.ts`). The website client
	 * resolves `preferredVersions.wp: false` to
	 * `'do-not-attempt-installing'` (PHP-only mode), which makes the
	 * kernel skip both the WordPress download/extraction and the
	 * post-boot install drive. Defaults to `'download-and-install'`.
	 */
	wordpressInstallMode?: WordPressInstallMode;
	/** @deprecated Use `wordpressInstallMode` instead. */
	shouldInstallWordPress?: boolean;
	/**
	 * Mirror of classic mode's `WorkerBootOptions.withNetworking` —
	 * forwarded by `playground.boot({...withNetworking})` from the
	 * iframe client. When `false`, php-fpm's pool config disables
	 * `allow_url_fopen` and disables `curl_exec` / `curl_multi_exec`
	 * (the same surface classic mode flips off via php.ini). The
	 * kernel worker's TLS-MITM backend always routes outbound traffic
	 * through the Vite CORS proxy in dev, so the only gate that
	 * actually blocks a request is `allow_url_fopen=0` inside PHP itself.
	 * Default `true`.
	 */
	withNetworking?: boolean;
	/**
	 * PHP extensions the blueprint opted into, forwarded verbatim by
	 * `playground.boot({ extensions })` from the iframe client (mapped
	 * from `features.intl` etc. in `blueprints-v1-handler.ts`). The kernel
	 * only honors `'intl'` today: when present, {@link buildVfsImage} stages
	 * `intl.so` and php-fpm loads it. Any other entry is currently ignored.
	 * Absent/empty → the default (intl-off) config, which lets the boot use
	 * the shared prebuilt snapshot.
	 */
	extensions?: string[];
	/**
	 * Mounts to apply during boot. Only `opfs-to-memfs` mounts are
	 * processed here; `memfs-to-opfs` mounts are initiated later by
	 * the host via {@link mountOpfs}.
	 */
	mounts?: Array<MountDescriptor>;
	/**
	 * URL of a pre-installed SQLite database captured from an earlier
	 * boot (the bytes of `wp-content/database/wordpress.db`). When set,
	 * the fetched bytes are seeded into the VFS image so the site boots
	 * already-installed and the post-boot install drive short-circuits.
	 * Test-only: the e2e suite pre-builds one snapshot in globalSetup and
	 * points every test at it so each boot skips the CPU-heavy installer.
	 */
	preinstalledDatabaseUrl?: string;
	/**
	 * URL of a fully prebuilt VFS image captured from an earlier boot (WP
	 * core + static assets + SQLite drop-in + configs + the seeded installed
	 * DB). A strict superset of {@link preinstalledDatabaseUrl}: when set and
	 * reachable, the fetched image is booted verbatim and the worker skips
	 * the zip download AND {@link buildVfsImage} entirely — dropping the
	 * ~27 s WP-core/static extraction + ~5 s serialization off every boot.
	 * Non-fatal: a missing/404 image falls back to the full build (which
	 * still honors `preinstalledDatabaseUrl`). Test-only, same lifecycle as
	 * the DB snapshot: globalSetup builds one image, every test boots it.
	 */
	prebuiltVfsImageUrl?: string;
}

/**
 * What {@link KernelPlaygroundWorkerEndpoint.captureVfsImage} needs to
 * rebuild the image with the freshly-installed DB seeded in. Stashed on
 * {@link boot}. It keeps the zip request, not the zip bytes, so the worker
 * does not hold the zips for its whole lifetime only for the e2e capture.
 * Absent when the worker booted from a prebuilt image (nothing to rebuild
 * from).
 */
interface VfsBuildInputs {
	/** Absent in PHP-only mode. */
	wordPressZips?: PrepareWordPressZipsOptions;
}

/**
 * Kernel-mode Comlink endpoint. Public surface matches what
 * `boot-playground-remote.ts` (kernel-mode) destructures from the
 * remote proxy. `isReady` / `isConnected` are intercepted by
 * `exposeAPI` and are NOT methods on this class — see the file
 * preamble for details.
 */
export class KernelPlaygroundWorkerEndpoint {
	/**
	 * Set during {@link boot} after `setURLScope(wordPressSiteUrl,
	 * scope)`. Read across the Comlink boundary by
	 * `boot-playground-remote.ts:setupPostMessageRelay` and
	 * `getOrigin(absoluteUrl)`.
	 */
	absoluteUrl: string = wordPressSiteUrl;
	/**
	 * Where the kernel-resident WordPress installation lives in the
	 * VFS. Read across the Comlink boundary by blueprint steps that
	 * derive paths from `playground.documentRoot` (e.g.
	 * `activate-plugin`, `install-asset`). Same value as the
	 * `VFS_DOCUMENT_ROOT` constant in `php-api.ts`.
	 */
	documentRoot = '/var/www/html';

	private booted = false;
	private kernel: KernelBootResult | undefined;
	private readonly downloadMonitor: EmscriptenDownloadMonitor;
	/**
	 * Cookie state shared between the SW-driven {@link requestStreamed}
	 * flow (iframe nav) and the blueprint-driven `playground.request(…)`
	 * flow (via {@link KernelLimitedPHPApi}). Necessary because
	 * Chrome's `Response` "response" headers guard silently drops
	 * `Set-Cookie` from synthetic SW responses, so we cannot delegate
	 * cookie persistence to the browser. See `cookie-jar.ts`.
	 */
	private readonly cookieJar = new CookieJar();
	/**
	 * Live {@link KernelLimitedPHPApi} bound after boot. Held as a field
	 * (in addition to the methods Comlink-bound onto `this` via
	 * {@link bindApiMethods}) so {@link mountOpfs} can drive its own VFS
	 * walk without going through the Comlink-exposed surface.
	 */
	private api: KernelLimitedPHPApi | undefined;
	/** Spawns the `mkdir -p` that {@link mountOpfs} needs on restore. */
	private adapter: KernelSpawnAdapter | undefined;
	/**
	 * OPFS journals by mountpoint. Each one mirrors the kernel's change
	 * notifications under the mountpoint into its OPFS directory.
	 * `unmountOpfs` drops the entry so a later mount with the same name
	 * succeeds.
	 */
	private readonly opfsMounts = new Map<string, OpfsJournal>();
	/**
	 * The {@link buildVfsImage} inputs captured on the full-build boot path,
	 * kept so {@link captureVfsImage} can rebuild the image with the
	 * freshly-installed DB seeded in. Undefined when the worker booted from a
	 * prebuilt image — there is nothing to rebuild in that case.
	 */
	private vfsBuildInputs: VfsBuildInputs | undefined;

	constructor(monitor: EmscriptenDownloadMonitor) {
		this.downloadMonitor = monitor;
		this.installPreBootApiStubs();
	}

	/**
	 * Boot the kernel. Calling twice is a programming error — the v1
	 * worker raises the same way (see
	 * `playground-worker-endpoint-blueprints.ts`). Resolves the
	 * `setApiReady` callback so `kernelWorkerApi.isReady()` unblocks
	 * on the iframe side.
	 */
	async boot(options: KernelWorkerBootOptions): Promise<void> {
		if (this.booted) {
			throw new Error('KernelPlaygroundWorkerEndpoint: already booted');
		}
		this.booted = true;
		try {
			await this.doBoot(options);
			setApiReady();
		} catch (e) {
			setApiError(e as Error);
			throw e;
		}
	}

	/**
	 * Read the installed SQLite database out of the running kernel so a
	 * caller can persist it and feed it back as
	 * {@link KernelWorkerBootOptions.preinstalledDatabaseUrl} on later boots.
	 * Must be called after boot has completed. Used by the e2e globalSetup.
	 */
	async captureInstalledDatabase(): Promise<Uint8Array> {
		if (!this.api) {
			throw new Error(
				'KernelPlaygroundWorkerEndpoint.captureInstalledDatabase: ' +
					'kernel is not booted.'
			);
		}
		return await this.api.readFileAsBuffer(WORDPRESS_DATABASE_PATH);
	}

	/**
	 * Rebuild the full VFS image with the currently-installed DB seeded in,
	 * so a caller can persist it and feed it back as
	 * {@link KernelWorkerBootOptions.prebuiltVfsImageUrl} on later boots
	 * (which then skip the zip download + {@link buildVfsImage} entirely).
	 * Downloads the boot zips again and rebuilds from them rather than
	 * re-serializing the live kernel VFS — the kernel exposes no
	 * image-export hook, and the WP files are byte-identical to boot; only
	 * the DB changed during install, and that is captured via
	 * {@link captureInstalledDatabase}.
	 *
	 * Must be called after a full-build boot (the e2e globalSetup's, which
	 * never carries a prebuilt image). Throws if the worker itself booted
	 * from a prebuilt image, since there is nothing to rebuild from.
	 */
	async captureVfsImage(): Promise<Uint8Array> {
		if (!this.api) {
			throw new Error(
				'KernelPlaygroundWorkerEndpoint.captureVfsImage: ' +
					'kernel is not booted.'
			);
		}
		if (!this.vfsBuildInputs) {
			throw new Error(
				'KernelPlaygroundWorkerEndpoint.captureVfsImage: booted from ' +
					'a prebuilt image; no build inputs to rebuild from.'
			);
		}
		const preinstalledDatabase = await this.captureInstalledDatabase();
		const { wordPressZips } = this.vfsBuildInputs;
		const zips =
			wordPressZips &&
			(await prepareWordPressZips({
				...wordPressZips,
				onStatus: (m) => logger.log(`[posix-kernel] ${m}`),
			}));
		// The shared snapshot must carry the DEFAULT runtime config so the
		// `doBoot` snapshot gate can serve it to any default-config test:
		// networking ON (curl enabled) and intl OFF. Install itself still
		// runs networking-off in globalSetup (WP shouldn't phone home); we
		// only flip the baked runtime config at capture time. Tests that
		// need networking-off or intl-on fall through to a cold build.
		return await buildVfsImage({
			...zips,
			withNetworking: true,
			withIntl: false,
			preinstalledDatabase,
			onStatus: (m) => logger.log(`[posix-kernel] ${m}`),
		});
	}

	/**
	 * Forward a `PHPRequest` to the kernel-resident nginx and wrap the
	 * bridge's buffered `HttpResponse` as a streaming PHP response.
	 *
	 * Scope stripping: the service worker rewrites every URL to
	 * `/scope:<id>/…`; kernel-mode nginx doesn't know about scopes, so
	 * we strip the prefix at the bridge boundary before forwarding.
	 */
	async requestStreamed(request: PHPRequest): Promise<StreamedPHPResponse> {
		if (!this.kernel) {
			throw new Error(
				'KernelPlaygroundWorkerEndpoint.requestStreamed: kernel is not booted.'
			);
		}
		// Iframe navs bypass KernelLimitedPHPApi.request, so unawaited
		// defineConstant writes (the `login` step) can still be mid-flight
		// when the auto-login mu-plugin reads the store.
		await this.api?.flushPendingDefines();

		// Two URL transforms before the request hits the bridge:
		//   1. Strip the scope (`/scope:xxx/…`) so kernel-resident
		//      nginx, which knows nothing about scopes, sees the
		//      naked path.
		//   2. Reduce to **origin-form** (path + query + fragment),
		//      because `buildRawHttpRequest` in
		//      `kandelo/host/src/networking/in-kernel-http.ts` writes
		//      the URL verbatim onto the request line:
		//      `GET <url> HTTP/1.1`.
		const unscopedUrl = removeURLScope(
			new URL(request.url, this.absoluteUrl)
		);
		const originForm = `${unscopedUrl.pathname}${unscopedUrl.search}${unscopedUrl.hash}`;

		// Tell WP what URL it's actually being served at. `absoluteUrl`
		// is the scoped origin (`http://127.0.0.1:5400/scope:xxx`); the
		// wp-config template reads this header into `WP_HOME` and
		// `WP_SITEURL` so every absolute link/asset WP renders points
		// back through the service-worker scope. Without it, WP_HOME
		// falls back to `http://${HTTP_HOST}/app`, and the iframe loads
		// HTML whose <link>/<script> URLs point at a port nothing is
		// listening on — Chrome reports "127.0.0.1 refused to
		// connect."
		const headers = flattenHeaders(request.headers);
		headers['x-playground-absolute-url'] = this.absoluteUrl.replace(
			/\/+$/,
			''
		);

		// Inject the jar's current state as the `Cookie:` header. The
		// browser never sees the kernel's `Set-Cookie` (synthetic
		// responses from a SW drop it), so the jar is the only place
		// session cookies are tracked between iframe nav requests.
		const cookieHeader = this.cookieJar.serialize();
		if (cookieHeader && !('cookie' in headers)) {
			headers['cookie'] = cookieHeader;
		}

		const bridgeRequest: HttpRequest = {
			method: request.method ?? 'GET',
			url: originForm,
			headers,
			body: encodeRequestBody(request.body),
		};

		const bridgeResponse: HttpResponse =
			await this.kernel.sendRequest(bridgeRequest);

		// Ingest any `Set-Cookie` PHP emitted into the jar, then drop
		// `set-cookie` from the response we hand the SW. Chrome's
		// response-guard would discard it anyway; stripping it here
		// makes the data flow honest and avoids any code path that
		// might inadvertently try to use the (lost) header.
		this.cookieJar.ingestAll(
			bridgeResponse.headers['set-cookie'] ??
				bridgeResponse.headers['Set-Cookie']
		);
		delete bridgeResponse.headers['set-cookie'];
		delete bridgeResponse.headers['Set-Cookie'];

		// The kernel-mode parent document (`remote.html` served by Vite
		// at port 5400) is configured with
		// `Cross-Origin-Embedder-Policy: require-corp` (see
		// `packages/playground/remote/vite.posix-kernel.config.ts`)
		// to make the kernel worker's `SharedArrayBuffer` allocation
		// legal. The COEP spec requires every embedded iframe response
		// to also carry COEP — otherwise Chrome refuses to render the
		// frame and surfaces it as "127.0.0.1 refused to connect"
		// without any explicit network error. WordPress only emits COEP
		// on wp-admin pages (via `wp_set_up_cross_origin_isolation`),
		// not on the front end, so the kernel bridge has to inject it.
		// The service worker's `applyCrossOriginIsolationHeaders`
		// replaces COEP with `Document-Isolation-Policy` unless the
		// response already carries DIP, so the bridge sends DIP too to
		// keep COEP on the frame. CORP `same-origin` is added so
		// sub-resources from this scope can be embedded into the
		// COEP'd document without triggering the no-CORP failure
		// (everything is same-origin in the dev server, but the
		// header is required by spec regardless).
		if (!('cross-origin-embedder-policy' in bridgeResponse.headers)) {
			bridgeResponse.headers['cross-origin-embedder-policy'] =
				'require-corp';
		}
		if (!('document-isolation-policy' in bridgeResponse.headers)) {
			bridgeResponse.headers['document-isolation-policy'] =
				'isolate-and-require-corp';
		}
		if (!('cross-origin-opener-policy' in bridgeResponse.headers)) {
			bridgeResponse.headers['cross-origin-opener-policy'] =
				'same-origin';
		}
		if (!('cross-origin-resource-policy' in bridgeResponse.headers)) {
			bridgeResponse.headers['cross-origin-resource-policy'] =
				'same-origin';
		}

		const phpResponse = new PHPResponse(
			bridgeResponse.status,
			arrayifyHeaders(bridgeResponse.headers),
			bridgeResponse.body
		);
		return StreamedPHPResponse.fromPHPResponse(phpResponse);
	}

	/**
	 * Pipe `EmscriptenDownloadMonitor` 'progress' events into the
	 * Comlink-proxied callback. Matches the base `PHPWorker.
	 * onDownloadProgress` shape used by the classic boot path so the
	 * website-side handler is unchanged.
	 */
	async onDownloadProgress(
		callback: (progress: CustomEvent<ProgressEvent>) => void
	): Promise<void> {
		this.downloadMonitor.addEventListener('progress', callback as any);
	}

	/**
	 * No-op. The classic worker uses this to deliver
	 * blueprint messages back to the host; we wire the hook now so the
	 * iframe-side boot can call it unconditionally without crashing.
	 * Returns an unsubscribe function to match the classic shape (see
	 * `PlaygroundWorkerEndpoint.onBlueprintMessage`).
	 */
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	async onMessage(_callback: MessageListener): Promise<() => Promise<void>> {
		return async () => {
			/* no-op unsubscribe */
		};
	}

	/**
	 * Match the classic worker's event-subscription shape so the
	 * website's hookups don't blow up. Kernel mode emits no events
	 * yet — future work will route stdout/stderr / FS events through
	 * here.
	 */
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	async addEventListener(_event: string, _listener: any): Promise<void> {
		/* no-op */
	}

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	async removeEventListener(_event: string, _listener: any): Promise<void> {
		/* no-op */
	}

	/**
	 * Mirror the kernel VFS subtree at `options.mountpoint` into the OPFS
	 * directory `options.device`, like the classic worker's
	 * `createDirectoryHandleMountHandler`. `memfs-to-opfs` starts the
	 * journal, then copies VFS → OPFS (save); `opfs-to-memfs` overlays
	 * OPFS → VFS (restore), then starts the journal. The journal writes
	 * each changed path to OPFS after the initial sync.
	 */
	async mountOpfs(
		options: MountDescriptor,
		onProgress?: SyncProgressCallback
	): Promise<void> {
		if (!this.api) {
			throw new Error(
				'KernelPlaygroundWorkerEndpoint.mountOpfs: called before ' +
					'kernel boot completed. Await `isReady()` first.'
			);
		}
		if (this.opfsMounts.has(options.mountpoint)) {
			throw new Error(
				`OPFS mount already exists at "${options.mountpoint}".`
			);
		}

		const opfsRoot = await directoryHandleFromMountDevice(options.device);
		const vfsRoot = this.api.toVfs(options.mountpoint);
		const kernel = this.kernel!.kernel;
		if (options.initialSyncDirection === 'memfs-to-opfs') {
			const journal = journalVfsChangesToOpfs(kernel, vfsRoot, opfsRoot);
			try {
				await copyVfsToOpfs(kernel, vfsRoot, opfsRoot, onProgress);
			} catch (error) {
				journal.discard();
				throw error;
			}
			void journal.flush().catch((error) => {
				logger.error('OPFS flush failed after initial sync', {
					error,
					vfsRoot,
				});
			});
			this.opfsMounts.set(options.mountpoint, journal);
			return;
		}
		if (options.initialSyncDirection !== 'opfs-to-memfs') {
			throw new Error(
				`KernelPlaygroundWorkerEndpoint.mountOpfs: unsupported ` +
					`initialSyncDirection '${options.initialSyncDirection}'.`
			);
		}
		await loadOpfsIntoVfs(
			kernel,
			this.adapter!,
			vfsRoot,
			opfsRoot,
			onProgress
		);
		const journal = journalVfsChangesToOpfs(kernel, vfsRoot, opfsRoot);
		await journal.flush();
		this.opfsMounts.set(options.mountpoint, journal);
	}

	/**
	 * Write every change the journal has received to OPFS, without
	 * stopping the journal.
	 */
	async flushOpfs(mountpoint: string): Promise<void> {
		const journal = this.opfsMounts.get(mountpoint);
		if (!journal) {
			throw new Error(`No OPFS mount found at "${mountpoint}".`);
		}
		await journal.flush();
	}

	/**
	 * Write the remaining changes to OPFS, then stop the journal. The
	 * OPFS directory is left alone, so the saved site survives unmount.
	 */
	async unmountOpfs(mountpoint: string): Promise<void> {
		const journal = this.opfsMounts.get(mountpoint);
		if (!journal) {
			throw new Error(`No OPFS mount found at "${mountpoint}".`);
		}
		await journal.flush();
		journal.discard();
		this.opfsMounts.delete(mountpoint);
	}

	/**
	 * Report whether an OPFS snapshot is currently mounted at `mountpoint`.
	 * The website's save flow calls this before saving a site to decide
	 * whether it must unmount an existing autosave mount first (see
	 * `persist-temporary-site.ts`). Mirrors the classic worker's
	 * `hasOpfsMount`; without it the Comlink method lookup resolves to
	 * `undefined` and the save fails with the generic "Cannot read
	 * properties of undefined (reading 'apply')".
	 */
	async hasOpfsMount(mountpoint: string): Promise<boolean> {
		return this.opfsMounts.has(mountpoint);
	}

	async getMinifiedWordPressVersions() {
		return {
			all: MinifiedWordPressVersions,
			latest: LatestMinifiedWordPressVersion,
		};
	}

	/**
	 * No-op stub for `BlueprintsV1Handler`'s prefetch step
	 * (`packages/playground/client/src/blueprints-v1-handler.ts`).
	 * It calls `playground.prefetchUpdateChecks()` unconditionally once
	 * WordPress is installed, which in the classic path warms a few
	 * update-checks endpoints. The kernel-mode handler doesn't model
	 * this, but the method has to *exist* on the Comlink endpoint so
	 * the v1 handler doesn't blow up with "Cannot read 'apply' of
	 * undefined" in `comlink-sync.ts`.
	 *
	 * Deliberately NOT a `LimitedPHPApi` method, so this stays off
	 * `LIMITED_PHP_API_METHODS` — it's a `PlaygroundClient` concept.
	 */
	async prefetchUpdateChecks(): Promise<void> {
		/* no-op */
	}

	/**
	 * Convert a server-relative path (`/wp-admin/`) into the absolute,
	 * scoped URL the iframe should load (`http://host:5400/scope:xx/
	 * wp-admin/`). The classic worker inherits this from
	 * `PHPRequestHandler.pathToInternalUrl`
	 * (`packages/php-wasm/universal/src/lib/php-request-handler.ts`);
	 * kernel mode has no `PHPRequestHandler`, so we re-implement
	 * the same one-liner against `this.absoluteUrl`.
	 *
	 * Required by `goTo` in `posix-kernel/boot-playground-remote.ts`
	 * and by the V1 blueprint runner's landing-page redirect in
	 * `packages/playground/blueprints/src/lib/v1/compile.ts`. The
	 * V1 runner wraps the call in a try/catch that **swallows** the
	 * throw — without this method the iframe silently never
	 * navigates and stays blank.
	 */
	async pathToInternalUrl(path: string): Promise<string> {
		const normalized = path.startsWith('/') ? path : `/${path}`;
		// `this.absoluteUrl` already carries any scope segment from
		// `setURLScope` in `doBoot`. Strip a trailing slash so we
		// don't double up on `/` when concatenating.
		const base = this.absoluteUrl.replace(/\/+$/, '');
		return `${base}${normalized}`;
	}

	/**
	 * Inverse of {@link pathToInternalUrl}: strip the scoped URL prefix
	 * and return the server-relative path so the website can update its
	 * URL bar / navigation listeners. Polled from
	 * `boot-playground-remote.ts:onNavigation` and `getCurrentURL`.
	 *
	 * Mirrors `PHPRequestHandler.internalUrlToPath`
	 * (`packages/php-wasm/universal/src/lib/php-request-handler.ts`).
	 */
	async internalUrlToPath(internalUrl: string): Promise<string> {
		const baseUrl = new URL(this.absoluteUrl);
		// Match the request-handler's normalization: strip trailing
		// slashes from the base pathname before checking prefix
		// containment (`php-request-handler.ts`).
		const basePath = baseUrl.pathname.replace(/\/+$/, '');
		const url = new URL(internalUrl, 'https://playground.internal');
		if (basePath && url.pathname.startsWith(basePath)) {
			url.pathname = url.pathname.slice(basePath.length);
		}
		return `${url.pathname}${url.search}${url.hash}`;
	}

	private async doBoot(options: KernelWorkerBootOptions): Promise<void> {
		this.absoluteUrl = setURLScope(
			wordPressSiteUrl,
			options.scope
		).toString();

		const corsProxyUrl = options.corsProxyUrl ?? defaultCorsProxyUrl;
		// Resolve the install mode the same way the classic worker does
		// (`../playground-worker-endpoint-blueprints.ts`), keeping the
		// deprecated `shouldInstallWordPress` boolean working. PHP-only
		// mode (`do-not-attempt-installing`) skips both the WordPress
		// download/extraction and the post-boot install drive.
		const wordpressInstallMode: WordPressInstallMode =
			options.wordpressInstallMode ??
			(options.shouldInstallWordPress === false
				? 'install-from-existing-files-if-needed'
				: 'download-and-install');
		// Only PHP-only mode skips both gates. Existing-files modes still
		// run the install drive, which short-circuits when WordPress is
		// already present (see the `mountOpfs` restore below).
		const bootWordPress =
			wordpressInstallMode !== 'do-not-attempt-installing';
		const installWordPress =
			wordpressInstallMode !== 'do-not-attempt-installing';

		// Resolve the requested WordPress version the same way the cold-build
		// path does: `'nightly'` aliases to `'trunk'`, and anything not in the
		// minified bundle (e.g. `'latest'`) falls back to the bundled
		// `LatestMinifiedWordPressVersion`. Computed here so the snapshot gate
		// below can compare against it and the cold-build path can reuse it.
		const requestedWpVersion =
			(options.wpVersion === 'nightly' ? 'trunk' : options.wpVersion) ??
			LatestMinifiedWordPressVersion;
		const wpVersionQuery = MinifiedWordPressVersionsList.includes(
			requestedWpVersion
		)
			? requestedWpVersion
			: LatestMinifiedWordPressVersion;

		// The shared snapshot bakes the DEFAULT runtime config (networking
		// ON, intl OFF) at `LatestMinifiedWordPressVersion` — it is captured
		// once with those settings and cannot be re-tailored post-mount (the
		// image already holds the php-fpm config, the side modules, and the
		// WordPress build). So a boot that wants
		// networking-off, intl-on, or a non-default WordPress version must skip
		// the snapshot and cold-build the image with its requested config.
		// intl is driven entirely by the blueprint's `extensions` array
		// (`features.intl` → `extensions: ['intl']` in the client handler);
		// no dedicated boot flag exists.
		const withIntl = (options.extensions ?? []).includes('intl');
		const wantsDefaultConfig =
			options.withNetworking !== false &&
			!withIntl &&
			wpVersionQuery === LatestMinifiedWordPressVersion;

		// Fast path: a fully prebuilt VFS image (e2e suite) lets us skip the
		// zip download AND `buildVfsImage` entirely. Non-fatal by design: the
		// globalSetup that produces the image does so on its own full-build
		// boot, so a missing/404 image must fall back to the full build, not
		// crash. Only meaningful when we're booting WordPress at all with the
		// default config the snapshot was baked with.
		let vfsImage: Uint8Array | undefined;
		let kernelWasm: ArrayBuffer | undefined;
		if (
			bootWordPress &&
			options.prebuiltVfsImageUrl &&
			wantsDefaultConfig
		) {
			logger.debug(
				'[posix-kernel] fetching prebuilt VFS image ' +
					`from ${options.prebuiltVfsImageUrl}`
			);
			try {
				const imageBuffer = await fetchArrayBuffer(
					options.prebuiltVfsImageUrl,
					'prebuilt VFS image'
				);
				vfsImage = new Uint8Array(imageBuffer);
				logger.debug(
					'[posix-kernel] using prebuilt VFS image ' +
						`(${vfsImage.byteLength} bytes); skipping zip ` +
						'download + VFS build'
				);
			} catch (e) {
				logger.debug(
					'[posix-kernel] no prebuilt VFS image available ' +
						`(${(e as Error).message}); falling back to full build`
				);
			}
		}

		if (!vfsImage) {
			const withNetworking = options.withNetworking !== false;
			let wpZipBytes: Uint8Array | undefined;
			let sqliteZipBytes: Uint8Array | undefined;
			let sqliteZipStripLeadingDir: string | undefined;
			let wpZipStripLeadingDir: string | undefined;
			let wpStaticZipBytes: Uint8Array | undefined;
			const wordPressZips: PrepareWordPressZipsOptions | undefined =
				bootWordPress
					? {
							wpVersionQuery,
							sqliteVersion: options.sqliteDriverVersion,
							corsProxyUrl,
						}
					: undefined;
			logger.debug(
				`[posix-kernel] downloading boot assets (scope=${options.scope})`
			);
			const [zips, serverBinaries, kernelWasmBuffer] = await Promise.all([
				wordPressZips
					? prepareWordPressZips({
							...wordPressZips,
							monitor: this.downloadMonitor,
							onStatus: (m) => logger.log(`[posix-kernel] ${m}`),
						})
					: undefined,
				downloadServerBinaries(withIntl),
				fetchArrayBuffer(kernelWasmUrl, 'kernel.wasm'),
			]);
			kernelWasm = kernelWasmBuffer;
			if (zips) {
				wpZipBytes = zips.wpZipBytes;
				sqliteZipBytes = zips.sqliteZipBytes;
				sqliteZipStripLeadingDir = zips.sqliteZipStripLeadingDir;
				wpZipStripLeadingDir = zips.wpZipStripLeadingDir;
				wpStaticZipBytes = zips.wpStaticZipBytes;
				logger.debug(
					`[posix-kernel] WordPress ${zips.wpVersion} downloaded`
				);
			} else {
				logger.debug(
					'[posix-kernel] PHP-only mode ' +
						'(wordpressInstallMode=do-not-attempt-installing); ' +
						'skipping WordPress download'
				);
			}

			// Fetch the pre-installed snapshot (e2e suite) so `buildVfsImage`
			// can seed it and skip the installer. Non-fatal by design: the
			// globalSetup that produces the fixture does so on its own first
			// boot, so a missing/404 fixture must fall back to the installer,
			// not crash.
			//
			// The DB snapshot is baked at `LatestMinifiedWordPressVersion`, and
			// its schema is version-specific. Seeding it into a cold-built image
			// for a DIFFERENT WordPress version (e.g. `?wp=6.3`) lands the older
			// core on a newer DB schema, so WordPress shows the "Database Update
			// Required" wall instead of the Dashboard. Gate the seed on a version
			// match so non-default versions run the fresh installer instead. (The
			// VFS-image gate above uses the stricter `wantsDefaultConfig`; the DB
			// seed only depends on the WordPress version, not on networking/intl,
			// so it can still be reused for those cold-builds at the latest
			// version.)
			let preinstalledDatabase: Uint8Array | undefined;
			if (
				bootWordPress &&
				wpVersionQuery === LatestMinifiedWordPressVersion &&
				options.preinstalledDatabaseUrl
			) {
				logger.debug(
					'[posix-kernel] fetching pre-installed database ' +
						`from ${options.preinstalledDatabaseUrl}`
				);
				try {
					const dbBuffer = await fetchArrayBuffer(
						options.preinstalledDatabaseUrl,
						'pre-installed database'
					);
					preinstalledDatabase = new Uint8Array(dbBuffer);
				} catch (e) {
					logger.debug(
						'[posix-kernel] no pre-installed database available ' +
							`(${(e as Error).message}); falling back to installer`
					);
				}
			}

			// Stash the build inputs so `captureVfsImage` (e2e globalSetup)
			// can re-serialize the image with the freshly-installed DB seeded
			// in — the snapshot every other test then boots from.
			this.vfsBuildInputs = { wordPressZips };

			logger.debug('[posix-kernel] building VFS image');
			vfsImage = await buildVfsImage({
				wpZipBytes,
				sqliteZipBytes,
				sqliteZipStripLeadingDir,
				wpZipStripLeadingDir,
				wpStaticZipBytes,
				withNetworking,
				withIntl,
				preinstalledDatabase,
				serverBinaries,
				onStatus: (m) => logger.log(`[posix-kernel] ${m}`),
			});
		}

		// `kernel.wasm` first: the kernel must run before anything spawns.
		// The cold build above already holds it; a prebuilt image boot
		// downloads it here. `coreutils.wasm` follows for the calls that
		// still spawn it. `php.wasm` downloads on the first `runPhpCli()`:
		// the default boot never runs the PHP CLI.
		kernelWasm ??= await fetchArrayBuffer(kernelWasmUrl, 'kernel.wasm');

		logger.debug('[posix-kernel] booting kernel');
		this.kernel = await bootKernelWordPress({
			kernelWasm,
			vfsImage,
			daemons: serverDaemons(withIntl),
			corsProxyUrl,
		});

		logger.debug('[posix-kernel] fetching coreutils.wasm');
		const coreutilsBytes = await fetchArrayBuffer(
			coreutilsUrl,
			'coreutils.wasm'
		);

		const adapter = new KernelSpawnAdapter({
			kernel: this.kernel.kernel,
			coreutilsBytes,
			loadPhpWasm: () => fetchArrayBuffer(phpWasmUrl, 'php.wasm'),
			setCapture: this.kernel.setCapture,
		});
		const api = new KernelLimitedPHPApi({
			absoluteUrl: this.absoluteUrl,
			adapter,
			sendRequest: this.kernel.sendRequest,
			cookieJar: this.cookieJar,
		});
		this.bindApiMethods(api);
		this.api = api;
		this.adapter = adapter;

		// Block until the kernel-resident nginx/php-fpm actually answer.
		await this.kernel.waitForServerReady();

		// Restore saved sites before the install probe so it sees a
		// fully-installed WordPress and short-circuits.
		for (const mount of options.mounts ?? []) {
			if (mount.initialSyncDirection === 'opfs-to-memfs') {
				await this.mountOpfs(mount);
			}
		}

		if (!installWordPress) {
			logger.debug(
				'[posix-kernel] skipping WordPress install drive ' +
					'(wordpressInstallMode=do-not-attempt-installing)'
			);
		} else if (await api.fileExists(WORDPRESS_DATABASE_PATH)) {
			// No request has reached WordPress yet, so only the image
			// builder or an OPFS restore can have written the database, and
			// both write the database of an installed site. The install
			// probe would render a full front page only to confirm that.
			logger.debug(
				'[posix-kernel] database present; skipping the install probe'
			);
		} else {
			logger.debug(
				'[posix-kernel] driving WordPress installer if needed'
			);
			const installed = await ensureWordPressInstalled(
				this.kernel.sendRequest,
				this.absoluteUrl
			);
			if (installed) {
				await defaultToPrettyPermalinks(api);
			}
		}
		logger.debug('[posix-kernel] boot complete');
	}

	/**
	 * Pre-boot placeholders for the {@link LIMITED_PHP_API_METHODS}
	 * surface. Without these, a consumer that calls (say)
	 * `playground.mkdir(p)` before awaiting `isReady()` hits Comlink's
	 * generic "Cannot read 'apply' of undefined" — a recurring
	 * diagnostic that costs time. Throwing a named error from the stub
	 * makes the misuse obvious.
	 *
	 * Overwritten by {@link bindApiMethods} once the kernel + api are
	 * up. Comlink resolves method names at message-receive time, so the
	 * iframe sees the new methods immediately.
	 */
	private installPreBootApiStubs(): void {
		for (const name of LIMITED_PHP_API_METHODS) {
			(this as Record<LimitedPHPApiMethod, unknown>)[name] =
				async (): Promise<never> => {
					throw new Error(
						`KernelPlaygroundWorkerEndpoint.${name}: called ` +
							'before boot completed. Await `isReady()` on the ' +
							'consumer side before invoking LimitedPHPApi methods.'
					);
				};
		}
	}

	/**
	 * Replace the pre-boot stubs with method references that delegate
	 * to the live {@link KernelLimitedPHPApi}. `bind(api)` is required
	 * because the api methods read instance state (`this.adapter`,
	 * `this.constants`, `this.cookieJar`) — without it, Comlink would
	 * invoke them with `this === endpoint` and they'd see `undefined`.
	 */
	private bindApiMethods(api: KernelLimitedPHPApi): void {
		for (const name of LIMITED_PHP_API_METHODS) {
			const method = api[name] as (...args: unknown[]) => unknown;
			(this as Record<LimitedPHPApiMethod, unknown>)[name] =
				method.bind(api);
		}
	}
}

interface OpfsJournal {
	flush(): Promise<void>;
	discard(): void;
}

/**
 * Collect the kernel's change notifications under `vfsRoot` and write
 * each changed path to OPFS. Changes coalesce by path, and the latest
 * VFS state is read when the path is written, so a burst of writes to
 * one file costs one OPFS write.
 *
 * The journal only collects until the first `flush()`, so an initial
 * copy cannot overwrite a newer write with an older read. After that,
 * each change flushes on its own.
 */
function journalVfsChangesToOpfs(
	kernel: BrowserKernel,
	vfsRoot: string,
	opfsRoot: FileSystemDirectoryHandle
): OpfsJournal {
	const pendingPaths = new Set<string>();
	let drained: Promise<void> | undefined;

	const unsubscribe = kernel.subscribeVfsChanges(
		vfsRoot,
		({ path }: { path: string }) => {
			pendingPaths.add(path);
			if (!drained) {
				return;
			}
			void flush().catch((error) => {
				logger.error('OPFS journal flush failed', { error, vfsRoot });
			});
		}
	);

	function flush(): Promise<void> {
		drained = (drained ?? Promise.resolve())
			.catch(() => undefined)
			.then(drainPendingPaths);
		return drained;
	}

	async function drainPendingPaths(): Promise<void> {
		while (pendingPaths.size > 0) {
			const paths = [...pendingPaths];
			pendingPaths.clear();
			for (const [index, path] of paths.entries()) {
				try {
					await syncVfsPathToOpfs(kernel, vfsRoot, opfsRoot, path);
				} catch (error) {
					for (const unsynced of paths.slice(index)) {
						pendingPaths.add(unsynced);
					}
					throw error;
				}
			}
		}
	}

	return { flush, discard: unsubscribe };
}

/**
 * Write the current VFS state of `path` to OPFS. A missing path is
 * deleted from OPFS. A directory, or the watched root itself, which the
 * kernel reports when its notification queue overflows, is copied
 * again as a whole.
 */
async function syncVfsPathToOpfs(
	kernel: BrowserKernel,
	vfsRoot: string,
	opfsRoot: FileSystemDirectoryHandle,
	path: string
): Promise<void> {
	if (!isParentOf(vfsRoot, path)) {
		return;
	}
	const opfsPath = pathPartsUnder(vfsRoot, path);
	const stat = await kernel.statVfsPath(path);
	if (!stat) {
		await deleteOpfsEntry(opfsRoot, opfsPath);
		return;
	}
	const type = stat.mode & S_IFMT;
	if (type === S_IFDIR) {
		await copyVfsToOpfs(
			kernel,
			path,
			await opfsDirectory(opfsRoot, opfsPath)
		);
		return;
	}
	if (type !== S_IFREG) {
		return;
	}
	const data = await kernel.readFileFromVfs(path);
	if (!data) {
		return;
	}
	await writeOpfsFile(
		await opfsDirectory(opfsRoot, opfsPath.slice(0, -1)),
		opfsPath[opfsPath.length - 1],
		data
	);
}

function pathPartsUnder(root: string, path: string): string[] {
	const parts: string[] = [];
	for (let current = path; current !== root; current = dirname(current)) {
		parts.unshift(basename(current));
	}
	return parts;
}

async function deleteOpfsEntry(
	opfsRoot: FileSystemDirectoryHandle,
	opfsPath: string[]
): Promise<void> {
	if (opfsPath.length === 0) {
		return;
	}
	let parent = opfsRoot;
	try {
		for (const name of opfsPath.slice(0, -1)) {
			parent = await parent.getDirectoryHandle(name);
		}
		await parent.removeEntry(opfsPath[opfsPath.length - 1], {
			recursive: true,
		});
	} catch (error) {
		if ((error as DOMException).name !== 'NotFoundError') {
			throw error;
		}
	}
}

async function opfsDirectory(
	opfsRoot: FileSystemDirectoryHandle,
	opfsPath: string[]
): Promise<FileSystemDirectoryHandle> {
	let dir = opfsRoot;
	for (const name of opfsPath) {
		dir = await dir.getDirectoryHandle(name, { create: true });
	}
	return dir;
}

/**
 * Copy the kernel VFS subtree rooted at `vfsRoot` into `opfsRoot`, like
 * `copyMemfsToOpfs` in `@php-wasm/web`: it creates the OPFS directories
 * first, then writes the files with a bounded number of writes in
 * flight and throttled progress.
 *
 * The walk reads through `BrowserKernel`'s VFS calls: it spawns no
 * process, so the first boot does not download or run the PHP CLI. It
 * keeps regular files and the files that symlinks point to, and does
 * not enter symlinked directories.
 */
async function copyVfsToOpfs(
	kernel: BrowserKernel,
	vfsRoot: string,
	opfsRoot: FileSystemDirectoryHandle,
	onProgress?: SyncProgressCallback
): Promise<void> {
	const files: Array<[FileSystemDirectoryHandle, string, string]> = [];
	await mirrorVfsDirectoryInOpfs(kernel, vfsRoot, opfsRoot, files);
	const total = files.length;

	let synced = 0;
	let lastProgressAt = 0;
	await onProgress?.({ files: synced, total });

	// Same bound as `copyMemfsToOpfs`, which keeps Safari below its limit
	// of open FileSyncAccessHandles.
	const maxConcurrentWrites = 100;
	const concurrentWrites = new Set<Promise<void>>();
	const failedWrites: Array<{ vfsPath: string; error: unknown }> = [];
	try {
		for (const [opfsDir, vfsPath, name] of files) {
			const data = await kernel.readFileFromVfs(vfsPath);
			if (!data) {
				continue;
			}
			const write: Promise<void> = writeOpfsFile(opfsDir, name, data)
				.then(
					() => {
						synced++;
						if (performance.now() - lastProgressAt < 100) {
							return;
						}
						lastProgressAt = performance.now();
						void onProgress?.({ files: synced, total });
					},
					(error) => {
						failedWrites.push({ vfsPath, error });
					}
				)
				.finally(() => {
					concurrentWrites.delete(write);
				});
			concurrentWrites.add(write);
			if (concurrentWrites.size >= maxConcurrentWrites) {
				await Promise.race(concurrentWrites);
			}
		}
	} finally {
		await Promise.allSettled(concurrentWrites);
	}

	if (failedWrites.length > 0) {
		const failedNames = failedWrites
			.map(({ vfsPath }) => vfsPath)
			.join(', ');
		throw new Error(
			`Failed to copy ${failedWrites.length} of ${total} ` +
				`file(s) to OPFS (${failedNames}). The save is incomplete.`,
			{ cause: failedWrites[0].error }
		);
	}
	await onProgress?.({ files: synced, total });
}

async function mirrorVfsDirectoryInOpfs(
	kernel: BrowserKernel,
	vfsDir: string,
	opfsDir: FileSystemDirectoryHandle,
	files: Array<[FileSystemDirectoryHandle, string, string]>
): Promise<void> {
	const entries = (await kernel.readDirFromVfs(vfsDir)) ?? [];
	for (const entry of entries) {
		const vfsPath = joinPaths(vfsDir, entry.name);
		const type = entry.mode & S_IFMT;
		if (type === S_IFDIR) {
			await mirrorVfsDirectoryInOpfs(
				kernel,
				vfsPath,
				await opfsDir.getDirectoryHandle(entry.name, { create: true }),
				files
			);
			continue;
		}
		const stat =
			type === S_IFLNK ? await kernel.statVfsPath(vfsPath) : entry;
		if (stat && (stat.mode & S_IFMT) === S_IFREG) {
			files.push([opfsDir, vfsPath, entry.name]);
		}
	}
}

/**
 * Reverse of {@link copyVfsToOpfs}: write every OPFS file into
 * `vfsRoot`. One `mkdir -p` spawn creates the directories, then the
 * files go through `BrowserKernel`'s VFS calls. An existing file keeps
 * its mode, so the SQLite database stays writable by the `nobody`
 * php-fpm workers.
 */
async function loadOpfsIntoVfs(
	kernel: BrowserKernel,
	adapter: KernelSpawnAdapter,
	vfsRoot: string,
	opfsRoot: FileSystemDirectoryHandle,
	onProgress?: SyncProgressCallback
): Promise<void> {
	const entries: Array<{ relPath: string; data: Uint8Array }> = [];
	await collectOpfsFiles(opfsRoot, [], entries);
	const total = entries.length;
	onProgress?.({ files: 0, total });

	if (total === 0) {
		return;
	}

	const files = entries.map(({ relPath, data }) => ({
		path: joinPaths(vfsRoot, relPath),
		data,
	}));
	await adapter.mkdir(...new Set(files.map(({ path }) => dirname(path))));

	let synced = 0;
	for (const { path, data } of files) {
		const existing = await kernel.statVfsPath(path);
		await kernel.writeFileToVfs(path, data, existing?.mode ?? 0o644);
		synced++;
		onProgress?.({ files: synced, total });
	}
}

async function collectOpfsFiles(
	dir: FileSystemDirectoryHandle,
	pathParts: string[],
	out: Array<{ relPath: string; data: Uint8Array }>
): Promise<void> {
	for await (const [name, handle] of dir.entries()) {
		const childPath = [...pathParts, name];
		if (handle.kind === 'directory') {
			await collectOpfsFiles(handle, childPath, out);
		} else {
			const file = await handle.getFile();
			const data = new Uint8Array(await file.arrayBuffer());
			out.push({ relPath: childPath.join('/'), data });
		}
	}
}

async function writeOpfsFile(
	dir: FileSystemDirectoryHandle,
	name: string,
	data: Uint8Array
): Promise<void> {
	const fileHandle = await dir.getFileHandle(name, { create: true });
	// Same fork as `directory-handle-mount.ts` — Chrome/Firefox get
	// `createWritable`, Safari (and other workers without it) fall back
	// to the synchronous access handle. The `await`s are no-ops on the
	// sync-access path but keep the call sites uniform.
	const opfsFile = fileHandle as unknown as {
		createWritable?: () => Promise<unknown>;
		createSyncAccessHandle?: () => Promise<unknown>;
	};
	const writer = (
		opfsFile.createWritable !== undefined
			? await opfsFile.createWritable()
			: await opfsFile.createSyncAccessHandle!()
	) as {
		truncate(size: number): unknown;
		write(buffer: Uint8Array): unknown;
		close(): unknown;
	};
	try {
		await writer.truncate(0);
		await writer.write(data);
	} finally {
		await writer.close();
	}
}

async function fetchArrayBuffer(
	url: string,
	label: string
): Promise<ArrayBuffer> {
	const response = await fetch(url);
	if (!response.ok) {
		throw new Error(
			`Failed to download ${label}: HTTP ${response.status} from ${url}`
		);
	}
	return response.arrayBuffer();
}

/**
 * Idempotent WordPress install probe. Ported from the CLI's
 * `ensureWordPressInstalled` (see
 * `packages/playground/cli/src/posix-kernel/prepare-wordpress.ts`) but
 * implemented against the kernel's MessagePort bridge instead of
 * `KernelLimitedPHPApi.request()`. The flow is identical:
 *
 *   1. GET `/`. If the response is a 302 to `install.php`, install.
 *   2. POST the install form to `/wp-admin/install.php?step=2`.
 *   3. Confirm the success marker appears in the response body.
 *
 * Returns `true` only when it installed WordPress, so callers can skip
 * install-time defaults on a site that already has its own settings.
 *
 * Implementing this here (rather than after `kernelWorkerApi.boot()`
 * returns on the iframe side) keeps WordPress install latency inside
 * the `boot()` promise the iframe is already awaiting.
 */
async function ensureWordPressInstalled(
	send: (req: HttpRequest) => Promise<HttpResponse>,
	absoluteUrl: string
): Promise<boolean> {
	// Same header `requestStreamed` injects on every browser-side
	// request. Passing it on the install POST means WordPress records
	// the scoped site URL in `wp_options.home` / `wp_options.siteurl`
	// during `wp_install()`, so DB values stay aligned with the WP_HOME
	// constant the wp-config template defines on subsequent requests.
	// Stripping the trailing slash matches the runtime contract — the
	// install POST and the wp-config branch must agree byte-for-byte.
	const scopedSiteUrl = absoluteUrl.replace(/\/+$/, '');
	const installHeaders = {
		'x-playground-absolute-url': scopedSiteUrl,
	};

	const probe = await send({
		method: 'GET',
		url: '/',
		headers: installHeaders,
		body: null,
	});
	const location =
		probe.headers['location'] ?? probe.headers['Location'] ?? '';
	const installRequired =
		probe.status === 302 && location.includes('install.php');
	if (!installRequired) {
		return false;
	}

	const formBody = new URLSearchParams({
		weblog_title: 'My WordPress Website',
		user_name: 'admin',
		admin_password: 'password',
		admin_password2: 'password',
		// `pw_weak=1` is required when the password fails WP's weak-
		// password heuristic — without it the installer re-renders the
		// form instead of installing.
		pw_weak: '1',
		admin_email: 'admin@example.com',
		blog_public: '1',
		Submit: 'Install WordPress',
	}).toString();

	const installResponse = await send({
		method: 'POST',
		url: '/wp-admin/install.php?step=2',
		headers: {
			...installHeaders,
			'content-type': 'application/x-www-form-urlencoded',
		},
		body: new TextEncoder().encode(formBody),
	});
	if (installResponse.status !== 200) {
		throw new Error(
			`WordPress install request failed: HTTP ${installResponse.status}`
		);
	}
	const html = new TextDecoder().decode(installResponse.body);
	if (
		!html.includes('Success') &&
		!html.includes('WordPress has been installed')
	) {
		throw new Error(
			`WordPress installer did not report success: ${html.slice(0, 1000)}`
		);
	}
	return true;
}

/**
 * Set `permalink_structure` to the date-based pretty pattern. Required
 * by `wp_redirect_xml_sitemap` (WP 6.7+) and any rewrite-rule-driven
 * URL (pretty posts, /feed/, archives).
 */
async function defaultToPrettyPermalinks(
	api: KernelLimitedPHPApi
): Promise<void> {
	try {
		const result = await api.run({
			code: `<?php
				ob_start();
				require '/var/www/html/wp-load.php';
				$nice = '/%year%/%monthnum%/%day%/%postname%/';
				update_option('permalink_structure', $nice);
				ob_end_clean();
				echo get_option('permalink_structure') === $nice ? '1' : '0';
			`,
		});
		if (result.text !== '1') {
			logger.warn(
				`[posix-kernel] Failed to default to pretty permalinks ` +
					`after WP install (stdout=${JSON.stringify(result.text)}, ` +
					`stderr=${JSON.stringify(result.errors)}).`
			);
		}
	} catch (error) {
		logger.warn(
			`[posix-kernel] Failed to default to pretty permalinks ` +
				`after WP install: ${String(error)}`
		);
	}
}

function flattenHeaders(
	headers: Record<string, string> | undefined
): Record<string, string> {
	if (!headers) {
		return {};
	}
	const flat: Record<string, string> = {};
	for (const [k, v] of Object.entries(headers)) {
		flat[k.toLowerCase()] = v;
	}
	return flat;
}

/**
 * The bridge speaks `Record<string,string>`; `PHPResponse` expects
 * `Record<string,string[]>` so values are uniformly indexable. Wrap
 * each header value in a single-element array.
 */
function arrayifyHeaders(
	headers: Record<string, string>
): Record<string, string[]> {
	const out: Record<string, string[]> = {};
	for (const [k, v] of Object.entries(headers)) {
		out[k.toLowerCase()] = [v];
	}
	return out;
}

/**
 * Coerce `PHPRequest.body` into the `Uint8Array | null` shape the
 * bridge expects. We accept the three forms the type defines:
 *
 *   - `undefined`  → no body
 *   - `string`     → UTF-8 encoded bytes
 *   - `Uint8Array` → passed through
 *
 * The `Record<string, string | Uint8Array | File>` form (multipart
 * upload from blueprints v1) is not supported, so we throw rather than
 * silently drop it.
 */
function encodeRequestBody(body: PHPRequest['body']): Uint8Array | null {
	if (body === undefined) {
		return null;
	}
	if (typeof body === 'string') {
		return new TextEncoder().encode(body);
	}
	if (body instanceof Uint8Array) {
		return body;
	}
	throw new Error(
		'KernelPlaygroundWorkerEndpoint.requestStreamed: multipart ' +
			'`body` objects are not supported in the kernel-mode worker yet.'
	);
}

/**
 * Sanity guard against the worker entrypoint being imported as a
 * module rather than spawned as a `?worker&url` URL. The classic v1
 * worker uses the same defensive check (see
 * `playground-worker-endpoint-blueprints.ts`).
 */
const workerGlobal = self as unknown as {
	__kernelPlaygroundWorkerEndpoint?: boolean;
};
if (workerGlobal.__kernelPlaygroundWorkerEndpoint) {
	throw new Error(
		'The kernel-mode Playground worker tried to expose its Comlink ' +
			'endpoint more than once in the same worker global. This means ' +
			'`playground-worker-endpoint.ts` was imported as a dependency. ' +
			'Worker entrypoints must only be spawned via `?worker&url`.'
	);
}
workerGlobal.__kernelPlaygroundWorkerEndpoint = true;

const endpoint = new KernelPlaygroundWorkerEndpoint(downloadMonitor);
const [setApiReady, setApiError] = exposeAPI(endpoint);

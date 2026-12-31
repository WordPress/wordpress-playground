/// <reference lib="WebWorker" />
/**
 * Playground's service worker. Here's a rundown of non-obvious things that
 * are happening in here:
 *
 * ## Playground must be upgraded as early as possible after a new release
 *
 * New service workers call .skipWaiting(), immediately claim all the clients
 * that were controlled by the previous service worker and clears the offline
 * cache. The claimed clients are not forcibly refreshed. They just continue
 * running under the new service worker.
 *
 * Why?
 *
 * Because Playground fetches new resources asynchronously and on demand. However,
 * deploying a new webapp version of the app destroys the resources referenced in
 * the previous webapp version. Therefore, we can't allow the previous version
 * to run when a new version becomes available.
 *
 * ## Separate app and WordPress origins
 *
 * The same worker bundle runs on both origins, which serve the same release
 * files. The configured app origin (or, outside WP Cloud, the module URL) identifies
 * the app; self.location.origin identifies the registration serving requests.
 * In a split-origin deployment, only the WordPress registration serves virtual
 * /scope:... pages. Scoped app navigations serve a trusted iframe wrapper; other
 * scoped app requests are rejected so user HTML cannot access app storage.
 *
 * PHP stays in an app-origin worker. The WordPress service worker sends HTTP
 * requests to a hidden iframe on its own origin, which forwards them to its
 * app-origin parent and PHP. Replies return through that iframe. A scope picks
 * the PHP instance; it is not authorization between pages sharing the WordPress
 * origin. The app can also still be embedded as a fresh document from WordPress.
 *
 * ## Caching strategy
 *
 * Playground uses caching heavily to achieve great loading speeds and provide
 * an offline mode.
 *
 * Caching is a complex beast. Playground deals with the following cache layers:
 *
 * * HTTP cache in the browser
 * * CacheStorage in the service worker
 * * Edge Cache on playground.wordpress.net
 *
 * ### HTTP cache in the browser
 *
 * On the app origin, this service worker skips the browser HTTP cache for asset downloads because
 * the HTTP cache caused a particularly nasty problem in Playground deployments.
 *
 * Installing a new service worker purged the CacheStorage and requested a new set of assets
 * from the network. However, some of these requests were served from the HTTP cache. As a
 * result, Playground would start loading a mix of old and new assets and quickly error out.
 * What made it worse is that this broken state was cached in CacheStorage, breaking Playground
 * for weeks until the cache was refreshed.
 *
 * See https://github.com/WordPress/wordpress-playground/pull/1822 for more details.
 *
 * ### CacheStorage in the service worker
 *
 * In the split-origin setup, the WordPress origin never uses CacheStorage for
 * platform assets: every WordPress page can replace those entries. Its bridge
 * HTML is generated below from trusted worker code. Release
 * files come from the server and the browser HTTP cache. The app
 * keeps its own origin-protected CacheStorage for PHP and WordPress downloads.
 *
 * Playground primarily relies on the **Cache first** strategy. This means assets are:
 *
 * 1. Loaded from the network without using any HTTP caching.
 * 2. Stored in the CacheStorage.
 * 3. Served from the CacheStorage on subsequent requests.
 *
 * While this strategy enables fast load times and an offline experience, it also
 * creates a substantial challenge.
 *
 * When a new Playground version is deployed, clients may load an old entry
 * document such as `remote.html` or `api.html`. That document contains
 * hardcoded references to assets that may no longer exist in the new build.
 *
 * To solve this problem, we use the **Network first** strategy for entry
 * documents. This introduces a small network overhead, but guarantees loading
 * the most recent document and all its referenced assets.
 *
 * Similarly, we use the **Network first** strategy for the `/` path. This is
 * useful in situations where the user didn't visit Playground in a while,
 * they have a stale version of the `/` route cached, and they open Playground.
 * If we loaded the cached version, they'd see the old Playground website on their
 * first visit and then the new Playground website only on their second visit.
 *
 * There's still a small window between loading an entry document and fetching
 * its assets when a new deployment would break the application.
 * This should be very rare, but when it happens we provide an error message asking
 * the user to reload the page.
 *
 * ### Edge Cache on playground.wordpress.net
 *
 * The remote server (playground.wordpress.net) has an Edge Cache that's populated with
 * all static assets on every webapp deployment. All the assets served by playground.wordpress.net
 * at any point in time come from the same build and are consistent with each other. The
 * deployment process is atomic-ish so the server should never expose a mix of old and new
 * assets.
 *
 * However, what if a new webapp version is deployed right when someone downloaded 10 out of
 * 27 static assets required to boot Playground?
 *
 * Right now, they'd end up in an undefined state and likely see an error. Then, on a page refresh,
 * they'd pick up a new service worker that would purge the stale assets and boot the new webapp
 * version.
 *
 * This is not a big problem for now, but it's also not the best user experience. This can be
 * eventually solved with push notifications. A new deployment would notify all the active
 * clients to upgrade and pick up the new assets.
 *
 * ## Related resources
 *
 * * PR that turned off HTTP caching: https://github.com/WordPress/wordpress-playground/pull/1822
 * * Exploring all the cache layers: https://github.com/WordPress/wordpress-playground/issues/1774
 * * Cache first strategy: https://web.dev/articles/offline-cookbook#cache-falling-back-to-network
 * * Service worker caching and HTTP caching: https://web.dev/articles/service-worker-caching-and-http-caching
 */

declare const self: ServiceWorkerGlobalScope;

import {
	runtimeStaticAssetsDirectory,
	wordPressStaticAssetOrigin,
} from './src/lib/wordpress-static-assets';
import {
	playgroundOrigin,
	wordPressSiteUrl,
	releaseBase,
	usesMultiReleaseDirectoryLayout,
} from './src/lib/config';
// @ts-ignore -- Provided by Vite.
import { buildVersion } from 'virtual:remote-config';
import {
	getWordPressBridgePath,
	isWordPressBridgePath,
} from './src/lib/wordpress-bridge-path';
// @ts-ignore -- Vite bundles the bridge for both its network and worker-generated HTML.
import wordpressBridgeScriptUrl from './src/lib/wordpress-bridge.ts?worker&url';

import {
	getURLScope,
	isURLScoped,
	removeURLScope,
	setURLScope,
} from '@php-wasm/scopes';
import { applyRewriteRules } from '@php-wasm/universal';
import {
	awaitReply,
	convertFetchEventToPHPRequest,
	cloneRequest,
	broadcastMessageExpectReply,
} from '@php-wasm/web-service-worker';
import { wordPressRewriteRules } from '@wp-playground/wordpress';
import { joinPaths } from '@php-wasm/util';
import { reportServiceWorkerMetrics } from '@php-wasm/logger';

import {
	cacheFirstFetch,
	fetchBlueprintsIndex,
	networkFirstFetch,
	cacheOfflineModeAssetsForCurrentRelease,
	isCurrentServiceWorkerActive,
	purgeEverythingFromPreviousRelease,
	shouldCacheUrl,
} from './src/lib/offline-mode-cache';
import {
	getRemoteAccessRelayMapping,
	getRemoteAccessRelayMappingFromUrl,
	handleRemoteAccessRelayMessage,
	handleRemoteAccessRelayProbe,
	handleRemoteAccessRelayRequest,
} from '@wp-playground/remote-access';

import { RELOAD_REQUIRED } from './src/lib/shared-runtime';
import {
	registerSharedRuntime,
	hasSharedRuntime,
	sendSharedRuntimeRequest,
} from './src/lib/shared-runtime-service-worker';

if (!(self as any).document) {
	// Workaround: vite translates import.meta.url
	// to document.currentScript which fails inside of
	// a service worker because document is undefined
	// @ts-ignore
	// eslint-disable-next-line no-global-assign
	self.document = {};
}

self.addEventListener('message', (event) => {
	handleRemoteAccessRelayMessage(event);
	registerSharedRuntime(event);
});

/**
 * Forces the browser to always use the latest service worker.
 *
 * Each service worker build contains a hardcoded `buildVersion` used to derive a cache key
 * for offline-mode-cache. As long as the previous service worker is used, it will
 * keep serving a stale version of Playground assets, e.g. `/index.html`, `php.wasm`, etc.
 *
 * This is problematic for two reasons:
 *
 * 1. Users won't receive critical bugfixes for up to 24 hours after they're released [1].
 * 2. Users will experience fatal crashes. Assets such as the WebAssembly PHP builds are
 *    loaded asynchronously using fetch() and import() functions. The specific URLs are
 *    hardcoded by the bundler at build time, e.g. the worker-thread.js file contains
 *    a call similar to `import("./assets/php_8_3-2286e20c.js")`. If the browser uses
 *    a stale version of the worker thread, it will try to import a JavaScript file
 *    that no longer exists.
 *
 * See also: https://github.com/WordPress/wordpress-playground/issues/105
 *
 * [1] https://web.dev/articles/service-worker-lifecycle#updates
 */
self.addEventListener('install', (event) => {
	event.waitUntil(self.skipWaiting());
});

/**
 * Ensures:
 *
 * * The very first Playground load is controlled by this service worker.
 * * Other browser tabs are upgraded to the latest service worker.
 *
 * ## Initial load
 *
 * This is necessary because service workers don't control any pages loaded
 * before they are activated. This includes the page that actually registers
 * the service worker. You need to reload it before
 * `navigator.serviceWorker.controller` is set and the fetch() requests are
 * intercepted here.
 *
 * However, the initial Playground load already downloads a few large assets,
 * like a 12MB wordpress-static.zip file. We need to cache them these requests.
 * Otherwise they'll be fetched again on the next page load.
 *
 * client.claim() only affects pages loaded before the initial servie worker
 * registration. It shouldn't have unwanted side effects in our case. All these
 * pages would get controlled eventually anyway.
 *
 * See:
 * * The service worker lifecycle https://web.dev/articles/service-worker-lifecycle
 * * Clients.claim() docs https://developer.mozilla.org/en-US/docs/Web/API/Clients/claim
 */
self.addEventListener('activate', function (event) {
	/**
	 * Take control of open pages without reloading them, then prepare asset caching.
	 *
	 * Only the app registration purges old platform caches. The WordPress
	 * registration must not use its origin's user-writable cache for platform
	 * assets. In split-origin mode the app fills its cache on demand instead of
	 * downloading the full offline manifest, including unused PHP and WordPress
	 * versions. Builds without a sandbox retain the existing offline prefetch.
	 */
	async function doActivate() {
		await self.clients.claim();

		if (shouldCacheUrl(new URL(location.href))) {
			await purgeEverythingFromPreviousRelease();
			// The split-origin preview shares this root cache on demand. Do not
			// prefetch unused runtimes, editors, or WordPress versions.
			if (wordPressSiteUrl === playgroundOrigin) {
				cacheOfflineModeAssetsForCurrentRelease(
					new URL(self.location.href).searchParams.get(
						'shared-worker'
					) === '1'
						? ['/personal-wp-version.json']
						: []
				);
			}
		}
	}
	event.waitUntil(doActivate());
});

function isResumeRangeRequest(request: Request): boolean {
	return /^bytes=[1-9]\d*-$/.test(request.headers.get('range') ?? '');
}

self.addEventListener('fetch', (event) => {
	if (!isCurrentServiceWorkerActive()) {
		return;
	}

	const url = new URL(event.request.url);
	// Handle scoped pages only on this registration's origin. The app worker
	// must not intercept sandbox URLs, and the PHP connection rejects their
	// app-origin aliases so WordPress cannot run with app storage access.
	if (isURLScoped(url) && url.origin !== self.location.origin) return;
	if (
		isURLScoped(url) &&
		self.location.origin === playgroundOrigin &&
		wordPressSiteUrl !== playgroundOrigin
	) {
		// App aliases serve only the trusted iframe wrapper, never WordPress HTML.
		return event.respondWith(
			event.request.method === 'GET' &&
				event.request.mode === 'navigate' &&
				event.request.destination === 'document'
				? networkFirstFetch(
						new Request(
							new URL('/wordpress-popup.html', playgroundOrigin)
						)
					)
				: Promise.resolve(new Response('Not found', { status: 404 }))
		);
	}

	// A static release's app names the bridge in its own release directory.
	const isOwnReleaseBridge =
		usesMultiReleaseDirectoryLayout &&
		url.pathname === joinPaths(releaseBase, 'wordpress-bridge.html');
	if (
		self.location.origin !== playgroundOrigin &&
		url.origin === self.location.origin &&
		(isWordPressBridgePath(url.pathname) || isOwnReleaseBridge)
	) {
		// PRE_RELEASE_BRIDGE_URL_COMPAT: builds without release directories use root
		// bridge aliases. Development and portable builds still use them too; see
		// the deployment removal checklist.
		// An installed worker can belong to a different release than the app.
		// Generate HTML only for our release path, our buildVersion alias, and the
		// unversioned compatibility alias. Otherwise our HTML would substitute our
		// script for the app's requested version. Other release paths fall through
		// to HTTP below; let other build-version aliases reach HTTP here too.
		if (
			!isOwnReleaseBridge &&
			url.pathname !== '/wordpress-bridge.html' &&
			url.pathname !== getWordPressBridgePath(buildVersion)
		)
			return;
		// WordPress can replace any CacheStorage entry on this origin. Generate
		// the bridge from trusted worker code, including when starting offline.
		// Its script comes from the server, never WordPress-writable cached bytes.
		// Static releases serve it on this host too, so no CORS is needed.
		const scriptUrl = new URL(
			wordpressBridgeScriptUrl,
			usesMultiReleaseDirectoryLayout
				? self.location.origin
				: playgroundOrigin
		);
		return event.respondWith(
			new Response(
				`<!doctype html><title>WordPress bridge</title><script type="module" src=${JSON.stringify(scriptUrl.href)}></script>`,
				{
					headers: {
						'Content-Type': 'text/html',
						'Cache-Control': 'no-store',
					},
				}
			)
		);
	}

	// Don't handle requests to the service worker script itself.
	if (url.pathname.startsWith(self.location.pathname)) {
		return;
	}

	// Let HTTP own other releases' app downloads. Replacing this worker while
	// its response is streaming aborts that download in WebKit. Downloads outside
	// the worker survive the update; this release keeps its normal offline cache.
	const isAppAssetFromAnotherRelease =
		(url.pathname.startsWith('/releases/') &&
			!url.pathname.startsWith(releaseBase)) ||
		// PRE_RELEASE_ASSETS_COMPAT: rollback can restore the root-only asset layout.
		// Managed builds put their own app assets under releaseBase instead.
		(usesMultiReleaseDirectoryLayout &&
			url.pathname.startsWith('/assets/'));
	if (
		self.location.origin === playgroundOrigin &&
		url.origin === playgroundOrigin &&
		isAppAssetFromAnotherRelease
	) {
		return;
	}

	// Release files are public platform code shared by both hosts, even when a
	// WordPress page requests them. Do not redirect them into its scope.
	if (
		self.location.origin !== playgroundOrigin &&
		url.origin === self.location.origin &&
		url.pathname.startsWith('/releases/')
	) {
		// Explicitly forward the request so Firefox keeps workers controlled.
		// An unhandled worker script can lose its controller, sending its scoped
		// resource fetches to the server instead of the running WordPress site.
		return event.respondWith(fetch(event.request));
	}

	// Vite's /@fs/ modules remain app assets when a scoped WordPress document
	// imports them during development. Sending them through WordPress turns the
	// module graph into scoped 404 responses.
	const sharedMode =
		new URL(self.location.href).searchParams.get('shared-worker') === '1';
	if (sharedMode && url.pathname.endsWith('/shared-playground-worker.js')) {
		// Refresh the stable entrypoint online while preserving offline startup.
		return event.respondWith(networkFirstFetch(event.request));
	}
	const isReservedUrl =
		(sharedMode && url.pathname.endsWith('/personal-wp-version.json')) ||
		url.pathname.startsWith('/plugin-proxy') ||
		url.pathname.startsWith('/client/index.js') ||
		url.pathname.startsWith('/relay/') ||
		url.pathname.startsWith('/@fs/');
	if (isReservedUrl) {
		return;
	}

	// Vite bundles
	// `packages/playground/remote/src/lib/capture-site-thumbnail.ts` as the renderer
	// and `modern-screenshot/worker` as its resource worker. Their requests originate
	// from a scoped WordPress document, so the generic referrer handling below would
	// redirect them into that site's virtual URL namespace, where WordPress returns
	// a 404. Fetch these marked app assets directly instead.
	const isSiteThumbnailModule =
		url.searchParams.has('playground-site-thumbnail-module') &&
		(url.pathname === '/src/lib/capture-site-thumbnail.ts' ||
			/^\/capture-site-thumbnail-[A-Za-z0-9_-]+\.js$/.test(url.pathname));
	const isSiteThumbnailWorker =
		event.request.destination === 'worker' &&
		url.searchParams.has('playground-site-thumbnail-worker');
	if (
		isSiteThumbnailWorker &&
		self.location.origin !== playgroundOrigin &&
		url.origin === self.location.origin &&
		url.pathname.startsWith('/assets/')
	) {
		// The same-origin worker loader must not come from a WordPress-writable cache either.
		const scriptUrl = new URL(url.pathname + url.search, playgroundOrigin);
		return event.respondWith(
			new Response(`importScripts(${JSON.stringify(scriptUrl.href)});`, {
				headers: {
					'Content-Type': 'text/javascript',
					'Cache-Control': 'no-store',
				},
			})
		);
	}
	if (isSiteThumbnailModule || isSiteThumbnailWorker) {
		return event.respondWith(
			shouldCacheUrl(url)
				? cacheFirstFetch(event.request)
				: fetch(event.request)
		);
	}

	if (isURLScoped(url)) {
		const scope = getURLScope(url)!;
		if (url.searchParams.has('remote-access-probe')) {
			return event.respondWith(
				handleRemoteAccessRelayProbe(
					scope,
					url.searchParams.get('remote-access-probe')
				)
			);
		}
		const remoteAccessRelayMapping =
			getRemoteAccessRelayMapping(scope) ||
			getRemoteAccessRelayMappingFromUrl(scope, url);
		if (remoteAccessRelayMapping) {
			return event.respondWith(
				handleRemoteAccessRelayRequest(
					event,
					remoteAccessRelayMapping
				).then(applyCrossOriginIsolationHeaders)
			);
		}
		return event.respondWith(
			handleScopedRequest(event, scope).then(
				applyCrossOriginIsolationHeaders
			)
		);
	}

	let referrerUrl;
	try {
		referrerUrl = new URL(event.request.referrer);
	} catch {
		// ignore
	}

	if (
		referrerUrl &&
		referrerUrl.origin === wordPressSiteUrl &&
		isURLScoped(referrerUrl)
	) {
		if (url.origin !== referrerUrl.origin) {
			// Cross-origin requests can be handled by the service worker when they
			// are initiated from a page in the service worker's scope.
			// If this request doesn't have the referrer scope's origin,
			// let's not intercept it or send it to the scope's WordPress.
			return;
		}

		const scope = getURLScope(referrerUrl)!;

		// Let's redirect to a scope URL so that no unscoped page is loaded
		// while navigating around a scoped WordPress. Otherwise, clicking an
		// unscoped link from an unscoped page will lose the scope entirely,
		// and the service worker won't be able to match the request with
		// the right WordPress instance.
		const scopedRedirectTarget = setURLScope(event.request.url, scope);
		return event.respondWith(Response.redirect(scopedRedirectTarget, 307));
	}

	// The directory listing needs an offline fallback, but arbitrary upstream
	// responses must never become executable documents on the Playground origin.
	if (
		self.location.origin === playgroundOrigin &&
		url.origin === playgroundOrigin
	) {
		if (url.pathname === '/blueprints-index.json') {
			return event.respondWith(fetchBlueprintsIndex());
		}
		// Do not replay old proxy responses from the asset cache either.
		if (url.pathname.startsWith('/proxy/')) {
			return event.respondWith(
				new Response('Not found', { status: 404 })
			);
		}
	}

	if (!shouldCacheUrl(new URL(event.request.url))) {
		/**
		 * It's safe to use the regular `fetch` function here.
		 *
		 * This request won't be cached in the offline mode cache
		 * and there's no risk of the two caches interfering with
		 * each other.
		 *
		 * See service-worker.ts for more details.
		 */
		return;
	}

	/**
	 * Always fetch fresh versions of `/remote.html`, `/api.html`, and `/` from
	 * the network.
	 *
	 * This is the secret sauce that enables seamless upgrades of the
	 * running Playground clients when a new version is deployed on
	 * the server.
	 *
	 * ## The problem with deployments
	 *
	 * Cached entry documents reference their own build's assets. Managed releases
	 * retain those files for 30 days after becoming inactive; older root-only
	 * deployments replaced them immediately. Replaying an old entry online can
	 * therefore reference expired files or keep running code we have since fixed.
	 *
	 * Instead, we fetch the most recent version of each entry document from
	 * the network.
	 * It references the static assets that are now available on the server and
	 * should work just fine.
	 *
	 * Relatedly, loading the `/` path using the network first strategy ensures
	 * that the user sees the latest version of the webapp even if they aleady
	 * have the previous version cached in CacheStorage.
	 *
	 * This very simple resolution took multiple iterations to get right. See
	 * https://github.com/WordPress/wordpress-playground/issues/1821 for more
	 * details.
	 */
	if (
		url.pathname === '/remote.html' ||
		url.pathname === '/api.html' ||
		url.pathname === '/' ||
		// Personal WP serves its app shell at reflected routes such as /my-apps/.
		// Cached HTML at those routes can otherwise boot an old build in a new tab.
		(sharedMode && event.request.mode === 'navigate')
	) {
		event.respondWith(networkFirstFetch(event.request));
		return;
	}

	// A resumed runtime download asks for `bytes=<offset>-` with a non-zero
	// offset. Pass it through untouched: cacheFirstFetch() would strip the
	// Range header (a Safari workaround for incidental ranges) and the 206
	// response must not be cached. Other Range requests keep the usual path.
	if (isResumeRangeRequest(event.request)) {
		event.respondWith(fetch(event.request));
		return;
	}

	// Use cache first strategy to serve regular static assets.
	return event.respondWith(cacheFirstFetch(event.request));
});

/**
 * Serve a scoped WordPress URL through PHP, with shared static files as a fallback.
 *
 * For /scope:site-a/wp-admin/edit.php, ask the running PHP instance for site-a to
 * handle the HTTP request. Dedicated runtimes receive it through window messages;
 * in split-origin mode the hidden WordPress iframe carries those messages across
 * to remote.html. If this service worker has a registered shared runtime, use its
 * direct connection instead. The caller also redirects unscoped same-origin URLs
 * from a scoped referrer (for example, a block-editor iframe) into this path.
 *
 * Only a 404 marked x-backfill-from: remote-host permits a public asset fetch.
 * For a minified build's omitted CSS file, remove /scope:site-a/, apply WordPress
 * rewrites, and fetch from the runtime's release-qualified static directory on
 * this origin. Legacy unprefixed aliases use the app origin. Do not turn arbitrary
 * PHP 404s into network requests. Use the browser HTTP cache for these public files,
 * not WordPress-writable CacheStorage.
 *
 * Wrap asset bodies and headers in a new Response without buffering. This also
 * permits a navigation or same-origin fetch to consume a legacy cross-origin asset.
 */
async function handleScopedRequest(event: FetchEvent, scope: string) {
	const fullUrl = new URL(event.request.url);
	const unscopedUrl = removeURLScope(fullUrl);
	if (fullUrl.pathname.endsWith('/wp-includes/empty.html')) {
		return emptyHtml(
			fullUrl.searchParams.get('cross-origin-isolated') === '1'
		);
	}

	const workerResponse = await convertFetchEventToPHPRequest(
		event,
		(await hasSharedRuntime(scope))
			? (message, scope) =>
					sendSharedRuntimeRequest(message, scope, event)
			: undefined
	);
	if (
		workerResponse.headers.has('x-playground-reload-required') &&
		event.clientId
	) {
		const client = await self.clients.get(event.clientId);
		client?.postMessage({
			type: RELOAD_REQUIRED,
			ready:
				workerResponse.headers.get('x-playground-runtime-closed') ===
				'1',
		});
	}

	if (
		workerResponse.status === 404 &&
		workerResponse.headers.get('x-backfill-from') === 'remote-host'
	) {
		const details = await getScopedWpDetails(scope!, event);
		if (details instanceof Response) {
			if (
				details.headers.has('x-playground-reload-required') &&
				event.clientId
			) {
				const client = await self.clients.get(event.clientId);
				client?.postMessage({
					type: RELOAD_REQUIRED,
					ready:
						details.headers.get('x-playground-runtime-closed') ===
						'1',
				});
			}
			return details;
		}
		const { staticAssetsDirectory } = details;
		if (!staticAssetsDirectory) {
			const plain404Response = workerResponse.clone();
			plain404Response.headers.delete('x-backfill-from');
			return plain404Response;
		}

		// If we get a 404 for a static file, try to fetch it from
		// the runtime’s static assets directory.
		const requestedUrl = new URL(event.request.url);
		const resolvedUrl = removeURLScope(requestedUrl);
		resolvedUrl.pathname = applyRewriteRules(
			resolvedUrl.pathname,
			wordPressRewriteRules
		);
		if (
			// Vite dev server requests
			!resolvedUrl.pathname.startsWith('/@fs') &&
			!resolvedUrl.pathname.startsWith('/assets')
		) {
			resolvedUrl.pathname = joinPaths(
				'/',
				staticAssetsDirectory,
				resolvedUrl.pathname
			);
		}
		// Release-qualified directories belong to the runtime's retained release.
		// PRE_RELEASE_ASSETS_COMPAT: older tabs omit a release directory and still
		// fetch /wp-<version> from the app host. Portable builds use that layout too.
		const assetOrigin = wordPressStaticAssetOrigin(
			staticAssetsDirectory,
			self.location.origin,
			playgroundOrigin
		);
		const crossOrigin = assetOrigin !== self.location.origin;
		const assetUrl = new URL(
			resolvedUrl.pathname + resolvedUrl.search,
			assetOrigin
		);
		const request = await cloneRequest(event.request, {
			url: assetUrl,
			// Unprefixed app-host assets require CORS when this is the WordPress worker.
			...(crossOrigin && { mode: 'cors' }),
			// Omit credentials to avoid causing cache aborts due to presence of
			// cookies
			credentials: 'omit',
		});

		/**
		 * Intentionally use fetch() over fetchFresh().
		 *
		 * At this point we know this request very likely came from WordPress
		 * and is looking for a WordPress-related static asset. WordPress
		 * has its own caching strategies in place. We're going to pass this
		 * request to the remote server as it is and let WordPress manage its
		 * own HTTP caching.
		 */
		const response = await fetch(request).catch((e) => {
			if (e?.name === 'TypeError') {
				// This could be an ERR_HTTP2_PROTOCOL_ERROR that sometimes
				// happen on playground.wordpress.net. Let's add a randomized
				// delay and retry once
				return new Promise((resolve) => {
					setTimeout(
						() => resolve(fetch(request)),
						Math.random() * 1500
					);
				}) as Promise<Response>;
			}

			// Otherwise let's just re-throw the error
			throw e;
		});
		if (
			crossOrigin &&
			(event.request.mode === 'navigate' ||
				event.request.mode === 'same-origin')
		) {
			// Navigation and same-origin requests cannot accept a CORS response.
			// Rebuild the response without buffering its streamed body.
			return new Response(response.body, response);
		}
		return response;
	}

	// Path the block-editor.js file to ensure the site editor's iframe
	// inherits the service worker.
	// @see controlledIframe below for more details.
	if (
		// WordPress Core version of block-editor.js
		unscopedUrl.pathname.endsWith('/block-editor.js') ||
		unscopedUrl.pathname.endsWith('/block-editor.min.js') ||
		// Gutenberg version of block-editor.js
		unscopedUrl.pathname.endsWith('/block-editor/index.js') ||
		unscopedUrl.pathname.endsWith('/block-editor/index.min.js')
	) {
		const script = await workerResponse.text();
		const newScript = `${controlledIframe} ${script.replace(
			// Rolldown uses backticks for the tag name; older builds use quotes.
			/\(\s*(["'`])iframe\1,/,
			'(__playground_ControlledIframe,'
		)}`;
		return new Response(newScript, {
			status: workerResponse.status,
			statusText: workerResponse.statusText,
			headers: workerResponse.headers,
		});
	}

	return workerResponse;
}

reportServiceWorkerMetrics(self);

/**
 * Keeps the block editor's iframes controlled by the service worker.
 *
 * The block editor renders its canvas and previews in iframes with srcDoc
 * (WordPress <= 6.2) or blob: URL (WordPress 6.3+) documents. Browsers don't
 * always route requests from such documents through the parent's service
 * worker, so their CSS, JS, fonts, and images would fail to load:
 *
 * * Chromium doesn't for blob: documents, or for srcdoc before Chrome 135.
 * * Firefox doesn't for srcdoc, blob:, or about:blank documents inside a
 *   sandboxed iframe, like Playground's WordPress iframe:
 *   https://bugzilla.mozilla.org/show_bug.cgi?id=1279406
 *
 * The wrapper below loads /wp-includes/empty.html instead, which renders the
 * blob's content itself. Unlike those documents, a document loaded from a real
 * URL is controlled by the service worker in every browser.
 *
 * See https://github.com/WordPress/wordpress-playground/issues/42 for more details.
 *
 * ## Why does this code live in the service worker?
 *
 * There's many ways to install the Gutenberg plugin:
 *
 * * Install plugin step
 * * Import a site
 * * Install Gutenberg from the plugin directory
 * * Upload a Gutenberg zip
 *
 * It's too difficult to patch Gutenberg in all these cases, so we
 * blanket-patch all the scripts requested over the network whose names seem to
 * indicate they're related to the Gutenberg plugin.
 */
const controlledIframe = `
window.__playground_ControlledIframe = window.wp.element.forwardRef(function (props, ref) {
	const source = window.wp.element.useMemo(function () {
		// The editor can only access the preview's DOM when both use the same
		// isolation. The URL tells empty.html whether the editor is isolated, so
		// the service worker doesn't need to remember it across restarts.
		const emptyHtmlUrl =
			'/wp-includes/empty.html' +
			(window.crossOriginIsolated ? '?cross-origin-isolated=1' : '');
		if (props.srcDoc) {
			// WordPress <= 6.2 uses a srcDoc that only contains a doctype.
			return emptyHtmlUrl;
		} else if (props.src && props.src.startsWith('blob:')) {
			// WordPress 6.3+ uses a blob URL with doctype and a list of static assets.
			// Pass the blob URL – never the document content – to empty.html, which
			// fetches and renders it itself. Only same-origin blob: URLs are honored.
			return (
				emptyHtmlUrl +
				'#' +
				encodeURIComponent(__playground_cloneBlobUrl(props.src))
			);
		} else {
			// Other URLs need no correction.
			return props.src;
		}
	}, [props.src, props.srcDoc]);
	const iframeRef = window.wp.compose.useMergeRefs([
		ref,
		source === props.src ? null : __playground_skipCredentialless,
	]);
	return (
		window.wp.element.createElement('iframe', {
			...props,
			ref: iframeRef,
			src: source,
			// Make sure there's no srcDoc, as it would interfere with the src.
			srcDoc: undefined
		})
	)
});

// With SCRIPT_DEBUG enabled, WordPress loads development React. On WordPress
// 6.7–6.9, StrictMode's simulated unmount runs Gutenberg's useEffect cleanup
// and calls URL.revokeObjectURL(props.src) before /wp-includes/empty.html
// finishes loading from the service worker. Clone the same-origin blob
// synchronously during render while props.src is still alive.
function __playground_cloneBlobUrl(src) {
	const clones =
		window.__playground_blobClones ||
		(window.__playground_blobClones = new Map());
	if (clones.has(src)) {
		const existing = clones.get(src);
		clones.delete(src);
		clones.set(src, existing);
		return existing;
	}
	try {
		const parsed = new URL(src);
		if (
			parsed.protocol !== 'blob:' ||
			parsed.origin !== window.location.origin
		) {
			return src;
		}
		const xhr = new XMLHttpRequest();
		xhr.open('GET', parsed.href, false);
		xhr.overrideMimeType('text/plain;charset=utf-8');
		xhr.send();
		if (xhr.status !== 200) {
			return src;
		}
		const clone = URL.createObjectURL(
			new Blob([xhr.responseText], { type: 'text/html' })
		);
		clones.set(src, clone);
		if (clones.size > 128) {
			const oldestKey = clones.keys().next().value;
			URL.revokeObjectURL(clones.get(oldestKey));
			clones.delete(oldestKey);
		}
		return clone;
	} catch (e) {
		return src;
	}
}

// Gutenberg 22.4–22.7 adds the "credentialless" attribute to every iframe in a
// cross-origin isolated editor, except the editor's own iframes, like the canvas.
// It recognizes those because their src starts with "blob:". Playground changes
// that src to /wp-includes/empty.html, so Gutenberg adds the attribute to them too.
// Chromium doesn't let the service worker control a credentialless iframe, so
// the canvas would stay blank.
//
// To prevent that, the iframe claims it already has the attribute. Gutenberg
// then leaves it alone. The attribute isn't really there, so the browser still
// loads the iframe through the service worker.
function __playground_skipCredentialless(iframe) {
	if (iframe) {
		iframe.hasAttribute = function (name) {
			return (
				name === 'credentialless' ||
				Element.prototype.hasAttribute.call(this, name)
			);
		};
	}
}`;

/**
 * Inline script served as /wp-includes/empty.html.
 *
 * The URL fragment may name a same-origin blob: URL created by the block editor
 * (WordPress 6.3). The script fetches that blob and writes its content into the
 * document. The fragment is never written directly: anything other than a blob:
 * URL on this origin is ignored, so a crafted link cannot inject markup into
 * the Playground origin. The synchronous XHR runs during the initial parse, so
 * document.write() lands before the iframe's load event.
 */
const emptyHtmlScript = `
	const hash = window.location.hash.substring(1);
	if (hash) {
		let url;
		try {
			url = new URL(decodeURIComponent(hash));
		} catch (e) {}
		if (
			url &&
			url.protocol === 'blob:' &&
			url.origin === window.location.origin
		) {
			try {
				const xhr = new XMLHttpRequest();
				xhr.open('GET', url.href, false);
				xhr.overrideMimeType('text/plain;charset=utf-8');
				xhr.send();
				document.write(xhr.responseText);
			} catch (e) {}
		}
	}
`;

/**
 * The empty HTML file loaded by the patched editor iframe.
 *
 * @param crossOriginIsolated Whether the editor document is cross-origin isolated
 */
function emptyHtml(crossOriginIsolated: boolean) {
	const headers: Record<string, string> = {
		'content-type': 'text/html',
	};

	/**
	 * Only add Document-Isolation-Policy when the editor document is isolated.
	 *
	 * The editor and its preview must use the same isolation, or Gutenberg can't
	 * access the preview's document and the preview stays blank.
	 *
	 * However, adding this header unconditionally breaks REST API authentication because
	 * `isolate-and-credentialless` causes cross-origin requests to be sent without
	 * credentials (cookies), resulting in "Session expired" errors.
	 */
	if (crossOriginIsolated) {
		headers['Document-Isolation-Policy'] = 'isolate-and-credentialless';
	}

	return new Response(
		'<!doctype html><script>' + emptyHtmlScript + '</script>',
		{
			status: 200,
			headers,
		}
	);
}

type WPModuleDetails = {
	staticAssetsDirectory?: string;
	releaseBase?: string;
};

const scopeToWpModule: Record<string, WPModuleDetails> = {};
async function getScopedWpDetails(
	scope: string,
	requestClient: Pick<FetchEvent, 'clientId' | 'resultingClientId'>
): Promise<WPModuleDetails | Response> {
	if (await hasSharedRuntime(scope)) {
		const result = await sendSharedRuntimeRequest(
			{ method: 'getWordPressModuleDetails', args: [] },
			scope,
			requestClient
		);
		if (result.httpStatusCode !== undefined) {
			return new Response(result.bytes, {
				status: result.httpStatusCode,
				headers: Object.fromEntries(
					Object.entries(result.headers).map(([name, values]) => [
						name,
						(values as string[]).join(', '),
					])
				),
			});
		}
		return {
			...result,
			staticAssetsDirectory: runtimeStaticAssetsDirectory(result),
		};
	}
	if (!scopeToWpModule[scope]) {
		const requestId = await broadcastMessageExpectReply(
			{
				method: 'getWordPressModuleDetails',
			},
			scope
		);
		const result: WPModuleDetails = await awaitReply(self, requestId);
		scopeToWpModule[scope] = {
			...result,
			staticAssetsDirectory: runtimeStaticAssetsDirectory(result),
		};
	}
	return scopeToWpModule[scope];
}

/**
 * Converts COEP/COOP headers to the equivalent Document-Isolation-Policy.
 *
 * ## Origin isolation
 *
 * Client-side media processing relies on SharedArrayBuffer, which is only available in
 * cross-origin isolated documents. The usual way to isolate a document is to send the
 * Cross-Origin-Embedder-Policy (COEP) and Cross-Origin-Opener-Policy (COOP) headers.
 *
 * That works in a regular WordPress site, where wp-admin is the top-level page. It can't work
 * in Playground. COOP only applies to the top-level document, and COEP must be set on every
 * frame from the top down. WordPress runs in nested iframes on playground.wordpress.net and on
 * any site that embeds Playground, so COEP/COOP never isolate it. COEP only adds restrictions:
 * the document can't embed iframes that don't send COEP, like the block editor's preview, and
 * with `require-corp`, it can't load cross-origin resources that don't send a CORP header.
 *
 * ## Document-Isolation-Policy
 *
 * Document-Isolation-Policy (DIP) isolates a single document, whatever its parent frames send:
 *
 * https://developer.chrome.com/blog/document-isolation-policy
 *
 * Playground converts COEP/COOP to DIP in every browser. Browsers that support DIP isolate the
 * document. Browsers that don't support it ignore the header, so the document isn't isolated,
 * just like with COEP/COOP, but it also isn't subject to COEP's restrictions. Converting
 * unconditionally needs no feature detection, and so no state that a service worker restart
 * could lose.
 *
 * ## Handled cases
 *
 * 1. Response already carries `Document-Isolation-Policy`. This is what
 *    WordPress 7.1+ and Gutenberg 22.6+ send directly on editor screens in
 *    Chromium 137+. Keep that policy, but remove legacy COEP/COOP restrictions
 *    that can still block the editor's nested canvas.
 *
 * 2. Response carries `COEP: require-corp` or `COEP: credentialless` (older
 *    Gutenberg with the media processing experiment, or custom plugins). The
 *    COEP/COOP pair is replaced with the matching DIP value.
 *
 * @see https://github.com/WordPress/wordpress-playground/issues/2954
 *
 * @param response The response to potentially modify
 * @returns A new Response with rewritten headers, or the original response if no changes are needed
 */
function applyCrossOriginIsolationHeaders(response: Response): Response {
	// Keep the policy that WordPress or Gutenberg sends directly. See
	// https://github.com/WordPress/gutenberg/pull/75991.
	const existingPolicy = response.headers.get('document-isolation-policy');

	// Only rewrite if DIP or COEP indicates cross-origin isolation intent.
	// COOP alone doesn't achieve cross-origin isolation, so we key off COEP.
	const coep = response.headers.get('cross-origin-embedder-policy');
	if (
		!existingPolicy &&
		coep !== 'require-corp' &&
		coep !== 'credentialless'
	) {
		return response;
	}

	/**
	 * Map COEP value to the equivalent Document-Isolation-Policy value.
	 * - require-corp → isolate-and-require-corp (strict: requires CORP/CORS on all resources)
	 * - credentialless → isolate-and-credentialless (relaxed: strips credentials instead)
	 *
	 * ## Mapping explanation
	 *
	 * COEP has three values:
	 * - `unsafe-none` (default): No cross-origin restrictions
	 * - `require-corp`: Cross-origin resources must have CORP header or use CORS
	 * - `credentialless`: Cross-origin no-cors requests sent without credentials
	 *
	 * Document-Isolation-Policy has two values that map directly to COEP's isolation modes:
	 * - `isolate-and-require-corp` ← COEP: require-corp
	 * - `isolate-and-credentialless` ← COEP: credentialless
	 *
	 * COOP is not directly mapped as Document-Isolation-Policy inherently provides the
	 * same cross-origin isolation as `COOP: same-origin` would.
	 */
	const documentIsolationPolicy =
		existingPolicy ??
		(coep === 'require-corp'
			? 'isolate-and-require-corp'
			: 'isolate-and-credentialless');

	const newHeaders = new Headers(response.headers);
	// New WordPress plus older Gutenberg can send both DIP and COEP. Keeping
	// COEP would still reject empty.html even though both documents have DIP.
	newHeaders.delete('cross-origin-embedder-policy');
	newHeaders.delete('cross-origin-opener-policy');
	newHeaders.set('document-isolation-policy', documentIsolationPolicy);

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: newHeaders,
	});
}

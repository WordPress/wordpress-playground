import {
	connectWordPressOrigin,
	listenForWordPressPopupRelay,
} from './connect-wordpress-origin';
import { wordPressSiteUrl, usesMultiReleaseDirectoryLayout } from './config';
import type { MessageListener } from '@php-wasm/universal';
import { streamToPort } from '@php-wasm/universal';
import type { SyncProgressCallback } from '@php-wasm/web';
import {
	spawnPHPWorkerThread,
	exposeAPI,
	consumeAPI,
	setupPostMessageRelay,
} from '@php-wasm/web';

import type {
	PlaygroundWorkerEndpoint,
	WorkerBootOptions,
	MountDescriptor,
} from './playground-worker-endpoint';
export type { MountDescriptor, WorkerBootOptions };
import type { SiteThumbnail, WebClientMixin } from './playground-client';
// @ts-ignore -- Provided by Vite.
import { buildVersion as remoteBuildVersion } from 'virtual:remote-config';
import { RELOAD_REQUIRED } from './shared-runtime';
import { connectSharedRuntime } from './connect-shared-runtime';
import { createWebMCPFrameBridge } from './webmcp-frame-bridge';
import { requestWordPressUrl } from './request-wordpress-url';
import type { ProgressBarOptions } from './progress-bar';
import ProgressBar from './progress-bar';
// @ts-ignore -- Vite resolves this URL import; ambient declarations break package consumers.
import siteThumbnailModuleUrl from './capture-site-thumbnail.ts?worker&url';

type PHPRemoteApi = WebClientMixin & Pick<PlaygroundWorkerEndpoint, 'cli'>;

// @ts-ignore
import serviceWorkerPath from '../../service-worker.ts?worker&url';
import type { FilesystemOperation } from '@php-wasm/fs-journal';
import { logger } from '@php-wasm/logger';
import { phpEventStdinTransfer, PhpWasmError } from '@php-wasm/util';
import { responseTo } from '@php-wasm/web-service-worker';

// @ts-ignore
import workerEntryPointUrl from './playground-worker-endpoint-blueprints.ts?worker&url';

// Avoid literal "import.meta.url" on purpose as vite would attempt
// to resolve it during build time. This should specifically be
// resolved by the browser at runtime to reflect the current origin.
const origin = new URL('/', (import.meta || {}).url).origin;
const WITH_ADMIN_TRANSITIONS_PARAM = 'with-admin-transitions';

function getWorkerUrl(): string {
	const query = new URL(document.location.href).searchParams;
	const workerUrl = new URL(workerEntryPointUrl, origin);
	if (query.has(WITH_ADMIN_TRANSITIONS_PARAM)) {
		workerUrl.searchParams.set(WITH_ADMIN_TRANSITIONS_PARAM, '1');
	}
	return workerUrl + '';
}

// A worker controls only paths below its own URL, so static releases register the
// root /sw.js loader, which imports this release's worker.
export const serviceWorkerUrl = new URL(
	usesMultiReleaseDirectoryLayout ? '/sw.js' : serviceWorkerPath,
	origin
);

// Prevent Vite from hot-reloading this file – it would
// cause bootPlaygroundRemote() to register another web worker
// without unregistering the previous one. The first web worker
// would then fight for service worker requests with the second
// one. It's a difficult problem to debug and HMR isn't that useful
// here anyway – let's just disable it for this file.
// @ts-ignore
if (import.meta.hot) {
	// @ts-ignore
	import.meta.hot.accept(() => {});
}

const query = new URL(document.location.href).searchParams;
/**
 * Start remote.html's PHP host and expose its client API to the embedding window.
 *
 * This document and the PHP worker stay on the app origin. PHP keeps access to
 * the site's OPFS files or user-picked directory handles there. With a separate
 * origin configured, the rendered WordPress iframe uses wordPressSiteUrl; this
 * document and PHP do not move.
 *
 * Finish activating the app service worker before starting PHP's module worker.
 * WebKit can interrupt that worker's script download if a service-worker update
 * takes over during the download, leaving the embed on its "Try again" screen.
 *
 * The returned API's boot() method starts PHP and connects HTTP requests to it.
 * With separate origins it creates a hidden WordPress-origin request iframe;
 * with one origin a dedicated runtime uses the existing service-worker listener.
 * Same-origin shared runtimes receive requests directly through MessagePorts.
 * The WordPress request connection is separate from the full client API exposed
 * to the embedding window: rendered WordPress does not receive that API here.
 */
export async function bootPlaygroundRemote() {
	assertNotInfiniteLoadingLoop();
	const sharedMode = query.get('shared-worker') === '1';
	const reportStartupProgress = (caption: string) => {
		if (sharedMode)
			window.parent.postMessage(
				{ type: 'playground-runtime-startup-progress', caption },
				location.origin
			);
	};

	const hasProgressBar = query.has('progressbar');
	let bar: ProgressBar | undefined;
	if (hasProgressBar) {
		bar = new ProgressBar();
		document.body.prepend(bar.element);
	}
	const sw = navigator.serviceWorker;
	if (!sw) {
		/**
		 * Service workers may only run in secure contexts.
		 * See https://w3c.github.io/webappsec-secure-contexts/
		 */
		if (window.isSecureContext) {
			throw new PhpWasmError(
				'Service workers are not supported in your browser.'
			);
		} else {
			throw new PhpWasmError(
				'WordPress Playground uses service workers and may only work on HTTPS and http://localhost/ sites, but the current site is neither.'
			);
		}
	}

	reportStartupProgress('Starting WordPress runtime');
	const registrationUrl = new URL(serviceWorkerUrl);
	if (sharedMode) registrationUrl.searchParams.set('shared-worker', '1');
	const registration = await sw.register(registrationUrl + '', {
		type: 'module',
		// Always bypass HTTP cache when fetching the new Service Worker script:
		updateViaCache: 'none',
	});

	// Check if there's a new service worker available and, if so, enqueue
	// the update:
	try {
		await registration.update();
	} catch (e) {
		// registration.update() throws if it can't reach the server.
		// We're swallowing the error to keep the app working in offline mode
		// or when playground.wordpress.net is down. Reuse the registered worker;
		// the activation check below still rejects a failed first installation.
		logger.error('Failed to update service worker.', e);
	}

	// update() can return while release B is still installing and release A
	// handles downloads. Starting PHP now lets B replace A during the module
	// worker's script download, which WebKit fails with "Service Worker context
	// closed". Wait for B, not just serviceWorker.ready, which A already satisfies.
	const serviceWorker =
		registration.installing ?? registration.waiting ?? registration.active;
	if (!serviceWorker) {
		throw new Error('The Playground service worker is unavailable.');
	}
	while (serviceWorker.state !== 'activated') {
		if (serviceWorker.state === 'redundant') {
			throw new Error(
				'The Playground service worker could not activate.'
			);
		}
		await new Promise<void>((resolve) =>
			serviceWorker.addEventListener('statechange', () => resolve(), {
				once: true,
			})
		);
	}

	const workerUrl = new URL(getWorkerUrl(), origin) + '';

	const sharedRuntime = sharedMode
		? await connectSharedRuntime(
				query.get('scope')!,
				query.get('shared-worker-version') ?? remoteBuildVersion,
				query.get('shared-worker-client-version') ?? remoteBuildVersion,
				reportStartupProgress
			)
		: undefined;
	const phpWorkerApi =
		sharedRuntime?.api ??
		consumeAPI<PlaygroundWorkerEndpoint>(
			await spawnPHPWorkerThread(workerUrl)
		);
	if (sharedRuntime && registration.active)
		sharedRuntime.register(registration.active);
	let runStartupBlueprint = true;

	const wpFrame = document.querySelector('#wp') as HTMLIFrameElement;
	// Pointer events stop at the WordPress document boundary. Accept messages from
	// this #wp window at the WordPress origin, then dispatch a press in remote.html,
	// where the app's outside-click listeners can observe it. Checking the origin
	// alone would also accept messages from other Playgrounds on that origin.
	window.addEventListener('message', (event: MessageEvent) => {
		if (
			event.source !== wpFrame.contentWindow ||
			event.origin !== wordPressSiteUrl
		) {
			return;
		}
		let data;
		try {
			data =
				typeof event.data === 'string'
					? JSON.parse(event.data)
					: event.data;
		} catch {
			// Ignore non-JSON messages from other WordPress scripts.
			return;
		}
		if (data?.type === 'playground-pointer-relay-ready') {
			// Confirm that #wp has a receiver before it marks its pointer relay active.
			// A nested editor frame sends to its WordPress parent, not here. Without
			// this reply, it stays unmarked so readable frames keep native click handling.
			wpFrame.contentWindow?.postMessage(
				{ type: 'playground-enable-pointer-relay' },
				wordPressSiteUrl
			);
		} else if (data?.type === 'playground-pointerdown') {
			// Bubble from the iframe element into remote.html's document. The app skips
			// the original press in marked WordPress documents to avoid handling it twice.
			// This synthetic event dismisses UI; it does not carry user activation.
			wpFrame.dispatchEvent(
				new PointerEvent('pointerdown', { bubbles: true })
			);
		}
	});
	if (sharedRuntime) {
		const reloadDocuments = new WeakSet<Document>();
		wpFrame.addEventListener('load', () =>
			relaySharedRuntimeReloads(wpFrame, reloadDocuments)
		);
	}
	const webMCPBridge = createWebMCPFrameBridge(wpFrame);
	const phpRemoteApi: PHPRemoteApi = {
		async onDownloadProgress(fn) {
			return phpWorkerApi.onDownloadProgress(fn);
		},
		/**
		 * Re-expose cli() from this iframe instead of piping through the
		 * worker proxy. WebKit otherwise receives a Comlink function proxy
		 * from another Comlink proxy and may dispatch the call to an endpoint
		 * that has not booted yet.
		 */
		async cli(argv, options) {
			return await phpWorkerApi.cli(argv, options);
		},
		async journalFSEvents(root: string, callback) {
			return phpWorkerApi.journalFSEvents(root, callback);
		},
		async replayFSJournal(events: FilesystemOperation[]) {
			return phpWorkerApi.replayFSJournal(events);
		},
		async addEventListener(event, listener) {
			return await phpWorkerApi.addEventListener(event, (phpEvent) => {
				if (
					'stdin' in phpEvent &&
					typeof phpEvent.stdin === 'object' &&
					phpEvent.stdin !== null &&
					typeof phpEvent.stdin.getReader === 'function'
				) {
					listener({
						...phpEvent,
						[phpEventStdinTransfer]: true,
					});
					return;
				}
				listener(phpEvent);
			});
		},
		async removeEventListener(event, listener) {
			return await phpWorkerApi.removeEventListener(event, listener);
		},
		async setProgress(options: ProgressBarOptions) {
			if (!bar) {
				throw new Error('Progress bar not available');
			}
			bar.setOptions(options);
		},
		async setLoaded() {
			if (!bar) {
				throw new Error('Progress bar not available');
			}
			bar.destroy();
		},

		/**
		 * Reports changes to the WordPress path, including History API navigation.
		 *
		 * WordPress reports its URL during page startup. Also request it on subscription,
		 * after loads, and every 500ms: pushState() changes the URL without a load event.
		 * Both reports and requests share lastPath so an unchanged path is not sent twice.
		 *
		 * @param fn Receives the path within WordPress, without the internal scope prefix.
		 */
		async onNavigation(fn) {
			/**
			 * Note: We do not manually clear the event listener and the interval set in this function.
			 *
			 * This is because we're inside remote.html – a Playground instance-specific iframe.
			 * When a Playground is stopped the iframe is destroyed and the resources – cleaned up.
			 * Even if we wanted to clean up these resources manually, it would have to be onbeforeunload.
			 * We'll let the browser handle that.
			 */

			let lastPath: string | undefined;

			/**
			 * Receive the startup URL posted by the WordPress MU plugin in wp_head/admin_head.
			 * Use the same messages for both origins, even when DOM reads would be allowed.
			 * This also works when Document-Isolation-Policy blocks DOM access. Accept only
			 * our #wp window at the expected origin, not another frame's URL report.
			 *
			 * @see packages/playground/remote/src/lib/playground-mu-plugin/0-playground.php
			 */
			window.addEventListener('message', async (event) => {
				if (
					event.source !== wpFrame.contentWindow ||
					event.origin !== wordPressSiteUrl
				) {
					return;
				}
				try {
					const data =
						typeof event.data === 'string'
							? JSON.parse(event.data)
							: event.data;
					if (
						data?.type !== 'playground-url-change' ||
						typeof data.url !== 'string'
					) {
						return;
					}
					const path = await playground.internalUrlToPath(data.url);
					if (path !== lastPath) {
						lastPath = path;
						fn(path);
					}
				} catch {
					// Ignore JSON parse errors
				}
			});

			// WordPress may have sent its startup URL before this listener was attached.
			// Ask the current document rather than waiting for another navigation.
			void reportCurrentPath();

			// Listen for iframe load events (for navigation)
			wpFrame.addEventListener('load', async () => {
				/**
				 * When navigating to a page with %0A sequences (encoded newlines)
				 * in the query string, the `location.href` property of the
				 * iframe's content window doesn't seem to reflect them. Everything
				 * else is in place, but not the %0A sequences.
				 *
				 * Weirdly, these sequences are available after the next event
				 * loop tick – hence the `setTimeout(0)`.
				 *
				 * The exact cause is unclear at the moment of writing of this
				 * comment. The WHATWG HTML Standard [1] has a few hints:
				 *
				 * * Current and active session history entries may get out of
				 *   sync for iframes.
				 * * Documents inside iframes have "is delaying load events" set
				 *   to true.
				 *
				 * But there doesn't seem to be any concrete explanation and no
				 * recommended remediation. If anyone has a clue, please share it
				 * in a GitHub issue or start a new PR.
				 *
				 * [1] https://html.spec.whatwg.org/multipage/document-sequences.html#nav-active-history-entry
				 */
				await new Promise((resolve) => setTimeout(resolve, 0));
				await reportCurrentPath();
			});

			// Ask twice a second to catch pushState()/replaceState() and any navigation
			// missed by the load handler. Poll here for both origins, not separately in WordPress.
			//
			// For more details on the challenges related to the load event,
			// see:
			//
			// * https://github.com/WordPress/wordpress-playground/pull/1945
			// * https://html.spec.whatwg.org/multipage/document-sequences.html#nav-active-history-entry
			// * https://html.spec.whatwg.org/dev/browsing-the-web.html#centralized-modifications-of-session-history
			setInterval(reportCurrentPath, 500);

			/** Use the same URL read as explicit API calls, and skip unchanged paths. */
			async function reportCurrentPath() {
				if (sharedRuntime?.isRetired()) return;
				try {
					const path = await phpRemoteApi.getCurrentURL();
					if (path !== lastPath) {
						lastPath = path;
						fn(path);
					}
				} catch {
					// Navigation may retire the runtime while a URL request is in flight.
				}
			}
		},
		/** Navigate the WordPress frame and wait for its load event. */
		async goTo(requestedPath: string) {
			if (!requestedPath.startsWith('/')) {
				requestedPath = '/' + requestedPath;
			}
			/**
			 * Workaround for a Safari bug: navigating to `/wp-admin`
			 * without the trailing slash causes the browser to hang.
			 * Chrome and Firefox correctly navigate to `/wp-admin`,
			 * get a 302 redirect from PHPRequestHandler, and then follow
			 * it to `/wp-admin/`.
			 *
			 * Interestingly, opening pretty permalinks without the trailing slash
			 * works correctly. For example, `/sample-page` works as expected.
			 */
			if (requestedPath === '/wp-admin') {
				requestedPath = '/wp-admin/';
			}
			const newUrl = await playground.pathToInternalUrl(requestedPath);
			const oldUrl = wpFrame.src;

			/**
			 * Wait until the iframe loads. This prevents cancelled requests when multiple
			 * `goTo()` calls happen one after another which, in turn, prevents cookies
			 * generated by those cancelled requests from overriding cookies generated by
			 * the subsequent request.
			 *
			 * @see https://github.com/WordPress/wordpress-playground/issues/3061 for
			 *      the detailed context.
			 */
			const navigationComplete = new Promise<void>((resolve) => {
				wpFrame.addEventListener('load', () => resolve(), {
					once: true,
				});
			});

			// If the URL is the same, we need to force a reload
			// because otherwise the iframe will not reload the page.
			if (newUrl === oldUrl && wpFrame.contentWindow) {
				try {
					wpFrame.contentWindow.location.href = newUrl;
					await navigationComplete;
					return;
				} catch {
					// The above call can fail if we're embedded in an
					// environment with a restrictive CSP policy.
				}
			}
			wpFrame.src = newUrl;
			await navigationComplete;
		},
		/**
		 * Return the current WordPress path without waiting for the next navigation poll.
		 * Ask the live document first: a cached report can predate a pushState() call.
		 * If it does not reply, try a direct location read, then fall back to iframe.src.
		 * That last fallback is only the requested URL; it may miss later navigation.
		 */
		async getCurrentURL() {
			let url = await requestWordPressUrl(wpFrame, wordPressSiteUrl);
			if (!url) {
				// Plain HTML has no reporter; a loading or busy page can also miss the deadline.
				// A live location read may still work. Across origins, only src may be available.
				url = wpFrame.src;
				try {
					url = wpFrame.contentWindow?.location.href || url;
				} catch {
					// StackBlitz and other restrictive CSPs can block even same-origin reads.
					// Do not let a failed DOM read crash the remote frame.
				}
			}
			return await playground.internalUrlToPath(url);
		},
		async captureSiteThumbnail() {
			return await captureSiteThumbnailFromWordPress({
				frontPageUrl: await playground.pathToInternalUrl('/'),
				sandbox: wpFrame.getAttribute('sandbox'),
			});
		},
		async setIframeSandboxFlags(flags: string[]) {
			wpFrame.setAttribute('sandbox', flags.join(' '));
		},
		async onWebMCPToolsChanged(fn) {
			return webMCPBridge.subscribe(fn);
		},
		async callWebMCPTool(name, args, callId) {
			return await webMCPBridge.callTool(name, args, callId);
		},
		async cancelWebMCPTool(callId) {
			webMCPBridge.cancelTool(callId);
		},
		/**
		 * This function is merely here to explicitly call workerApi.onMessage.
		 * Comlink should be able to handle that on its own, but something goes
		 * wrong and if this function is not here, we see the following error:
		 *
		 * Error: Failed to execute 'postMessage' on 'Worker': function() {
		 * } could not be cloned.
		 *
		 * In the future, this explicit declaration shouldn't be needed.
		 *
		 * @param callback
		 * @returns
		 */
		async onMessage(callback: MessageListener) {
			return await phpWorkerApi.onMessage(callback);
		},

		/**
		 * Ditto for this function.
		 * @see onMessage
		 * @param callback
		 * @returns
		 */
		async mountOpfs(
			options: MountDescriptor,
			onProgress?: SyncProgressCallback
		) {
			return await phpWorkerApi.mountOpfs(options, onProgress);
		},

		async flushOpfs(mountpoint: string) {
			return await phpWorkerApi.flushOpfs(mountpoint);
		},

		/**
		 * Ditto for this function.
		 * @see onMessage
		 * @param mountpoint
		 * @returns
		 */
		async unmountOpfs(mountpoint: string) {
			return await phpWorkerApi.unmountOpfs(mountpoint);
		},

		/**
		 * Download WordPress assets.
		 * @see backfillStaticFilesRemovedFromMinifiedBuild in the worker-thread.ts
		 */
		async backfillStaticFilesRemovedFromMinifiedBuild() {
			await phpWorkerApi.backfillStaticFilesRemovedFromMinifiedBuild();
		},

		/**
		 * Checks whether we have the missing WordPress assets readily
		 * available in the request cache.
		 */
		async hasCachedStaticFilesRemovedFromMinifiedBuild() {
			return await phpWorkerApi.hasCachedStaticFilesRemovedFromMinifiedBuild();
		},

		async shutdownSharedRuntime() {
			if (sharedRuntime) await sharedRuntime.api.shutdownSharedRuntime();
		},
		async shouldRunStartupBlueprint() {
			return runStartupBlueprint;
		},
		async finishSharedRuntimeInitialization() {
			if (sharedRuntime)
				await sharedRuntime.api.finishSharedRuntimeInitialization();
		},
		/**
		 * Start or join PHP, then connect the service worker that serves WordPress.
		 *
		 * A WordPress-origin service worker cannot reach this app-origin document
		 * directly. Wait for connectWordPressOrigin() to establish its hidden iframe
		 * connection before reporting the API as ready. Same-origin dedicated
		 * runtimes keep the window listener below; same-origin shared runtimes
		 * already have a direct service-worker connection and need no window relay.
		 */
		async boot(options) {
			const bootOptions = {
				...options,
				isCrossOriginEmbedded: isCrossOriginEmbedded(),
			};
			if (sharedRuntime) {
				runStartupBlueprint =
					await sharedRuntime.api.beginSharedBoot(bootOptions);
			} else {
				await phpWorkerApi.boot(bootOptions);
			}

			if (wordPressSiteUrl !== origin) {
				await connectWordPressOrigin(phpWorkerApi, options.scope!);
			} else {
				if (options.scope) {
					listenForWordPressPopupRelay(
						phpWorkerApi,
						options.scope,
						serviceWorkerUrl.href
					);
				}
				if (!sharedRuntime) {
					// Dedicated runtimes retain the existing window relay.
					navigator.serviceWorker.addEventListener(
						'message',
						async function onMessage(event) {
							/**
							 * Ignore events meant for other PHP instances to
							 * avoid handling the same event twice.
							 *
							 * This is important because the service worker posts the
							 * same message to all application instances across all browser tabs.
							 */
							if (
								options.scope &&
								event.data.scope !== options.scope
							) {
								return;
							}

							const args = event.data.args || [];
							const method = event.data
								.method as keyof PlaygroundWorkerEndpoint;

							if (method === 'request') {
								const streamedResponse = await (
									phpWorkerApi.requestStreamed as any
								)(...args);
								const httpStatusCode =
									await streamedResponse.httpStatusCode;
								const headers = await streamedResponse.headers;

								/**
								 * ReadableStreams are transferable, but cannot be
								 * transferred to the service worker.
								 *
								 * In Chrome, ServiceWorker.postMessage() silently drops the entire
								 * message when the transfer list contains a ReadableStream.
								 * The call succeeds and the stream detaches from the sender,
								 * but the message never arrives at the service worker.
								 *
								 * To work around this, we bridge the body stream via a MessagePort.
								 *
								 * See:
								 * * https://github.com/whatwg/streams/issues/1063
								 * * https://github.com/whatwg/streams/issues/276
								 * * https://groups.google.com/a/chromium.org/g/chromium-discuss/c/90Esr_dE6U4
								 */
								const bodyPort = streamToPort(
									streamedResponse.stdout
								);
								(event.source! as ServiceWorker).postMessage(
									responseTo(event.data.requestId, {
										httpStatusCode,
										headers,
										bodyPort,
									}),
									[bodyPort]
								);
							} else {
								const result = await (
									phpWorkerApi[method] as (
										...args: any[]
									) => any
								)(...args);
								event.source!.postMessage(
									responseTo(event.data.requestId, result)
								);
							}
						}
					);
				}
			}
			sw.startMessages();

			try {
				await phpWorkerApi.isReady();

				setupPostMessageRelay(
					wpFrame,
					getOrigin((await playground.absoluteUrl)!)
				);

				setAPIReady();
			} catch (e) {
				setAPIError(e as Error);
				throw e;
			}

			/**
			 * When we're running WordPress from a minified bundle, we're missing some static assets.
			 * The section below backfills them if needed. It doesn't do anything if the assets are already
			 * in place, or when WordPress is loaded from a non-minified bundle.
			 *
			 * Minified bundles are shipped without most static assets to reduce the bundle size and
			 * the loading time. When WordPress loads for the first time, the browser parses all the
			 * <script src="">, <link href="">, etc. tags and fetches the missing assets from the server.
			 *
			 * Unfortunately, fetching these assets on demand wouldn't work in an offline mode.
			 *
			 * Below we're downloading a zipped bundle of the missing assets.
			 */
			if (!runStartupBlueprint) return;
			if (
				await phpRemoteApi.hasCachedStaticFilesRemovedFromMinifiedBuild()
			) {
				/**
				 * If we already have the static assets in the cache, the backfilling only
				 * involves unzipping the archive. This is fast. Let's do it before the first
				 * render.
				 *
				 * Why?
				 *
				 * Because otherwise the initial offline page render would lack CSS.
				 * Without the static assets in /wordpress/wp-content, the browser would
				 * attempt to fetch them from the server. However, we're in an offline mode
				 * so nothing would be fetched.
				 */
				await phpRemoteApi.backfillStaticFilesRemovedFromMinifiedBuild();
			} else {
				/**
				 * If we don't have the static assets in the cache, we need to fetch them.
				 *
				 * Let's wait for the initial page load before we start the backfilling.
				 * The static assets are 12MB+ in size. Starting the download before
				 * Playground is loaded would noticeably delay the first paint.
				 */
				wpFrame.addEventListener('load', () => {
					phpRemoteApi.backfillStaticFilesRemovedFromMinifiedBuild();
				});
			}
		},
	};

	reportStartupProgress('Connecting to WordPress runtime');
	await phpWorkerApi.isConnected();

	// If onDownloadProgress is not explicitly re-exposed here,
	// Comlink will throw an error and claim the callback
	// cannot be cloned. Adding a transfer handler for functions
	// doesn't help:
	// https://github.com/GoogleChromeLabs/comlink/issues/426#issuecomment-578401454
	// @TODO: Handle the callback conversion automatically and don't explicitly re-expose
	//        the onDownloadProgress method
	const [setAPIReady, setAPIError, playground] = exposeAPI(
		phpRemoteApi,
		phpWorkerApi
	);
	setupBrowserRefreshShortcut(() => reloadWordPressFrame(phpRemoteApi));

	/*
	 * An assertion to make sure Playground Client is compatible
	 * with Remote<PlaygroundClient>
	 */
	return playground;
}

/** Includes the editor's nested frames, whose fetches have their own ServiceWorker client IDs. */
function relaySharedRuntimeReloads(
	frame: HTMLIFrameElement,
	watched: WeakSet<Document>
) {
	try {
		const frameWindow = frame.contentWindow!;
		const document = frameWindow.document;
		if (watched.has(document)) return;
		watched.add(document);
		const onReload = (event: MessageEvent) => {
			if (event.origin && event.origin !== window.location.origin) return;
			if (event.data?.type === RELOAD_REQUIRED) {
				window.parent.postMessage(event.data, window.location.origin);
			}
		};
		frameWindow.addEventListener('message', onReload);
		frameWindow.navigator.serviceWorker.addEventListener(
			'message',
			onReload
		);
		frameWindow.navigator.serviceWorker.startMessages();
		document.addEventListener(
			'load',
			(event) => {
				if ((event.target as Element)?.tagName === 'IFRAME') {
					relaySharedRuntimeReloads(
						event.target as HTMLIFrameElement,
						watched
					);
				}
			},
			true
		);
		document
			.querySelectorAll('iframe')
			.forEach((nested) => relaySharedRuntimeReloads(nested, watched));
	} catch {
		// Opaque or cross-origin error documents cannot be inspected.
	}
}

const SITE_THUMBNAIL_REQUEST = 'playground-capture-site-thumbnail';
const SITE_THUMBNAIL_RESPONSE = 'playground-site-thumbnail-result';
const SITE_THUMBNAIL_LOAD_TIMEOUT_MS = 20000;
const SITE_THUMBNAIL_RENDER_TIMEOUT_MS = 3000;

/**
 * Loads the front page in a disposable iframe and asks that document to render
 * itself. The WordPress MU plugin owns the receiving side because the remote
 * frame cannot inspect the WordPress DOM under Document-Isolation-Policy. A
 * separate iframe avoids navigating or capturing wp-admin in the visible one.
 * Every response path removes the iframe and listeners. The load watchdog
 * covers a page that never loads; once it loads, a shorter deadline bounds the
 * renderer work.
 */
async function captureSiteThumbnailFromWordPress({
	frontPageUrl,
	sandbox,
}: {
	frontPageUrl: string;
	sandbox: string | null;
}): Promise<SiteThumbnail> {
	const frontPageOrigin = new URL(frontPageUrl).origin;
	const iframe = document.createElement('iframe');
	iframe.setAttribute('aria-hidden', 'true');
	iframe.tabIndex = -1;
	iframe.style.position = 'fixed';
	iframe.style.left = '-10000px';
	iframe.style.top = '0';
	iframe.style.width = '1024px';
	iframe.style.height = '768px';
	iframe.style.opacity = '0';
	iframe.style.pointerEvents = 'none';
	if (sandbox) {
		iframe.setAttribute('sandbox', sandbox);
	}
	iframe.src = frontPageUrl;

	return await new Promise<SiteThumbnail>((resolve, reject) => {
		const requestId = `${Date.now()}-${Math.random()}`;
		let timeout = setTimeout(onTimeout, SITE_THUMBNAIL_LOAD_TIMEOUT_MS);

		const onMessage = (event: MessageEvent) => {
			if (
				event.source !== iframe.contentWindow ||
				event.origin !== frontPageOrigin ||
				event.data?.type !== SITE_THUMBNAIL_RESPONSE ||
				event.data?.requestId !== requestId
			) {
				return;
			}
			if (event.data.error) {
				finish(() => reject(new Error(event.data.error)));
				return;
			}
			const thumbnail = event.data.thumbnail;
			if (
				typeof thumbnail !== 'object' ||
				thumbnail === null ||
				(thumbnail.mime !== 'image/webp' &&
					thumbnail.mime !== 'image/jpeg') ||
				typeof thumbnail.data !== 'string' ||
				thumbnail.data.length === 0
			) {
				finish(() =>
					reject(
						new Error(
							'The site thumbnail renderer returned an invalid image.'
						)
					)
				);
				return;
			}
			finish(() => resolve(thumbnail));
		};

		const onLoad = () => {
			clearTimeout(timeout);
			timeout = setTimeout(onTimeout, SITE_THUMBNAIL_RENDER_TIMEOUT_MS);
			// Static releases serve the same files on the WordPress host. Load the
			// renderer from there: module scripts and workers need same-origin URLs.
			const moduleUrl = new URL(
				siteThumbnailModuleUrl,
				usesMultiReleaseDirectoryLayout
					? frontPageOrigin
					: document.location.href
			);
			// The marker lets the service worker distinguish this app asset
			// from a path inside the scoped WordPress site.
			moduleUrl.searchParams.set('playground-site-thumbnail-module', '1');
			iframe.contentWindow?.postMessage(
				{
					type: SITE_THUMBNAIL_REQUEST,
					requestId,
					moduleUrl: moduleUrl.href,
				},
				frontPageOrigin
			);
		};

		function onTimeout() {
			finish(() =>
				reject(new Error('Timed out capturing the site thumbnail.'))
			);
		}

		function finish(callback: () => void) {
			clearTimeout(timeout);
			window.removeEventListener('message', onMessage);
			iframe.removeEventListener('load', onLoad);
			iframe.remove();
			callback();
		}

		window.addEventListener('message', onMessage);
		iframe.addEventListener('load', onLoad, { once: true });
		document.body.append(iframe);
	});
}

function getOrigin(url: string) {
	return new URL(url, 'https://example.com').origin;
}

function setupBrowserRefreshShortcut(reload: () => Promise<void>) {
	window.addEventListener(
		'keydown',
		(event) => {
			if (!isBrowserRefreshShortcut(event)) {
				return;
			}

			event.preventDefault();
			event.stopPropagation();
			void reload().catch((error) => logger.error(error));
		},
		true
	);
}

async function reloadWordPressFrame(playground: PHPRemoteApi) {
	const url = new URL(
		await playground.getCurrentURL(),
		'https://example.com'
	);
	// A fragment-only change does not reload the document, so drop it.
	url.hash = '';
	await playground.goTo(url.pathname + url.search);
}

function isBrowserRefreshShortcut(
	event: Pick<
		KeyboardEvent,
		| 'altKey'
		| 'ctrlKey'
		| 'defaultPrevented'
		| 'isComposing'
		| 'key'
		| 'metaKey'
		| 'repeat'
	>
): boolean {
	return (
		!event.defaultPrevented &&
		!event.altKey &&
		!event.isComposing &&
		!event.repeat &&
		event.key.toLowerCase() === 'r' &&
		(event.metaKey || event.ctrlKey)
	);
}

/**
 * Return true when remote.html has any cross-origin ancestor frame.
 *
 * Chrome partitions storage whenever any ancestor in the frame chain is
 * cross-site (including A -> B -> A embeds), so inspect every ancestor frame
 * rather than only window.top.
 */
function isCrossOriginEmbedded(): boolean {
	try {
		let current: Window = window;
		while (current !== current.parent) {
			current = current.parent;
			if (current.location.origin !== window.location.origin) {
				return true;
			}
		}
		return false;
	} catch {
		return true;
	}
}

/**
 * When the service worker fails for any reason, the page displayed inside
 * the iframe won't be a WordPress instance we expect from the service worker.
 * Instead, it will be the original page trying to load the service worker. This
 * causes an infinite loop with a loader inside a loader inside a loader.
 */
function assertNotInfiniteLoadingLoop() {
	let isBrowserInABrowser = false;
	try {
		isBrowserInABrowser =
			window.parent !== window &&
			(window as any).parent.IS_WASM_WORDPRESS;
	} catch {
		// ignore
	}
	if (isBrowserInABrowser) {
		throw new Error(
			`The service worker did not load correctly. This is a bug,
			please report it on https://github.com/WordPress/wordpress-playground/issues`
		);
	}
	(window as any).IS_WASM_WORDPRESS = true;
}

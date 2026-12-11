---
title: How the browser tab starts WordPress Playground
description: Trace the WordPress Playground boot sequence as a browser tab starts the workers and renders PHP responses in an iframe.
slug: /developers/architecture/browser-tab-orchestrates-execution
---

# Browser tab orchestrates the execution

The main `index.html` ties the entire application together. It starts all the concurrent processes and displays the PHP responses. The app only lives as long as the main `index.html`.

Keep this point in mind as you read through the rest of the docs. At this point it may seem obvious, but the lines may get blurry later on. This package runs code outside of the browser tab using Web Workers, Service Workers, and Shared Workers (Personal WP already runs PHP in a Shared Worker). Some of these workers may keep running even after the browser tab with `index.html` is closed.

## Boot sequence

Here's what a boot sequence for a minimal app looks like:

![The boot sequence](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)

The main app initiates the Iframe, the Service Worker, and the Worker Thread. Note how the main app doesn't use the PHP stack directly: it's all handled in the Worker Thread.

Here's a simplified sketch of that boot sequence in code. It leaves out how the browser tab passes the Service Worker's requests to the Worker Thread. Playground's full version is in [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts).

**/index.html**:

```html
<script type="module" src="/app.js"></script>
<iframe id="my-app"></iframe>
```

`app.ts` and both worker scripts import npm packages such as `@php-wasm/web`, which the browser cannot load by name. Build each of them as its own entry with a bundler such as Vite, then load the built `/app.js` and point the worker URLs at the built worker files.

**/app.ts**:

```ts
import { consumeAPI, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';

const workerUrl = '/worker-thread.js';

export async function startApp() {
	// Must point to a valid Service Worker script:
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	await navigator.serviceWorker.ready;

	const phpClient = consumeAPI<PHPWorker>(
		await spawnPHPWorkerThread(
			workerUrl // Valid Worker script URL, see the Scopes page.
		)
	);

	// Await the two-way communication channel
	await phpClient.isReady();

	// Create a few PHP files to browse:
	await phpClient.writeFile('/index.php', '<a href="page.php">Go to page.php</a>');
	await phpClient.writeFile('/page.php', '<?php echo "Hello from PHP!"; ?>');

	// Navigate to index.php:
	const frame = document.getElementById('my-app');
	if (!(frame instanceof HTMLIFrameElement)) {
		throw new Error('Expected an iframe with id="my-app".');
	}
	frame.src = await phpClient.pathToInternalUrl('/index.php');
}
startApp();
```

Keep reading to learn how all these pieces fit together.

### Data flow

Here's what happens whenever the iframe issues a same-domain request:

![The data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)

A step-by-step breakdown:

1.  The request is intercepted by the Service Worker
2.  The Service Worker passes it to the Worker Thread
3.  The Worker Thread calls `PHP.request` to convert that request to a response
4.  The Worker Thread passes the response to the Service Worker
5.  The Service Worker provides the browser with a response

At this point, if the request was triggered by user clicking on a link, the browser will render PHPRequestHandler's response inside the iframe.

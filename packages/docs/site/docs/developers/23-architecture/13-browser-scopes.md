---
title: URL scopes across browser tabs
description: Learn how WordPress Playground uses URL scopes to route HTTP requests to the right PHP instance when many tabs are open.
---

# Scopes

Scopes keep your app working when you open it in two different browser tabs.

The Service Worker passes the intercepted HTTP requests to the PHPRequestHandler for rendering. Technically, it sends a message through a [`BroadcastChannel`](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel) which then gets delivered to every browser tab where the application is open. This is undesirable, slow, and leads to unexpected behaviors.

Unfortunately, the Service Worker cannot directly communicate with the relevant Worker Thread. See [PR #31](https://github.com/WordPress/wordpress-playground/pull/31) and [issue #9](https://github.com/WordPress/wordpress-playground/issues/9) for more details.

Scopes enable each browser tab to:

-   Brand the outgoing HTTP requests with a unique tab id
-   Ignore any `BroadcastChannel` messages with a different id

Technically, a scope is a string included in the `PHPRequestHandler.absoluteUrl`. For example:

-   In an **unscoped app**, `/wp-login.php` would be available at `http://localhost:8778/wp-login.php`
-   In a **scoped app**, `/wp-login.php` would be available at `http://localhost:8778/scope:96253/wp-login.php`

The service worker is aware of this concept and will attach the `/scope:` found in the request URL to the related `BroadcastChannel` communication.

A worker thread initiated with a scoped `absoluteUrl` is said to be **scoped**:

```js
import { setURLScope } from '@php-wasm/scopes';
import {
	exposeAPI,
	PHP,
	PHPRequestHandler,
	PHPWorker,
} from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

// Don't use the absoluteUrl directly:
const absoluteUrl = 'http://localhost:8778';

// Instead, set the scope first:
const scope = Math.random().toFixed(16);
const scopedUrl = setURLScope(absoluteUrl, scope).toString();

const requestHandler = new PHPRequestHandler({
	phpFactory: async () => new PHP(await loadWebRuntime('8.4')),
	documentRoot: '/',
	absoluteUrl: scopedUrl,
	// Keep every request on the primary PHP instance and its filesystem:
	maxPhpInstances: 1,
});
const endpoint = new PHPWorker(requestHandler);

// Expose the API to app.ts before announcing the worker:
const [setApiReady, setAPIError] = exposeAPI(endpoint);
self.postMessage('worker-script-started');

// Report the API as ready once PHP has loaded:
requestHandler
	.getPrimaryPhp()
	.then((php) => endpoint.setPrimaryPHP(php))
	.then(setApiReady, setAPIError);
```

---
title: Running PHP in a web worker
description: Run PHP in a web worker to keep the browser responsive. Launch a worker from JavaScript and use it to evaluate PHP code.
slug: /developers/architecture/browser-php-worker-threads
---

# PHP Worker Threads

PHP always runs in a [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) to ensure the PHP runtime doesn't slow down the user interface of the main website.

Imagine the following code:

```html
<button onclick="for(let i=0;i<100000000;i++) {}">Freeze the page</button>
<input type="text" />
```

As soon as you click that button the browser will freeze and you won't be able to type in the input. That's just how browsers work. Whether it's a for loop or a PHP server, running intensive tasks slows down the user interface.

### Initiating web workers

Web workers are separate programs that can process heavy tasks outside of the main application. They must be initiated by the main JavaScript program living in the browser tab. Here's how:

```ts
import { consumeAPI, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';

const phpClient = consumeAPI<PHPWorker>(
	await spawnPHPWorkerThread(
		'/worker-thread.js' // Valid Worker script URL
	)
);
await phpClient.isReady();
await phpClient.run({ code: `<?php echo "Hello from the thread!";` });
```

The worker script has two jobs. `spawnPHPWorkerThread()` resolves only after the script posts the `worker-script-started` message, and `phpClient.isReady()` resolves only after the script calls the ready callback that `exposeAPI()` returns. Here is a minimal `/worker-thread.js`, written in TypeScript like the [worker in Playground's tests](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts):

```ts
import { exposeAPI, PHP, PHPWorker } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

// Tells spawnPHPWorkerThread() that the worker script is running.
self.postMessage('worker-script-started');

class MyPHPWorker extends PHPWorker {
	async initialize() {
		const php = new PHP(await loadWebRuntime('8.4'));
		await this.setPrimaryPHP(php);
	}
}

const endpoint = new MyPHPWorker();
const [setApiReady, setAPIError] = exposeAPI(endpoint);
// Resolves phpClient.isReady() in the main thread once PHP is loaded.
endpoint.initialize().then(setApiReady, setAPIError);
```

### Controlling web workers

Exchanging messages is the only way to control web workers. The main application has no access to functions or variables inside of a web worker. It can only send and receive messages using `worker.postMessage` and `worker.onmessage = function(msg) { }`.

This can be tedious, which is why Playground provides a convenient [consumeAPI](/api/universal/function/consumeAPI) function that abstracts the message exchange and exposes specific functions from the web worker. This is why we can call `phpClient.run` in the example above.

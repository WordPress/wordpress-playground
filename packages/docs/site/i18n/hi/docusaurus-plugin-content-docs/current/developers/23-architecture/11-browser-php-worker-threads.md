---
title: PHP Worker Thread
slug: /developers/architecture/browser-php-worker-threads
---

<!-- # PHP Worker Threads -->

# PHP Worker Thread

<!-- PHP always runs in a [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) to ensure the PHP runtime doesn't slow down the user interface of the main website. -->

PHP हमेशा एक [वेब वर्कर](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) में चलता है, ताकि PHP रनटाइम मुख्य वेबसाइट के यूज़र इंटरफ़ेस को धीमा न करे।

<!-- Imagine the following code: -->

इस कोड के बारे में सोचिए:

```html
<button onclick="for(let i=0;i<100000000;i++) {}">Freeze the page</button>
<input type="text" />
```

<!-- As soon as you click that button the browser will freeze and you won't be able to type in the input. That's just how browsers work. Whether it's a for loop or a PHP server, running intensive tasks slows down the user interface. -->

जैसे ही आप उस बटन पर क्लिक करेंगे, ब्राउज़र रुक जाएगा और आप इनपुट में कुछ टाइप नहीं कर पाएँगे। ब्राउज़र ऐसे ही काम करते हैं। चाहे for लूप हो या PHP सर्वर, भारी काम चलाने से यूज़र इंटरफ़ेस धीमा हो जाता है।

<!-- ### Initiating web workers -->

### वेब वर्कर शुरू करना {#initiating-web-workers}

<!-- Web workers are separate programs that can process heavy tasks outside of the main application. They must be initiated by the main JavaScript program living in the browser tab. Here's how: -->

वेब वर्कर अलग प्रोग्राम होते हैं, जो मुख्य ऐप्लिकेशन से बाहर भारी काम कर सकते हैं। इन्हें ब्राउज़र टैब में चल रहा मुख्य JavaScript प्रोग्राम ही शुरू करता है। ऐसे:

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

<!-- The worker script has two jobs. `spawnPHPWorkerThread()` resolves only after the script posts the `worker-script-started` message, and `phpClient.isReady()` resolves only after the script calls the ready callback that `exposeAPI()` returns. Here is a minimal `/worker-thread.js`, written in TypeScript like the [worker in Playground's tests](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts): -->

वर्कर स्क्रिप्ट के दो काम हैं। `spawnPHPWorkerThread()` तभी पूरा होता है जब स्क्रिप्ट `worker-script-started` मैसेज भेजती है, और `phpClient.isReady()` तभी पूरा होता है जब स्क्रिप्ट वह ready कॉलबैक चलाती है जो `exposeAPI()` लौटाता है। यह रहा एक छोटा-सा `/worker-thread.js`, जो [Playground के टेस्ट वाले वर्कर](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts) की तरह TypeScript में लिखा है:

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

<!-- ### Controlling web workers -->

### वेब वर्कर को कंट्रोल करना {#controlling-web-workers}

<!-- Exchanging messages is the only way to control web workers. The main application has no access to functions or variables inside of a web worker. It can only send and receive messages using `worker.postMessage` and `worker.onmessage = function(msg) { }`. -->

वेब वर्कर को कंट्रोल करने का एक ही तरीका है: मैसेज भेजना और पाना। मुख्य ऐप्लिकेशन, वेब वर्कर के अंदर के फ़ंक्शन या वेरिएबल तक नहीं पहुँच सकता। वह सिर्फ़ `worker.postMessage` और `worker.onmessage = function(msg) { }` से मैसेज भेज और पा सकता है।

<!-- This can be tedious, which is why Playground provides a convenient [consumeAPI](/api/universal/function/consumeAPI) function that abstracts the message exchange and exposes specific functions from the web worker. This is why we can call `phpClient.run` in the example above. -->

यह थकाऊ हो सकता है, इसीलिए Playground एक सुविधाजनक [consumeAPI](/api/universal/function/consumeAPI) फ़ंक्शन देता है, जो मैसेज के लेन-देन को छिपा देता है और वेब वर्कर के कुछ खास फ़ंक्शन सामने रखता है। इसी वजह से हम ऊपर के उदाहरण में `phpClient.run` कॉल कर पाते हैं।

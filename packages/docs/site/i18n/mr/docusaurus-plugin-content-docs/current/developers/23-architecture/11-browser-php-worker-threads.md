---
title: वेब वर्करमध्ये PHP चालवणे
description: ब्राउझर प्रतिसादक्षम ठेवण्यासाठी PHP वेब वर्करमध्ये चालवा. JavaScript मधून वर्कर सुरू करा आणि PHP कोड चालवण्यासाठी त्याचा वापर करा.
slug: /developers/architecture/browser-php-worker-threads
---

# PHP Worker Threads

<!--
# PHP Worker Threads
-->

PHP रनटाइममुळे मुख्य वेबसाईटचा युजर इंटरफेस मंदावू नये म्हणून PHP नेहमी [वेब वर्कर](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) मध्ये चालते.

<!--
PHP always runs in a [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) to ensure the PHP runtime doesn't slow down the user interface of the main website.
-->

पुढील कोडची कल्पना करा:

<!--
Imagine the following code:
-->

```html
<button onclick="for(let i=0;i<100000000;i++) {}">Freeze the page</button>
<input type="text" />
```

आपण ते बटण क्लिक करताच ब्राउझर गोठेल आणि आपल्याला इनपुटमध्ये टाइप करता येणार नाही. ब्राउझर्स असेच काम करतात. for loop असो वा PHP सर्व्हर, जड कामे चालवल्यास युजर इंटरफेस मंदावतो.

<!--
As soon as you click that button the browser will freeze and you won't be able to type in the input. That's just how browsers work. Whether it's a for loop or a PHP server, running intensive tasks slows down the user interface.
-->

### वेब वर्कर्स सुरू करणे {#initiating-web-workers}

<!--
### Initiating web workers
-->

वेब वर्कर्स हे वेगळे प्रोग्राम्स आहेत, जे मुख्य ॲप्लिकेशनच्या बाहेर जड कामे करू शकतात. ते ब्राउझर टॅबमध्ये चालणाऱ्या मुख्य JavaScript प्रोग्रामनेच सुरू करणे आवश्यक आहे. ते असे करतात:

<!--
Web workers are separate programs that can process heavy tasks outside of the main application. They must be initiated by the main JavaScript program living in the browser tab. Here's how:
-->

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

वर्कर स्क्रिप्टकडे दोन कामे असतात. स्क्रिप्टने `worker-script-started` मेसेज पाठवल्यानंतरच `spawnPHPWorkerThread()` पूर्ण होते, आणि `exposeAPI()` परत देत असलेला ready कॉलबॅक स्क्रिप्टने कॉल केल्यानंतरच `phpClient.isReady()` पूर्ण होते. [प्लेग्राउंडच्या टेस्ट्समधील वर्करप्रमाणे](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts) TypeScript मध्ये लिहिलेली ही किमान `/worker-thread.js` आहे:

<!--
The worker script has two jobs. `spawnPHPWorkerThread()` resolves only after the script posts the `worker-script-started` message, and `phpClient.isReady()` resolves only after the script calls the ready callback that `exposeAPI()` returns. Here is a minimal `/worker-thread.js`, written in TypeScript like the [worker in Playground's tests](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts):
-->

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

### वेब वर्कर्स नियंत्रित करणे {#controlling-web-workers}

<!--
### Controlling web workers
-->

मेसेजेसची देवाणघेवाण हाच वेब वर्कर्स नियंत्रित करण्याचा एकमेव मार्ग आहे. मुख्य ॲप्लिकेशनला वेब वर्करमधील फंक्शन्स किंवा व्हेरिएबल्स वापरता येत नाहीत. ते फक्त `worker.postMessage` आणि `worker.onmessage = function(msg) { }` वापरून मेसेजेस पाठवू आणि मिळवू शकते.

<!--
Exchanging messages is the only way to control web workers. The main application has no access to functions or variables inside of a web worker. It can only send and receive messages using `worker.postMessage` and `worker.onmessage = function(msg) { }`.
-->

हे कंटाळवाणे होऊ शकते, म्हणूनच प्लेग्राउंड एक सोयीस्कर [consumeAPI](/api/universal/function/consumeAPI) फंक्शन पुरवते, जे मेसेजेसची देवाणघेवाण पडद्यामागे हाताळते आणि वेब वर्करमधील विशिष्ट फंक्शन्स उपलब्ध करून देते. म्हणूनच वरील उदाहरणात आपण `phpClient.run` कॉल करू शकतो.

<!--
This can be tedious, which is why Playground provides a convenient [consumeAPI](/api/universal/function/consumeAPI) function that abstracts the message exchange and exposes specific functions from the web worker. This is why we can call `phpClient.run` in the example above.
-->

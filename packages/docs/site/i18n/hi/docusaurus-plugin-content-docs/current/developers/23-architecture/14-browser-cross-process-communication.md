---
title: प्रोसेस के बीच कम्युनिकेशन
---

<!-- # Cross-process communication -->

# प्रोसेस के बीच कम्युनिकेशन

<!-- `@php-wasm/web` uses the [Comlink](https://github.com/GoogleChromeLabs/comlink) library to turn the one-way `postMessage` available in JavaScript into a two-way communication channel. -->

`@php-wasm/web` [Comlink](https://github.com/GoogleChromeLabs/comlink) लाइब्रेरी का उपयोग करता है, ताकि JavaScript में मिलने वाले एकतरफ़ा `postMessage` को दोतरफ़ा कम्युनिकेशन चैनल में बदला जा सके।

<!-- If `postMessage` sounds unfamiliar, it's what JavaScript threads use to communicate. Please review the [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) before continuing. -->

अगर `postMessage` नया लग रहा है, तो जान लें कि JavaScript थ्रेड आपस में बात करने के लिए इसी का उपयोग करते हैं। आगे बढ़ने से पहले कृपया [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) पढ़ लें।

<!-- By default, `postMessage` does not offer any request/response mechanics. You may send messages to another thread and you may independently receive messages from it, but you can't send a message and await a response to that specific message. -->

डिफ़ॉल्ट रूप से, `postMessage` में रिक्वेस्ट/रिस्पॉन्स जैसी कोई व्यवस्था नहीं होती। आप किसी दूसरे थ्रेड को मैसेज भेज सकते हैं और उससे अलग से मैसेज पा भी सकते हैं, लेकिन आप कोई मैसेज भेजकर उसी मैसेज के जवाब का इंतज़ार नहीं कर सकते।

<!-- To quote the [Comlink](https://github.com/GoogleChromeLabs/comlink) library documentation: -->

[Comlink](https://github.com/GoogleChromeLabs/comlink) लाइब्रेरी के डॉक्यूमेंटेशन से:

<!-- **main.js** -->

**main.js**

```js
import * as Comlink from 'https://unpkg.com/comlink/dist/esm/comlink.mjs';
async function init() {
	const worker = new Worker('worker.js');
	// WebWorkers use `postMessage` and therefore work with Comlink.
	const obj = Comlink.wrap(worker);
	alert(`Counter: ${await obj.counter}`);
	await obj.inc();
	alert(`Counter: ${await obj.counter}`);
}
init();
```

<!-- **worker.js** -->

**worker.js**

```js
importScripts('https://unpkg.com/comlink/dist/umd/comlink.js');

const obj = {
	counter: 0,
	inc() {
		this.counter++;
	},
};

Comlink.expose(obj);
```

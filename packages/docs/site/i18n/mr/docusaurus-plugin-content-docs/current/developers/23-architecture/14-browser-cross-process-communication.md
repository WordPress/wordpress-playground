---
title: Comlink द्वारे प्रोसेसेसमधील संवाद
description: PHP वर्करच्या मेथड्स कॉल करण्यासाठी आणि JavaScript वापरून निकालांची वाट पाहण्यासाठी वर्डप्रेस प्लेग्राउंड Comlink आणि postMessage कसे वापरते ते पाहा.
---

# प्रोसेसेसमधील संवाद

<!--
# Cross-process communication
-->

JavaScript मध्ये उपलब्ध असलेल्या एकदिशी `postMessage` चे दुतर्फा संवाद माध्यमात रूपांतर करण्यासाठी `@php-wasm/web` [Comlink](https://github.com/GoogleChromeLabs/comlink) लायब्ररी वापरते.

<!--
`@php-wasm/web` uses the [Comlink](https://github.com/GoogleChromeLabs/comlink) library to turn the one-way `postMessage` available in JavaScript into a two-way communication channel.
-->

`postMessage` अपरिचित वाटत असल्यास, JavaScript थ्रेड्स एकमेकांशी संवाद साधण्यासाठी तेच वापरतात. पुढे जाण्यापूर्वी कृपया [MDN डॉक्युमेन्टेशन](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) पाहा.

<!--
If `postMessage` sounds unfamiliar, it's what JavaScript threads use to communicate. Please review the [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) before continuing.
-->

डीफॉल्टनुसार, `postMessage` कोणतीही रिक्वेस्ट/रिस्पॉन्स यंत्रणा देत नाही. आपण दुसऱ्या थ्रेडला मेसेजेस पाठवू शकता आणि त्याच्याकडून स्वतंत्रपणे मेसेजेस मिळवू शकता, पण एखादा मेसेज पाठवून त्याच विशिष्ट मेसेजच्या रिस्पॉन्सची वाट पाहता येत नाही.

<!--
By default, `postMessage` does not offer any request/response mechanics. You may send messages to another thread and you may independently receive messages from it, but you can't send a message and await a response to that specific message.
-->

[Comlink](https://github.com/GoogleChromeLabs/comlink) लायब्ररीच्या डॉक्युमेन्टेशनमधील उदाहरण:

<!--
To quote the [Comlink](https://github.com/GoogleChromeLabs/comlink) library documentation:
-->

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

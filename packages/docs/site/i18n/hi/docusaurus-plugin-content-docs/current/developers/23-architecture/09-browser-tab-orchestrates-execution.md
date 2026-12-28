---
title: ब्राउज़र टैब WordPress Playground को कैसे शुरू करता है
description: "WordPress Playground का बूट क्रम समझें: ब्राउज़र टैब वर्कर कैसे शुरू करता है और PHP के रिस्पॉन्स को iframe में कैसे रेंडर करता है।"
slug: /developers/architecture/browser-tab-orchestrates-execution
---

<!-- # Browser tab orchestrates the execution -->

# ब्राउज़र टैब पूरे काम का संचालन करता है

<!-- The main `index.html` ties the entire application together. It starts all the concurrent processes and displays the PHP responses. The app only lives as long as the main `index.html`. -->

मुख्य `index.html` पूरे ऐप्लिकेशन को एक साथ जोड़ती है। यही साथ-साथ चलने वाली सभी प्रोसेस शुरू करती है और PHP के रिस्पॉन्स दिखाती है। ऐप सिर्फ़ तब तक चलता है, जब तक मुख्य `index.html` खुली है।

<!-- Keep this point in mind as you read through the rest of the docs. At this point it may seem obvious, but the lines may get blurry later on. This package runs code outside of the browser tab using Web Workers, Service Workers, and Shared Workers (Personal WP already runs PHP in a Shared Worker). Some of these workers may keep running even after the browser tab with `index.html` is closed. -->

बाकी दस्तावेज़ीकरण पढ़ते समय यह बात याद रखें। अभी यह साफ़ लग सकती है, लेकिन आगे चलकर यह फ़र्क धुंधला हो सकता है। यह पैकेज Web Worker, Service Worker और Shared Worker की मदद से ब्राउज़र टैब के बाहर भी कोड चलाता है (Personal WP पहले से ही PHP को एक Shared Worker में चलाता है)। इनमें से कुछ वर्कर `index.html` वाला ब्राउज़र टैब बंद होने के बाद भी चलते रह सकते हैं।

<!-- ## Boot sequence -->

## बूट क्रम {#boot-sequence}

<!-- Here's what a boot sequence for a minimal app looks like: -->

एक छोटे से ऐप का बूट क्रम कुछ ऐसा दिखता है:

<!-- ![The boot sequence](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp) -->

![बूट क्रम](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)

<!-- The main app initiates the Iframe, the Service Worker, and the Worker Thread. Note how the main app doesn't use the PHP stack directly: it's all handled in the Worker Thread. -->

मुख्य ऐप iframe, Service Worker और Worker Thread को शुरू करता है। ध्यान दें कि मुख्य ऐप PHP स्टैक का सीधे इस्तेमाल नहीं करता: यह सारा काम Worker Thread में होता है।

<!-- Here's a simplified sketch of that boot sequence in code. It leaves out how the browser tab passes the Service Worker's requests to the Worker Thread. Playground's full version is in [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts). -->

कोड में उस बूट क्रम का एक सरल खाका यह है। इसमें यह नहीं दिखाया गया है कि ब्राउज़र टैब Service Worker की रिक्वेस्ट को Worker Thread तक कैसे पहुँचाता है। Playground का पूरा संस्करण [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts) में है।

<!-- **/index.html**: -->

**/index.html**:

```html
<script type="module" src="/app.js"></script>
<iframe id="my-app"></iframe>
```

<!-- `app.ts` and both worker scripts import npm packages such as `@php-wasm/web`, which the browser cannot load by name. Build each of them as its own entry with a bundler such as Vite, then load the built `/app.js` and point the worker URLs at the built worker files. -->

`app.ts` और दोनों वर्कर स्क्रिप्ट `@php-wasm/web` जैसे npm पैकेज इंपोर्ट करती हैं, जिन्हें ब्राउज़र नाम से लोड नहीं कर सकता। Vite जैसे किसी बंडलर से हर एक को उसकी अपनी एंट्री के रूप में बिल्ड करें, फिर बिल्ड की हुई `/app.js` लोड करें और वर्कर के यूआरएल को बिल्ड की हुई वर्कर फ़ाइलों पर सेट करें।

<!-- **/app.ts**: -->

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

<!-- Keep reading to learn how all these pieces fit together. -->

ये सभी हिस्से आपस में कैसे जुड़ते हैं, यह जानने के लिए आगे पढ़ें।

<!-- ### Data flow -->

### डेटा का प्रवाह {#data-flow}

<!-- Here's what happens whenever the iframe issues a same-domain request: -->

जब भी iframe उसी डोमेन पर कोई रिक्वेस्ट भेजता है, तो यह होता है:

<!-- ![The data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp) -->

![डेटा का प्रवाह](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)

<!-- A step-by-step breakdown: -->

हर चरण का ब्योरा:

<!--
1.  The request is intercepted by the Service Worker
2.  The Service Worker passes it to the Worker Thread
3.  The Worker Thread calls `PHP.request` to convert that request to a response
4.  The Worker Thread passes the response to the Service Worker
5.  The Service Worker provides the browser with a response
-->

1.  Service Worker रिक्वेस्ट को बीच में ही पकड़ लेता है
2.  Service Worker उसे Worker Thread को भेजता है
3.  Worker Thread उस रिक्वेस्ट को रिस्पॉन्स में बदलने के लिए `PHP.request` को कॉल करता है
4.  Worker Thread रिस्पॉन्स को Service Worker को भेजता है
5.  Service Worker ब्राउज़र को रिस्पॉन्स देता है

<!-- At this point, if the request was triggered by user clicking on a link, the browser will render PHPRequestHandler's response inside the iframe. -->

अगर यह रिक्वेस्ट उपयोगकर्ता के किसी लिंक पर क्लिक करने से शुरू हुई थी, तो अब ब्राउज़र PHPRequestHandler के रिस्पॉन्स को iframe के अंदर रेंडर करेगा।

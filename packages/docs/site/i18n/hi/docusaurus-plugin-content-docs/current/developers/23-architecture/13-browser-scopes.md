---
title: स्कोप
---

<!-- # Scopes -->

# स्कोप

<!-- Scopes keep your app working when you open it in two different browser tabs. -->

जब आप अपना ऐप दो अलग-अलग ब्राउज़र टैब में खोलते हैं, तब स्कोप उसे ठीक से चलाए रखते हैं।

<!-- The Service Worker passes the intercepted HTTP requests to the PHPRequestHandler for rendering. Technically, it sends a message through a [`BroadcastChannel`](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel) which then gets delivered to every browser tab where the application is open. This is undesirable, slow, and leads to unexpected behaviors. -->

Service Worker बीच में रोकी गई HTTP रिक्वेस्ट को रेंडर करने के लिए PHPRequestHandler को भेजता है। तकनीकी रूप से, यह एक [`BroadcastChannel`](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel) के ज़रिए मैसेज भेजता है, जो फिर हर उस ब्राउज़र टैब तक पहुँचता है जहाँ ऐप्लिकेशन खुली है। यह ठीक नहीं है, धीमा है और इससे ऐप अनचाहे ढंग से बर्ताव करता है।

<!-- Unfortunately, the Service Worker cannot directly communicate with the relevant Worker Thread. See [PR #31](https://github.com/WordPress/wordpress-playground/pull/31) and [issue #9](https://github.com/WordPress/wordpress-playground/issues/9) for more details. -->

दुर्भाग्य से, Service Worker संबंधित Worker Thread से सीधे बात नहीं कर सकता। ज़्यादा जानकारी के लिए [PR #31](https://github.com/WordPress/wordpress-playground/pull/31) और [issue #9](https://github.com/WordPress/wordpress-playground/issues/9) देखें।

<!-- Scopes enable each browser tab to: -->

स्कोप की मदद से हर ब्राउज़र टैब:

<!--
-   Brand the outgoing HTTP requests with a unique tab id
-   Ignore any `BroadcastChannel` messages with a different id
-->

-   बाहर जाने वाली HTTP रिक्वेस्ट पर एक यूनिक टैब id लगा सकता है
-   किसी दूसरी id वाले `BroadcastChannel` मैसेज को अनदेखा कर सकता है

<!-- Technically, a scope is a string included in the `PHPRequestHandler.absoluteUrl`. For example: -->

तकनीकी रूप से, स्कोप एक स्ट्रिंग है जो `PHPRequestHandler.absoluteUrl` में शामिल होती है। उदाहरण के लिए:

<!--
-   In an **unscoped app**, `/wp-login.php` would be available at `http://localhost:8778/wp-login.php`
-   In a **scoped app**, `/wp-login.php` would be available at `http://localhost:8778/scope:96253/wp-login.php`
-->

-   **बिना स्कोप वाले ऐप** में, `/wp-login.php` यहाँ मिलेगा: `http://localhost:8778/wp-login.php`
-   **स्कोप वाले ऐप** में, `/wp-login.php` यहाँ मिलेगा: `http://localhost:8778/scope:96253/wp-login.php`

<!-- The service worker is aware of this concept and will attach the `/scope:` found in the request URL to the related `BroadcastChannel` communication. -->

Service Worker इस कॉन्सेप्ट को जानता है, और रिक्वेस्ट URL में मिले `/scope:` को उससे जुड़े `BroadcastChannel` कम्युनिकेशन के साथ जोड़ देता है।

<!-- A worker thread initiated with a scoped `absoluteUrl` is said to be **scoped**: -->

जो वर्कर थ्रेड स्कोप वाले `absoluteUrl` के साथ शुरू होता है, उसे **स्कोप वाला** (scoped) कहते हैं:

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

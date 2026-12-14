---
title: ब्राउझर टॅब्समधील URL स्कोप्स
description: अनेक टॅब्स उघडे असताना HTTP रिक्वेस्ट्स योग्य PHP इन्स्टन्सकडे पाठवण्यासाठी वर्डप्रेस प्लेग्राउंड URL स्कोप्स कसे वापरते ते जाणून घ्या.
---

# स्कोप्स

<!--
# Scopes
-->

आपण आपले ॲप दोन वेगवेगळ्या ब्राउझर टॅब्समध्ये उघडता तेव्हा स्कोप्समुळे ते व्यवस्थित चालत राहते.

<!--
Scopes keep your app working when you open it in two different browser tabs.
-->

Service Worker मध्येच अडवलेल्या HTTP रिक्वेस्ट्स रेंडरिंगसाठी PHPRequestHandler कडे पाठवतो. तांत्रिकदृष्ट्या, तो [`BroadcastChannel`](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel) द्वारे मेसेज पाठवतो, जो मग ॲप्लिकेशन उघडलेल्या प्रत्येक ब्राउझर टॅबपर्यंत पोहोचतो. हे अनावश्यक, धीमे आहे आणि त्यामुळे अनपेक्षित वर्तन घडते.

<!--
The Service Worker passes the intercepted HTTP requests to the PHPRequestHandler for rendering. Technically, it sends a message through a [`BroadcastChannel`](https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel) which then gets delivered to every browser tab where the application is open. This is undesirable, slow, and leads to unexpected behaviors.
-->

दुर्दैवाने, Service Worker संबंधित Worker Thread शी थेट संवाद साधू शकत नाही. अधिक तपशीलांसाठी [PR #31](https://github.com/WordPress/wordpress-playground/pull/31) आणि [इश्यू #9](https://github.com/WordPress/wordpress-playground/issues/9) पाहा.

<!--
Unfortunately, the Service Worker cannot directly communicate with the relevant Worker Thread. See [PR #31](https://github.com/WordPress/wordpress-playground/pull/31) and [issue #9](https://github.com/WordPress/wordpress-playground/issues/9) for more details.
-->

स्कोप्समुळे प्रत्येक ब्राउझर टॅब पुढील गोष्टी करू शकतो:

-   बाहेर जाणाऱ्या HTTP रिक्वेस्ट्सवर एक युनिक टॅब id लावणे
-   वेगळा id असलेले कोणतेही `BroadcastChannel` मेसेजेस दुर्लक्षित करणे

<!--
Scopes enable each browser tab to:

-   Brand the outgoing HTTP requests with a unique tab id
-   Ignore any `BroadcastChannel` messages with a different id
-->

तांत्रिकदृष्ट्या, स्कोप म्हणजे `PHPRequestHandler.absoluteUrl` मध्ये समाविष्ट केलेली एक स्ट्रिंग. उदाहरणार्थ:

-   **स्कोप नसलेल्या ॲपमध्ये**, `/wp-login.php` हे `http://localhost:8778/wp-login.php` येथे उपलब्ध असेल
-   **स्कोप असलेल्या ॲपमध्ये**, `/wp-login.php` हे `http://localhost:8778/scope:96253/wp-login.php` येथे उपलब्ध असेल

<!--
Technically, a scope is a string included in the `PHPRequestHandler.absoluteUrl`. For example:

-   In an **unscoped app**, `/wp-login.php` would be available at `http://localhost:8778/wp-login.php`
-   In a **scoped app**, `/wp-login.php` would be available at `http://localhost:8778/scope:96253/wp-login.php`
-->

सर्व्हिस वर्करला ही संकल्पना माहीत असते, आणि तो रिक्वेस्ट URL मध्ये सापडलेला `/scope:` संबंधित `BroadcastChannel` संवादाला जोडतो.

<!--
The service worker is aware of this concept and will attach the `/scope:` found in the request URL to the related `BroadcastChannel` communication.
-->

स्कोप असलेल्या `absoluteUrl` सह सुरू केलेल्या worker thread ला **स्कोप्ड** म्हणतात:

<!--
A worker thread initiated with a scoped `absoluteUrl` is said to be **scoped**:
-->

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

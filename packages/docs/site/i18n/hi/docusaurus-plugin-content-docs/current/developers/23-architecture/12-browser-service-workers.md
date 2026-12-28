---
title: Service Worker
slug: /developers/architecture/browser-service-workers
---

<!-- # Service Workers -->

# Service Worker

<!-- [A Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) is used to handle the HTTP traffic using the in-browser [`PHPRequestHandler`](/developers/architecture/browser-concepts). -->

ब्राउज़र के अंदर चलने वाले [`PHPRequestHandler`](/developers/architecture/browser-concepts) से HTTP ट्रैफ़िक संभालने के लिए [एक Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) का उपयोग होता है।

<!-- Imagine your PHP script renders the following page [in the iframe viewport](/developers/architecture/browser-iframe-rendering): -->

मान लीजिए, आपकी PHP स्क्रिप्ट [iframe व्यूपोर्ट में](/developers/architecture/browser-iframe-rendering) यह पेज रेंडर करती है:

```html
<html>
	<head>
		<title>John's Website</title>
	</head>
	<body>
		<a href="/">Homepage</a>
		<a href="/blog">Blog</a>
		<a href="/contact">Contact</a>
	</body>
</html>
```

<!-- When the user clicks, say, the `Blog` link, the browser would normally send an HTTP request to the remote server to fetch the `/blog` page and then display it instead of the current iframe contents. However, our app isn't running on the remote server. The browser would just display a 404 page. -->

जब यूज़र, मान लीजिए, `Blog` लिंक पर क्लिक करता है, तो आम तौर पर ब्राउज़र `/blog` पेज लाने के लिए रिमोट सर्वर को एक HTTP रिक्वेस्ट भेजता और फिर iframe के मौजूदा कंटेंट की जगह वह पेज दिखाता। लेकिन हमारा ऐप रिमोट सर्वर पर नहीं चल रहा है। ब्राउज़र बस एक 404 पेज दिखा देगा।

<!-- Enter [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers): a tool to intercept the HTTP requests and handle them inside the browser: -->

यहीं [Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) काम आते हैं। ये HTTP रिक्वेस्ट को बीच में रोककर ब्राउज़र के अंदर ही संभालने का एक टूल हैं:

<!-- ![Service worker data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp) -->

![Service Worker का डेटा फ़्लो](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)

<!-- ### Service Worker setup -->

### Service Worker सेटअप {#service-worker-setup}

<!-- The main application living in `/index.html` is responsible for registering the service worker. -->

Service Worker को रजिस्टर करने की ज़िम्मेदारी `/index.html` में चल रहे मुख्य ऐप्लिकेशन की है।

<!-- Here's a simplified sketch of the setup: -->

सेटअप का एक आसान-सा खाका ऐसा दिखता है:

<!-- **/app.js:** -->

**/app.js:**

```js
async function main() {
	// Must point to a valid Service Worker implementation:
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	// Wait until the Service Worker is active:
	await navigator.serviceWorker.ready;
}
main();
```

<!-- You will also need a separate `/service-worker.js` file that actually intercepts and routes the HTTP requests. Here's a simplified sketch of one: -->

आपको एक अलग `/service-worker.js` फ़ाइल भी चाहिए, जो असल में HTTP रिक्वेस्ट को बीच में रोकती है और सही जगह भेजती है। उसका एक आसान-सा खाका ऐसा दिखता है:

<!-- **/service-worker.js**: -->

**/service-worker.js**:

```js
import { getURLScope, isURLScoped, setURLScope } from '@php-wasm/scopes';
import { convertFetchEventToPHPRequest } from '@php-wasm/web-service-worker';

self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);
	if (url.origin !== self.location.origin) {
		return;
	}

	// Passes the HTTP requests to scoped URLs to the browser tab,
	// which forwards them to the Worker Thread.
	if (isURLScoped(url)) {
		event.respondWith(convertFetchEventToPHPRequest(event));
		return;
	}

	// A same-origin link on a scoped page, such as /blog, loses the
	// scope. Redirect it to the scoped URL so the next click keeps it.
	const referrer = event.request.referrer
		? new URL(event.request.referrer)
		: null;
	if (referrer && referrer.origin === url.origin && isURLScoped(referrer)) {
		event.respondWith(
			Response.redirect(setURLScope(url, getURLScope(referrer)), 307)
		);
	}
});
```

<!-- Playground's own Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), handles many more cases, such as caching, redirects and offline mode. -->

Playground का अपना Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), इससे कहीं ज़्यादा मामलों को संभालता है, जैसे कैशिंग, रीडायरेक्ट और ऑफ़लाइन मोड।

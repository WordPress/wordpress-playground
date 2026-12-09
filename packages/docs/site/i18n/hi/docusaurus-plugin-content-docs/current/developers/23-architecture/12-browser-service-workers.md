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

<!-- Here's the minimal setup: -->

सबसे छोटा सेटअप ऐसा दिखता है:

<!-- **/app.js:** -->

**/app.js:**

```js
import { registerServiceWorker } from '@php-wasm/web';

function main() {
	await registerServiceWorker(
		phpClient,
		"default", // PHP instance scope
		"/sw.js",  // Must point to a valid Service Worker implementation.
		"1"        // Service worker version, used for reloading the script.
	);

}
```

<!-- You will also need a separate `/service-worker.js` file that actually intercepts and routes the HTTP requests. Here's what a minimal implementation looks like: -->

आपको एक अलग `/service-worker.js` फ़ाइल भी चाहिए, जो असल में HTTP रिक्वेस्ट को बीच में रोकती है और सही जगह भेजती है। सबसे छोटा इम्प्लीमेंटेशन ऐसा दिखता है:

<!-- **/service-worker.js**: -->

**/service-worker.js**:

```js
import { initializeServiceWorker } from '@php-wasm/web';

// Intercepts all HTTP traffic on the current domain and
// passes it to the Worker Thread.
initializeServiceWorker();
```

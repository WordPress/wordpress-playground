---
title: सर्व्हिस वर्कर्सद्वारे HTTP रिक्वेस्ट्सचे राउटिंग
description: सर्व्हिस वर्कर वर्डप्रेस प्लेग्राउंडच्या iframes मधून येणाऱ्या HTTP रिक्वेस्ट्स मध्येच अडवून रेंडरिंगसाठी PHP कडे कसा पाठवतो ते पाहा.
slug: /developers/architecture/browser-service-workers
---

# Service Workers

<!--
# Service Workers
-->

ब्राउझरमधील [`PHPRequestHandler`](/developers/architecture/browser-concepts) वापरून HTTP ट्रॅफिक हाताळण्यासाठी [Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) वापरला जातो.

<!--
[A Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) is used to handle the HTTP traffic using the in-browser [`PHPRequestHandler`](/developers/architecture/browser-concepts).
-->

कल्पना करा की आपली PHP स्क्रिप्ट [iframe व्ह्यूपोर्टमध्ये](/developers/architecture/browser-iframe-rendering) पुढील पृष्ठ रेंडर करते:

<!--
Imagine your PHP script renders the following page [in the iframe viewport](/developers/architecture/browser-iframe-rendering):
-->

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

युजरने, समजा, `Blog` लिंकवर क्लिक केल्यास, ब्राउझर सामान्यपणे `/blog` पृष्ठ मिळवण्यासाठी रिमोट सर्व्हरला HTTP रिक्वेस्ट पाठवेल आणि मग iframe मधील सध्याच्या मजकुराऐवजी ते दाखवेल. मात्र, आपले ॲप रिमोट सर्व्हरवर चालत नाही. ब्राउझर फक्त 404 पृष्ठ दाखवेल.

<!--
When the user clicks, say, the `Blog` link, the browser would normally send an HTTP request to the remote server to fetch the `/blog` page and then display it instead of the current iframe contents. However, our app isn't running on the remote server. The browser would just display a 404 page.
-->

इथे [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) कामी येतात: HTTP रिक्वेस्ट्स मध्येच अडवून त्या ब्राउझरमध्येच हाताळणारे साधन:

<!--
Enter [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers): a tool to intercept the HTTP requests and handle them inside the browser:
-->

![सर्व्हिस वर्कर डेटा फ्लो](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)

<!--
![Service worker data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)
-->

### Service Worker सेटअप {#service-worker-setup}

<!--
### Service Worker setup
-->

सर्व्हिस वर्कर नोंदवण्याची जबाबदारी `/index.html` मध्ये चालणाऱ्या मुख्य ॲप्लिकेशनची आहे.

<!--
The main application living in `/index.html` is responsible for registering the service worker.
-->

सेटअपचे हे सोपे रूप आहे:

<!--
Here's a simplified sketch of the setup:
-->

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

HTTP रिक्वेस्ट्स प्रत्यक्षात मध्येच अडवून त्यांचे राउटिंग करणारी एक वेगळी `/service-worker.js` फाईलही आपल्याला लागेल. तिचे हे सोपे रूप आहे:

<!--
You will also need a separate `/service-worker.js` file that actually intercepts and routes the HTTP requests. Here's a simplified sketch of one:
-->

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

प्लेग्राउंडचा स्वतःचा Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), कॅशिंग, रीडायरेक्ट्स आणि ऑफलाइन मोड यांसारख्या आणखी अनेक परिस्थिती हाताळतो.

<!--
Playground's own Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), handles many more cases, such as caching, redirects and offline mode.
-->

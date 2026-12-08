---
title: ServiceWorker और Worker Thread के साथ ब्राउज़र में PHP ऐप चलाना
slug: /developers/architecture/browser-concepts
---

<!-- # Running PHP apps in the browser with ServiceWorkers and Worker Threads -->

# ServiceWorker और Worker Thread के साथ ब्राउज़र में PHP ऐप चलाना

<!-- On a high level, WordPress Playground works in web browsers as follows: -->

मोटे तौर पर, WordPress Playground वेब ब्राउज़र में इस तरह काम करता है:

<!--
- The `index.html` file on playground.wordpress.net loads the `remote.html` file via an `<iframe src="/remote.html">`.
- `remote.html` starts a Worker Thread and a ServiceWorker and sends back the download progress information.
- The Worker Thread starts PHP and populates the filesystem with a WordPress patched to run on SQLite.
- The ServiceWorker starts intercepting all HTTP requests and forwarding them to the Worker Thread.
- `remote.html` creates an `<iframe src="/index.php">`, and the Service Worker forwards the `index.php` request to the Worker Thread where the WordPress homepage is rendered.
-->

- playground.wordpress.net पर मौजूद `index.html` फ़ाइल `<iframe src="/remote.html">` के ज़रिए `remote.html` फ़ाइल लोड करती है।
- `remote.html` एक Worker Thread और एक ServiceWorker शुरू करती है और डाउनलोड की प्रगति की जानकारी वापस भेजती है।
- Worker Thread, PHP शुरू करता है और फ़ाइल सिस्टम में ऐसा WordPress डालता है, जिसे SQLite पर चलने के लिए पैच किया गया है।
- ServiceWorker सभी HTTP रिक्वेस्ट को बीच में रोककर Worker Thread तक भेजना शुरू करता है।
- `remote.html` एक `<iframe src="/index.php">` बनाती है, और Service Worker, `index.php` की रिक्वेस्ट को Worker Thread तक भेजता है, जहाँ WordPress का होमपेज रेंडर होता है।

<!-- Visually, it looks like this: -->

चित्र में यह ऐसा दिखता है:

<!-- ![Architecture overview](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/architecture-overview.webp) -->

![आर्किटेक्चर का सारांश](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/architecture-overview.webp)

<!-- ## High-level ideas -->

## मुख्य विचार {#high-level-ideas}

<!-- The [`@php-wasm/web`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/) is built on top of the following ideas: -->

[`@php-wasm/web`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/) इन विचारों पर बना है:

<!--
- [**Browser tab orchestrates everything**](/developers/architecture/browser-tab-orchestrates-execution) – The browser tab is the main program. Closing or reloading it means destroying the entire execution environment.
- [**Iframe-based rendering**](/developers/architecture/browser-iframe-rendering) – Every response produced by the PHP server must be rendered in an iframe to avoid reloading the browser tab when the user clicks on a link.
- [**PHP Worker Thread**](/developers/architecture/browser-php-worker-threads) – The PHP server is slow and must run in a web worker, otherwise handling requests freezes the website UI.
- [**Service Worker routing**](/developers/architecture/browser-service-workers) – All HTTP requests originating in that iframe must be intercepted by a Service worker and passed on to the PHP worker thread for rendering.
-->

- [**ब्राउज़र टैब सब कुछ संभालता है**](/developers/architecture/browser-tab-orchestrates-execution): ब्राउज़र टैब ही मुख्य प्रोग्राम है। इसे बंद या रीलोड करने का मतलब है पूरे एक्ज़िक्यूशन एनवायरनमेंट को खत्म कर देना।
- [**iframe में रेंडरिंग**](/developers/architecture/browser-iframe-rendering): PHP सर्वर का हर रिस्पॉन्स एक iframe में रेंडर होना चाहिए, ताकि यूज़र के किसी लिंक पर क्लिक करने पर ब्राउज़र टैब रीलोड न हो।
- [**PHP Worker Thread**](/developers/architecture/browser-php-worker-threads): PHP सर्वर धीमा है और उसे एक वेब वर्कर में चलना चाहिए, वरना रिक्वेस्ट संभालते समय वेबसाइट का UI रुक जाता है।
- [**Service Worker से रूटिंग**](/developers/architecture/browser-service-workers): उस iframe से आने वाली सभी HTTP रिक्वेस्ट को एक Service Worker बीच में रोके और रेंडरिंग के लिए PHP Worker Thread तक पहुँचाए।

---
title: वेब वर्कर्स वापरून ब्राउझरमध्ये PHP चालवणे
description: प्लेग्राउंड PHP लोकल पातळीवर कसे चालवते ते पाहण्यासाठी iframe, सर्व्हिस वर्कर आणि PHP वर्करमधून जाणाऱ्या वर्डप्रेस रिक्वेस्टचा मागोवा घ्या.
slug: /developers/architecture/browser-concepts
---

# ServiceWorkers आणि Worker Threads वापरून ब्राउझरमध्ये PHP ॲप्स चालवणे

<!--
# Running PHP apps in the browser with ServiceWorkers and Worker Threads
-->

ढोबळमानाने, वर्डप्रेस प्लेग्राउंड वेब ब्राउझर्समध्ये असे काम करते:

- playground.wordpress.net वरील `index.html` फाईल `<iframe src="/remote.html">` द्वारे `remote.html` फाईल लोड करते.
- `remote.html` एक Worker Thread आणि एक ServiceWorker सुरू करते आणि डाउनलोडच्या प्रगतीची माहिती परत पाठवते.
- Worker Thread PHP सुरू करते आणि SQLite वर चालण्यासाठी पॅच केलेल्या वर्डप्रेसने फाईलसिस्टिम भरते.
- ServiceWorker सर्व HTTP रिक्वेस्ट्स मध्येच अडवू लागतो आणि त्या Worker Thread कडे पाठवतो.
- `remote.html` एक `<iframe src="/index.php">` तयार करते, आणि Service Worker `index.php` रिक्वेस्ट Worker Thread कडे पाठवतो, जिथे वर्डप्रेसचे मुख्यपृष्ठ रेंडर होते.

<!--
On a high level, WordPress Playground works in web browsers as follows:

- The `index.html` file on playground.wordpress.net loads the `remote.html` file via an `<iframe src="/remote.html">`.
- `remote.html` starts a Worker Thread and a ServiceWorker and sends back the download progress information.
- The Worker Thread starts PHP and populates the filesystem with a WordPress patched to run on SQLite.
- The ServiceWorker starts intercepting all HTTP requests and forwarding them to the Worker Thread.
- `remote.html` creates an `<iframe src="/index.php">`, and the Service Worker forwards the `index.php` request to the Worker Thread where the WordPress homepage is rendered.
-->

चित्ररूपात, ते असे दिसते:

<!--
Visually, it looks like this:
-->

![आर्किटेक्चरचा आढावा](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/architecture-overview.webp)

<!--
![Architecture overview](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/architecture-overview.webp)
-->

## मुख्य संकल्पना {#high-level-ideas}

<!--
## High-level ideas
-->

[`@php-wasm/web`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/) पुढील संकल्पनांवर आधारित आहे:

- [**ब्राउझर टॅब सर्वकाही चालवतो**](/developers/architecture/browser-tab-orchestrates-execution) – ब्राउझर टॅब हा मुख्य प्रोग्राम आहे. तो बंद किंवा रीलोड करणे म्हणजे संपूर्ण एक्झिक्युशन वातावरण नष्ट करणे.
- [**Iframe-आधारित रेंडरिंग**](/developers/architecture/browser-iframe-rendering) – युजरने लिंकवर क्लिक केल्यावर ब्राउझर टॅब रीलोड होऊ नये म्हणून, PHP सर्व्हरने तयार केलेला प्रत्येक रिस्पॉन्स iframe मध्ये रेंडर करणे आवश्यक आहे.
- [**PHP Worker Thread**](/developers/architecture/browser-php-worker-threads) – PHP सर्व्हर धीमा आहे आणि तो वेब वर्करमध्ये चालवणे आवश्यक आहे, नाहीतर रिक्वेस्ट्स हाताळताना वेबसाईटचा UI गोठतो.
- [**Service Worker राउटिंग**](/developers/architecture/browser-service-workers) – त्या iframe मधून येणाऱ्या सर्व HTTP रिक्वेस्ट्स Service worker ने मध्येच अडवून रेंडरिंगसाठी PHP worker thread कडे पाठवणे आवश्यक आहे.

<!--
The [`@php-wasm/web`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/) is built on top of the following ideas:

- [**Browser tab orchestrates everything**](/developers/architecture/browser-tab-orchestrates-execution) – The browser tab is the main program. Closing or reloading it means destroying the entire execution environment.
- [**Iframe-based rendering**](/developers/architecture/browser-iframe-rendering) – Every response produced by the PHP server must be rendered in an iframe to avoid reloading the browser tab when the user clicks on a link.
- [**PHP Worker Thread**](/developers/architecture/browser-php-worker-threads) – The PHP server is slow and must run in a web worker, otherwise handling requests freezes the website UI.
- [**Service Worker routing**](/developers/architecture/browser-service-workers) – All HTTP requests originating in that iframe must be intercepted by a Service worker and passed on to the PHP worker thread for rendering.
-->

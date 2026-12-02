---
title: WebAssembly PHP
slug: /developers/architecture/wasm-php-overview
---

<!-- # WebAssembly PHP -->

# WebAssembly PHP

<!-- WordPress Playground builds [the PHP interpreter](https://github.com/php/php-src) to WebAssembly using [Emscripten](https://emscripten.org/docs/porting/networking.html) and a [dedicated pipeline](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile). -->

WordPress Playground [Emscripten](https://emscripten.org/docs/porting/networking.html) और एक [खास पाइपलाइन](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile) की मदद से [PHP इंटरप्रेटर](https://github.com/php/php-src) को WebAssembly में बिल्ड करता है।

<!-- ![Building C programs to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-general.webp) -->

![C प्रोग्राम को WebAssembly में बिल्ड करना](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-general.webp)

<!-- Building PHP to WebAssembly is very similar to building vanilla PHP. The wasm build required [adjusting a function signature here](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php7.1.patch#L8-L9), [forcing a config variable there](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile#L495), and applying [a few small patches](https://github.com/WordPress/wordpress-playground/tree/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets), but there are relatively few adjustments involved. -->

PHP को WebAssembly में बिल्ड करना काफ़ी हद तक सामान्य PHP बिल्ड करने जैसा ही है। wasm बिल्ड के लिए [कहीं एक फ़ंक्शन सिग्नेचर बदलना पड़ा](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php7.1.patch#L8-L9), [कहीं एक कॉन्फ़िग वैरिएबल ज़बरदस्ती सेट करना पड़ा](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile#L495) और [कुछ छोटे पैच](https://github.com/WordPress/wordpress-playground/tree/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets) लगाने पड़े, लेकिन कुल मिलाकर बदलाव कम ही हैं।

<!-- ![Building PHP to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php.webp) -->

![PHP को WebAssembly में बिल्ड करना](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php.webp)

<!-- However, vanilla PHP builds aren't very useful in the browser. As server software, PHP doesn't have a JavaScript API to pass the request body, upload files, or populate the `php://stdin` stream. WordPress Playground had to build one from scratch. The WebAssembly binary comes with a [dedicated PHP API module](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php_wasm.c) written in C and a [JavaScript PHP class](https://github.com/WordPress/wordpress-playground/blob/da38192af57a95699d8731c855b82ac0222df61b/packages/php-wasm/common/src/lib/php.ts) that exposes methods like writeFile() or run(). -->

लेकिन सामान्य PHP बिल्ड ब्राउज़र में ज़्यादा काम के नहीं हैं। सर्वर सॉफ़्टवेयर होने की वजह से PHP में रिक्वेस्ट बॉडी भेजने, फ़ाइलें अपलोड करने या `php://stdin` स्ट्रीम भरने के लिए कोई JavaScript API नहीं है। WordPress Playground को यह API शुरू से बनाना पड़ा। WebAssembly बाइनरी के साथ C में लिखा एक [खास PHP API मॉड्यूल](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php_wasm.c) और एक [JavaScript PHP क्लास](https://github.com/WordPress/wordpress-playground/blob/da38192af57a95699d8731c855b82ac0222df61b/packages/php-wasm/common/src/lib/php.ts) आती है, जो writeFile() या run() जैसे मेथड उपलब्ध कराती है।

<!-- Because every PHP version is just a static .wasm file, the PHP version switcher is actually pretty boring. It simply tells the browser to download, for example, `php_7_4.wasm` instead of, say, `php_8_2.wasm`. -->

हर PHP वर्ज़न बस एक स्टैटिक .wasm फ़ाइल है, इसलिए PHP वर्ज़न स्विचर असल में काफ़ी सीधा-सादा है। यह ब्राउज़र को बस इतना बताता है कि, उदाहरण के लिए, `php_8_2.wasm` की जगह `php_7_4.wasm` डाउनलोड करे।

<!-- ![Building different versions of PHP to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php-versions.webp) -->

![PHP के अलग-अलग वर्ज़न को WebAssembly में बिल्ड करना](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php-versions.webp)

<!-- ### Networking support varies between platforms -->

### नेटवर्किंग सपोर्ट हर प्लेटफ़ॉर्म पर अलग है {#networking-support-varies-between-platforms}

<!-- When it comes to networking, WebAssembly programs are limited to calling JavaScript APIs. It is a safety feature, but also presents a challenge. How do you support low-level, synchronous networking code used by PHP with the high-level asynchronous APIs available in JavaScript? -->

नेटवर्किंग के मामले में WebAssembly प्रोग्राम सिर्फ़ JavaScript API को कॉल कर सकते हैं। यह एक सुरक्षा फ़ीचर है, लेकिन इससे एक चुनौती भी आती है: PHP जिस लो-लेवल, सिंक्रोनस नेटवर्किंग कोड का इस्तेमाल करता है, उसे JavaScript में मौजूद हाई-लेवल एसिंक्रोनस API से कैसे चलाया जाए?

<!-- In Node.js, the answer involves a WebSocket to TCP socket proxy, [Asyncify](https://emscripten.org/docs/porting/asyncify.html), and patching deep PHP internals like php_select. It's complex, but there's a reward. The Node.js-targeted PHP build can request web APIs, install composer packages, and even connect to a MySQL server. -->

Node.js में इसका जवाब है एक WebSocket से TCP सॉकेट प्रॉक्सी, [Asyncify](https://emscripten.org/docs/porting/asyncify.html), और php_select जैसे PHP के गहरे अंदरूनी हिस्सों में पैच। यह जटिल है, लेकिन इसका फ़ायदा भी है: Node.js के लिए बना PHP बिल्ड वेब API को रिक्वेस्ट भेज सकता है, composer पैकेज इंस्टॉल कर सकता है और MySQL सर्वर से कनेक्ट भी हो सकता है।

<!-- In the browser, networking is supported in two ways: -->

ब्राउज़र में नेटवर्किंग दो तरीकों से काम करती है:

<!--
- A fast transport that translates `wp_safe_remote_get` calls into `fetch()` calls.
- A slower transport for other HTTP and HTTPS calls. It translates plain HTTP requests into `fetch()` calls directly, [parses the TLS transmission](https://github.com/WordPress/wordpress-playground/pull/1926) initiated by PHP for HTTPS requests and translates it to a `fetch()` call, and rejects other protocols.
-->

- एक तेज़ ट्रांसपोर्ट, जो `wp_safe_remote_get` कॉल को `fetch()` कॉल में बदलता है।
- बाकी HTTP और HTTPS कॉल के लिए एक धीमा ट्रांसपोर्ट। यह सामान्य HTTP रिक्वेस्ट को सीधे `fetch()` कॉल में बदलता है, HTTPS रिक्वेस्ट के लिए PHP के शुरू किए गए [TLS ट्रांसमिशन को पार्स करता है](https://github.com/WordPress/wordpress-playground/pull/1926) और उसे `fetch()` कॉल में बदलता है, और बाकी प्रोटोकॉल को अस्वीकार कर देता है।

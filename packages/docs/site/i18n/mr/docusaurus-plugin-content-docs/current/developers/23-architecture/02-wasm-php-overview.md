---
title: PHP WebAssembly वर कसे चालते
description: वर्डप्रेस प्लेग्राउंड PHP चे WebAssembly मध्ये कंपायलेशन कसे करते, PHP JavaScript ला कसे उपलब्ध करून देते, आणि ब्राउझर्समध्ये नेटवर्किंग कसे हाताळते ते पाहा.
slug: /developers/architecture/wasm-php-overview
---

# WebAssembly PHP

<!--
# WebAssembly PHP
-->

वर्डप्रेस प्लेग्राउंड [Emscripten](https://emscripten.org/docs/porting/networking.html) आणि एका [खास पाइपलाइन](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile) चा वापर करून [PHP इंटरप्रिटर](https://github.com/php/php-src) WebAssembly मध्ये बिल्ड करते.

<!--
WordPress Playground builds [the PHP interpreter](https://github.com/php/php-src) to WebAssembly using [Emscripten](https://emscripten.org/docs/porting/networking.html) and a [dedicated pipeline](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile).
-->

![C प्रोग्राम्स WebAssembly मध्ये बिल्ड करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-general.webp)

<!--
![Building C programs to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-general.webp)
-->

PHP WebAssembly मध्ये बिल्ड करणे हे साधे (vanilla) PHP बिल्ड करण्यासारखेच आहे. wasm बिल्डसाठी [इथे एका फंक्शनची सिग्नेचर बदलावी लागली](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php7.1.patch#L8-L9), [तिथे एक कॉनफिग व्हेरिएबल सक्तीने सेट करावा लागला](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile#L495), आणि [काही छोटे पॅचेस](https://github.com/WordPress/wordpress-playground/tree/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets) लावावे लागले, पण त्यात तुलनेने फारच कमी बदल आहेत.

<!--
Building PHP to WebAssembly is very similar to building vanilla PHP. The wasm build required [adjusting a function signature here](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php7.1.patch#L8-L9), [forcing a config variable there](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/Dockerfile#L495), and applying [a few small patches](https://github.com/WordPress/wordpress-playground/tree/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets), but there are relatively few adjustments involved.
-->

![PHP WebAssembly मध्ये बिल्ड करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php.webp)

<!--
![Building PHP to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php.webp)
-->

मात्र, साधे PHP बिल्ड्स ब्राउझरमध्ये फारसे उपयोगी नसतात. सर्व्हर सॉफ्टवेअर असल्याने, रिक्वेस्ट बॉडी पाठवण्यासाठी, फाईल्स अपलोड करण्यासाठी किंवा `php://stdin` स्ट्रीम भरण्यासाठी PHP कडे JavaScript API नाही. वर्डप्रेस प्लेग्राउंडला तो अगदी सुरुवातीपासून तयार करावा लागला. WebAssembly बायनरीसोबत C मध्ये लिहिलेले [खास PHP API मॉड्यूल](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php_wasm.c) आणि writeFile() किंवा run() सारख्या मेथड्स उपलब्ध करून देणारा [JavaScript PHP क्लास](https://github.com/WordPress/wordpress-playground/blob/da38192af57a95699d8731c855b82ac0222df61b/packages/php-wasm/common/src/lib/php.ts) येतो.

<!--
However, vanilla PHP builds aren't very useful in the browser. As server software, PHP doesn't have a JavaScript API to pass the request body, upload files, or populate the `php://stdin` stream. WordPress Playground had to build one from scratch. The WebAssembly binary comes with a [dedicated PHP API module](https://github.com/WordPress/wordpress-playground/blob/0d451c33936a8db5b7a158fa8aad288c19370a7d/packages/php-wasm/compile/build-assets/php_wasm.c) written in C and a [JavaScript PHP class](https://github.com/WordPress/wordpress-playground/blob/da38192af57a95699d8731c855b82ac0222df61b/packages/php-wasm/common/src/lib/php.ts) that exposes methods like writeFile() or run().
-->

प्रत्येक PHP आवृत्ती ही फक्त एक स्टॅटिक .wasm फाईल असल्यामुळे, PHP आवृत्ती बदलण्याचा पर्याय खरे तर अगदीच साधा आहे. तो फक्त ब्राउझरला, उदाहरणार्थ, `php_8_2.wasm` ऐवजी `php_7_4.wasm` डाउनलोड करायला सांगतो.

<!--
Because every PHP version is just a static .wasm file, the PHP version switcher is actually pretty boring. It simply tells the browser to download, for example, `php_7_4.wasm` instead of, say, `php_8_2.wasm`.
-->

![PHP च्या वेगवेगळ्या आवृत्त्या WebAssembly मध्ये बिल्ड करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php-versions.webp)

<!--
![Building different versions of PHP to WebAssembly](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/c-programs-php-versions.webp)
-->

### नेटवर्किंगचा सपोर्ट प्लॅटफॉर्मनुसार बदलतो {#networking-support-varies-between-platforms}

<!--
### Networking support varies between platforms
-->

नेटवर्किंगचा विचार केल्यास, WebAssembly प्रोग्राम्स फक्त JavaScript APIs कॉल करू शकतात. हे एक सुरक्षा वैशिष्ट्य आहे, पण त्यामुळे एक आव्हानही निर्माण होते. JavaScript मध्ये उपलब्ध असलेल्या उच्च-स्तरीय असिंक्रोनस APIs वापरून, PHP वापरत असलेल्या खालच्या स्तरावरील, सिंक्रोनस नेटवर्किंग कोडला सपोर्ट कसा द्यायचा?

<!--
When it comes to networking, WebAssembly programs are limited to calling JavaScript APIs. It is a safety feature, but also presents a challenge. How do you support low-level, synchronous networking code used by PHP with the high-level asynchronous APIs available in JavaScript?
-->

Node.js मध्ये, ह्याचे उत्तर म्हणजे WebSocket ते TCP सॉकेट प्रॉक्सी, [Asyncify](https://emscripten.org/docs/porting/asyncify.html), आणि php_select सारख्या PHP च्या खोलवरच्या अंतर्गत भागांमध्ये पॅचेस. हे गुंतागुंतीचे आहे, पण त्याचा फायदाही आहे. Node.js साठीचा PHP बिल्ड वेब APIs ना रिक्वेस्ट पाठवू शकतो, composer पॅकेजेस इन्स्टॉल करू शकतो, आणि MySQL सर्व्हरशी कनेक्टही होऊ शकतो.

<!--
In Node.js, the answer involves a WebSocket to TCP socket proxy, [Asyncify](https://emscripten.org/docs/porting/asyncify.html), and patching deep PHP internals like php_select. It's complex, but there's a reward. The Node.js-targeted PHP build can request web APIs, install composer packages, and even connect to a MySQL server.
-->

ब्राउझरमध्ये, नेटवर्किंगला दोन प्रकारे सपोर्ट आहे:

- `wp_safe_remote_get` कॉल्सचे `fetch()` कॉल्समध्ये रूपांतर करणारे वेगवान ट्रान्सपोर्ट.
- इतर HTTP आणि HTTPS कॉल्ससाठी तुलनेने धीमे ट्रान्सपोर्ट. ते साध्या HTTP रिक्वेस्ट्सचे थेट `fetch()` कॉल्समध्ये रूपांतर करते, HTTPS रिक्वेस्ट्ससाठी PHP ने सुरू केलेले [TLS ट्रान्समिशन पार्स करते](https://github.com/WordPress/wordpress-playground/pull/1926) आणि त्याचे `fetch()` कॉलमध्ये रूपांतर करते, आणि इतर प्रोटोकॉल्स नाकारते.

<!--
In the browser, networking is supported in two ways:

- A fast transport that translates `wp_safe_remote_get` calls into `fetch()` calls.
- A slower transport for other HTTP and HTTPS calls. It translates plain HTTP requests into `fetch()` calls directly, [parses the TLS transmission](https://github.com/WordPress/wordpress-playground/pull/1926) initiated by PHP for HTTPS requests and translates it to a `fetch()` call, and rejects other protocols.
-->

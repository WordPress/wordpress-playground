---
title: Asyncify आणि JSPI – PHP WebAssembly मधील स्टॅक स्विचिंग
description: सिंक्रोनस PHP कोडला असिंक्रोनस JavaScript शी संवाद साधता यावा म्हणून वर्डप्रेस प्लेग्राउंड Asyncify आणि JSPI कसे वापरते, तसेच क्रॅशेसचे निवारण आणि बायनरीच्या आकाराचे ऑप्टिमायझेशन.
slug: /developers/architecture/wasm-asyncify
---

# Asyncify आणि JSPI: PHP WebAssembly मधील स्टॅक स्विचिंग

<!--
# Asyncify and JSPI: Stack Switching in PHP WebAssembly
-->

[Asyncify](https://emscripten.org/docs/porting/asyncify.html) मुळे सिंक्रोनस C किंवा C++ कोड असिंक्रोनस JavaScript शी संवाद साधू शकतो. तांत्रिकदृष्ट्या, ते नियंत्रण JavaScript कडे परत देण्यापूर्वी संपूर्ण C कॉल स्टॅक सेव्ह करते, आणि असिंक्रोनस कॉल पूर्ण झाल्यावर तो पुन्हा स्थापित करते. ह्याला **स्टॅक स्विचिंग** म्हणतात.

<!--
[Asyncify](https://emscripten.org/docs/porting/asyncify.html) lets synchronous C or C++ code interact with asynchronous JavaScript. Technically, it saves the entire C call stack before yielding control back to JavaScript, and then restores it when the asynchronous call is finished. This is called **stack switching**.
-->

WebAssembly PHP बिल्डमधील नेटवर्किंगचा सपोर्ट Asyncify वापरून अंमलात आणला आहे. PHP नेटवर्क रिक्वेस्ट करते तेव्हा ते नियंत्रण JavaScript कडे परत देते, JavaScript रिक्वेस्ट करते, आणि रिस्पॉन्स तयार झाल्यावर PHP पुन्हा सुरू करते. हे इतके चांगले काम करते की PHP बिल्ड वेब APIs ना रिक्वेस्ट पाठवू शकतो, composer पॅकेजेस इन्स्टॉल करू शकतो, आणि MySQL सर्व्हरशी कनेक्टही होऊ शकतो.

<!--
Networking support in the WebAssembly PHP build is implemented using Asyncify. When PHP makes a network request, it yields control back to JavaScript, which makes the request, and then resumes PHP when the response is ready. It works well enough that PHP build can request web APIs, install composer packages, and even connect to a MySQL server.
-->

## Asyncify क्रॅशेस {#asyncify-crashes}

<!--
## Asyncify crashes
-->

स्टॅक स्विचिंगसाठी, असिंक्रोनस कॉल करतेवेळी कॉल स्टॅकमध्ये असू शकणारी सर्व C फंक्शन्स गुंडाळणे (wrap करणे) आवश्यक असते. प्रत्येक C फंक्शन सरसकट गुंडाळल्यास **लक्षणीय** अतिरिक्त भार पडतो, म्हणूनच आम्ही विशिष्ट फंक्शन्सच्या नावांची यादी ठेवतो:

<!--
Stack switching requires wrapping all C functions that may be found at a call stack at a time of making an asynchronous call. Blanket-wrapping of every single C function adds a **significant** overhead, which is why we maintain a list of specific function names:
-->

https://github.com/WordPress/wordpress-playground/blob/15a660940ee9b4a332965ba2a987f6fda0c159b1/packages/php-wasm/compile/Dockerfile#L624-L632

दुर्दैवाने, त्या यादीतील एखादी जरी नोंद राहून गेली, तरी असिंक्रोनस कॉल होताना ते फंक्शन कॉल स्टॅकचा भाग असेल तेव्हा प्रत्येक वेळी WebAssembly क्रॅश होते. ते असे दिसते:

<!--
Unfortunately, missing even a single item from that list results in a WebAssembly crash whenever that function is a part of the call stack when an asynchronous call is made. It looks like this:
-->

![टर्मिनलमधील asyncify एररचा स्क्रीनशॉट](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/asyncify-error.webp)

<!--
![A screenshot of an asyncify error in the terminal](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/asyncify-error.webp)
-->

`ASYNCIFY_ONLY` शिवाय बिल्ड केल्यास Asyncify आवश्यक सर्व C फंक्शन्सची यादी आपोआप तयार करू शकते, पण ती आपोआप ओळखण्याची पद्धत गरजेपेक्षा जास्त उत्साही आहे आणि सुमारे 70,000 C फंक्शन्सची यादी करते, ज्यामुळे सुरू होण्याचा वेळ 4.5s पर्यंत वाढतो. म्हणूनच आम्ही ही यादी हाताने सांभाळतो.

<!--
Asyncify can auto-list all the required C functions when built without `ASYNCIFY_ONLY`, but that auto-detection is overeager and ends up listing about 70,000 C functions which increases the startup time to 4.5s. That's why we maintain the list manually.
-->

आपल्याला अधिक तपशीलांमध्ये रस असल्यास, [GitHub इश्यू 251 पाहा](https://github.com/WordPress/wordpress-playground/issues/251).

<!--
If you are interested in more details, [see GitHub issue 251](https://github.com/WordPress/wordpress-playground/issues/251).
-->

## Asyncify क्रॅशेस दुरुस्त करणे {#fixing-asyncify-crashes}

<!--
## Fixing Asyncify crashes
-->

[पुल रिक्वेस्ट 253](https://github.com/WordPress/wordpress-playground/pull/253) एक `fix-asyncify` कमांड जोडते, जी एक खास टेस्ट सूट चालवते आणि ओळखलेली, यादीत नसलेली C फंक्शन्स आपोआप `ASYNCIFY_ONLY` यादीत जोडते.

<!--
[Pull Request 253](https://github.com/WordPress/wordpress-playground/pull/253) adds a `fix-asyncify` command that runs a specialized test suite and automatically adds any identified missing C functions to the `ASYNCIFY_ONLY` list.
-->

वरीलप्रमाणे क्रॅश आल्यास, आपण तो असा दुरुस्त करू शकता:

1. क्रॅश घडवणारा PHP कोडचा मार्ग ओळखा – टर्मिनलमधील स्टॅक ट्रेस ह्यासाठी मदत करेल.
2. क्रॅश घडवणारी टेस्ट केस `packages/php-wasm/node/src/test/php-asyncify.spec.ts` मध्ये जोडा
3. चालवा: `npm run fix-asyncify`
4. टेस्ट केस, अपडेट केलेली `Dockerfile` आणि पुन्हा बिल्ड केलेले `PHP.wasm` कमिट करा

<!--
If you run into a crash like the one above, you can fix it by:

1. Identifying a PHP code path that triggers the crash – the stack trace in the terminal should help with that.
2. Adding a test case that triggers a crash to `packages/php-wasm/node/src/test/php-asyncify.spec.ts`
3. Running: `npm run fix-asyncify`
4. Committing the test case, the updated `Dockerfile`, and the rebuilt `PHP.wasm`
-->

## JSPI: Asyncify ला आधुनिक पर्याय {#jspi-the-modern-alternative-to-asyncify}

<!--
## JSPI: The Modern Alternative to Asyncify
-->

[JavaScript Promise Integration (JSPI)](https://v8.dev/blog/jspi) API, V8 मध्येच नेटिव्ह पद्धतीने स्टॅक स्विचिंग हाताळतो, त्यामुळे Asyncify प्रमाणे फंक्शन्स गुंडाळण्याची गरज उरत नाही. वर्डप्रेस प्लेग्राउंड आता सर्व PHP आवृत्त्यांसाठी (7.4–8.5) Asyncify बिल्ड्ससोबत JSPI बिल्ड्सही देते.

<!--
The [JavaScript Promise Integration (JSPI)](https://v8.dev/blog/jspi) API handles stack switching natively in V8, eliminating the need for Asyncify's function wrapping. WordPress Playground now ships JSPI builds alongside Asyncify builds for all PHP versions (7.4–8.5).
-->

**सध्याची स्थिती:**

- प्लेग्राउंड CLI **JSPI सपोर्ट आपोआप ओळखते** आणि तो आपोआप सक्षम करते — हाताने कोणतेही फ्लॅग्ज द्यावे लागत नाहीत
- Node.js 23+ मध्ये JSPI नेटिव्ह पद्धतीने सपोर्ट केलेले आहे; Node.js 22 साठी `--experimental-wasm-jspi` फ्लॅग लागतो (CLI तो आपोआप हाताळते)
- Node.js 24+ मध्ये JSPI फ्लॅगशिवाय उपलब्ध असणे अपेक्षित आहे
- ब्राउझर सपोर्ट वेगवेगळा आहे: Chrome/Chromium-आधारित ब्राउझर्समध्ये JSPI फ्लॅग्जच्या मागे उपलब्ध आहे

<!--
**Current status:**

- The Playground CLI **auto-detects JSPI support** and enables it automatically — no manual flags needed
- Node.js 23+ supports JSPI natively; Node.js 22 requires the `--experimental-wasm-jspi` flag (handled automatically by the CLI)
- Node.js 24+ is expected to have JSPI unflagged
- Browser support varies: JSPI is available in Chrome/Chromium-based browsers behind flags
-->

## MAIN_MODULE=2 वापरून बायनरीच्या आकाराचे ऑप्टिमायझेशन {#binary-size-optimization-with-main_module2}

<!--
## Binary Size Optimization with MAIN_MODULE=2
-->

Asyncify आणि JSPI हे दोन्ही बिल्ड्स Emscripten च्या `MAIN_MODULE=2` फ्लॅगसह कंपाईल केले जातात, जो एक्सपोर्ट केलेल्या सिम्बॉल्समधील न वापरलेला कोड काढून टाकतो. फक्त डायनॅमिक एक्स्टेंशन्सना प्रत्यक्षात लागणारे सिम्बॉल्सच एक्सपोर्ट केले जातात.

<!--
Both Asyncify and JSPI builds are compiled with Emscripten's `MAIN_MODULE=2` flag, which performs dead code elimination on exported symbols. Only symbols that dynamic extensions actually need are exported.
-->

**परिणाम:**

- बायनरीचा एकूण आकार **122 MB** (13.7%) ने कमी झाला
- `.wasm` फाईल्स **109 MB** (16%) ने कमी झाल्या
- JavaScript ग्लू कोड **14.5 MB** (63%) ने कमी झाला

<!--
**Impact:**

- Total binary size reduced by **122 MB** (13.7%)
- `.wasm` files reduced by **109 MB** (16%)
- JavaScript glue code reduced by **14.5 MB** (63%)
-->

हे ऑप्टिमायझेशन Node.js आणि वेब, दोन्ही टार्गेट्ससाठी सर्व PHP आवृत्त्यांवर (7.4–8.5) लागू होते. एक्सपोर्ट केलेल्या सिम्बॉल्सची यादी Dockerfile मध्ये एकाच ठिकाणी सांभाळली जाते, आणि विशिष्ट एक्स्टेंशन्ससाठी सशर्त एक्सपोर्ट्स असतात (उदा. Xdebug साठी `__c_longjmp`, Memcached साठी `_wasm_recv`).

<!--
This optimization applies across all PHP versions (7.4–8.5) for both Node.js and Web targets. The exported symbol list is centrally managed in the Dockerfile, with conditional exports for specific extensions (e.g., `__c_longjmp` for Xdebug, `_wasm_recv` for Memcached).
-->

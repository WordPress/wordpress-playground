---
title: PHP.wasm पैकेज
slug: /developers/architecture/php-wasm-packages
description: जानें कि साझा API, प्लेटफ़ॉर्म अडैप्टर और हर PHP वर्ज़न के अपने PHP.wasm पैकेज आपस में कैसे जुड़ते हैं।
---

<!-- # PHP.wasm packages -->

# PHP.wasm पैकेज

<!-- The PHP.wasm npm packages separate the shared JavaScript API, platform-specific
setup, and compiled PHP binaries. Most applications should use a platform
adapter. Applications that prioritize a smaller installation can instead load
one version-specific package through the lower-level API. -->

PHP.wasm के npm पैकेज साझा JavaScript API, हर प्लेटफ़ॉर्म के अपने सेटअप और कंपाइल की गई PHP बाइनरी को अलग-अलग रखते हैं। ज़्यादातर ऐप्लिकेशन को प्लेटफ़ॉर्म अडैप्टर इस्तेमाल करना चाहिए। जिन ऐप्लिकेशन के लिए छोटा इंस्टॉलेशन ज़्यादा मायने रखता है, वे इसकी जगह लो-लेवल API के ज़रिए किसी एक PHP वर्ज़न का पैकेज लोड कर सकते हैं।

<!-- ## Package layers -->

## पैकेज की परतें {#package-layers}

<!--
| Package                                      | Responsibility                                                                                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@php-wasm/universal`                        | Provides the environment-independent `PHP` class, `loadPHPRuntime()`, and shared request and filesystem APIs. It does not select a Node.js or browser build. |
| `@php-wasm/node`                             | Provides `loadNodeRuntime(version)` and Node.js-specific runtime setup, including networking, file locking, and filesystem helpers.                          |
| `@php-wasm/web`                              | Provides `loadWebRuntime(version)` and browser-specific runtime, networking, storage, and worker helpers.                                                    |
| `@php-wasm/node-X-Y` and `@php-wasm/web-X-Y` | Contain the WebAssembly binaries and loaders for one PHP minor version, plus version-matched extension artifacts where available.                            |
-->

| पैकेज                                         | ज़िम्मेदारी                                                                                                                                           |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@php-wasm/universal`                        | एनवायरनमेंट से स्वतंत्र `PHP` क्लास, `loadPHPRuntime()`, और रिक्वेस्ट व फ़ाइल सिस्टम के साझा API देता है। यह Node.js या ब्राउज़र का कोई बिल्ड नहीं चुनता। |
| `@php-wasm/node`                             | `loadNodeRuntime(version)` और Node.js का अपना रनटाइम सेटअप देता है, जिसमें नेटवर्किंग, फ़ाइल लॉकिंग और फ़ाइल सिस्टम हेल्पर शामिल हैं।                       |
| `@php-wasm/web`                              | `loadWebRuntime(version)` और ब्राउज़र का अपना रनटाइम, नेटवर्किंग, स्टोरेज और वर्कर हेल्पर देता है।                                                         |
| `@php-wasm/node-X-Y` और `@php-wasm/web-X-Y`  | किसी एक PHP माइनर वर्ज़न की WebAssembly बाइनरी और लोडर रखते हैं, और जहाँ उपलब्ध हों, उसी वर्ज़न से मेल खाते एक्सटेंशन आर्टिफ़ैक्ट भी।                         |

<!-- An application creates the `PHP` object from `@php-wasm/universal`. The Node.js
or web adapter configures the environment, selects a PHP version, and imports
the corresponding version package. For example, `loadNodeRuntime('8.4')`
selects `@php-wasm/node-8-4`. -->

ऐप्लिकेशन `@php-wasm/universal` से `PHP` ऑब्जेक्ट बनाता है। Node.js या वेब अडैप्टर एनवायरनमेंट को कॉन्फ़िगर करता है, एक PHP वर्ज़न चुनता है और उस वर्ज़न का पैकेज इम्पोर्ट करता है। उदाहरण के लिए, `loadNodeRuntime('8.4')` पैकेज `@php-wasm/node-8-4` चुनता है।

<!-- The API uses dotted versions such as `8.4`, while npm package names use a
hyphenated suffix such as `8-4`. -->

API में वर्ज़न बिंदु के साथ लिखे जाते हैं, जैसे `8.4`, जबकि npm पैकेज के नाम में हाइफ़न वाला सफ़िक्स होता है, जैसे `8-4`।

<!-- ## Convenient platform loaders -->

## सुविधाजनक प्लेटफ़ॉर्म लोडर {#convenient-platform-loaders}

<!-- Use a platform adapter when you need its runtime integrations or may select
different PHP versions at runtime. For Node.js: -->

जब आपको प्लेटफ़ॉर्म अडैप्टर के रनटाइम इंटीग्रेशन चाहिए हों, या आप रनटाइम पर अलग-अलग PHP वर्ज़न चुन सकते हों, तब प्लेटफ़ॉर्म अडैप्टर इस्तेमाल करें। Node.js के लिए:

```bash
npm install @php-wasm/universal @php-wasm/node
```

```js
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.4'));
```

<!-- In a browser, use `@php-wasm/web` and `loadWebRuntime('8.4')` instead. -->

ब्राउज़र में इसकी जगह `@php-wasm/web` और `loadWebRuntime('8.4')` इस्तेमाल करें।

<!-- The platform adapters can dispatch to every supported PHP version, and their
published dependency graph includes the corresponding version packages. This
is convenient, but it is not the smallest installation when an application
only needs one PHP version. -->

प्लेटफ़ॉर्म अडैप्टर हर समर्थित PHP वर्ज़न तक पहुँच सकते हैं, और उनके प्रकाशित डिपेंडेंसी ग्राफ़ में सभी वर्ज़न के पैकेज शामिल होते हैं। यह सुविधाजनक है, लेकिन जब ऐप्लिकेशन को सिर्फ़ एक PHP वर्ज़न चाहिए, तब यह सबसे छोटा इंस्टॉलेशन नहीं है।

<!-- ## Load one PHP version directly -->

## एक PHP वर्ज़न सीधे लोड करें {#load-one-php-version-directly}

<!-- For the smallest dependency footprint, omit the platform adapter and install
`@php-wasm/universal` with one version-specific package: -->

सबसे कम डिपेंडेंसी के लिए प्लेटफ़ॉर्म अडैप्टर छोड़ दें और `@php-wasm/universal` के साथ किसी एक वर्ज़न का पैकेज इंस्टॉल करें:

```bash
npm install @php-wasm/universal @php-wasm/node-8-4
```

<!-- These packages are published together. Keep their npm release versions
aligned. -->

ये पैकेज एक साथ प्रकाशित होते हैं। इनके npm रिलीज़ वर्ज़न एक जैसे रखें।

<!-- Then load its compiled module through the low-level API: -->

फिर उसका कंपाइल किया गया मॉड्यूल लो-लेवल API से लोड करें:

```js
import { PHP, loadPHPRuntime } from '@php-wasm/universal';
import { getPHPLoaderModule } from '@php-wasm/node-8-4';

const loaderModule = await getPHPLoaderModule();
const runtimeId = await loadPHPRuntime(loaderModule);
const php = new PHP(runtimeId);

const response = await php.runStream({
	code: '<?php echo "Hello from PHP " . PHP_VERSION;',
});
console.log(await response.stdoutText);
```

<!-- For a browser build, use the corresponding package, such as
`@php-wasm/web-8-4`, with the same `getPHPLoaderModule()` and
`loadPHPRuntime()` flow. The loader resolves its `.wasm` file with
`new URL(..., import.meta.url)`, so the browser bundle must be an ES module.
Configure the browser bundler to emit imported `.so` files as assets, as
described in the
[`@php-wasm/web` bundler guidance](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers).
Adapt package references in that configuration to the version-specific name;
for example, exclude `@php-wasm/web-8-4` instead of `@php-wasm/web`. -->

ब्राउज़र बिल्ड के लिए उसी वर्ज़न का वेब पैकेज इस्तेमाल करें, जैसे `@php-wasm/web-8-4`, और वही `getPHPLoaderModule()` और `loadPHPRuntime()` वाला तरीका अपनाएँ। लोडर अपनी `.wasm` फ़ाइल को `new URL(..., import.meta.url)` से ढूँढता है, इसलिए ब्राउज़र बंडल का ES मॉड्यूल होना ज़रूरी है। ब्राउज़र बंडलर को कॉन्फ़िगर करें, ताकि वह इम्पोर्ट की गई `.so` फ़ाइलों को एसेट के रूप में आउटपुट करे, जैसा [`@php-wasm/web` बंडलर गाइड](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers) में बताया गया है। उस कॉन्फ़िगरेशन में पैकेज के नाम को वर्ज़न वाले नाम से बदलें; उदाहरण के लिए, `@php-wasm/web` की जगह `@php-wasm/web-8-4` को exclude करें।

<!-- Here, a smaller footprint means installing one PHP minor version instead of
the full supported matrix. Each version package still includes the compiled
variants and version-matched artifacts required for that PHP version. -->

यहाँ छोटे इंस्टॉलेशन का मतलब है सभी समर्थित वर्ज़न की जगह सिर्फ़ एक PHP माइनर वर्ज़न इंस्टॉल करना। हर वर्ज़न पैकेज में उस PHP वर्ज़न के लिए ज़रूरी कंपाइल किए गए वैरिएंट और उसी वर्ज़न से मेल खाते आर्टिफ़ैक्ट फिर भी शामिल रहते हैं।

<!-- This direct approach is intentionally lower-level. It bypasses the setup
performed by `loadNodeRuntime()` or `loadWebRuntime()`, including platform
networking, Node.js file locking, extension loading, and other
environment-specific integrations. Use it when the shared `PHP` API and
in-memory filesystem are sufficient, or when your application supplies the
required Emscripten configuration itself. -->

यह सीधा तरीका जान-बूझकर लो-लेवल रखा गया है। यह `loadNodeRuntime()` या `loadWebRuntime()` के किए जाने वाले सेटअप को छोड़ देता है, जिसमें प्लेटफ़ॉर्म नेटवर्किंग, Node.js फ़ाइल लॉकिंग, एक्सटेंशन लोड करना और एनवायरनमेंट से जुड़े दूसरे इंटीग्रेशन शामिल हैं। इसे तब इस्तेमाल करें, जब साझा `PHP` API और मेमोरी में चलने वाला फ़ाइल सिस्टम काफ़ी हों, या जब आपका ऐप्लिकेशन ज़रूरी Emscripten कॉन्फ़िगरेशन खुद देता हो।

<!-- See the [supported PHP versions](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts)
to choose the matching package suffix. -->

सही पैकेज सफ़िक्स चुनने के लिए [समर्थित PHP वर्ज़न](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts) देखें।

<!-- ## Which approach should you choose? -->

## आपको कौन-सा तरीका चुनना चाहिए? {#which-approach-should-you-choose}

<!--
- Use `@php-wasm/node` or `@php-wasm/web` for platform-specific runtime setup,
  helpers, and the simplest version-selection API.
- Load `@php-wasm/node-X-Y` or `@php-wasm/web-X-Y` directly when installation
  size matters more than the platform adapter's conveniences.
-->

- प्लेटफ़ॉर्म के अपने रनटाइम सेटअप, हेल्पर और वर्ज़न चुनने के सबसे आसान API के लिए `@php-wasm/node` या `@php-wasm/web` इस्तेमाल करें।
- जब प्लेटफ़ॉर्म अडैप्टर की सुविधाओं से ज़्यादा इंस्टॉलेशन का आकार मायने रखता हो, तब `@php-wasm/node-X-Y` या `@php-wasm/web-X-Y` को सीधे लोड करें।

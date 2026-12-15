---
title: PHP.wasm पॅकेजेस
slug: /developers/architecture/php-wasm-packages
description: सामायिक API, प्लॅटफॉर्म ॲडॅप्टर्स आणि आवृत्तीनिहाय PHP.wasm पॅकेजेस एकमेकांशी कसे जुळतात ते जाणून घ्या.
---

# PHP.wasm पॅकेजेस

<!--
# PHP.wasm packages
-->

PHP.wasm npm पॅकेजेस सामायिक JavaScript API, प्लॅटफॉर्मनिहाय सेटअप आणि कंपाईल केलेल्या PHP बायनरीज वेगवेगळ्या ठेवतात. बहुतेक ॲप्लिकेशन्सनी प्लॅटफॉर्म ॲडॅप्टर वापरावा. लहान इन्स्टॉलेशनला प्राधान्य देणारी ॲप्लिकेशन्स त्याऐवजी खालच्या स्तरावरील API द्वारे एकच आवृत्तीनिहाय पॅकेज लोड करू शकतात.

<!--
The PHP.wasm npm packages separate the shared JavaScript API, platform-specific
setup, and compiled PHP binaries. Most applications should use a platform
adapter. Applications that prioritize a smaller installation can instead load
one version-specific package through the lower-level API.
-->

## पॅकेजचे स्तर {#package-layers}

<!--
## Package layers
-->

| पॅकेज                                        | जबाबदारी                                                                                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@php-wasm/universal`                        | वातावरणावर अवलंबून नसलेला `PHP` क्लास, `loadPHPRuntime()`, आणि सामायिक रिक्वेस्ट व फाईलसिस्टिम APIs पुरवते. ते Node.js किंवा ब्राउझर बिल्ड निवडत नाही. |
| `@php-wasm/node`                             | `loadNodeRuntime(version)` आणि नेटवर्किंग, फाईल लॉकिंग व फाईलसिस्टिम हेल्पर्ससह Node.js-विशिष्ट रनटाइम सेटअप पुरवते.                                   |
| `@php-wasm/web`                              | `loadWebRuntime(version)` आणि ब्राउझर-विशिष्ट रनटाइम, नेटवर्किंग, स्टोरेज व वर्कर हेल्पर्स पुरवते.                                                     |
| `@php-wasm/node-X-Y` आणि `@php-wasm/web-X-Y` | एका PHP minor आवृत्तीसाठीच्या WebAssembly बायनरीज आणि लोडर्स, तसेच उपलब्ध असल्यास त्या आवृत्तीशी जुळणारे एक्स्टेंशन आर्टिफॅक्ट्स ह्यात असतात.          |

<!--
| Package                                      | Responsibility                                                                                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@php-wasm/universal`                        | Provides the environment-independent `PHP` class, `loadPHPRuntime()`, and shared request and filesystem APIs. It does not select a Node.js or browser build. |
| `@php-wasm/node`                             | Provides `loadNodeRuntime(version)` and Node.js-specific runtime setup, including networking, file locking, and filesystem helpers.                          |
| `@php-wasm/web`                              | Provides `loadWebRuntime(version)` and browser-specific runtime, networking, storage, and worker helpers.                                                    |
| `@php-wasm/node-X-Y` and `@php-wasm/web-X-Y` | Contain the WebAssembly binaries and loaders for one PHP minor version, plus version-matched extension artifacts where available.                            |
-->

ॲप्लिकेशन `@php-wasm/universal` मधून `PHP` ऑब्जेक्ट तयार करते. Node.js किंवा वेब ॲडॅप्टर वातावरण कॉनफिगर करतो, PHP आवृत्ती निवडतो आणि संबंधित आवृत्तीचे पॅकेज इम्पोर्ट करतो. उदाहरणार्थ, `loadNodeRuntime('8.4')` हे `@php-wasm/node-8-4` निवडते.

<!--
An application creates the `PHP` object from `@php-wasm/universal`. The Node.js
or web adapter configures the environment, selects a PHP version, and imports
the corresponding version package. For example, `loadNodeRuntime('8.4')`
selects `@php-wasm/node-8-4`.
-->

API मध्ये `8.4` सारख्या बिंदू असलेल्या आवृत्त्या वापरल्या जातात, तर npm पॅकेजेसच्या नावांमध्ये `8-4` सारखा हायफन असलेला शेवट वापरला जातो.

<!--
The API uses dotted versions such as `8.4`, while npm package names use a
hyphenated suffix such as `8-4`.
-->

## सोयीस्कर प्लॅटफॉर्म लोडर्स {#convenient-platform-loaders}

<!--
## Convenient platform loaders
-->

आपल्याला प्लॅटफॉर्म ॲडॅप्टरची रनटाइम इंटिग्रेशन्स हवी असल्यास किंवा रनटाइमला वेगवेगळ्या PHP आवृत्त्या निवडायच्या असल्यास तो वापरा. Node.js साठी:

<!--
Use a platform adapter when you need its runtime integrations or may select
different PHP versions at runtime. For Node.js:
-->

```bash
npm install @php-wasm/universal @php-wasm/node
```

```js
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.4'));
```

ब्राउझरमध्ये, त्याऐवजी `@php-wasm/web` आणि `loadWebRuntime('8.4')` वापरा.

<!--
In a browser, use `@php-wasm/web` and `loadWebRuntime('8.4')` instead.
-->

प्लॅटफॉर्म ॲडॅप्टर्स सपोर्ट केलेल्या प्रत्येक PHP आवृत्तीकडे काम सोपवू शकतात, आणि त्यांच्या प्रकाशित डिपेंडन्सी ग्राफमध्ये संबंधित आवृत्ती पॅकेजेसचा समावेश असतो. हे सोयीचे आहे, पण ॲप्लिकेशनला फक्त एकच PHP आवृत्ती लागत असताना हे सर्वात लहान इन्स्टॉलेशन नाही.

<!--
The platform adapters can dispatch to every supported PHP version, and their
published dependency graph includes the corresponding version packages. This
is convenient, but it is not the smallest installation when an application
only needs one PHP version.
-->

## एकच PHP आवृत्ती थेट लोड करा {#load-one-php-version-directly}

<!--
## Load one PHP version directly
-->

सर्वात कमी डिपेंडन्सीजसाठी, प्लॅटफॉर्म ॲडॅप्टर वगळा आणि `@php-wasm/universal` सोबत एकच आवृत्तीनिहाय पॅकेज इन्स्टॉल करा:

<!--
For the smallest dependency footprint, omit the platform adapter and install
`@php-wasm/universal` with one version-specific package:
-->

```bash
npm install @php-wasm/universal @php-wasm/node-8-4
```

ही पॅकेजेस एकत्रच प्रकाशित केली जातात. त्यांच्या npm रिलीझ आवृत्त्या एकमेकांशी जुळलेल्या ठेवा.

<!--
These packages are published together. Keep their npm release versions
aligned.
-->

त्यानंतर खालच्या स्तरावरील API द्वारे त्याचे कंपाईल केलेले मॉड्यूल लोड करा:

<!--
Then load its compiled module through the low-level API:
-->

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

ब्राउझर बिल्डसाठी, `@php-wasm/web-8-4` सारखे संबंधित पॅकेज त्याच `getPHPLoaderModule()` आणि `loadPHPRuntime()` पद्धतीने वापरा. लोडर आपली `.wasm` फाईल `new URL(..., import.meta.url)` वापरून शोधतो, त्यामुळे ब्राउझर बंडल ES मॉड्यूल असणे आवश्यक आहे. [`@php-wasm/web` बंडलर मार्गदर्शना](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers) मध्ये सांगितल्याप्रमाणे, इम्पोर्ट केलेल्या `.so` फाईल्स ॲसेट्स म्हणून देण्यासाठी ब्राउझर बंडलर कॉनफिगर करा. त्या कॉनफिगरेशनमधील पॅकेजचे संदर्भ आवृत्तीनिहाय नावानुसार बदला; उदाहरणार्थ, `@php-wasm/web` ऐवजी `@php-wasm/web-8-4` वगळा.

<!--
For a browser build, use the corresponding package, such as
`@php-wasm/web-8-4`, with the same `getPHPLoaderModule()` and
`loadPHPRuntime()` flow. The loader resolves its `.wasm` file with
`new URL(..., import.meta.url)`, so the browser bundle must be an ES module.
Configure the browser bundler to emit imported `.so` files as assets, as
described in the
[`@php-wasm/web` bundler guidance](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers).
Adapt package references in that configuration to the version-specific name;
for example, exclude `@php-wasm/web-8-4` instead of `@php-wasm/web`.
-->

येथे लहान आकार म्हणजे सपोर्ट केलेल्या संपूर्ण मॅट्रिक्सऐवजी एकच PHP minor आवृत्ती इन्स्टॉल करणे. प्रत्येक आवृत्ती पॅकेजमध्ये त्या PHP आवृत्तीसाठी लागणारे कंपाईल केलेले व्हेरियंट्स आणि आवृत्तीशी जुळणारे आर्टिफॅक्ट्स तरीही असतात.

<!--
Here, a smaller footprint means installing one PHP minor version instead of
the full supported matrix. Each version package still includes the compiled
variants and version-matched artifacts required for that PHP version.
-->

ही थेट पद्धत मुद्दामच खालच्या स्तरावरील आहे. ती `loadNodeRuntime()` किंवा `loadWebRuntime()` करत असलेला सेटअप वगळते, ज्यात प्लॅटफॉर्म नेटवर्किंग, Node.js फाईल लॉकिंग, एक्स्टेंशन लोडिंग आणि इतर वातावरणनिहाय इंटिग्रेशन्सचा समावेश आहे. सामायिक `PHP` API आणि इन-मेमरी फाईलसिस्टिम पुरेसे असतील, किंवा आपले ॲप्लिकेशन आवश्यक Emscripten कॉनफिगरेशन स्वतः पुरवत असेल, तेव्हा ती वापरा.

<!--
This direct approach is intentionally lower-level. It bypasses the setup
performed by `loadNodeRuntime()` or `loadWebRuntime()`, including platform
networking, Node.js file locking, extension loading, and other
environment-specific integrations. Use it when the shared `PHP` API and
in-memory filesystem are sufficient, or when your application supplies the
required Emscripten configuration itself.
-->

जुळणाऱ्या पॅकेजचा शेवट निवडण्यासाठी [सपोर्ट केलेल्या PHP आवृत्त्या](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts) पाहा.

<!--
See the [supported PHP versions](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts)
to choose the matching package suffix.
-->

## आपण कोणती पद्धत निवडावी? {#which-approach-should-you-choose}

<!--
## Which approach should you choose?
-->

- प्लॅटफॉर्मनिहाय रनटाइम सेटअप, हेल्पर्स आणि आवृत्ती निवडण्याच्या सर्वात सोप्या API साठी `@php-wasm/node` किंवा `@php-wasm/web` वापरा.
- प्लॅटफॉर्म ॲडॅप्टरच्या सोयींपेक्षा इन्स्टॉलेशनचा आकार अधिक महत्त्वाचा असेल तेव्हा `@php-wasm/node-X-Y` किंवा `@php-wasm/web-X-Y` थेट लोड करा.

<!--
- Use `@php-wasm/node` or `@php-wasm/web` for platform-specific runtime setup,
  helpers, and the simplest version-selection API.
- Load `@php-wasm/node-X-Y` or `@php-wasm/web-X-Y` directly when installation
  size matters more than the platform adapter's conveniences.
-->

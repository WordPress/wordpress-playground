---
title: यूनिवर्सल पैकेज
slug: /developers/architecture/universal-packages
description: जानें कि वर्डप्रेस Playground में यूनिवर्सल पैकेज क्या होते हैं, वे क्यों ज़रूरी हैं, और सिर्फ़ ब्राउज़र या सिर्फ़ Node.js वाली धारणाओं से कैसे बचें।
---

<!-- # Universal packages -->

# यूनिवर्सल पैकेज

<!-- Many WordPress Playground packages are designed to be universal, also known as isomorphic. In this context, a universal package can run in more than one JavaScript environment, most commonly the browser and Node.js, without changing its public API. -->

वर्डप्रेस Playground के कई पैकेज यूनिवर्सल बनाए गए हैं, जिन्हें आइसोमॉर्फ़िक भी कहा जाता है। यहाँ यूनिवर्सल पैकेज का मतलब है ऐसा पैकेज जो अपना पब्लिक API बदले बिना एक से ज़्यादा JavaScript एनवायरनमेंट में चल सके, आम तौर पर ब्राउज़र और Node.js में।

<!-- This matters because Playground is used in many places: -->

यह इसलिए ज़रूरी है, क्योंकि Playground कई जगहों पर इस्तेमाल होता है:

<!--
- In the browser at [playground.wordpress.net](https://playground.wordpress.net/).
- In embedded iframes controlled through the JavaScript API.
- In Node.js tools such as `@wp-playground/cli`.
- In build, test, and automation workflows.
-->

- ब्राउज़र में, [playground.wordpress.net](https://playground.wordpress.net/) पर।
- JavaScript API से नियंत्रित होने वाले एम्बेड किए गए iframe में।
- `@wp-playground/cli` जैसे Node.js टूल्स में।
- बिल्ड, टेस्ट और ऑटोमेशन वर्कफ़्लो में।

<!-- When a package stays universal, the same feature can be reused across those environments. For example, code that prepares a Blueprint, validates a PHP version, or runs PHP through `UniversalPHP` can be shared by browser apps, CLI tools, tests, and documentation examples. -->

जब कोई पैकेज यूनिवर्सल रहता है, तो एक ही सुविधा को इन सभी एनवायरनमेंट में दोबारा इस्तेमाल किया जा सकता है। उदाहरण के लिए, जो कोड कोई ब्लूप्रिंट तैयार करता है, PHP संस्करण की जाँच करता है, या `UniversalPHP` के ज़रिए PHP चलाता है, उसे ब्राउज़र ऐप, CLI टूल्स, टेस्ट और दस्तावेज़ीकरण के उदाहरण, सभी साझा कर सकते हैं।

<!-- ## Tradeoffs -->

## ट्रेड-ऑफ़ {#tradeoffs}

<!-- Universal code is more portable, but it also has to avoid APIs that only exist in one runtime. -->

यूनिवर्सल कोड ज़्यादा पोर्टेबल होता है, लेकिन उसे उन API से भी बचना पड़ता है जो सिर्फ़ एक रनटाइम में मौजूद होते हैं।

<!-- Browser-only APIs include: -->

सिर्फ़ ब्राउज़र में मिलने वाले API में ये शामिल हैं:

<!--
- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker APIs
-->

- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker API

<!-- Node.js-only APIs include: -->

सिर्फ़ Node.js में मिलने वाले API में ये शामिल हैं:

<!--
- `fs`
- `path`
- `process`
- `Buffer`
- Native Node.js streams
-->

- `fs`
- `path`
- `process`
- `Buffer`
- Node.js की नेटिव स्ट्रीम

<!-- Using these APIs directly can make a package harder to reuse. A browser app that imports `fs`, or a Node.js script that references `document`, will fail unless a bundler, polyfill, or adapter fills the gap. -->

इन API का सीधे इस्तेमाल करने से किसी पैकेज को दोबारा इस्तेमाल करना मुश्किल हो सकता है। `fs` को इंपोर्ट करने वाला ब्राउज़र ऐप, या `document` का इस्तेमाल करने वाली Node.js स्क्रिप्ट तब तक फ़ेल होगी, जब तक कोई बंडलर, पॉलीफ़िल या एडैप्टर उस कमी को पूरा न करे।

<!-- ## Patterns for universal code -->

## यूनिवर्सल कोड के पैटर्न {#patterns-for-universal-code}

<!-- Prefer platform-neutral APIs when possible: -->

जहाँ हो सके, ऐसे API चुनें जो किसी एक प्लेटफ़ॉर्म से बँधे न हों:

<!--
- Use `fetch`, `URL`, `URLSearchParams`, `TextEncoder`, and `TextDecoder` when they fit the task.
- Accept data as arguments instead of reading it from the DOM or file system inside shared code.
- Put browser-specific or Node.js-specific code behind a small adapter.
- Keep environment detection near the edge of the package, not scattered through shared logic.
-->

- जब काम के लिए सही हों, तो `fetch`, `URL`, `URLSearchParams`, `TextEncoder` और `TextDecoder` का इस्तेमाल करें।
- साझा कोड के अंदर DOM या फ़ाइल सिस्टम से डेटा पढ़ने की जगह, उसे आर्गुमेंट के रूप में लें।
- ब्राउज़र या Node.js के लिए खास कोड को एक छोटे एडैप्टर के पीछे रखें।
- एनवायरनमेंट पहचानने वाला कोड पैकेज के किनारे पर रखें, साझा लॉजिक में जगह-जगह नहीं।

<!-- For example, a shared package can accept a file-like object or a URL instead of reading directly from `document.querySelector()` or `fs.readFileSync()`. The browser entry point can collect the file from an input element, while the Node.js entry point can read it from disk and pass the same kind of data to the shared function. -->

उदाहरण के लिए, कोई साझा पैकेज `document.querySelector()` या `fs.readFileSync()` से सीधे पढ़ने की जगह, फ़ाइल जैसा कोई ऑब्जेक्ट या यूआरएल ले सकता है। ब्राउज़र वाला एंट्री पॉइंट फ़ाइल को किसी इनपुट एलिमेंट से ले सकता है, जबकि Node.js वाला एंट्री पॉइंट उसे डिस्क से पढ़कर उसी तरह का डेटा साझा फ़ंक्शन को दे सकता है।

<!-- For a concrete example of how Playground splits shared APIs from platform adapters, see [PHP.wasm packages](/developers/architecture/php-wasm-packages). -->

Playground साझा API को प्लेटफ़ॉर्म एडैप्टर से कैसे अलग करता है, इसका ठोस उदाहरण [PHP.wasm पैकेज](/developers/architecture/php-wasm-packages) में देखें।

<!-- ## Examples -->

## उदाहरण {#examples}

<!-- A universal helper can build a Playground URL from a Blueprint object because it only needs JavaScript objects and URL APIs: -->

एक यूनिवर्सल हेल्पर किसी ब्लूप्रिंट ऑब्जेक्ट से Playground का यूआरएल बना सकता है, क्योंकि उसे सिर्फ़ JavaScript ऑब्जेक्ट और URL API की ज़रूरत होती है:

```ts
export function blueprintToUrl(blueprint: Record<string, unknown>): string {
	const url = new URL('https://playground.wordpress.net/');
	url.hash = encodeURIComponent(JSON.stringify(blueprint));
	return url.toString();
}
```

<!-- A browser-specific helper is not universal because it reads from the DOM: -->

ब्राउज़र के लिए खास हेल्पर यूनिवर्सल नहीं है, क्योंकि वह DOM से पढ़ता है:

```ts
export function getBlueprintFromTextarea() {
	return JSON.parse(document.querySelector('textarea')?.value || '{}');
}
```

<!-- A Node.js-specific helper is not universal because it reads from the local file system: -->

Node.js के लिए खास हेल्पर यूनिवर्सल नहीं है, क्योंकि वह लोकल फ़ाइल सिस्टम से पढ़ता है:

```ts
import { readFileSync } from 'fs';

export function getBlueprintFromFile(filePath: string) {
	return JSON.parse(readFileSync(filePath, 'utf8'));
}
```

<!-- Both non-universal examples can still be useful. The key is to keep them in browser or Node.js entry points, and keep the core package logic portable where reuse across Playground environments is expected. -->

ये दोनों गैर-यूनिवर्सल उदाहरण फिर भी काम के हो सकते हैं। ज़रूरी बात यह है कि इन्हें ब्राउज़र या Node.js के एंट्री पॉइंट में रखें, और जहाँ पैकेज को Playground के अलग-अलग एनवायरनमेंट में दोबारा इस्तेमाल होना है, वहाँ उसका मुख्य लॉजिक पोर्टेबल रखें।

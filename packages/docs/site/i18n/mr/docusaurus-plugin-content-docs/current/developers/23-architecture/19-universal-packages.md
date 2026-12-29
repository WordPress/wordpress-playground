---
title: युनिव्हर्सल पॅकेजेस
slug: /developers/architecture/universal-packages
description: वर्डप्रेस प्लेग्राउंडमधील युनिव्हर्सल पॅकेजेस म्हणजे काय, ती का महत्त्वाची आहेत, आणि फक्त ब्राउझर किंवा फक्त Node.js साठीची गृहीतके कशी टाळावीत ते जाणून घ्या.
---

# युनिव्हर्सल पॅकेजेस

<!--
# Universal packages
-->

वर्डप्रेस प्लेग्राउंडची अनेक पॅकेजेस युनिव्हर्सल (ज्यांना आयसोमॉर्फिक असेही म्हणतात) असावीत अशा प्रकारे तयार केली आहेत. इथे युनिव्हर्सल पॅकेज म्हणजे असे पॅकेज जे आपला सार्वजनिक API न बदलता एकापेक्षा जास्त JavaScript वातावरणांमध्ये चालू शकते. सामान्यतः ही वातावरणे ब्राउझर आणि Node.js असतात.

<!--
Many WordPress Playground packages are designed to be universal, also known as isomorphic. In this context, a universal package can run in more than one JavaScript environment, most commonly the browser and Node.js, without changing its public API.
-->

हे महत्त्वाचे आहे कारण प्लेग्राउंड अनेक ठिकाणी वापरले जाते:

- [playground.wordpress.net](https://playground.wordpress.net/) वर ब्राउझरमध्ये.
- JavaScript API द्वारे नियंत्रित केल्या जाणाऱ्या एम्बेड केलेल्या iframes मध्ये.
- `@wp-playground/cli` सारख्या Node.js टूल्समध्ये.
- बिल्ड, टेस्ट आणि ऑटोमेशन वर्कफ्लोमध्ये.

<!--
This matters because Playground is used in many places:

- In the browser at [playground.wordpress.net](https://playground.wordpress.net/).
- In embedded iframes controlled through the JavaScript API.
- In Node.js tools such as `@wp-playground/cli`.
- In build, test, and automation workflows.
-->

पॅकेज युनिव्हर्सल राहिले तर तेच फीचर ह्या सर्व वातावरणांमध्ये पुन्हा वापरता येते. उदाहरणार्थ, ब्लूप्रिंट तयार करणारा, PHP आवृत्ती तपासणारा, किंवा `UniversalPHP` द्वारे PHP चालवणारा कोड ब्राउझर ॲप्स, CLI टूल्स, टेस्ट्स आणि डॉक्युमेंटेशनमधील उदाहरणांमध्ये सामायिकपणे वापरता येतो.

<!--
When a package stays universal, the same feature can be reused across those environments. For example, code that prepares a Blueprint, validates a PHP version, or runs PHP through `UniversalPHP` can be shared by browser apps, CLI tools, tests, and documentation examples.
-->

## फायदे आणि मर्यादा {#tradeoffs}

<!--
## Tradeoffs
-->

युनिव्हर्सल कोड अधिक पोर्टेबल असतो, पण फक्त एकाच रनटाइममध्ये उपलब्ध असलेले API त्याला टाळावे लागतात.

<!--
Universal code is more portable, but it also has to avoid APIs that only exist in one runtime.
-->

फक्त ब्राउझरमध्ये उपलब्ध असलेले API:

- `window`
- `document`
- `DOMParser`
- `localStorage`
- सर्व्हिस वर्कर API

<!--
Browser-only APIs include:

- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker APIs
-->

फक्त Node.js मध्ये उपलब्ध असलेले API:

- `fs`
- `path`
- `process`
- `Buffer`
- Node.js चे नेटिव्ह स्ट्रीम्स

<!--
Node.js-only APIs include:

- `fs`
- `path`
- `process`
- `Buffer`
- Native Node.js streams
-->

हे API थेट वापरल्यास पॅकेज पुन्हा वापरणे कठीण होऊ शकते. `fs` इम्पोर्ट करणारे ब्राउझर ॲप, किंवा `document` चा संदर्भ देणारी Node.js स्क्रिप्ट, बंडलर, पॉलीफिल किंवा ॲडॅप्टरने ती उणीव भरून काढली नाही तर अयशस्वी होईल.

<!--
Using these APIs directly can make a package harder to reuse. A browser app that imports `fs`, or a Node.js script that references `document`, will fail unless a bundler, polyfill, or adapter fills the gap.
-->

## युनिव्हर्सल कोडसाठी पद्धती {#patterns-for-universal-code}

<!--
## Patterns for universal code
-->

शक्य असेल तेव्हा कोणत्याही प्लॅटफॉर्मवर चालणारे API वापरा:

- कामासाठी योग्य असतील तेव्हा `fetch`, `URL`, `URLSearchParams`, `TextEncoder` आणि `TextDecoder` वापरा.
- सामायिक कोडमध्ये DOM किंवा फाईल सिस्टिममधून डेटा वाचण्याऐवजी तो आर्ग्युमेंट्स म्हणून स्वीकारा.
- ब्राउझर-विशिष्ट किंवा Node.js-विशिष्ट कोड एका लहान ॲडॅप्टरच्या मागे ठेवा.
- वातावरण ओळखण्याचा कोड सामायिक लॉजिकमध्ये सगळीकडे विखुरण्याऐवजी पॅकेजच्या कडेला ठेवा.

<!--
Prefer platform-neutral APIs when possible:

- Use `fetch`, `URL`, `URLSearchParams`, `TextEncoder`, and `TextDecoder` when they fit the task.
- Accept data as arguments instead of reading it from the DOM or file system inside shared code.
- Put browser-specific or Node.js-specific code behind a small adapter.
- Keep environment detection near the edge of the package, not scattered through shared logic.
-->

उदाहरणार्थ, सामायिक पॅकेज थेट `document.querySelector()` किंवा `fs.readFileSync()` मधून वाचण्याऐवजी फाईलसारखा ऑब्जेक्ट किंवा URL स्वीकारू शकते. ब्राउझर एंट्री पॉइंट इनपुट एलिमेंटमधून फाईल घेऊ शकतो, तर Node.js एंट्री पॉइंट ती डिस्कवरून वाचू शकतो, आणि दोन्ही त्याच प्रकारचा डेटा सामायिक फंक्शनला देऊ शकतात.

<!--
For example, a shared package can accept a file-like object or a URL instead of reading directly from `document.querySelector()` or `fs.readFileSync()`. The browser entry point can collect the file from an input element, while the Node.js entry point can read it from disk and pass the same kind of data to the shared function.
-->

प्लेग्राउंड सामायिक API प्लॅटफॉर्म ॲडॅप्टर्सपासून कसे वेगळे ठेवते ह्याच्या प्रत्यक्ष उदाहरणासाठी [PHP.wasm पॅकेजेस](/developers/architecture/php-wasm-packages) पाहा.

<!--
For a concrete example of how Playground splits shared APIs from platform adapters, see [PHP.wasm packages](/developers/architecture/php-wasm-packages).
-->

## उदाहरणे {#examples}

<!--
## Examples
-->

युनिव्हर्सल हेल्पर ब्लूप्रिंट ऑब्जेक्टवरून प्लेग्राउंड URL तयार करू शकतो, कारण त्याला फक्त JavaScript ऑब्जेक्ट्स आणि URL API लागतात:

<!--
A universal helper can build a Playground URL from a Blueprint object because it only needs JavaScript objects and URL APIs:
-->

```ts
export function blueprintToUrl(blueprint: Record<string, unknown>): string {
	const url = new URL('https://playground.wordpress.net/');
	url.hash = encodeURIComponent(JSON.stringify(blueprint));
	return url.toString();
}
```

ब्राउझर-विशिष्ट हेल्पर युनिव्हर्सल नसतो, कारण तो DOM मधून वाचतो:

<!--
A browser-specific helper is not universal because it reads from the DOM:
-->

```ts
export function getBlueprintFromTextarea() {
	return JSON.parse(document.querySelector('textarea')?.value || '{}');
}
```

Node.js-विशिष्ट हेल्पर युनिव्हर्सल नसतो, कारण तो लोकल फाईल सिस्टिममधून वाचतो:

<!--
A Node.js-specific helper is not universal because it reads from the local file system:
-->

```ts
import { readFileSync } from 'fs';

export function getBlueprintFromFile(filePath: string) {
	return JSON.parse(readFileSync(filePath, 'utf8'));
}
```

युनिव्हर्सल नसलेली ही दोन्ही उदाहरणेही उपयुक्त ठरू शकतात. महत्त्वाचे म्हणजे ती ब्राउझर किंवा Node.js एंट्री पॉइंट्समध्ये ठेवा, आणि जिथे प्लेग्राउंडच्या वेगवेगळ्या वातावरणांमध्ये पुनर्वापर अपेक्षित आहे तिथे पॅकेजचे मुख्य लॉजिक पोर्टेबल ठेवा.

<!--
Both non-universal examples can still be useful. The key is to keep them in browser or Node.js entry points, and keep the core package logic portable where reuse across Playground environments is expected.
-->

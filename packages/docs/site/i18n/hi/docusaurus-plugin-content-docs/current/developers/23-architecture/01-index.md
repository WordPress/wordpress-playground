---
title: आर्किटेक्चर
slug: /developers/architecture
---

<!-- # Architecture overview -->

# आर्किटेक्चर का अवलोकन

<!-- WordPress Playground consists of the following high-level components: -->

WordPress Playground इन मुख्य कंपोनेंट से मिलकर बना है:

<!--
- [WordPress](/developers/architecture/wordpress)
- [WebAssembly PHP](/developers/architecture/wasm-php-overview)
- [Browser bindings](/developers/architecture/browser-concepts)
- [PHP.wasm packages](/developers/architecture/php-wasm-packages) for the shared
  API, platform bindings, and version-specific binaries
- [Public API](/developers/apis/)
-->

- [WordPress](/developers/architecture/wordpress)
- [WebAssembly PHP](/developers/architecture/wasm-php-overview)
- [ब्राउज़र बाइंडिंग](/developers/architecture/browser-concepts)
- [PHP.wasm पैकेज](/developers/architecture/php-wasm-packages), जिनमें साझा API, प्लेटफ़ॉर्म बाइंडिंग और हर वर्ज़न की अपनी बाइनरी हैं
- [पब्लिक API](/developers/apis/)

<!-- Visit each section to learn more about the specific parts of the architecture. -->

आर्किटेक्चर के हर हिस्से के बारे में और जानने के लिए उसका सेक्शन देखें।

<!-- ## Tooling -->

## टूलिंग {#tooling}

<!-- ### NX: building packages and projects -->

### NX: पैकेज और प्रोजेक्ट बिल्ड करना {#nx-building-packages-and-projects}

<!-- WordPress Playground uses [NX](https://nx.dev/), a build system designed for monorepos. -->

WordPress Playground [NX](https://nx.dev/) का इस्तेमाल करता है, जो मोनोरिपो के लिए बनाया गया एक बिल्ड सिस्टम है।

<!-- The dependencies between Playground packages and projects [are too complex](https://github.com/WordPress/wordpress-playground/pull/151) for a bundler like Webpack, and NX handles this complexity much better:
![Dependency graph](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dependencies.webp) -->

Playground के पैकेज और प्रोजेक्ट के बीच की डिपेंडेंसी Webpack जैसे बंडलर के लिए [बहुत जटिल हैं](https://github.com/WordPress/wordpress-playground/pull/151), और NX इस जटिलता को कहीं बेहतर तरीके से संभालता है:
![डिपेंडेंसी ग्राफ़](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dependencies.webp)

<!-- To learn more, head over to the [NX developer docs](https://nx.dev/getting-started/intro). -->

ज़्यादा जानने के लिए [NX डेवलपर डॉक्स](https://nx.dev/getting-started/intro) देखें।

<!-- ### Lerna: publishing packages and projects -->

### Lerna: पैकेज और प्रोजेक्ट पब्लिश करना {#lerna-publishing-packages-and-projects}

<!-- WordPress Playground includes several NPM packages, a VS Code extension, WordPress plugins, a web app, and other GitHub releases, all managed across two monorepos: the main [wordpress-playground](https://github.com/WordPress/wordpress-playground) and [Playground Tools](https://github.com/WordPress/playground-tools/). -->

WordPress Playground में कई NPM पैकेज, एक VS Code एक्सटेंशन, WordPress प्लगइन, एक वेब ऐप और GitHub की दूसरी रिलीज़ शामिल हैं। इन सबको दो मोनोरिपो में मैनेज किया जाता है: मुख्य [wordpress-playground](https://github.com/WordPress/wordpress-playground) और [Playground Tools](https://github.com/WordPress/playground-tools/)।

<!-- NX builds the packages, and we use [Lerna](https://lerna.js.org) to version and publish all JavaScript/TypeScript packages. Lerna handles everything simultaneously: it increments the version number, sets a new tag, and publishes the modified packages to `npm`. -->

पैकेज NX बिल्ड करता है, और सभी JavaScript/TypeScript पैकेज का वर्ज़न मैनेज करने और उन्हें पब्लिश करने के लिए हम [Lerna](https://lerna.js.org) का इस्तेमाल करते हैं। Lerna सारे काम एक साथ करता है: यह वर्ज़न नंबर बढ़ाता है, एक नया टैग सेट करता है और बदले गए पैकेज `npm` पर पब्लिश करता है।

<!-- The published packages share the same version number, so when updating a single package, Lerna bumps the version number of all dependent packages. -->

पब्लिश किए गए सभी पैकेज का वर्ज़न नंबर एक ही होता है, इसलिए किसी एक पैकेज को अपडेट करने पर Lerna उस पर निर्भर सभी पैकेज का वर्ज़न नंबर भी बढ़ा देता है।

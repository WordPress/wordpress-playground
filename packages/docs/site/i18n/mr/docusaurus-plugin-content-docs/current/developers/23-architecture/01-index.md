---
title: आर्किटेक्चर
slug: /developers/architecture
---

# आर्किटेक्चरचा आढावा

<!--
# Architecture overview
-->

वर्डप्रेस प्लेग्राउंड पुढील उच्चस्तरीय घटकांनी बनलेले आहे:

<!--
WordPress Playground consists of the following high-level components:
-->

- [वर्डप्रेस](/developers/architecture/wordpress)
- [WebAssembly PHP](/developers/architecture/wasm-php-overview)
- [ब्राउझर बाइंडिंग्ज](/developers/architecture/browser-concepts)
- सामायिक API, प्लॅटफॉर्म बाइंडिंग्ज आणि आवृत्ती-विशिष्ट बायनरीजसाठी [PHP.wasm पॅकेजेस](/developers/architecture/php-wasm-packages)
- [सार्वजनिक API](/developers/apis/)

<!--
- [WordPress](/developers/architecture/wordpress)
- [WebAssembly PHP](/developers/architecture/wasm-php-overview)
- [Browser bindings](/developers/architecture/browser-concepts)
- [PHP.wasm packages](/developers/architecture/php-wasm-packages) for the shared
  API, platform bindings, and version-specific binaries
- [Public API](/developers/apis/)
-->

आर्किटेक्चरच्या विशिष्ट भागांविषयी अधिक जाणून घेण्यासाठी प्रत्येक विभागाला भेट द्या.

<!--
Visit each section to learn more about the specific parts of the architecture.
-->

## टूलिंग {#tooling}

<!--
## Tooling
-->

### NX: पॅकेजेस आणि प्रोजेक्ट्स तयार करणे {#nx-building-packages-and-projects}

<!--
### NX: building packages and projects
-->

वर्डप्रेस प्लेग्राउंड मोनोरेपोसाठी तयार केलेली बिल्ड सिस्टम [NX](https://nx.dev/) वापरते.

<!--
WordPress Playground uses [NX](https://nx.dev/), a build system designed for monorepos.
-->

प्लेग्राउंड पॅकेजेस आणि प्रोजेक्ट्स यांमधील अवलंबित्वे Webpack सारख्या बंडलरसाठी [खूपच गुंतागुंतीची](https://github.com/WordPress/wordpress-playground/pull/151) आहेत, आणि NX ही गुंतागुंत खूप चांगल्या प्रकारे हाताळते:
![अवलंबित्व आलेख](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dependencies.webp)

<!--
The dependencies between Playground packages and projects [are too complex](https://github.com/WordPress/wordpress-playground/pull/151) for a bundler like Webpack, and NX handles this complexity much better:
![Dependency graph](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dependencies.webp)
-->

अधिक जाणून घेण्यासाठी [NX डेव्हलपर डॉक्युमेन्टेशन](https://nx.dev/getting-started/intro) पाहा.

<!--
To learn more, head over to the [NX developer docs](https://nx.dev/getting-started/intro).
-->

### Lerna: पॅकेजेस आणि प्रोजेक्ट्स प्रकाशित करणे {#lerna-publishing-packages-and-projects}

<!--
### Lerna: publishing packages and projects
-->

वर्डप्रेस प्लेग्राउंडमध्ये अनेक NPM पॅकेजेस, एक VS Code एक्स्टेन्शन, वर्डप्रेस प्लगईन्स, एक वेब ॲप आणि इतर गिटहब रिलीझेस आहेत, जे सर्व दोन मोनोरेपोंमध्ये व्यवस्थापित केले जातात: मुख्य [wordpress-playground](https://github.com/WordPress/wordpress-playground) आणि [Playground Tools](https://github.com/WordPress/playground-tools/).

<!--
WordPress Playground includes several NPM packages, a VS Code extension, WordPress plugins, a web app, and other GitHub releases, all managed across two monorepos: the main [wordpress-playground](https://github.com/WordPress/wordpress-playground) and [Playground Tools](https://github.com/WordPress/playground-tools/).
-->

NX पॅकेजेस तयार करते, आणि सर्व JavaScript/TypeScript पॅकेजेसची आवृत्ती ठरवण्यासाठी आणि ती प्रकाशित करण्यासाठी आपण [Lerna](https://lerna.js.org) वापरतो. Lerna सर्वकाही एकाच वेळी हाताळते: ते आवृत्ती क्रमांक वाढवते, नवीन टॅग सेट करते आणि बदललेली पॅकेजेस `npm` वर प्रकाशित करते.

<!--
NX builds the packages, and we use [Lerna](https://lerna.js.org) to version and publish all JavaScript/TypeScript packages. Lerna handles everything simultaneously: it increments the version number, sets a new tag, and publishes the modified packages to `npm`.
-->

प्रकाशित पॅकेजेसचा आवृत्ती क्रमांक समान असतो, त्यामुळे एका पॅकेजला अपडेट करताना Lerna सर्व अवलंबून असलेल्या पॅकेजेसचा आवृत्ती क्रमांक वाढवते.

<!--
The published packages share the same version number, so when updating a single package, Lerna bumps the version number of all dependent packages.
-->

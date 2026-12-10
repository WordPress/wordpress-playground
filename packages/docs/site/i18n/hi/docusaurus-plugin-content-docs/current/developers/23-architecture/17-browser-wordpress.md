---
title: ब्राउज़र के लिए WordPress को बंडल करना
---

<!-- # Bundling WordPress for the browser -->

# ब्राउज़र के लिए WordPress को बंडल करना

<!-- The [web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) turns a vanilla WordPress into a browser-optimized one: -->

[वेब बंडलर Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) एक सामान्य WordPress को ब्राउज़र के लिए ऑप्टिमाइज़ किए गए WordPress में बदल देती है:

<!--
- Makes WordPress run on SQLite using the [official drop-in plugin](https://github.com/WordPress/sqlite-database-integration) as MySQL is unsupported in the browser.
- Reduces the WordPress website size from about 70MB to about 10MB, or 5MB compressed.
- Runs the WordPress installation wizard.
- Bundles WordPress into a minified ZIP that the build process converts into a `.tar.zst` archive via [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (for versioned builds, the intermediate ZIP file is deleted after conversion).
-->

- WordPress को [आधिकारिक ड्रॉप-इन प्लगइन](https://github.com/WordPress/sqlite-database-integration) की मदद से SQLite पर चलाती है, क्योंकि ब्राउज़र में MySQL सपोर्ट नहीं होता।
- WordPress वेबसाइट का साइज़ लगभग 70MB से घटाकर लगभग 10MB कर देती है, और कंप्रेस करने पर 5MB।
- WordPress का इंस्टॉलेशन विज़ार्ड चलाती है।
- WordPress को एक छोटी की गई (minified) ZIP में बंडल करती है, जिसे बिल्ड प्रोसेस [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) की मदद से `.tar.zst` आर्काइव में बदलता है (वर्ज़न वाले बिल्ड में, बदलने के बाद बीच की ZIP फ़ाइल हटा दी जाती है)।

<!-- Build a new bundle with `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, e.g.: -->

नया बंडल `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>` से बनाएँ, उदाहरण के लिए:

```
nx bundle-wordpress playground-wordpress-builds --wp-version=6.1
```

<!-- For a versioned build, the ZIP is an intermediate file that the build deletes after conversion. The bundler outputs: -->

वर्ज़न वाले बिल्ड में ZIP सिर्फ़ बीच की फ़ाइल होती है, जिसे बिल्ड बदलने के बाद हटा देता है। बंडलर ये चीज़ें बनाता है:

<!--
- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: minified `.tar.zst` WordPress archive
- `packages/playground/wordpress-builds/public/wp-<version>/`: a directory with static assets for the specified WordPress version
-->

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: छोटा किया गया `.tar.zst` WordPress आर्काइव
- `packages/playground/wordpress-builds/public/wp-<version>/`: चुने गए WordPress वर्ज़न के स्टैटिक एसेट वाली डायरेक्टरी

<!-- Consult [the web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) to customize the default WordPress installation, and see [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) for the list of bundled WordPress versions. -->

डिफ़ॉल्ट WordPress इंस्टॉलेशन को अपनी ज़रूरत के हिसाब से बदलने के लिए [वेब बंडलर Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) देखें, और बंडल किए गए WordPress वर्ज़न की सूची के लिए [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) देखें।

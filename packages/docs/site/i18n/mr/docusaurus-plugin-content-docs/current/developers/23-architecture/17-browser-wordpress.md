---
title: ब्राउझरसाठी वर्डप्रेस बंडल करणे
description: Docker आणि Nx वापरून ब्राउझरसाठी तयार वर्डप्रेस बंडल बिल्ड करा. प्लेग्राउंड SQLite कसे जोडते आणि साईटच्या फाईल्स कशा कॉम्प्रेस करते ते पाहा.
---

# ब्राउझरसाठी वर्डप्रेस बंडल करणे

<!--
# Bundling WordPress for the browser
-->

[वेब बंडलर Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) साध्या वर्डप्रेसचे ब्राउझरसाठी ऑप्टिमाइझ केलेल्या वर्डप्रेसमध्ये रूपांतर करते:

- ब्राउझरमध्ये MySQL सपोर्ट नसल्याने, [अधिकृत ड्रॉप-इन प्लगईन](https://github.com/WordPress/sqlite-database-integration) वापरून वर्डप्रेस SQLite वर चालवते.
- वर्डप्रेस वेबसाईटचा आकार सुमारे 70MB वरून सुमारे 10MB पर्यंत, किंवा कॉम्प्रेस केल्यावर 5MB पर्यंत कमी करते.
- वर्डप्रेस इन्स्टॉलेशन विझार्ड चालवते.
- वर्डप्रेसला मिनिफाय केलेल्या ZIP मध्ये बंडल करते, जिचे बिल्ड प्रक्रिया [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) द्वारे `.tar.zst` आर्काइव्हमध्ये रूपांतर करते (आवृत्तीनिहाय बिल्ड्ससाठी, रूपांतरानंतर मधली ZIP फाईल हटवली जाते).

<!--
The [web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) turns a vanilla WordPress into a browser-optimized one:

- Makes WordPress run on SQLite using the [official drop-in plugin](https://github.com/WordPress/sqlite-database-integration) as MySQL is unsupported in the browser.
- Reduces the WordPress website size from about 70MB to about 10MB, or 5MB compressed.
- Runs the WordPress installation wizard.
- Bundles WordPress into a minified ZIP that the build process converts into a `.tar.zst` archive via [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (for versioned builds, the intermediate ZIP file is deleted after conversion).
-->

`nx bundle-wordpress playground-wordpress-builds --wp-version=<version>` वापरून नवीन बंडल बिल्ड करा, उदा.:

<!--
Build a new bundle with `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, e.g.:
-->

```
nx bundle-wordpress playground-wordpress-builds --wp-version=6.1
```

आवृत्तीनिहाय बिल्डसाठी, ZIP ही मधली फाईल असते, जी बिल्ड रूपांतरानंतर हटवतो. बंडलर पुढील आउटपुट देतो:

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: मिनिफाय केलेला `.tar.zst` वर्डप्रेस आर्काइव्ह
- `packages/playground/wordpress-builds/public/wp-<version>/`: निर्दिष्ट वर्डप्रेस आवृत्तीसाठीचे स्टॅटिक ॲसेट्स असलेली डिरेक्टरी

<!--
For a versioned build, the ZIP is an intermediate file that the build deletes after conversion. The bundler outputs:

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: minified `.tar.zst` WordPress archive
- `packages/playground/wordpress-builds/public/wp-<version>/`: a directory with static assets for the specified WordPress version
-->

डीफॉल्ट वर्डप्रेस इन्स्टॉलेशन कस्टमाइझ करण्यासाठी [वेब बंडलर Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) पाहा, आणि बंडल केलेल्या वर्डप्रेस आवृत्त्यांच्या यादीसाठी [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) पाहा.

<!--
Consult [the web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) to customize the default WordPress installation, and see [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) for the list of bundled WordPress versions.
-->

---
title: ব্রাউজারের জন্য WordPress বান্ডল করা
description: ওয়েব বান্ডলার Dockerfile কীভাবে সাধারণ WordPress-কে SQLite-সহ ব্রাউজার-অপ্টিমাইজড বান্ডলে রূপান্তর করে তা জানুন।
---

<!--
# Bundling WordPress for the browser
-->

# ব্রাউজারের জন্য WordPress বান্ডল করা {#bundling-wordpress-for-the-browser}

<!--
The [web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) turns a vanilla WordPress into a browser-optimized one:

- Makes WordPress run on SQLite using the [official drop-in plugin](https://github.com/WordPress/sqlite-database-integration) as MySQL is unsupported in the browser.
- Reduces the WordPress website size from about 70MB to about 10MB, or 5MB compressed.
- Runs the WordPress installation wizard.
- Bundles WordPress into a minified ZIP that the build process converts into a `.tar.zst` archive via [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (for versioned builds, the intermediate ZIP file is deleted after conversion).
-->

[ওয়েব বান্ডলার Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) একটি সাধারণ WordPress-কে ব্রাউজার-অপ্টিমাইজড সংস্করণে রূপান্তর করে:

- ব্রাউজারে MySQL সমর্থিত না হওয়ায় [অফিসিয়াল ড্রপ-ইন প্লাগইন](https://github.com/WordPress/sqlite-database-integration) ব্যবহার করে WordPress-কে SQLite-এ চালানোর উপযোগী করে।
- WordPress ওয়েবসাইটের আকার প্রায় 70MB থেকে কমিয়ে প্রায় 10MB-তে (অথবা কমপ্রেসড অবস্থায় 5MB-তে) নিয়ে আসে।
- WordPress ইনস্টলেশন উইজার্ড চালায়।
- WordPress-কে একটি মিনিফায়েড ZIP ফাইল হিসেবে বান্ডল করে, যা পরে বিল্ড প্রক্রিয়া [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) ব্যবহার করে একটি `.tar.zst` আর্কাইভে রূপান্তর করে (ভার্সনড বিল্ডের ক্ষেত্রে অন্তর্বর্তীকালীন ZIP ফাইলটি রূপান্তরের পর মুছে ফেলা হয়)।

<!--
Build a new bundle with `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, e.g.:
-->

`nx bundle-wordpress playground-wordpress-builds --wp-version=<version>` কমান্ডের মাধ্যমে একটি নতুন বান্ডল তৈরি করুন, যেমন:

```
nx bundle-wordpress playground-wordpress-builds --wp-version=6.1
```

<!--
For a versioned build, the ZIP is an intermediate file that the build deletes after conversion. The bundler outputs:

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst` – minified `.tar.zst` WordPress archive
- `packages/playground/wordpress-builds/public/wp-<version>/` – a directory with static assets for the specified WordPress version
-->

ভার্সনড বিল্ডের ক্ষেত্রে, রূপান্তরের পর বিল্ড প্রক্রিয়া অন্তর্বর্তীকালীন ZIP ফাইলটি মুছে ফেলে। বান্ডলারটি নিচের আউটপুটগুলো তৈরি করে:

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst` – মিনিফায়েড `.tar.zst` WordPress আর্কাইভ
- `packages/playground/wordpress-builds/public/wp-<version>/` – নির্দিষ্ট WordPress সংস্করণের জন্য স্ট্যাটিক অ্যাসেটসমৃদ্ধ একটি ডিরেক্টরি

<!--
Consult [the web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) to customize the default WordPress installation, and see [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) for the list of bundled WordPress versions.
-->

ডিফল্ট WordPress ইনস্টলেশন কাস্টমাইজ করতে [ওয়েব বান্ডলার Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) দেখুন এবং বান্ডল করা WordPress সংস্করণগুলোর তালিকার জন্য [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) দেখুন।

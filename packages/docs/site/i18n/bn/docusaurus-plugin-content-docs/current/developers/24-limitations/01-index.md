---
title: ওয়ার্ডপ্রেস প্লেগ্রাউন্ডের সীমাবদ্ধতা
slug: /developers/limitations
description: ওয়ার্ডপ্রেস প্লেগ্রাউন্ডের বর্তমান সীমাবদ্ধতাগুলো জানুন, যেমন ব্রাউজারভেদে আলাদা আচরণ, ব্রাউজারে ডেটা সেভ ও রিকভারির সীমা, iframe-এর কিছু ঝামেলা এবং WP-CLI সাপোর্ট।
---

<!--
# Limitations
-->

# সীমাবদ্ধতা {#limitations}

<!--
WordPress Playground is under active development and has some limitations you should keep in mind when running it and developing with it.
-->

ওয়ার্ডপ্রেস প্লেগ্রাউন্ডের কাজ এখনো পুরোদমে চলছে। তাই এর কিছু সীমাবদ্ধতা আছে, যেগুলো এটি চালানো বা এটি দিয়ে ডেভেলপ করার সময় মাথায় রাখা ভালো।

<!--
You can track the status of these issues on the [Playground Project board](https://github.com/orgs/WordPress/projects/180).
-->

এই ইস্যুগুলোর স্ট্যাটাস আপনি [Playground Project board](https://github.com/orgs/WordPress/projects/180)-এ ট্র্যাক করতে পারেন।

<!--
## In the browser
-->

<a id="ব্রাউজারে"></a>

## ব্রাউজারে {#in-the-browser}

<!--
### Browser storage and recovery
-->

<a id="ব্রাউজার-স্টোরেজ-এবং-রিকভারি"></a>

### ব্রাউজার স্টোরেজ এবং রিকভারি {#browser-storage-and-recovery}

<!--
Playground runs WordPress in the browser. New Playgrounds are autosaved when
browser storage and saving are available, and they appear in **Your
Playgrounds**. Playground keeps up to five recent autosaves. After five exist,
creating another deletes the oldest one. Autosaves are recovery points, not
long-term backups. Store an autosave permanently or export a ZIP when you want
to keep it.
-->

প্লেগ্রাউন্ড ব্রাউজারে ওয়ার্ডপ্রেস চালায়। ব্রাউজার স্টোরেজ এবং সেভ করার সুবিধা থাকলে নতুন প্লেগ্রাউন্ডগুলো অটোসেভ হয় এবং **Your Playgrounds**-এ দেখা যায়। প্লেগ্রাউন্ড সবশেষ পাঁচটি পর্যন্ত অটোসেভ রাখে। পাঁচটি হয়ে যাওয়ার পর নতুন আরেকটি তৈরি করলে সবচেয়ে পুরোনোটি মুছে যায়। অটোসেভ শুধু রিকভারি পয়েন্ট, লম্বা সময়ের ব্যাকআপ নয়। কোনো অটোসেভ রেখে দিতে চাইলে সেটি স্থায়ীভাবে সেভ করুন, অথবা একটি ZIP এক্সপোর্ট করে রাখুন।

<!--
Use these storage modes deliberately:

- **Autosaved**: stored in browser storage and retained only while it is one of up to five recent autosaves.
- **Saved**: stored permanently in browser storage or saved to a local directory.
- **Temporary**: created with `?storage=temp` or when saving is unavailable. It is discarded when the tab closes or the browser page refreshes.
-->

কোন স্টোরেজ মোড নিচ্ছেন, তা জেনে-বুঝে নিন:

- **Autosaved (অটোসেভড)**: ব্রাউজার স্টোরেজে থাকে, তবে শুধু ততক্ষণ, যতক্ষণ এটি সবশেষ পাঁচটি অটোসেভের মধ্যে আছে।
- **Saved (সেভড)**: ব্রাউজার স্টোরেজে স্থায়ীভাবে রাখা হয় অথবা একটি লোকাল ডিরেক্টরিতে সেভ করা হয়।
- **Temporary (অস্থায়ী)**: `?storage=temp` দিয়ে অথবা সেভ করার সুবিধা না থাকলে তৈরি হয়। ট্যাব বন্ধ করলে বা ব্রাউজারের পেজ রিফ্রেশ করলে এটি মুছে যায়।

<!--
The Playground **Refresh page** button reloads the WordPress page inside the current Playground. Browser refresh (Cmd+R or F5) reloads the whole Playground app. A stored or autosaved Playground can recover after that reload, but a temporary Playground cannot.
-->

প্লেগ্রাউন্ডের **Refresh page** বাটনটি বর্তমান প্লেগ্রাউন্ডের ভেতরের ওয়ার্ডপ্রেস পেজটি রিলোড করে। ব্রাউজার রিফ্রেশ (Cmd+R বা F5) পুরো প্লেগ্রাউন্ড অ্যাপটি রিলোড করে। সেভ করা বা অটোসেভড প্লেগ্রাউন্ড এই রিলোডের পরেও ফিরিয়ে আনা যায়, কিন্তু অস্থায়ী প্লেগ্রাউন্ড আর ফেরানো যায় না।

<!--
![The Dock controls for refreshing WordPress, opening storage choices, and exporting the Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp)
-->

![ওয়ার্ডপ্রেস রিফ্রেশ করা, স্টোরেজের অপশন খোলা এবং প্লেগ্রাউন্ড এক্সপোর্ট করার জন্য Dock-এর কন্ট্রোলগুলো](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp)

<!--
Browser storage still belongs to the browser. Storage pressure, private browsing, profile changes, or clearing site data can remove it. Export a ZIP when you need a portable backup.
-->

মনে রাখবেন, ব্রাউজার স্টোরেজ শেষ পর্যন্ত ব্রাউজারের হাতে। স্টোরেজ ভরে এলে, প্রাইভেট ব্রাউজিংয়ে, প্রোফাইল বদলালে বা সাইট ডেটা মুছে ফেললে এটি মুছে যেতে পারে। অন্য জায়গায় নিয়ে যাওয়ার মতো ব্যাকআপ দরকার হলে একটি ZIP এক্সপোর্ট করুন।

<!--
![The Your Playgrounds pane with the current Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)
-->

![বর্তমান প্লেগ্রাউন্ডসহ Your Playgrounds প্যানেল](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

<!--
### Browser support
-->

<a id="ব্রাউজার-সাপোর্ট"></a>

### ব্রাউজার সাপোর্ট {#browser-support}

<!--
WordPress Playground is designed to work across all major desktop and mobile browsers. This includes:

- **Desktop browsers**: Chrome, Firefox, Safari, Edge, and other Chromium-based browsers
- **Mobile browsers**: Safari (iOS), Chrome (Android), and other mobile browser variants
-->

ওয়ার্ডপ্রেস প্লেগ্রাউন্ড সব বড় ডেস্কটপ ও মোবাইল ব্রাউজারে চলার কথা মাথায় রেখে বানানো। যেমন:

- **ডেস্কটপ ব্রাউজার**: Chrome, Firefox, Safari, Edge এবং অন্যান্য Chromium-ভিত্তিক ব্রাউজার
- **মোবাইল ব্রাউজার**: Safari (iOS), Chrome (Android) এবং অন্যান্য মোবাইল ব্রাউজার

<!--
Playground leverages modern web technologies and should function consistently across these browser environments. However, some advanced features may have varying levels of support depending on the specific browser and its version.
-->

প্লেগ্রাউন্ড আধুনিক ওয়েব প্রযুক্তি ব্যবহার করে, তাই এই ব্রাউজারগুলোতে এটি একইভাবে কাজ করার কথা। তবে নির্দিষ্ট ব্রাউজার ও তার ভার্সনের ওপর নির্ভর করে কিছু অ্যাডভান্সড ফিচারের সাপোর্ট কমবেশি হতে পারে।

<!--
### Performance expectations
-->

<a id="পারফরম্যান্স-কেমন-হবে"></a>

### পারফরম্যান্স কেমন হবে {#performance-expectations}

<!--
Loading times vary based on what Playground needs to set up:

| Scenario                               | Typical Load Time          |
| -------------------------------------- | -------------------------- |
| Fresh WordPress (no plugins)           | 5-10 seconds               |
| With small plugins                     | 10-20 seconds              |
| With large plugins (e.g., WooCommerce) | 30-60 seconds              |
| On mobile devices                      | 1.5-2x slower than desktop |
-->

লোড হতে কত সময় লাগবে, তা নির্ভর করে প্লেগ্রাউন্ডকে কী কী সেটআপ করতে হবে তার ওপর:

| পরিস্থিতি                              | সাধারণ লোড টাইম               |
| -------------------------------------- | ----------------------------- |
| নতুন ওয়ার্ডপ্রেস (কোনো প্লাগইন ছাড়া) | ৫-১০ সেকেন্ড                  |
| ছোট প্লাগইনসহ                          | ১০-২০ সেকেন্ড                 |
| বড় প্লাগইনসহ (যেমন WooCommerce)       | ৩০-৬০ সেকেন্ড                 |
| মোবাইল ডিভাইসে                         | ডেস্কটপের চেয়ে ১.৫-২ গুণ ধীর |

<!--
![Graph showing typical WordPress Playground load times](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp)
-->

![সাধারণ ওয়ার্ডপ্রেস প্লেগ্রাউন্ড লোড টাইম দেখানো গ্রাফ](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp)

<!--
**Factors that affect performance:**

- **Plugin size**: Large plugins take longer to install at runtime
- **Network speed**: The first load downloads the PHP WebAssembly runtime. Download size varies by PHP version and build
- **Device memory**: Initial WASM memory allocation is 64MB, growing dynamically as needed. Low-memory devices may experience slowdowns
- **Browser**: Chrome/Edge perform best; Safari slightly slower
-->

**যেসব বিষয় পারফরম্যান্সে প্রভাব ফেলে:**

- **প্লাগইনের সাইজ**: রানটাইমে বড় প্লাগইন ইনস্টল হতে বেশি সময় লাগে
- **নেটওয়ার্কের গতি**: প্রথমবার লোডের সময় PHP WebAssembly রানটাইম ডাউনলোড হয়। PHP ভার্সন ও বিল্ডভেদে ডাউনলোডের সাইজ আলাদা হয়
- **ডিভাইসের মেমরি**: শুরুতে WASM মেমরি বরাদ্দ থাকে ৬৪MB, যা প্রয়োজন অনুযায়ী বাড়তে থাকে। কম মেমরির ডিভাইসে স্লো চলতে পারে
- **ব্রাউজার**: Chrome/Edge সবচেয়ে ভালো পারফর্ম করে; Safari একটু ধীর

<!--
<blockquote>
<strong>Note:</strong> Opera Mini support is not currently confirmed.
</blockquote>
-->

<blockquote>
<strong>নোট:</strong> Opera Mini-এর সাপোর্ট বর্তমানে নিশ্চিত নয়।
</blockquote>

<!--
## When developing with Playground
-->

<a id="প্লেগ্রাউন্ড-দিয়ে-ডেভেলপ-করার-সময়"></a>

## প্লেগ্রাউন্ড দিয়ে ডেভেলপ করার সময় {#when-developing-with-playground}

<!--
### Iframe quirks
-->

<a id="iframe-এর-কিছু-ঝামেলা"></a>

### Iframe-এর কিছু ঝামেলা {#iframe-quirks}

<!--
Playground renders WordPress in an [`iframe`](/developers/architecture/browser-iframe-rendering) so clicking links with `target="_top"` will reload the page you're working on.
Also, JavaScript popups originating in the `iframe` may not always display.
-->

প্লেগ্রাউন্ড ওয়ার্ডপ্রেসকে একটি [`iframe`](/developers/architecture/browser-iframe-rendering)-এর ভেতরে রেন্ডার করে, তাই `target="_top"` থাকা লিংকে ক্লিক করলে আপনি যে পেজে কাজ করছেন সেটি রিলোড হয়ে যাবে।
এছাড়া `iframe` থেকে আসা JavaScript পপআপ সবসময় নাও দেখা যেতে পারে।

<!--
### Run WordPress PHP functions
-->

<a id="ওয়ার্ডপ্রেসের-php-ফাংশন-চালানো"></a>

### ওয়ার্ডপ্রেসের PHP ফাংশন চালানো {#run-wordpress-php-functions}

<!--
Playground supports running PHP code in Blueprints using the [`runPHP` step](/blueprints/steps#RunPHPStep). To run WordPress-specific PHP functions, you'd need to first require [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php):
-->

প্লেগ্রাউন্ডে [`runPHP` স্টেপ](/blueprints/steps#RunPHPStep) দিয়ে ব্লুপ্রিন্টের ভেতরে PHP কোড চালানো যায়। ওয়ার্ডপ্রেসের নিজস্ব PHP ফাংশন চালাতে হলে আগে [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php) require করে নিতে হবে:

```json
{
	"step": "runPHP",
	"code": "<?php require_once('wordpress/wp-load.php'); OTHER_CODE ?>"
}
```

<!--
### Using WP-CLI
-->

<a id="wp-cli-ব্যবহার"></a>

### WP-CLI ব্যবহার {#using-wp-cli}

<!--
You can execute `wp-cli` commands via the Blueprints [`wp-cli`](/blueprints/steps#WPCLIStep) step. However, since Playground runs in the browser, it doesn't support the [full array](https://developer.wordpress.org/cli/commands/) of available commands. While there is no definite list of supported commands, experimenting in [the online demo](https://playground.wordpress.net/demos/wp-cli.html) will help you assess what's possible.
-->

ব্লুপ্রিন্টের [`wp-cli`](/blueprints/steps#WPCLIStep) স্টেপের মাধ্যমে আপনি `wp-cli` কমান্ড চালাতে পারেন। তবে প্লেগ্রাউন্ড ব্রাউজারে চলে বলে এটি [সব কমান্ড](https://developer.wordpress.org/cli/commands/) সাপোর্ট করে না। কোন কোন কমান্ড চলে তার কোনো পাকা লিস্ট নেই, তবে [অনলাইন ডেমোতে](https://playground.wordpress.net/demos/wp-cli.html) চালিয়ে দেখলেই বুঝবেন কী কী করা যায়।

<!--
When using the [Playground CLI](/developers/local-development/wp-playground-cli), the `php` command can run PHP scripts, including a mounted `wp-cli.phar`, directly in the WASM PHP runtime.
-->

[Playground CLI](/developers/local-development/wp-playground-cli) ব্যবহার করার সময় `php` কমান্ডের মাধ্যমে মাউন্ট করা `wp-cli.phar`-সহ PHP স্ক্রিপ্ট সরাসরি WASM PHP রানটাইমে চালানো যায়।

<!--
## Resolved limitations
-->

## সমাধানকৃত সীমাবদ্ধতা {#resolved-limitations}

<!--
Several previous limitations have been addressed:
-->

আগের কয়েকটি সীমাবদ্ধতা ইতিমধ্যে সমাধান করা হয়েছে:

<!--
- **Large file downloads in Playground CLI (>2 GB)**: The CLI can now stream responses directly instead of buffering them in memory, enabling large site exports (e.g., All-in-One WP Migration backups) that previously failed.
- **PHP cURL file uploads**: Multipart form uploads via `CURLFile` now work correctly in the browser. The `Expect: 100-continue` deadlock and CORS proxy multipart forwarding issues have been resolved.
- **Long-running PHP responses**: The service worker now streams the response body after receiving the headers instead of buffering the entire response. This keeps the response body outside the 25-second message timeout, so site imports and other long-running operations can continue after the headers are received.
- **Download error handling**: When a required WASM or script download fails because of a network issue, an ad blocker, or a similar problem, Playground displays a helpful error modal instead of a blank page.
-->

- **Playground CLI-তে বড় ফাইল ডাউনলোড (>২ GB)**: CLI এখন রেসপন্স মেমরিতে বাফার না করে সরাসরি স্ট্রিম করতে পারে, ফলে বড় সাইট এক্সপোর্ট (যেমন All-in-One WP Migration ব্যাকআপ) যেগুলো আগে ব্যর্থ হতো, এখন সেগুলো কাজ করে।
- **PHP cURL ফাইল আপলোড**: `CURLFile`-এর মাধ্যমে মাল্টিপার্ট ফর্ম আপলোড এখন ব্রাউজারে সঠিকভাবে কাজ করে। `Expect: 100-continue` ডেডলক এবং CORS proxy মাল্টিপার্ট ফরওয়ার্ডিংয়ের সমস্যাগুলো সমাধান করা হয়েছে।
- **দীর্ঘ সময় ধরে চলা PHP রেসপন্স**: সার্ভিস ওয়ার্কার এখন পুরো রেসপন্স বাফার না করে হেডার পাওয়ার পরই রেসপন্স বডি স্ট্রিম করে। এতে রেসপন্স বডি ২৫ সেকেন্ডের মেসেজ টাইমআউটের বাইরে থাকে, ফলে হেডার পাওয়ার পরও সাইট ইমপোর্ট এবং অন্যান্য দীর্ঘ কাজ চালিয়ে নেওয়া যায়।
- **ডাউনলোড ত্রুটি ব্যবস্থাপনা**: নেটওয়ার্ক সমস্যা, অ্যাড ব্লকার বা এ ধরনের কোনো কারণে প্রয়োজনীয় WASM বা স্ক্রিপ্ট ডাউনলোড ব্যর্থ হলে, প্লেগ্রাউন্ড এখন ফাঁকা পেজের বদলে একটি সহায়ক ত্রুটির মোডাল দেখায়।

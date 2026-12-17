---
title: আপনার নিজস্ব Playground হোস্ট করুন
slug: /developers/architecture/host-your-own-playground
description: সোর্স থেকে ওয়ার্ডপ্রেস প্লেগ্রাউন্ড বিল্ড করে নিজস্ব ডোমেইনে হোস্ট করা, সার্ভার কনফিগারেশন, কাস্টম ডেটা বান্ডল এবং সমস্যা সমাধান সম্পর্কে জানুন।
---

<!--
# Host your own Playground
-->

# আপনার নিজস্ব Playground হোস্ট করুন {#host-your-own-playground}

<!--
You can host the Playground on your own domain instead of `playground.wordpress.net`.

This is useful for having full control over its content and behavior, as well as removing dependency on a third-party server. It can provide a more customized user experience, for example: a playground with preinstalled plugins and themes, default site settings, or demo content.
-->

আপনি `playground.wordpress.net`-এর পরিবর্তে আপনার নিজস্ব ডোমেইনে Playground হোস্ট করতে পারেন।

এতে করে বিষয়বস্তু ও আচরণের ওপর আপনার সম্পূর্ণ নিয়ন্ত্রণ থাকে এবং তৃতীয় পক্ষের সার্ভারের ওপর নির্ভরতাও দূর হয়। এটি ব্যবহারকারীদের আরও কাস্টমাইজড অভিজ্ঞতা দিতে পারে—যেমন, প্রি-ইনস্টল করা প্লাগইন ও থিম, ডিফল্ট সাইট সেটিংস বা ডেমো কনটেন্টসহ একটি প্লেগ্রাউন্ড।

<!--
## Before you start
-->

## শুরু করার আগে {#before-you-start}

<!--
Self-hosting Playground gives you full control, but requires understanding a few key concepts:
-->

নিজস্বভাবে Playground হোস্ট করলে আপনি সম্পূর্ণ নিয়ন্ত্রণ পাবেন, তবে এর জন্য কয়েকটি মূল বিষয় বোঝা প্রয়োজন:

<!--
### What to expect
-->

### কী আশা করবেন {#what-to-expect}

<!--
- **Initial setup complexity**: Building and deploying Playground involves multiple steps. Allow time for troubleshooting during your first deployment.
- **Static file hosting**: Playground is primarily static files (HTML, JS, WASM) with minimal server-side requirements.
- **Browser-based execution**: All WordPress processing happens in the user's browser via WebAssembly—your server only delivers files.
-->

- **প্রাথমিক সেটআপের জটিলতা**: Playground বিল্ড ও ডিপ্লয় করতে একাধিক ধাপ অনুসরণ করতে হয়। প্রথম ডিপ্লয়মেন্টের সময় সমস্যা সমাধানের জন্য পর্যাপ্ত সময় হাতে রাখুন।
- **স্ট্যাটিক ফাইল হোস্টিং**: Playground মূলত কিছু স্ট্যাটিক ফাইল (HTML, JS, WASM) নিয়ে গঠিত, যার সার্ভার-সাইড চাহিদা খুবই সামান্য।
- **ব্রাউজার-ভিত্তিক এক্সিকিউশন**: WordPress-এর সমস্ত প্রসেসিং WebAssembly-এর মাধ্যমে ব্যবহারকারীর ব্রাউজারে সম্পন্ন হয়—আপনার সার্ভার কেবল ফাইলগুলো সরবরাহ করে।

<!--
### Performance considerations
-->

### পারফরম্যান্স সংক্রান্ত বিবেচ্য বিষয় {#performance-considerations}

<!--
Loading times depend on several factors:
-->

লোড হওয়ার সময় কয়েকটি বিষয়ের ওপর নির্ভর করে:

<!--
| Factor            | Impact                                                              | Optimization                                |
| ----------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| **Plugin size**   | Large plugins (e.g., WooCommerce) can take 30-60 seconds to install | Pre-install plugins in your WordPress build |
| **Network speed** | WASM files are ~15-30MB                                             | Use CDN with proper caching headers         |
| **Browser**       | Chrome/Edge perform best; Safari uses fallback mechanisms           | Test across browsers                        |
| **Device**        | Mobile devices load slower than desktop                             | Warn mobile users about longer load times   |
-->

| বিষয়                | প্রভাব                                                                                   | অপ্টিমাইজেশন                                               |
| -------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| **প্লাগইনের আকার**   | বড় প্লাগইন (যেমন WooCommerce) ইনস্টল হতে 30-60 সেকেন্ড সময় লাগতে পারে                  | আপনার WordPress বিল্ডে আগে থেকেই প্লাগইন ইনস্টল করে রাখুন  |
| **নেটওয়ার্কের গতি** | WASM ফাইলগুলোর আকার প্রায় 15-30MB                                                       | সঠিক ক্যাশিং হেডারসহ CDN ব্যবহার করুন                      |
| **ব্রাউজার**         | Chrome/Edge-এ সবচেয়ে ভালো পারফরম্যান্স পাওয়া যায়; Safari ফলব্যাক মেকানিজম ব্যবহার করে | বিভিন্ন ব্রাউজারে পরীক্ষা করুন                             |
| **ডিভাইস**           | ডেস্কটপের তুলনায় মোবাইল ডিভাইসে লোড হতে বেশি সময় লাগে                                  | মোবাইল ব্যবহারকারীদের দীর্ঘ লোডিং সময় সম্পর্কে সতর্ক করুন |

<!--
### Browser compatibility
-->

### ব্রাউজার সামঞ্জস্যতা {#browser-compatibility}

<!--
Playground works across modern browsers, but with some differences:
-->

আধুনিক সব ব্রাউজারেই Playground কাজ করে, তবে কিছু পার্থক্য রয়েছে:

<!--
| Browser         | Status              | Notes                                                                              |
| --------------- | ------------------- | ---------------------------------------------------------------------------------- |
| Chrome/Edge     | ✅ Best performance | Full support for all features                                                      |
| Firefox         | ✅ Good             | Reliable performance                                                               |
| Safari          | ✅ Good             | Recent improvements significantly enhanced reliability                             |
| Mobile browsers | ⚠️ Limited          | Works, but with higher memory usage, and a 4G connection can impact the experience |
-->

| ব্রাউজার        | অবস্থা               | নোট                                                                            |
| --------------- | -------------------- | ------------------------------------------------------------------------------ |
| Chrome/Edge     | ✅ সেরা পারফরম্যান্স | সব ফিচারের সম্পূর্ণ সমর্থন                                                     |
| Firefox         | ✅ ভালো              | নির্ভরযোগ্য পারফরম্যান্স                                                       |
| Safari          | ✅ ভালো              | সাম্প্রতিক উন্নতির ফলে নির্ভরযোগ্যতা উল্লেখযোগ্যভাবে বেড়েছে                   |
| মোবাইল ব্রাউজার | ⚠️ সীমিত             | কাজ করে, তবে মেমোরি বেশি ব্যবহৃত হয় এবং 4G সংযোগ অভিজ্ঞতায় প্রভাব ফেলতে পারে |

<!--
**Technical note**: Safari uses MessagePorts instead of SharedArrayBuffer for streaming responses. This fallback works reliably but adds slight overhead compared to Chrome/Edge.
-->

**কারিগরি নোট**: স্ট্রিমিং রেসপন্সের জন্য Safari SharedArrayBuffer-এর পরিবর্তে MessagePorts ব্যবহার করে। এই ফলব্যাকটি নির্ভরযোগ্যভাবে কাজ করে, তবে Chrome/Edge-এর তুলনায় সামান্য অতিরিক্ত ওভারহেড যোগ করে।

<!--
## Usage
-->

## ব্যবহার {#usage}

<!--
A self-hosted Playground can be embedded as an iframe.
-->

স্ব-হোস্টেড Playground একটি iframe হিসেবে এম্বেড করা যায়।

```html
<iframe src="https://my-playground.com"></iframe>
```

<!--
Or dynamically loaded by passing the remote URL to the [Playground Client](/developers/apis/javascript-api/playground-api-client).
-->

অথবা [Playground Client](/developers/apis/javascript-api/playground-api-client)-এ রিমোট URL পাস করে ডাইনামিকভাবেও এটি লোড করা যায়।

```ts
import { startPlaygroundWeb } from '@wp-playground/client';

const iframe = document.createElement('iframe');
document.body.append(iframe);

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://my-playground.com/remote.html`,
});
```

<!--
## Static assets
-->

## স্ট্যাটিক অ্যাসেট {#static-assets}

<!--
Build the browser website from source to host it on your own domain. This does
not require a GitHub Actions artifact. The `@wp-playground/client` npm package
connects your app to an already hosted browser runtime. The
`@wp-playground/cli` npm package runs WordPress locally with Node.js. Neither
installs the browser website and its Dock.

The [Deploy Playground website workflow](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml)
produces a temporary self-hosting artifact, built separately without production
origins or release-specific asset paths. It expires; use the source build below
when the artifact is unavailable or you need a different configuration.
Running the deploy workflow in a fork without the deployment secrets skips
the build, too.
-->

নিজস্ব ডোমেইনে হোস্ট করতে সোর্স থেকে ব্রাউজার ওয়েবসাইটটি বিল্ড করুন। এর জন্য কোনো GitHub Actions আর্টিফ্যাক্টের প্রয়োজন নেই। `@wp-playground/client` npm প্যাকেজটি আপনার অ্যাপকে আগে থেকেই হোস্ট করা একটি ব্রাউজার রানটাইমের সাথে যুক্ত করে। `@wp-playground/cli` npm প্যাকেজটি Node.js-এর সাথে স্থানীয়ভাবে WordPress চালায়। এই দুটির কোনোটিই ব্রাউজার ওয়েবসাইট এবং এর Dock ইনস্টল করে না।

[Deploy Playground website workflow](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml) প্রোডাকশন অরিজিন বা রিলিজ-নির্দিষ্ট অ্যাসেট পাথ ছাড়াই আলাদাভাবে তৈরি করা একটি অস্থায়ী স্ব-হোস্টিং আর্টিফ্যাক্ট তৈরি করে। এটির মেয়াদ শেষ হয়ে যায়; আর্টিফ্যাক্টটি পাওয়া না গেলে অথবা আপনার ভিন্ন কনফিগারেশনের প্রয়োজন হলে নিচের সোর্স বিল্ড পদ্ধতি ব্যবহার করুন। ডিপ্লয়মেন্ট সিক্রেট ছাড়া কোনো ফর্কে ডিপ্লয় ওয়ার্কফ্লো চালালেও বিল্ড ধাপটি বাদ পড়ে যায়।

<!--
### Build locally
-->

### স্থানীয়ভাবে বিল্ড করুন {#build-locally}

<!--
Create a shallow clone of the Playground repository or your own fork. The
command below uses the latest development source on `trunk`. To pin the
Playground source to a specific version, replace `trunk` with a tag from the
[releases page](https://github.com/WordPress/wordpress-playground/releases).
The tag does not make the build reproducible: the build downloads
`wp-cli.phar` from the `wp-cli/builds` repository's `gh-pages` branch, which
can change between builds.
-->

Playground রিপোজিটরি বা আপনার নিজস্ব ফর্কের একটি শ্যালো ক্লোন তৈরি করুন। নিচের কমান্ডটি `trunk` ব্রাঞ্চের সর্বশেষ ডেভেলপমেন্ট সোর্স ব্যবহার করে। Playground সোর্সকে কোনো নির্দিষ্ট সংস্করণে পিন করতে চাইলে, `trunk`-এর পরিবর্তে [রিলিজ পেজ](https://github.com/WordPress/wordpress-playground/releases) থেকে একটি ট্যাগ ব্যবহার করুন। ট্যাগ ব্যবহার করলেই বিল্ডটি পুনরুৎপাদনযোগ্য (reproducible) হয় না: বিল্ড প্রক্রিয়াটি `wp-cli/builds` রিপোজিটরির `gh-pages` ব্রাঞ্চ থেকে `wp-cli.phar` ডাউনলোড করে, যা বিভিন্ন বিল্ডের মধ্যে পরিবর্তিত হতে পারে।

```sh
git clone -b trunk --single-branch --depth 1 --recurse-submodules https://github.com/WordPress/wordpress-playground.git
```

<!--
Enter the `wordpress-playground` directory.
-->

`wordpress-playground` ডিরেক্টরিতে প্রবেশ করুন।

```sh
cd wordpress-playground
```

<!--
Use the Node.js version in `.nvmrc`. The commands below require
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to be installed.
`nvm install` installs and activates the required Node.js version. If you use
another version manager, install and activate the version in `.nvmrc` with it
instead. Then install the locked dependencies:
-->

`.nvmrc` ফাইলে উল্লেখিত Node.js সংস্করণটি ব্যবহার করুন। নিচের কমান্ডগুলো চালানোর জন্য [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) ইনস্টল করা থাকতে হবে। `nvm install` প্রয়োজনীয় Node.js সংস্করণটি ইনস্টল ও সক্রিয় করে। আপনি অন্য কোনো ভার্সন ম্যানেজার ব্যবহার করলে সেটির সাহায্যে `.nvmrc`-তে থাকা সংস্করণটি ইনস্টল ও সক্রিয় করুন। এরপর লক করা ডিপেন্ডেন্সিগুলো ইনস্টল করুন:

```sh
nvm install
npm ci
```

<!--
Before building, leave `PLAYGROUND_APP_ORIGIN` and `VITE_WORDPRESS_SITE_URL` unset to serve
the Playground app and its WordPress pages from the same origin. For a public
instance that runs untrusted plugins or Blueprints, use a separate WordPress
origin to reduce exposure. This does not fully protect saved files or native
directory handles. See the [split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).

For a same-origin build, run the following in a POSIX-compatible shell, such
as Bash or Zsh:
-->

বিল্ড করার আগে, একই অরিজিন থেকে Playground অ্যাপ এবং এর WordPress পেজগুলো পরিবেশন করতে `PLAYGROUND_APP_ORIGIN` এবং `VITE_WORDPRESS_SITE_URL` আনসেট রাখুন। অবিশ্বস্ত প্লাগইন বা Blueprints চালায় এমন পাবলিক ইনস্ট্যান্সের ক্ষেত্রে ঝুঁকি কমাতে একটি আলাদা WordPress অরিজিন ব্যবহার করুন। এটি সংরক্ষিত ফাইল বা নেটিভ ডিরেক্টরি হ্যান্ডলগুলোকে সম্পূর্ণ সুরক্ষা দেয় না। বিস্তারিত জানতে [split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md) দেখুন।

সেইম-অরিজিন (same-origin) বিল্ডের জন্য Bash বা Zsh-এর মতো একটি POSIX-সামঞ্জস্যপূর্ণ শেলে নিচের কমান্ডগুলো চালান:

```sh
unset PLAYGROUND_APP_ORIGIN VITE_WORDPRESS_SITE_URL
npm run build:website
```

<!--
This command internally runs the `nx` task `build:wasm-wordpress-net`. It copies the built assets from packages `remote` and `website` into a new folder at the following path:
-->

এই কমান্ডটি অভ্যন্তরীণভাবে `nx` টাস্ক `build:wasm-wordpress-net` চালায়। এটি `remote` এবং `website` প্যাকেজগুলো থেকে বিল্ড করা অ্যাসেটগুলো নিচের পাথের একটি নতুন ফোল্ডারে কপি করে:

```
dist/packages/playground/wasm-wordpress-net
```

<!--
Serve the contents of this folder as your site root.

This builds the files you serve. It does not make every Playground feature
independent of external services. For example, production builds use the
project's CORS proxy for requests that the browser cannot make directly,
unless you set `CORS_PROXY_URL` at build time.
-->

এই ফোল্ডারের বিষয়বস্তু আপনার সাইটের রুট হিসেবে পরিবেশন করুন।

এটি আপনার পরিবেশন করার মতো ফাইলগুলো তৈরি করে দেয়। তবে এটি Playground-এর প্রতিটি ফিচারকে বাহ্যিক সেবার ওপর নির্ভরতা থেকে সম্পূর্ণ মুক্ত করে না। উদাহরণস্বরূপ, বিল্ডের সময় আপনি `CORS_PROXY_URL` সেট না করলে, ব্রাউজার সরাসরি করতে পারে না এমন অনুরোধগুলোর জন্য প্রোডাকশন বিল্ড প্রকল্পের CORS প্রক্সি ব্যবহার করে।

<!--
### Verify the local build
-->

### স্থানীয় বিল্ড যাচাই করুন {#verify-the-local-build}

<!--
With PHP installed, run this command from the `wordpress-playground`
directory to serve the built files locally:
-->

PHP ইনস্টল করা থাকলে, বিল্ড করা ফাইলগুলো স্থানীয়ভাবে পরিবেশন করতে `wordpress-playground` ডিরেক্টরি থেকে এই কমান্ডটি চালান:

```sh
php -S localhost:9999 -t dist/packages/playground/wasm-wordpress-net
```

<!--
Open [http://localhost:9999/](http://localhost:9999/) in your browser. Confirm that:

1. The WordPress welcome page and Playground Dock appear.
2. Entering `/wp-admin/` in the Dock's address field opens the WordPress Dashboard.
3. The WordPress iframe URL, inspected with your browser's developer tools,
   starts with `http://localhost:9999/scope:`. The app and WordPress should use
   the same scheme, hostname, and port, rather than `wpsandbox.wordpress.net`.

Stop the server with `Ctrl+C`. This server is for local verification only.
Use HTTPS when deploying to a public domain; service workers can run over
HTTP on loopback addresses such as `127.0.0.1`.

When reporting a test result, include the output of `git rev-parse HEAD`,
`node --version`, and `npm --version`, along with the browser version and
the command used to serve the files.
-->

আপনার ব্রাউজারে [http://localhost:9999/](http://localhost:9999/) খুলুন। নিশ্চিত করুন যে:

1. WordPress স্বাগতম পেজ এবং Playground Dock দেখা যাচ্ছে।
2. Dock-এর ঠিকানার ঘরে `/wp-admin/` লিখলে WordPress ড্যাশবোর্ড খুলছে।
3. আপনার ব্রাউজারের ডেভেলপার টুলস দিয়ে পরীক্ষা করলে WordPress iframe URL-টি `http://localhost:9999/scope:` দিয়ে শুরু হচ্ছে। অ্যাপ এবং WordPress-এর উচিত `wpsandbox.wordpress.net`-এর পরিবর্তে একই স্কিম, হোস্টনেম ও পোর্ট ব্যবহার করা।

`Ctrl+C` চেপে সার্ভারটি বন্ধ করুন। এই সার্ভারটি কেবল স্থানীয় যাচাইয়ের জন্য। পাবলিক ডোমেইনে ডিপ্লয় করার সময় HTTPS ব্যবহার করুন; সার্ভিস ওয়ার্কারগুলো `127.0.0.1`-এর মতো লুপব্যাক ঠিকানায় HTTP-তে চলতে পারে।

কোনো পরীক্ষার ফলাফল জানানোর সময় `git rev-parse HEAD`, `node --version`, এবং `npm --version`-এর আউটপুটের পাশাপাশি ব্রাউজারের সংস্করণ এবং ফাইল পরিবেশন করতে ব্যবহৃত কমান্ডটি উল্লেখ করুন।

<!--
## Summary of included files
-->

## অন্তর্ভুক্ত ফাইলগুলোর সারসংক্ষেপ {#summary-of-included-files}

<!--
The static assets include:

- Data and WASM files for all available PHP and WordPress versions
- `remote.html` - the core of Playground
- `index.html` - the shell, or browser chrome
- Web Worker script

You can deploy the content of the folder to your server using SSH, such as `scp` or `rsync`.

It is a static site, except for these dynamic aspects.

- Apache server directive `.htaccess` file from the package `remote`

For these to work, you need a server environment with Apache and PHP installed.
-->

স্ট্যাটিক অ্যাসেটগুলোর মধ্যে রয়েছে:

- উপলব্ধ সব PHP এবং WordPress সংস্করণের জন্য ডেটা ও WASM ফাইল
- `remote.html` - Playground-এর মূল অংশ
- `index.html` - শেল, বা ব্রাউজার ক্রোম
- Web Worker স্ক্রিপ্ট

আপনি `scp` বা `rsync`-এর মতো SSH টুল ব্যবহার করে ফোল্ডারের বিষয়বস্তু আপনার সার্ভারে ডিপ্লয় করতে পারেন।

নিচের ডাইনামিক অংশটি ছাড়া এটি একটি স্ট্যাটিক সাইট।

- `remote` প্যাকেজ থেকে পাওয়া Apache সার্ভার ডাইরেক্টিভ `.htaccess` ফাইল

এগুলো কাজ করার জন্য আপনার এমন একটি সার্ভার এনভায়রনমেন্ট প্রয়োজন যেখানে Apache এবং PHP ইনস্টল করা আছে।

<!--
## NGINX configuration
-->

## NGINX কনফিগারেশন {#nginx-configuration}

<!--
As an alternative to Apache, here is an example of using NGINX to serve the Playground.
-->

Apache-এর বিকল্প হিসেবে, Playground পরিবেশন করতে NGINX ব্যবহারের একটি উদাহরণ নিচে দেওয়া হলো।

<!--
<div class="callout callout-info">

**Refer to the source file**

The example may be outdated. Please check [the source file](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) for the latest version.

</div>
-->

<div class="callout callout-info">

**সোর্স ফাইলটি দেখুন**

উদাহরণটি পুরনো হতে পারে। সর্বশেষ সংস্করণের জন্য অনুগ্রহ করে [সোর্স ফাইলটি](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) দেখে নিন।

</div>

<!--
The combined Apache `.htaccess` file looks like this.
-->

সমন্বিত Apache `.htaccess` ফাইলটি দেখতে এ রকম।

```htaccess
AddType application/wasm .wasm
```

<!--
An equivalent in NGINX.
-->

NGINX-এ এর সমতুল্য কনফিগারেশন।

```nginx
location ~* .wasm$ {
  types {
    application/wasm wasm;
  }
}
```

<!--
You may need to adjust the above according to server specifics, particularly how to invoke PHP for the path `/plugin-proxy`.

[Caddy web server](https://caddyserver.com) doesn't require any special config to work.
-->

সার্ভারের ধরন অনুযায়ী আপনাকে ওপরের কনফিগারেশনটি সমন্বয় করতে হতে পারে, বিশেষ করে `/plugin-proxy` পাথের জন্য কীভাবে PHP চালু করতে হবে সে বিষয়ে।

কাজ করার জন্য [Caddy web server](https://caddyserver.com)-এ কোনো বিশেষ কনফিগারেশনের প্রয়োজন হয় না।

<!--
## Customize bundled data
-->

## বান্ডল করা ডেটা কাস্টমাইজ করুন {#customize-bundled-data}

<!--
The file `wp.zip` is a bundle of all the files for the virtual file system in Playground. There's a data file for each available WordPress version.

The package at `packages/playground/wordpress-builds` is responsible for building these data files.

Edit the build script in `Dockerfile` to create a custom bundle that includes preinstalled plugins or content.

To rebuild the WordPress builds after customizing the `Dockerfile`, run the following command:
-->

`wp.zip` ফাইলটি হলো Playground-এর ভার্চুয়াল ফাইল সিস্টেমের সমস্ত ফাইলের একটি বান্ডল। প্রতিটি উপলব্ধ WordPress সংস্করণের জন্য একটি করে ডেটা ফাইল রয়েছে।

`packages/playground/wordpress-builds` প্যাকেজটি এই ডেটা ফাইলগুলো বিল্ড করার কাজ করে।

প্রি-ইনস্টল করা প্লাগইন বা কনটেন্টসহ একটি কাস্টম বান্ডল তৈরি করতে `Dockerfile`-এর বিল্ড স্ক্রিপ্টটি সম্পাদনা করুন।

`Dockerfile` কাস্টমাইজ করার পর WordPress বিল্ডগুলো পুনরায় বিল্ড করতে নিচের কমান্ডটি চালান:

```
npm run rebuild:wordpress-builds
```

<!--
To rebuild the website to include the custom WordPress builds, follow the instructions [here](#build-locally).
-->

কাস্টম WordPress বিল্ডগুলো অন্তর্ভুক্ত করে ওয়েবসাইটটি পুনরায় বিল্ড করতে [এখানে](#build-locally) দেওয়া নির্দেশনা অনুসরণ করুন।

<!--
### Install plugins
-->

### প্লাগইন ইনস্টল করুন {#install-plugins}

<!--
Here's an example of installing plugins for the data bundle.

Before the section titled `Strip whitespaces from PHP files`.
-->

ডেটা বান্ডলের জন্য প্লাগইন ইনস্টল করার একটি উদাহরণ নিচে দেওয়া হলো।

`Strip whitespaces from PHP files` শিরোনামের অংশটির আগে এটি যোগ করুন।

```docker
# === Preinstall plugins ===

RUN cd wordpress/wp-content/mu-plugins && \
    # Install plugins
    for plugin_name in example-plugin-1 example-plugin-2; do \
      curl -L https://downloads.wordpress.org/plugin/{$plugin_name}.latest-stable.zip -o {$plugin_name}.zip && \
      unzip $plugin_file && \
      rm $plugin_file && \
      # Create entry file in mu-plugins root
      echo "<?php require_once __DIR__.'/$plugin_name/$plugin_name.php';" > $plugin_name.php; \
    done;
```

<!--
You can download plugins from URLs other than the WordPress plugin directory, or use Git to pull them from elsewhere.

It's also possible to copy from a local folder. For example, before `RUN`:
-->

আপনি WordPress প্লাগইন ডিরেক্টরি ছাড়াও অন্য URL থেকে প্লাগইন ডাউনলোড করতে পারেন, অথবা Git ব্যবহার করে অন্য কোথাও থেকে আনতে পারেন।

স্থানীয় কোনো ফোল্ডার থেকেও কপি করা সম্ভব। উদাহরণস্বরূপ, `RUN`-এর আগে:

```
COPY ./build-assets/*.zip /root/
```

<!--
Then put the plugin zip files in `build-assets`. In this case, you may want to add their paths to `.gitignore`.
-->

এরপর প্লাগইনের zip ফাইলগুলো `build-assets`-এ রাখুন। এক্ষেত্রে আপনি চাইলে `.gitignore`-এ এগুলোর পাথ যোগ করতে পারেন।

<!--
### Import content
-->

### কনটেন্ট ইম্পোর্ট করুন {#import-content}

<!--
Here's an example of importing content.
-->

কনটেন্ট ইম্পোর্ট করার একটি উদাহরণ নিচে দেওয়া হলো।

```docker
# === Demo content ===

COPY ./build-assets/content.xml /root/
RUN cd wordpress ; \
     echo "Importing content.."; \
    ../wp-cli.phar --allow-root import /root/content.xml --authors=create
```

<!--
This assumes that you have put a WXR export file named `content.xml` in the folder `build-assets`. You can add its path to `.gitignore`.
-->

এখানে ধরে নেওয়া হয়েছে যে আপনি `build-assets` ফোল্ডারে `content.xml` নামে একটি WXR এক্সপোর্ট ফাইল রেখেছেন। আপনি `.gitignore`-এ এর পাথ যোগ করতে পারেন।

<!--
## Production deployment checklist
-->

## প্রোডাকশন ডিপ্লয়মেন্ট চেকলিস্ট {#production-deployment-checklist}

<!--
Before going live, verify your self-hosted Playground meets these requirements:
-->

লাইভে যাওয়ার আগে নিশ্চিত করুন যে আপনার স্ব-হোস্টেড Playground নিচের শর্তগুলো পূরণ করছে:

<!--
### Server configuration
-->

### সার্ভার কনফিগারেশন {#server-configuration}

<!--
- [ ] **MIME types**: Ensure `.wasm` files are served with `application/wasm` content type
- [ ] **CORS headers**: If embedding cross-origin, configure appropriate CORS headers
- [ ] **Caching**: Set long cache times for WASM and static assets (they're versioned)
- [ ] **Compression**: Enable gzip/brotli for faster file transfers
- [ ] **HTTPS**: Required for service workers and some browser features
-->

- [ ] **MIME টাইপ**: নিশ্চিত করুন `.wasm` ফাইলগুলো `application/wasm` কনটেন্ট টাইপসহ পরিবেশন করা হচ্ছে
- [ ] **CORS হেডার**: ক্রস-অরিজিনে এম্বেড করলে উপযুক্ত CORS হেডার কনফিগার করুন
- [ ] **ক্যাশিং**: WASM এবং স্ট্যাটিক অ্যাসেটের জন্য দীর্ঘ ক্যাশ সময় নির্ধারণ করুন (এগুলো ভার্সন করা থাকে)
- [ ] **কম্প্রেশন**: দ্রুত ফাইল ট্রান্সফারের জন্য gzip/brotli সক্রিয় করুন
- [ ] **HTTPS**: সার্ভিস ওয়ার্কার এবং ব্রাউজারের কিছু ফিচারের জন্য এটি আবশ্যক

<!--
### Performance optimization
-->

### পারফরম্যান্স অপ্টিমাইজেশন {#performance-optimization}

<!--
- [ ] **CDN**: Serve static assets from a CDN for faster global delivery
- [ ] **Pre-installed plugins**: Bundle frequently-used plugins in your WordPress build
- [ ] **Limit additional downloads**: Minimize runtime plugin installations (by blueprints, for example)
-->

- [ ] **CDN**: বিশ্বব্যাপী দ্রুত ডেলিভারির জন্য একটি CDN থেকে স্ট্যাটিক অ্যাসেট পরিবেশন করুন
- [ ] **প্রি-ইনস্টল করা প্লাগইন**: আপনার WordPress বিল্ডে প্রায়ই ব্যবহৃত প্লাগইনগুলো বান্ডল করে রাখুন
- [ ] **অতিরিক্ত ডাউনলোড সীমিত করুন**: রানটাইমে প্লাগইন ইনস্টলেশন (যেমন blueprints-এর মাধ্যমে) যথাসম্ভব কমিয়ে আনুন

<!--
## Troubleshooting
-->

## সমস্যা সমাধান {#troubleshooting}

<!--
### Common issues and solutions
-->

### সাধারণ সমস্যা ও সমাধান {#common-issues-and-solutions}

<!--
#### Playground fails to load or shows blank screen
-->

#### Playground লোড হতে ব্যর্থ হয় বা ফাঁকা স্ক্রিন দেখায় {#playground-fails-to-load-or-shows-blank-screen}

<!--
**Possible causes:**

- Server doesn't serve WASM files with correct MIME type
- Deployment missing required files
- JavaScript errors in browser console

**Solutions:**

1. Check browser console for errors (F12 → Console tab)
2. Verify `.wasm` files return `application/wasm` content type
3. Verify you deployed all build files
-->

**সম্ভাব্য কারণসমূহ:**

- সার্ভার সঠিক MIME টাইপসহ WASM ফাইল পরিবেশন করছে না
- ডিপ্লয়মেন্টে প্রয়োজনীয় কিছু ফাইল অনুপস্থিত রয়েছে
- ব্রাউজার কনসোলে JavaScript ত্রুটি দেখাচ্ছে

**সমাধান:**

1. ত্রুটি দেখতে ব্রাউজার কনসোল পরীক্ষা করুন (F12 → Console ট্যাব)
2. যাচাই করুন `.wasm` ফাইলগুলো `application/wasm` কনটেন্ট টাইপ রিটার্ন করছে কি না
3. নিশ্চিত করুন যে আপনি সমস্ত বিল্ড ফাইল ডিপ্লয় করেছেন

<!--
#### Slow initial loading (30+ seconds)
-->

#### প্রাথমিক লোডিং ধীরগতির হয় (30+ সেকেন্ড) {#slow-initial-loading-30-seconds}

<!--
**Possible causes:**

- Installing large plugins at runtime
- Missing CDN or caching configuration
- User on slow network connection

**Solutions:**

1. Pre-install plugins in your WordPress build instead of runtime installation
2. Configure CDN with proper caching headers
3. Show loading indicators to set user expectations
-->

**সম্ভাব্য কারণসমূহ:**

- রানটাইমে বড় প্লাগইন ইনস্টল করা
- CDN বা ক্যাশিং কনফিগারেশন না থাকা
- ব্যবহারকারীর ধীরগতির নেটওয়ার্ক সংযোগ

**সমাধান:**

1. রানটাইমে ইনস্টল করার পরিবর্তে আপনার WordPress বিল্ডে আগে থেকেই প্লাগইন ইনস্টল করে রাখুন
2. সঠিক ক্যাশিং হেডারসহ CDN কনফিগার করুন
3. ব্যবহারকারীর প্রত্যাশা ঠিক রাখতে লোডিং ইন্ডিকেটর প্রদর্শন করুন

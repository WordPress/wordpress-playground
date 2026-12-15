---
title: Playground-এ PHP ফ্রেমওয়ার্ক চালান
slug: /guides/php-frameworks
description: WordPress নয় এমন ফ্রেমওয়ার্ক এবং অ্যাপের জন্য ব্রাউজার-ভিত্তিক PHP রানটাইম হিসেবে WordPress Playground ব্যবহার করুন।
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

<!--
# Run PHP frameworks in Playground
-->

# Playground-এ PHP ফ্রেমওয়ার্ক চালান {#run-php-frameworks-in-playground}

<!--
WordPress Playground is also a browser-based PHP runtime. WordPress is the
most common app it boots, but a Blueprint can skip the WordPress download,
write any PHP files into the virtual filesystem, and run a framework such as
Symfony.
-->

WordPress Playground একটি ব্রাউজার-ভিত্তিক PHP রানটাইমও বটে। এটি সাধারণত WordPress অ্যাপই সবচেয়ে বেশি বুট করে, তবে একটি ব্লুপ্রিন্ট WordPress ডাউনলোড বাদ দিয়ে ভার্চুয়াল ফাইল সিস্টেমে যেকোনো PHP ফাইল লিখতে পারে এবং Symfony-এর মতো ফ্রেমওয়ার্ক চালাতে পারে।

<!--
This guide shows the shape of that setup. Use it when you want a shareable demo,
a docs example, or a quick compatibility check for a PHP app that does not need
a server, database, Node.js, Sass, or a local Composer install.
-->

এই গাইডটি সেই সেটআপের ধরন দেখায়। যখন আপনার এমন কোনো PHP অ্যাপের জন্য শেয়ারযোগ্য ডেমো, ডকুমেন্টেশনের উদাহরণ অথবা দ্রুত সামঞ্জস্য যাচাইয়ের প্রয়োজন হয় যার জন্য সার্ভার, ডাটাবেজ, Node.js, Sass বা লোকাল Composer ইনস্টলের দরকার নেই, তখন এটি ব্যবহার করুন।

<!--
## What changes when you skip WordPress
-->

## WordPress বাদ দিলে কী পরিবর্তন হয় {#what-changes-when-you-skip-wordpress}

<!--
Set `preferredVersions.wp` to `false` in an inline Blueprint v1 (such as a URL
`#` hash fragment or a `startPlaygroundWeb()` call), or `wp="none"` on a
`<php-snippet>`. Playground still downloads PHP, mounts a writable filesystem,
runs Blueprint steps, and supports networking when `features.networking` is
`true`. In `<php-snippet>` embeds and inline Blueprint v1 browser sessions
(excluding JSON loaded via `blueprint-url`, which is wrapped as a bundle and
still installs WordPress), it skips downloading and booting WordPress.
-->

একটি ইনলাইন Blueprint v1-এ (যেমন URL `#` হ্যাশ ফ্র্যাগমেন্ট বা `startPlaygroundWeb()` কলে) `preferredVersions.wp`-এর মান `false` সেট করুন, অথবা `<php-snippet>`-এ `wp="none"` দিন। Playground তখনও PHP ডাউনলোড করে, রাইটেবল ফাইল সিস্টেম মাউন্ট করে, ব্লুপ্রিন্টের স্টেপগুলো চালায় এবং `features.networking`-এর মান `true` হলে নেটওয়ার্কিং সমর্থন করে। `<php-snippet>` এমবেড এবং ইনলাইন Blueprint v1 ব্রাউজার সেশনে এটি WordPress ডাউনলোড ও বুট করা বাদ দেয় (তবে `blueprint-url`-এর মাধ্যমে লোড করা JSON একটি বান্ডেল হিসেবে মোড়ানো হয় বলে সেখানে এটি এখনও WordPress ইনস্টল করে)।

<!--
In Playground CLI, plain `run-blueprint` still installs WordPress even when the
Blueprint sets `preferredVersions.wp` to `false`. Pass
`--wordpress-install-mode=do-not-attempt-installing` to skip WordPress there as
well:
-->

Playground CLI-তে ব্লুপ্রিন্টে `preferredVersions.wp`-এর মান `false` সেট করা থাকলেও সাধারণ `run-blueprint` কমান্ডটি তখনও WordPress ইনস্টল করে। সেখানেও WordPress বাদ দিতে `--wordpress-install-mode=do-not-attempt-installing` ফ্ল্যাগটি পাস করুন:

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

<!--
That makes Playground useful for generic PHP examples:

- PHP libraries that need a real filesystem.
- Framework demos that can run behind `public/index.php`.
- Documentation snippets that should execute in the browser.
- Reproducible bug reports for PHP code that is not WordPress-specific.
-->

এটি সাধারণ PHP উদাহরণের জন্য Playground-কে উপযোগী করে তোলে:

- যেসব PHP লাইব্রেরির একটি বাস্তব ফাইল সিস্টেম প্রয়োজন।
- যেসব ফ্রেমওয়ার্ক ডেমো `public/index.php`-এর অধীনে চালানো যায়।
- যেসব ডকুমেন্টেশন স্নিপেট ব্রাউজারে চালানো উচিত।
- WordPress-নির্দিষ্ট নয় এমন PHP কোডের পুনরুত্পাদনযোগ্য (reproducible) বাগ রিপোর্ট।

<!--
## Try a Symfony app
-->

## একটি Symfony অ্যাপ চালিয়ে দেখুন {#try-a-symfony-app}

<!--
The example below uses a Blueprint to download and unzip a bundled Symfony app
into `/app`. Then a `<php-snippet>` boots the Symfony kernel and renders the
dashboard route. The app's Composer dependencies include the WordPress HTML API,
so the snippet can read the `<h1>` with `WP_HTML_Processor` without installing or
booting WordPress.
-->

নিচের উদাহরণটি একটি ব্লুপ্রিন্ট ব্যবহার করে বান্ডেল করা Symfony অ্যাপ ডাউনলোড করে `/app`-এ আনজিপ করে। এরপর একটি `<php-snippet>` Symfony কার্নেল বুট করে এবং ড্যাশবোর্ড রাউট রেন্ডার করে। অ্যাপটির Composer ডিপেন্ডেন্সিতে WordPress HTML API অন্তর্ভুক্ত রয়েছে, তাই স্নিপেটটি WordPress ইনস্টল বা বুট না করেই `WP_HTML_Processor` ব্যবহার করে `<h1>` পড়তে পারে।

<PhpCodeSnippetExample name="symfonyBlueprint" />

<!--
Here is the complete embed:
-->

সম্পূর্ণ এমবেড কোডটি নিচে দেওয়া হলো:

<!-- prettier-ignore-start -->

```html
<script type="module" src="https://playground.wordpress.net/php-code-snippet.js"></script>

<script id="symfony-blueprint" type="application/json">
{
  "features": {
    "networking": true
  },
  "steps": [
    {
      "step": "unzip",
      "zipFile": {
        "resource": "url",
        "url": "https://wordpress.github.io/blueprints/blueprints/symfony-package-radar/symfony-package-radar.zip?v=wp-php-toolkit-html-2026-06-09"
      },
      "extractToPath": "/app"
    }
  ]
}
</script>

<php-snippet name="run-symfony.php" wp="none" blueprint="symfony-blueprint">
  <script type="application/x-php">
<?php
require '/app/symfony-package-radar/vendor/autoload.php';

use App\Kernel;
use Symfony\Component\HttpFoundation\Request;

$kernel = new Kernel( 'prod', false );
$request = Request::create( '/' );
$response = $kernel->handle( $request );

$page_title = get_first_h1_text( $response->getContent() );

echo 'HTTP ' . $response->getStatusCode() . PHP_EOL;
echo 'Symfony page: ' . $page_title . PHP_EOL;
echo 'WordPress installed: ';
echo file_exists( '/wordpress/wp-load.php' ) ? 'yes' : 'no';

$kernel->terminate( $request, $response );

/**
 * The app's Composer dependencies include the WordPress HTML API, so the
 * snippet can read the <h1> with WP_HTML_Processor without installing or
 * booting WordPress.
 */
function get_first_h1_text( string $html ): string {
	$processor = WP_HTML_Processor::create_fragment( $html );
	if ( ! $processor->next_tag( 'H1' ) ) {
		return 'unknown';
	}

	$text = '';
	while ( $processor->next_token() ) {
		if ( 'H1' === $processor->get_tag() && $processor->is_tag_closer() ) {
			break;
		}
		if ( '#text' === $processor->get_token_type() ) {
			$text .= $processor->get_modifiable_text();
		}
	}

	return trim( $text );
}
  </script>
  <script type="text/expected-output">
HTTP 200
Symfony page: Symfony Playground
WordPress installed: no
  </script>
</php-snippet>
```

<!-- prettier-ignore-end -->

<!--
The same Symfony app is also available in the Blueprints gallery as a full-page
Playground demo. Unlike the verified PHP-only `<php-snippet>` embed above,
that gallery bundle still includes a WordPress installation in the session:

[Open the Symfony Package Radar gallery demo](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)
-->

একই Symfony অ্যাপটি ব্লুপ্রিন্টস গ্যালারিতে একটি পূর্ণ-পেজের Playground ডেমো হিসেবেও পাওয়া যায়। ওপরের যাচাইকৃত শুধু-PHP `<php-snippet>` এমবেডের বিপরীতে, ওই গ্যালারি বান্ডেলটির সেশনে তখনও একটি WordPress ইনস্টলেশন অন্তর্ভুক্ত থাকে:

[Symfony Package Radar গ্যালারি ডেমোটি খুলুন](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

<!--
## Package the app as a ZIP
-->

## অ্যাপটি ZIP হিসেবে প্যাকেজ করুন {#package-the-app-as-a-zip}

<!--
For framework demos, prefer a ZIP that already contains `vendor/`. That keeps
the Playground startup path short and avoids asking every visitor to wait for
Composer, Git, and package registry downloads. The Symfony demo uses that path to
bundle both Symfony and a Composer-installed copy of the WordPress HTML API; it
still does not include a WordPress install.
-->

ফ্রেমওয়ার্ক ডেমোর জন্য এমন একটি ZIP ব্যবহার করাই ভালো যাতে আগে থেকেই `vendor/` ডিরেক্টরি রয়েছে। এতে Playground-এর স্টার্টআপ সময় কম থাকে এবং প্রতিটি ভিজিটরকে Composer, Git ও প্যাকেজ রেজিস্ট্রি ডাউনলোডের জন্য অপেক্ষা করতে হয় না। Symfony ডেমোটি একই পদ্ধতিতে Symfony এবং Composer-এর মাধ্যমে ইনস্টল করা WordPress HTML API-এর একটি কপি একসাথে বান্ডেল করে; তবুও এতে কোনো WordPress ইনস্টলেশন অন্তর্ভুক্ত থাকে না।

<!--
For inline snippets, a small Blueprint can install the app into `/app` with one
step (for CLI runs that append a `runPHP` step, extract into `/wordpress/app` or
mount `/app` as noted below):
-->

ইনলাইন স্নিপেটের জন্য, একটি ছোট ব্লুপ্রিন্ট এক ধাপেই অ্যাপটি `/app`-এ ইনস্টল করতে পারে (যেসব CLI রানে পরবর্তীতে `runPHP` স্টেপ যোগ করা হয়, সেগুলোর জন্য নিচের নির্দেশনা অনুযায়ী `/wordpress/app`-এ এক্সট্র্যাক্ট করুন অথবা `/app` মাউন্ট করুন):

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.4",
		"wp": false
	},
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "unzip",
			"zipFile": {
				"resource": "url",
				"url": "https://wordpress.github.io/blueprints/blueprints/symfony-package-radar/symfony-package-radar.zip?v=wp-php-toolkit-html-2026-06-09"
			},
			"extractToPath": "/app"
		}
	]
}
```

<!--
An inline `<php-snippet>` fetches the ZIP from the URL in the Blueprint. If you
distribute the ZIP alongside `blueprint.json` in a [Blueprint bundle](/blueprints/bundles),
use a `bundled` resource with the relative `path` to the ZIP.
-->

একটি ইনলাইন `<php-snippet>` ব্লুপ্রিন্টে থাকা URL থেকে ZIP-টি ফেচ করে। আপনি যদি একটি [ব্লুপ্রিন্ট বান্ডেলে](/blueprints/bundles) `blueprint.json`-এর পাশাপাশি ZIP-টি বিতরণ করেন, তবে ZIP-এর রিলেটিভ `path` সহ একটি `bundled` রিসোর্স ব্যবহার করুন।

<!--
For a full-page Playground website, use a Blueprint like the gallery demo. It
adds a tiny router at the Playground document root so the Symfony `public/`
directory can respond to browser requests.
-->

পূর্ণ-পেজের Playground ওয়েবসাইটের জন্য গ্যালারি ডেমোর মতো একটি ব্লুপ্রিন্ট ব্যবহার করুন। এটি Playground ডকুমেন্ট রুটে একটি ছোট রাউটার যোগ করে, যাতে Symfony-এর `public/` ডিরেক্টরি ব্রাউজারের রিকোয়েস্টগুলোতে সাড়া দিতে পারে।

<!--
Because Blueprints loaded via `blueprint-url` (including that gallery demo) are
resolved as Blueprint bundles rather than inline Blueprint v1 declarations, the
browser runtime still installs WordPress alongside the Symfony app even though
`preferredVersions.wp` is `false`. For CLI runs with `run-blueprint`, pass
`--wordpress-install-mode=do-not-attempt-installing` to keep the session
PHP-only. If the CLI Blueprint appends a `runPHP` step, set
`"extractToPath": "/wordpress/app"` and require
`/wordpress/app/symfony-package-radar/vendor/autoload.php` instead of `/app`,
because Playground CLI shares `/wordpress` across steps while an unmounted
`/app` directory is not visible to later PHP steps (if you prefer to keep `/app`,
create a local directory and pass
`--mount-before-install="$PWD/cli-app-mount:/app"`).
-->

যেহেতু `blueprint-url`-এর মাধ্যমে লোড করা ব্লুপ্রিন্টগুলো (ওই গ্যালারি ডেমোসহ) ইনলাইন Blueprint v1 ডিক্লারেশনের পরিবর্তে ব্লুপ্রিন্ট বান্ডেল হিসেবে রিজলভ হয়, তাই `preferredVersions.wp`-এর মান `false` হওয়া সত্ত্বেও ব্রাউজার রানটাইম Symfony অ্যাপের পাশাপাশি WordPress ইনস্টল করে। `run-blueprint` দিয়ে CLI-তে চালানোর সময় সেশনটি শুধু-PHP হিসেবে রাখতে `--wordpress-install-mode=do-not-attempt-installing` পাস করুন। CLI ব্লুপ্রিন্টে যদি পরবর্তীতে একটি `runPHP` স্টেপ যোগ করা হয়, তবে `/app`-এর পরিবর্তে `"extractToPath": "/wordpress/app"` সেট করুন এবং `/wordpress/app/symfony-package-radar/vendor/autoload.php` রিকোয়ায়ার করুন, কারণ Playground CLI স্টেপগুলোর মধ্যে `/wordpress` শেয়ার করে কিন্তু মাউন্ট না করা `/app` ডিরেক্টরি পরবর্তী PHP স্টেপগুলোতে দৃশ্যমান থাকে না (আপনি `/app` রাখতে চাইলে একটি লোকাল ডিরেক্টরি তৈরি করে `--mount-before-install="$PWD/cli-app-mount:/app"` পাস করুন)।

<!--
## Keep the demo browser-friendly
-->

## ডেমোটি ব্রাউজার-উপযোগী রাখুন {#keep-the-demo-browser-friendly}

<!--
A Playground-hosted framework demo works best when it:

- Does not require a long-running background process.
- Stores generated files under the virtual filesystem.
- Avoids native extensions that are not compiled into PHP.wasm.
- Avoids frontend build steps at runtime.
- Keeps network calls optional or resilient, because browsers may require CORS
  proxying for third-party services.
-->

Playground-এ হোস্ট করা একটি ফ্রেমওয়ার্ক ডেমো তখনই সবচেয়ে ভালো কাজ করে যখন এটি:

- দীর্ঘ সময় ধরে চলমান কোনো ব্যাকগ্রাউন্ড প্রসেসের ওপর নির্ভর করে না।
- তৈরি হওয়া ফাইলগুলো ভার্চুয়াল ফাইল সিস্টেমের অধীনে সংরক্ষণ করে।
- PHP.wasm-এ কম্পাইল করা হয়নি এমন নেটিভ এক্সটেনশন এড়িয়ে চলে।
- রানটাইমে ফ্রন্টএন্ড বিল্ড ধাপগুলো এড়িয়ে চলে।
- নেটওয়ার্ক কলগুলোকে ঐচ্ছিক বা সহনশীল রাখে, কারণ থার্ড-পার্টি সার্ভিসের জন্য ব্রাউজারে CORS প্রক্সি করার প্রয়োজন হতে পারে।

<!--
Those constraints still leave plenty of room for real framework behavior:
controllers, routing, dependency injection, templates, forms, HTTP clients, and
plain PHP libraries all work when their PHP dependencies are available.
-->

এই সীমাবদ্ধতাগুলো থাকার পরও বাস্তব ফ্রেমওয়ার্কের আচরণ ব্যবহারের যথেষ্ট সুযোগ থাকে: কন্ট্রোলার, রাউটিং, ডিপেন্ডেন্সি ইনজেকশন, টেমপ্লেট, ফর্ম, HTTP ক্লায়েন্ট এবং সাধারণ PHP লাইব্রেরিগুলো—সবই তখন কাজ করে যখন সেগুলোর PHP ডিপেন্ডেন্সিগুলো উপলব্ধ থাকে।

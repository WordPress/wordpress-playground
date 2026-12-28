---
title: PHP কোড স্নিপেট এবং এম্বেড
slug: /guides/php-code-snippets
description: <php-snippet> ওয়েব কম্পোনেন্ট ব্যবহার করে যেকোনো ওয়েব পেজে সম্পাদনাযোগ্য ও চালানো যায় এমন PHP এবং WordPress উদাহরণ এম্বেড করুন।
sidebar_class_name: navbar-build-item
---

import PhpCodeSnippetLiveExample, { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

<!--
# PHP code snippets and embeds
-->

# PHP কোড স্নিপেট এবং এম্বেড {#php-code-snippets-and-embeds}

<!--
Use `<php-snippet>` when you want readers to run PHP or WordPress code directly
from a docs page, tutorial, blog post, or demo. It renders a syntax-highlighted
code block with a Run button and starts a real Playground runtime only when the
reader asks for it.

The runtime is shared across matching snippets on the same page, so a tutorial
can include several runnable examples without starting WordPress over and over.
-->

আপনি যখন চান পাঠকরা কোনো ডক্স পেজ, টিউটোরিয়াল, ব্লগ পোস্ট বা ডেমো থেকে সরাসরি PHP বা WordPress কোড চালাক, তখন `<php-snippet>` ব্যবহার করুন। এটি Run বাটনসহ একটি সিনট্যাক্স-হাইলাইট করা কোড ব্লক প্রদর্শন করে এবং পাঠক অনুরোধ করলেই কেবল একটি বাস্তব Playground রানটাইম চালু করে।

একই পেজের মিল থাকা স্নিপেটগুলোর মধ্যে রানটাইমটি শেয়ার করা হয়, তাই একটি টিউটোরিয়ালে বারবার WordPress চালু না করেই একাধিক চালানো যায় এমন উদাহরণ রাখা যায়।

<!--
## Try it
-->

## চেষ্টা করে দেখুন {#try-it}

<!--
The example below is editable and runnable. It also uses a Blueprint to install
a small mu-plugin before the snippet runs, so the PHP code can call a helper
function that did not exist in the default WordPress install.
-->

নিচের উদাহরণটি সম্পাদনাযোগ্য এবং চালানো যায়। স্নিপেটটি চলার আগে একটি ছোট mu-plugin ইনস্টল করতে এটি একটি ব্লুপ্রিন্টও ব্যবহার করে, ফলে PHP কোড এমন একটি হেল্পার ফাংশন কল করতে পারে যা ডিফল্ট WordPress ইনস্টলেশনে ছিল না।

<PhpCodeSnippetLiveExample />

<!--
Here is the complete embed:
-->

এখানে সম্পূর্ণ এম্বেডটি দেওয়া হলো:

```html
<script type="module" src="https://playground.wordpress.net/php-code-snippet.js"></script>

<script id="product-card-blueprint" type="application/json">
	{
		"steps": [
			{
				"step": "writeFile",
				"path": "/wordpress/wp-content/mu-plugins/product-cards.php",
				"data": "<?php\nfunction docs_render_product_card( array $product ): string {\n\treturn sprintf(\n\t\t'<article class=\"product-card\"><h3>%s</h3><p>$%0.2f</p></article>',\n\t\tesc_html( $product['name'] ),\n\t\t$product['price']\n\t);\n}\n"
			}
		]
	}
</script>

<php-snippet name="product-card.php" blueprint="product-card-blueprint">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';

		$products = [
			[
				'name'  => 'Canvas Tote',
				'price' => 24,
			],
			[
				'name'  => 'Coffee & Code Mug',
				'price' => 16.5,
			],
		];

		foreach ( $products as $product ) {
			echo docs_render_product_card( $product ) . "\n";
		}
	</script>
	<script type="text/expected-output">
		<article class="product-card"><h3>Canvas Tote</h3><p>$24.00</p></article>
		<article class="product-card"><h3>Coffee &amp; Code Mug</h3><p>$16.50</p></article>
	</script>
</php-snippet>
```

<!--
Use this pattern when each example should start from the same prepared site:
helper functions, mu-plugins, options, themes, demo files, or sample content.
-->

যখন প্রতিটি উদাহরণ একইভাবে প্রস্তুত করা সাইট থেকে শুরু হওয়া প্রয়োজন—যেমন হেল্পার ফাংশন, mu-plugin, অপশন, থিম, ডেমো ফাইল বা নমুনা কনটেন্ট—তখন এই প্যাটার্নটি ব্যবহার করুন।

<!--
## Start with one snippet
-->

## একটি স্নিপেট দিয়ে শুরু করুন {#start-with-one-snippet}

<!--
For a basic runnable example, add the component script once and place PHP inside
`<php-snippet>`:
-->

একটি সাধারণ চালানো যায় এমন উদাহরণের জন্য কম্পোনেন্ট স্ক্রিপ্টটি একবার যোগ করুন এবং `<php-snippet>`-এর ভেতরে PHP রাখুন:

<PhpCodeSnippetExample name="hello" />

```html
<script type="module" src="https://playground.wordpress.net/php-code-snippet.js"></script>

<php-snippet name="hello.php">
	<script type="application/x-php">
		<?php
		echo 'Hello from PHP ' . phpversion();
	</script>
	<script type="text/expected-output">
		Hello from PHP 8.4.x
	</script>
</php-snippet>
```

<!--
The script itself is small. PHP, WordPress, and the WASM runtime are fetched
later, after the first Run click. The expected output appears before Run and is
replaced with the exact PHP version after execution.
-->

স্ক্রিপ্টটি নিজেই আকারে ছোট। প্রথমবার Run ক্লিক করার পর PHP, WordPress এবং WASM রানটাইম পরে ফেচ করা হয়। Run করার আগে প্রত্যাশিত আউটপুট দেখা যায় এবং কোড চলার পর সেটি সঠিক PHP সংস্করণ দিয়ে প্রতিস্থাপিত হয়।

<!--
## Write PHP safely in HTML
-->

## HTML-এ নিরাপদভাবে PHP লিখুন {#write-php-safely-in-html}

<!--
Put inline PHP in a `<script type="application/x-php">` child. Browsers ignore
script tags with unknown types, which means PHP strings can contain HTML without
escaping every `<` character.
-->

ইনলাইন PHP কোড একটি `<script type="application/x-php">` চাইল্ডের ভেতরে রাখুন। ব্রাউজার অজানা টাইপের স্ক্রিপ্ট ট্যাগ উপেক্ষা করে, যার অর্থ প্রতিটি `<` ক্যারেক্টার এস্কেপ না করেই PHP স্ট্রিংয়ের ভেতরে HTML রাখা যায়।

<PhpCodeSnippetExample name="htmlApi" />

```html
<php-snippet name="html-api.php">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';

		$html = '<img src="hero.jpg" alt="Hero">';
		$tags = new WP_HTML_Tag_Processor( $html );

		if ( $tags->next_tag( 'img' ) ) {
			$tags->set_attribute( 'loading', 'lazy' );
		}

		echo $tags->get_updated_html();
	</script>
	<script type="text/expected-output">
		<img src="hero.jpg" alt="Hero" loading="lazy">
	</script>
</php-snippet>
```

<!--
A literal `</script>` still closes the child script element, even when it is
inside a PHP string. Use JSON-encoded child payloads when the PHP source or
expected output contains that sequence:
-->

কোনো PHP স্ট্রিংয়ের ভেতরে থাকলেও আক্ষরিক `</script>` চাইল্ড স্ক্রিপ্ট এলিমেন্টটি বন্ধ করে দেয়। PHP সোর্স বা প্রত্যাশিত আউটপুটে ওই সিকোয়েন্স থাকলে JSON-এনকোড করা চাইল্ড পেলোড ব্যবহার করুন:

```html
<php-snippet name="example.php">
	<script type="application/x-php+json">
		"\u003C?php\necho '\u003C/script\u003E';"
	</script>
	<script type="text/expected-output+json">
		"\u003C/script\u003E"
	</script>
</php-snippet>
```

<!--
Both payloads are parsed as JSON and must decode to strings; other JSON values
are rejected. Encode `<` as `\u003C` so the HTML parser never sees a literal
`</script>`. `JSON.stringify()` does not escape `<` by itself. The unencoded
`application/x-php` and `text/expected-output` types remain supported.

Very short snippets can also be written as text, as long as PHP opening tags are
escaped:
-->

উভয় পেলোডই JSON হিসেবে পার্স করা হয় এবং ডিকোড হয়ে স্ট্রিং হতে হবে; অন্য JSON মান প্রত্যাখ্যাত হয়। `<` কে `\u003C` হিসেবে এনকোড করুন যাতে HTML পার্সার কখনোই আক্ষরিক `</script>` না দেখে। `JSON.stringify()` নিজে থেকে `<` এস্কেপ করে না। এনকোড না করা `application/x-php` এবং `text/expected-output` টাইপগুলো আগের মতোই সমর্থিত থাকে।

PHP ওপেনিং ট্যাগগুলো এস্কেপ করা থাকলে খুব ছোট স্নিপেটগুলো সরাসরি টেক্সট হিসেবেও লেখা যায়:

<PhpCodeSnippetExample name="sum" />

```html
<php-snippet name="sum.php" expected-output="42"> &lt;?php echo 20 + 22; </php-snippet>
```

<!--
## Use WordPress APIs
-->

## WordPress API ব্যবহার করুন {#use-wordpress-apis}

<!--
Snippets run in a real WordPress installation by default. Load WordPress with
`require '/wordpress/wp-load.php'`, then call core APIs as usual.
-->

স্নিপেটগুলো ডিফল্টভাবে একটি বাস্তব WordPress ইনস্টলেশনে চলে। `require '/wordpress/wp-load.php'` দিয়ে WordPress লোড করুন, এরপর সাধারণভাবে কোর API কল করুন।

<PhpCodeSnippetExample name="siteTitle" />

```html
<php-snippet name="site-title.php">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';

		update_option( 'blogname', 'Snippet Docs' );
		echo get_bloginfo( 'name' );
	</script>
	<script type="text/expected-output">
		Snippet Docs
	</script>
</php-snippet>
```

<!--
If your example is pure PHP and does not need WordPress, use `wp="none"` to skip
the WordPress download and boot step:
-->

আপনার উদাহরণটি যদি বিশুদ্ধ PHP হয় এবং WordPress-এর প্রয়োজন না হয়, তবে WordPress ডাউনলোড ও বুট ধাপ এড়িয়ে যেতে `wp="none"` ব্যবহার করুন:

<PhpCodeSnippetExample name="purePhp" />

```html
<php-snippet name="pure-php.php" wp="none">
	<script type="application/x-php">
		<?php
		echo 'WordPress installed: ';
		echo file_exists( '/wordpress/wp-load.php' ) ? 'yes' : 'no';
	</script>
	<script type="text/expected-output">
		WordPress installed: no
	</script>
</php-snippet>
```

<!--
### Automatically prepend a hidden PHP script
-->

### স্বয়ংক্রিয়ভাবে একটি লুকানো PHP স্ক্রিপ্ট প্রিপেন্ড করুন {#automatically-prepend-a-hidden-php-script}

<!--
`auto-prepend-script` mirrors PHP's
[`auto_prepend_file`](https://www.php.net/manual/en/ini.core.php#ini.auto-prepend-file)
`php.ini` directive: the referenced PHP script runs before the snippet's main
file on every request. Unlike the PHP directive, the attribute takes the id or
CSS selector of an inert PHP `<script>` element. Use it when setup code should
not appear in the editable example:
-->

`auto-prepend-script` PHP-এর [`auto_prepend_file`](https://www.php.net/manual/en/ini.core.php#ini.auto-prepend-file) `php.ini` ডাইরেক্টিভের অনুরূপ কাজ করে: প্রতিটি রিকোয়েস্টে স্নিপেটের মূল ফাইল চলার আগে রেফারেন্স করা PHP স্ক্রিপ্টটি চলে। তবে PHP ডাইরেক্টিভের মতো নয়, এই অ্যাট্রিবিউটটি একটি নিষ্ক্রিয় PHP `<script>` এলিমেন্টের id অথবা CSS সিলেক্টর গ্রহণ করে। সম্পাদনাযোগ্য উদাহরণে যখন সেটআপ কোড দেখানো উচিত নয়, তখন এটি ব্যবহার করুন:

```html
<script id="load-wordpress" type="application/x-php">
	<?php
	require_once '/wordpress/wp-load.php';
</script>

<php-snippet name="site-title.php" auto-prepend-script="#load-wordpress" implicit-php-open-tag>
	<script type="application/x-php">
		echo get_bloginfo( 'name' );
	</script>
</php-snippet>
```

<!--
The referenced script must start with `<?php`. It remains outside the visible
editor and runs before every click, including after the reader edits the
snippet. Snippets with different auto-prepended scripts can still share one
runtime.

`implicit-php-open-tag` adds the PHP opening tag omitted from the visible
source. Playground adds it on the first line of the execution file, so PHP
errors still point to the displayed line. Diagnostics use a filesystem-safe
form of the `name` attribute as the filename. Code starting with any PHP
opening tag (`<?php`, `<?=`, or `<?`) is rejected; remove
`implicit-php-open-tag` when the source is already a complete PHP file.

Without `implicit-php-open-tag`, snippets using `auto-prepend-script` must
include their own PHP opening tag. The two attributes are independent, so an
implicit opening tag also works without an auto-prepended script.
-->

রেফারেন্স করা স্ক্রিপ্টটি অবশ্যই `<?php` দিয়ে শুরু হতে হবে। এটি দৃশ্যমান এডিটরের বাইরে থাকে এবং পাঠক স্নিপেট সম্পাদনা করার পরও প্রতিটি ক্লিকের আগে চলে। ভিন্ন ভিন্ন স্বয়ংক্রিয়ভাবে প্রিপেন্ড করা স্ক্রিপ্ট থাকা স্নিপেটগুলোও একই রানটাইম শেয়ার করতে পারে।

`implicit-php-open-tag` দৃশ্যমান সোর্স থেকে বাদ দেওয়া PHP ওপেনিং ট্যাগটি যোগ করে। Playground এক্সিকিউশন ফাইলের প্রথম লাইনে এটি যোগ করে, ফলে PHP ত্রুটিগুলো তখনও প্রদর্শিত লাইনকেই নির্দেশ করে। ডায়াগনস্টিকসে `name` অ্যাট্রিবিউটের ফাইলসিস্টেম-নিরাপদ রূপকে ফাইলের নাম হিসেবে ব্যবহার করা হয়। কোনো PHP ওপেনিং ট্যাগ (`<?php`, `<?=`, অথবা `<?`) দিয়ে শুরু হওয়া কোড প্রত্যাখ্যাত হয়; সোর্সটি ইতিমধ্যে একটি সম্পূর্ণ PHP ফাইল হলে `implicit-php-open-tag` সরিয়ে দিন।

`implicit-php-open-tag` ছাড়া, `auto-prepend-script` ব্যবহার করা স্নিপেটগুলোতে অবশ্যই নিজস্ব PHP ওপেনিং ট্যাগ থাকতে হবে। এই দুটি অ্যাট্রিবিউট একে অপরের থেকে স্বাধীন, তাই স্বয়ংক্রিয়ভাবে প্রিপেন্ড করা স্ক্রিপ্ট ছাড়াও ইমপ্লিসিট ওপেনিং ট্যাগ কাজ করে।

<!--
## Edit examples in place
-->

## সরাসরি এখানেই উদাহরণ সম্পাদনা করুন {#edit-examples-in-place}

<!--
Runnable snippets are editable by default. The edited code is kept only in the
current page session; refreshing restores the original snippet.
-->

চালানো যায় এমন স্নিপেটগুলো ডিফল্টভাবে সম্পাদনাযোগ্য। সম্পাদিত কোড কেবল বর্তমান পেজ সেশনেই সংরক্ষিত থাকে; পেজ রিফ্রেশ করলে মূল স্নিপেট ফিরে আসে।

<PhpCodeSnippetExample name="scratch" />

```html
<php-snippet name="scratch.php">
	<script type="application/x-php">
		<?php
		$numbers = range( 1, 5 );
		echo array_sum( $numbers );
	</script>
	<script type="text/expected-output">
		15
	</script>
</php-snippet>
```

<!--
Editable snippets also run with `Ctrl+Enter` or `Cmd+Enter` while the editor is
focused.

Use `readonly` for runnable examples that should be copied or run as-is:
-->

এডিটরে ফোকাস থাকা অবস্থায় সম্পাদনাযোগ্য স্নিপেটগুলো `Ctrl+Enter` অথবা `Cmd+Enter` চেপেও চালানো যায়।

যেসব চালানো যায় এমন উদাহরণ অপরিবর্তিত অবস্থায় কপি বা চালানো উচিত, সেগুলোর জন্য `readonly` ব্যবহার করুন:

<PhpCodeSnippetExample name="readOnly" />

```html
<php-snippet name="reference.php" readonly>
	<script type="application/x-php">
		<?php
		echo 'This example can run, but the code is locked.';
	</script>
	<script type="text/expected-output">
		This example can run, but the code is locked.
	</script>
</php-snippet>
```

<!--
`editable="false"` works as a compatibility alias for `readonly`.
-->

`editable="false"` `readonly`-এর একটি কম্প্যাটিবিলিটি অ্যালিয়াস হিসেবে কাজ করে।

<!--
## Show output before Run
-->

## Run-এর আগে আউটপুট দেখান {#show-output-before-run}

<!--
Use expected output when you want the result visible immediately. The placeholder
is replaced with real runtime output after the reader clicks Run.
-->

আপনি যখন চান ফলাফল তাৎক্ষণিকভাবে দেখা যাক, তখন প্রত্যাশিত আউটপুট ব্যবহার করুন। পাঠক Run ক্লিক করার পর প্লেসহোল্ডারটি বাস্তব রানটাইম আউটপুট দিয়ে প্রতিস্থাপিত হয়।

<PhpCodeSnippetExample name="precomputed" />

```html
<php-snippet name="precomputed.php">
	<script type="application/x-php">
		<?php
		echo '2 + 2 = ' . ( 2 + 2 );
	</script>
	<script type="text/expected-output">
		2 + 2 = 4
	</script>
</php-snippet>
```

<!--
For one-line output, use the `expected-output` attribute:
-->

এক-লাইনের আউটপুটের জন্য `expected-output` অ্যাট্রিবিউট ব্যবহার করুন:

<PhpCodeSnippetExample name="oneLine" />

```html
<php-snippet name="one-line.php" expected-output="Ready">
	<script type="application/x-php">
		<?php
		echo 'Ready';
	</script>
</php-snippet>
```

<!--
## Prepare a site with a Blueprint
-->

## ব্লুপ্রিন্ট দিয়ে একটি সাইট প্রস্তুত করুন {#prepare-a-site-with-a-blueprint}

<!--
Use `blueprint` when snippets need setup before the PHP code runs. Put a JSON
[Blueprint](/blueprints/) in the page and point snippets at it by id or CSS
selector.
-->

PHP কোড চলার আগে স্নিপেটগুলোর জন্য সেটআপের প্রয়োজন হলে `blueprint` ব্যবহার করুন। পেজে একটি JSON [ব্লুপ্রিন্ট](/blueprints/) রাখুন এবং id বা CSS সিলেক্টর দিয়ে স্নিপেটগুলোতে সেটিকে নির্দেশ করুন।

<PhpCodeSnippetExample name="greeting" />

```html
<script id="setup-blueprint" type="application/json">
	{
		"steps": [
			{
				"step": "writeFile",
				"path": "/wordpress/wp-content/mu-plugins/helpers.php",
				"data": "<?php\nfunction docs_greet( $name ) {\n\treturn 'Hello, ' . $name;\n}\n"
			}
		]
	}
</script>

<php-snippet name="greeting.php" blueprint="setup-blueprint">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';
		echo docs_greet( 'Ada' );
	</script>
	<script type="text/expected-output">
		Hello, Ada
	</script>
</php-snippet>
```

<!--
The selector form is useful when generated markup cannot guarantee simple ids:
-->

জেনারেটেড মার্কআপে যখন সহজ id নিশ্চিত করা যায় না, তখন সিলেক্টর ফর্মটি কাজে আসে:

<PhpCodeSnippetExample name="withSelector" />

```html
<php-snippet blueprint="#setup-blueprint" name="with-selector.php">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';
		echo docs_greet( 'Grace' );
	</script>
	<script type="text/expected-output">
		Hello, Grace
	</script>
</php-snippet>
```

<!--
Prefer `<script type="application/json">` for Blueprints. Its contents are raw
text, so embedded PHP strings such as `<?php` are safe. A `<template>` can work,
but its contents are parsed as HTML; if you use one, escape `<` in embedded PHP
strings as `\u003c`.
-->

ব্লুপ্রিন্টের জন্য `<script type="application/json">` ব্যবহার করাই ভালো। এর ভেতরের অংশ র-টেক্সট হওয়ায় `<?php`-এর মতো এম্বেড করা PHP স্ট্রিংগুলো নিরাপদ থাকে। `<template>`-ও কাজ করতে পারে, তবে এর ভেতরের অংশ HTML হিসেবে পার্স হয়; সেটি ব্যবহার করলে এম্বেড করা PHP স্ট্রিংয়ে `<` কে `\u003c` হিসেবে এস্কেপ করুন।

<!--
## Load PHP from another file
-->

## অন্য ফাইল থেকে PHP লোড করুন {#load-php-from-another-file}

<!--
Use `src` when the PHP source should live in a separate file:
-->

PHP সোর্সটি আলাদা ফাইলে থাকা উচিত হলে `src` ব্যবহার করুন:

```html
<php-snippet name="external-example.php" src="/snippets/external-example.php" expected-output="Loaded from an external file"></php-snippet>
```

<!--
The URL resolves from the page that contains the snippet. If the file is hosted
on another origin, serve it with an `Access-Control-Allow-Origin` header that
allows the documentation page.

`src` loads only the snippet body. Use a Blueprint when you need support files,
plugins, options, or other setup before the snippet runs. The `expected-output`
attribute is still useful with `src` when you already know what the external PHP
file prints.
-->

স্নিপেটটি যে পেজে রয়েছে সেই পেজের সাপেক্ষে URL-টি রিজলভ হয়। ফাইলটি অন্য কোনো অরিজিনে হোস্ট করা থাকলে, ডকুমেন্টেশন পেজটিকে অনুমতি দেয় এমন একটি `Access-Control-Allow-Origin` হেডারসহ সেটি সার্ভ করুন।

`src` কেবল স্নিপেটের মূল অংশটিই লোড করে। স্নিপেট চলার আগে সহায়ক ফাইল, প্লাগইন, অপশন বা অন্য কোনো সেটআপের প্রয়োজন হলে একটি ব্লুপ্রিন্ট ব্যবহার করুন। বাহ্যিক PHP ফাইলটি কী প্রিন্ট করবে তা আগে থেকেই জানা থাকলে `src`-এর সাথে `expected-output` অ্যাট্রিবিউটটি তখনও কার্যকর।

<!--
## Pin PHP or WordPress versions
-->

## PHP বা WordPress সংস্করণ নির্ধারণ করুন {#pin-php-or-wordpress-versions}

<!--
The default PHP version is `8.4`, and the default WordPress version is `latest`.
Set `php` or `wp` when the example depends on a specific version.
-->

ডিফল্ট PHP সংস্করণ হলো `8.4`, এবং ডিফল্ট WordPress সংস্করণ হলো `latest`। উদাহরণটি নির্দিষ্ট কোনো সংস্করণের ওপর নির্ভরশীল হলে `php` বা `wp` সেট করুন।

<PhpCodeSnippetExample name="enum" />

```html
<php-snippet name="enum.php" php="8.4">
	<script type="application/x-php">
		<?php
		enum Status {
			case Draft;
			case Published;
		}

		echo Status::Published->name;
	</script>
	<script type="text/expected-output">
		Published
	</script>
</php-snippet>
```

<PhpCodeSnippetExample name="wpVersion" />

```html
<php-snippet name="wp-version.php" wp="6.8">
	<script type="application/x-php">
		<?php
		require '/wordpress/wp-load.php';
		echo get_bloginfo( 'version' );
	</script>
	<script type="text/expected-output">
		6.8
	</script>
</php-snippet>
```

<!--
See the [Query API reference](/developers/apis/query-api/#available-options)
for available PHP and WordPress versions.
-->

উপলব্ধ PHP এবং WordPress সংস্করণগুলোর জন্য [Query API রেফারেন্স](/developers/apis/query-api/#available-options) দেখুন।

<!--
## Show code without running it
-->

## কোড না চালিয়েই দেখান {#show-code-without-running-it}

<!--
Set `runnable="false"` for fragments that should be highlighted but not
executed, such as incomplete examples or code that depends on external services.
-->

যেসব কোড ফ্র্যাগমেন্ট কেবল হাইলাইট করা উচিত কিন্তু চালানো উচিত নয়—যেমন অসম্পূর্ণ উদাহরণ বা বাহ্যিক সেবার ওপর নির্ভরশীল কোড—সেগুলোর জন্য `runnable="false"` সেট করুন।

<PhpCodeSnippetExample name="illustration" />

```html
<php-snippet name="illustration.php" runnable="false">
	<script type="application/x-php">
		<?php
		// This fragment is shown for discussion, not execution.
		add_filter( 'the_content', 'docs_filter_content' );
	</script>
</php-snippet>
```

<!--
## Self-host the runtime
-->

## রানটাইম সেল্ফ-হোস্ট করুন {#self-host-the-runtime}

<!--
Most pages should use the hosted runtime from [playground.wordpress.net](https://playground.wordpress.net).
Set `playground-origin` when developing Playground itself, testing a self-hosted
deployment, or pinning examples to infrastructure you control.
-->

বেশিরভাগ পেজের জন্য [playground.wordpress.net](https://playground.wordpress.net) থেকে হোস্ট করা রানটাইম ব্যবহার করাই উচিত। Playground নিজেই ডেভেলপ করার সময়, কোনো সেল্ফ-হোস্টেড ডিপ্লয়মেন্ট পরীক্ষা করার সময় অথবা আপনার নিয়ন্ত্রিত অবকাঠামোর সাথে উদাহরণ পিন করার সময় `playground-origin` সেট করুন।

```html
<php-snippet name="local-runtime.php" playground-origin="http://localhost:5400">
	<script type="application/x-php">
		<?php
		echo phpversion();
	</script>
	<script type="text/expected-output">
		8.4.x
	</script>
</php-snippet>
```

<!--
## Runtime sharing
-->

## রানটাইম শেয়ারিং {#runtime-sharing}

<!--
The first Run click on a page:

1. Loads the Playground client.
2. Creates a hidden iframe pointed at `remote.html`.
3. Boots PHP, and WordPress unless the snippet uses `wp="none"`.
4. Runs the snippet code and writes stdout into the output panel.
-->

একটি পেজে প্রথমবার Run ক্লিক করলে:

1. Playground ক্লায়েন্ট লোড করে।
2. `remote.html`-এ নির্দেশিত একটি লুকানো iframe তৈরি করে।
3. PHP বুট করে, এবং স্নিপেটে `wp="none"` ব্যবহার না করা হলে WordPress-ও বুট করে।
4. স্নিপেট কোড চালায় এবং আউটপুট প্যানেলে stdout লেখে।

<!--
Later runs reuse an existing runtime when `playground-origin`, `php`, `wp`, and
the resolved Blueprint JSON all match. This keeps related snippets fast while
still isolating examples that need different setup.
-->

`playground-origin`, `php`, `wp` এবং রিজলভ করা ব্লুপ্রিন্ট JSON—সবগুলো মিলে গেলে পরবর্তী রানগুলোতে বিদ্যমান একটি রানটাইমই পুনরায় ব্যবহৃত হয়। এটি সম্পর্কিত স্নিপেটগুলোকে দ্রুত রাখে এবং ভিন্ন সেটআপের প্রয়োজনীয় উদাহরণগুলোকে আলাদা রাখে।

<!--
## Security and CSP
-->

## নিরাপত্তা এবং CSP {#security-and-csp}

<!--
Snippet PHP runs inside the Playground runtime iframe, not in the parent page.
The parent page still loads the web component script and creates the hidden
runtime iframe.

If your site has a Content Security Policy, allow:

- The module script from `https://playground.wordpress.net`.
- The hidden iframe from the same origin.
- Network requests for the PHP, WordPress, and Playground runtime assets.

For stricter environments, self-host the snippet script and use
`playground-origin` to point snippets at your deployment.
-->

স্নিপেটের PHP মূল (parent) পেজে নয়, বরং Playground রানটাইম iframe-এর ভেতরে চলে। তবে মূল পেজটি তখনও ওয়েব কম্পোনেন্ট স্ক্রিপ্ট লোড করে এবং লুকানো রানটাইম iframe-টি তৈরি করে।

আপনার সাইটে যদি Content Security Policy থাকে, তবে নিচেরগুলো অনুমোদন (allow) করুন:

- `https://playground.wordpress.net` থেকে আসা মডিউল স্ক্রিপ্ট।
- একই অরিজিন থেকে আসা লুকানো iframe।
- PHP, WordPress এবং Playground রানটাইম অ্যাসেটের জন্য নেটওয়ার্ক রিকোয়েস্ট।

আরও কঠোর এনভায়রনমেন্টের জন্য স্নিপেট স্ক্রিপ্টটি সেল্ফ-হোস্ট করুন এবং `playground-origin` ব্যবহার করে স্নিপেটগুলোকে আপনার ডিপ্লয়মেন্টে নির্দেশ করুন।

<!--
## Standalone PHP Playground
-->

## স্বতন্ত্র PHP Playground {#standalone-php-playground}

<!--
Use the standalone PHP Playground when you want a full-page editor, a shareable
URL, or an iframe instead of inline examples:

> [playground.wordpress.net/php-playground.html](https://playground.wordpress.net/php-playground.html)

You can embed it directly:
-->

ইনলাইন উদাহরণের পরিবর্তে আপনি যখন একটি ফুল-পেজ এডিটর, শেয়ারযোগ্য URL বা একটি iframe চান, তখন স্বতন্ত্র PHP Playground ব্যবহার করুন:

> [playground.wordpress.net/php-playground.html](https://playground.wordpress.net/php-playground.html)

আপনি এটি সরাসরি এম্বেড করতে পারেন:

```html
<iframe src="https://playground.wordpress.net/php-playground.html#eyJjb2RlIjoiPD9waHBcblxuZWNobyBcIkkgYW0gYSBjb2RlIHNuaXBwZXQhXCI7XG4iLCJwaHAiOiI4LjQifQ==" width="100%" height="600"></iframe>
```

<!--
The URL fragment is a base64-encoded JSON payload with `code`, `php`, and `wp`
fields.
-->

URL ফ্র্যাগমেন্টটি হলো `code`, `php` এবং `wp` ফিল্ডসহ একটি base64-এনকোড করা JSON পেলোড।

<!--
## Which embed should you use?
-->

## কোন এম্বেডটি ব্যবহার করা উচিত? {#which-embed-should-you-use}

<!--
| Use case                                              | Use                                       |
| ----------------------------------------------------- | ----------------------------------------- |
| Several runnable examples in one article              | `<php-snippet>`                           |
| A tutorial step where readers should edit code inline | `<php-snippet>`                           |
| Shared setup across examples                          | `<php-snippet blueprint="...">`           |
| Hidden PHP setup before every run                     | `<php-snippet auto-prepend-script="...">` |
| PHP source without an opening tag                     | `<php-snippet implicit-php-open-tag>`     |
| A pure PHP language example                           | `<php-snippet wp="none">`                 |
| A runnable example that should not be edited          | `<php-snippet readonly>`                  |
| A single full-page editor with a shareable URL        | Standalone PHP Playground                 |
| A complete WordPress site preview                     | Standard Playground iframe                |
-->

| ব্যবহারের ক্ষেত্র                                              | ব্যবহার করুন                                |
| ----------------------------------------------------------- | ----------------------------------------- |
| একটি নিবন্ধে একাধিক চালানো যায় এমন উদাহরণ                    | `<php-snippet>`                           |
| টিউটোরিয়ালের এমন ধাপ যেখানে পাঠকরা সরাসরি কোড সম্পাদনা করবেন | `<php-snippet>`                           |
| একাধিক উদাহরণ জুড়ে যৌথ সেটআপ                                 | `<php-snippet blueprint="...">`           |
| প্রতিটি রানের আগে লুকানো PHP সেটআপ                            | `<php-snippet auto-prepend-script="...">` |
| ওপেনিং ট্যাগ ছাড়া PHP সোর্স                                   | `<php-snippet implicit-php-open-tag>`     |
| একটি বিশুদ্ধ PHP ল্যাঙ্গুয়েজ উদাহরণ                              | `<php-snippet wp="none">`                 |
| এমন একটি চালানো যায় এমন উদাহরণ যা সম্পাদনা করা উচিত নয়       | `<php-snippet readonly>`                  |
| শেয়ারযোগ্য URL-সহ একটি একক ফুল-পেজ এডিটর                      | স্বতন্ত্র PHP Playground                     |
| একটি সম্পূর্ণ WordPress সাইট প্রিভিউ                            | সাধারণ Playground iframe                  |

<!--
## Troubleshooting
-->

## সমস্যা সমাধান {#troubleshooting}

<!--
If the snippet does not render, check that the module script loaded and that the
browser supports custom elements.

If Run never finishes, open DevTools and check failed requests for `remote.html`,
PHP `.wasm` files, WordPress zip files, Blueprint resources, or cross-origin
`src` files.

If a Blueprint-backed snippet cannot find helper functions, confirm the
`blueprint` attribute points to the right element and that the JSON is valid.

If output differs from the expected placeholder, trust the runtime output. The
placeholder is static documentation; Run executes the current code against the
selected PHP, WordPress, and Blueprint setup.
-->

যদি স্নিপেট রেন্ডার না হয়, তবে পরীক্ষা করুন যে মডিউল স্ক্রিপ্টটি লোড হয়েছে কি না এবং ব্রাউজার কাস্টম এলিমেন্ট সমর্থন করে কি না।

যদি Run কখনোই শেষ না হয়, তবে DevTools খুলুন এবং `remote.html`, PHP `.wasm` ফাইল, WordPress zip ফাইল, ব্লুপ্রিন্ট রিসোর্স বা ক্রস-অরিজিন `src` ফাইলের ব্যর্থ রিকোয়েস্টগুলো পরীক্ষা করুন।

ব্লুপ্রিন্ট-সমর্থিত কোনো স্নিপেট যদি হেল্পার ফাংশন খুঁজে না পায়, তবে নিশ্চিত করুন `blueprint` অ্যাট্রিবিউটটি সঠিক এলিমেন্টকে নির্দেশ করছে এবং JSON-টি বৈধ।

আউটপুট যদি প্রত্যাশিত প্লেসহোল্ডারের থেকে আলাদা হয়, তবে রানটাইম আউটপুটের ওপর ভরসা রাখুন। প্লেসহোল্ডারটি স্থির ডকুমেন্টেশন; Run নির্বাচিত PHP, WordPress এবং ব্লুপ্রিন্ট সেটআপের বিপরীতে বর্তমান কোডটি চালায়।

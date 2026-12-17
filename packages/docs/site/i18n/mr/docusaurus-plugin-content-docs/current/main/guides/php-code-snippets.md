---
title: PHP code snippets and embeds
slug: /guides/php-code-snippets
description: Embed editable, runnable PHP and WordPress examples in any web page using the <php-snippet> web component.
sidebar_class_name: navbar-build-item
---

import PhpCodeSnippetLiveExample, { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

# PHP code snippets and embeds

Use `<php-snippet>` when you want readers to run PHP or WordPress code directly
from a docs page, tutorial, blog post, or demo. It renders a syntax-highlighted
code block with a Run button and starts a real Playground runtime only when the
reader asks for it.

The runtime is shared across matching snippets on the same page, so a tutorial
can include several runnable examples without starting WordPress over and over.

## Try it

The example below is editable and runnable. It also uses a Blueprint to install
a small mu-plugin before the snippet runs, so the PHP code can call a helper
function that did not exist in the default WordPress install.

<PhpCodeSnippetLiveExample />

Here is the complete embed:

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

Use this pattern when each example should start from the same prepared site:
helper functions, mu-plugins, options, themes, demo files, or sample content.

## Start with one snippet

For a basic runnable example, add the component script once and place PHP inside
`<php-snippet>`:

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

The script itself is small. PHP, WordPress, and the WASM runtime are fetched
later, after the first Run click. The expected output appears before Run and is
replaced with the exact PHP version after execution.

## Write PHP safely in HTML

Put inline PHP in a `<script type="application/x-php">` child. Browsers ignore
script tags with unknown types, which means PHP strings can contain HTML without
escaping every `<` character.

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

A literal `</script>` still closes the child script element, even when it is
inside a PHP string. Use JSON-encoded child payloads when the PHP source or
expected output contains that sequence:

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

Both payloads are parsed as JSON and must decode to strings; other JSON values
are rejected. Encode `<` as `\u003C` so the HTML parser never sees a literal
`</script>`. `JSON.stringify()` does not escape `<` by itself. The unencoded
`application/x-php` and `text/expected-output` types remain supported.

Very short snippets can also be written as text, as long as PHP opening tags are
escaped:

<PhpCodeSnippetExample name="sum" />

```html
<php-snippet name="sum.php" expected-output="42"> &lt;?php echo 20 + 22; </php-snippet>
```

## Use WordPress APIs

Snippets run in a real WordPress installation by default. Load WordPress with
`require '/wordpress/wp-load.php'`, then call core APIs as usual.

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

If your example is pure PHP and does not need WordPress, use `wp="none"` to skip
the WordPress download and boot step:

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

### Automatically prepend a hidden PHP script

`auto-prepend-script` mirrors PHP's
[`auto_prepend_file`](https://www.php.net/manual/en/ini.core.php#ini.auto-prepend-file)
`php.ini` directive: the referenced PHP script runs before the snippet's main
file on every request. Unlike the PHP directive, the attribute takes the id or
CSS selector of an inert PHP `<script>` element. Use it when setup code should
not appear in the editable example:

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

## Edit examples in place

Runnable snippets are editable by default. The edited code is kept only in the
current page session; refreshing restores the original snippet.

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

Editable snippets also run with `Ctrl+Enter` or `Cmd+Enter` while the editor is
focused.

Use `readonly` for runnable examples that should be copied or run as-is:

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

`editable="false"` works as a compatibility alias for `readonly`.

## Show output before Run

Use expected output when you want the result visible immediately. The placeholder
is replaced with real runtime output after the reader clicks Run.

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

For one-line output, use the `expected-output` attribute:

<PhpCodeSnippetExample name="oneLine" />

```html
<php-snippet name="one-line.php" expected-output="Ready">
	<script type="application/x-php">
		<?php
		echo 'Ready';
	</script>
</php-snippet>
```

## Prepare a site with a Blueprint

Use `blueprint` when snippets need setup before the PHP code runs. Put a JSON
[Blueprint](/blueprints/) in the page and point snippets at it by id or CSS
selector.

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

The selector form is useful when generated markup cannot guarantee simple ids:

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

Prefer `<script type="application/json">` for Blueprints. Its contents are raw
text, so embedded PHP strings such as `<?php` are safe. A `<template>` can work,
but its contents are parsed as HTML; if you use one, escape `<` in embedded PHP
strings as `\u003c`.

## Load PHP from another file

Use `src` when the PHP source should live in a separate file:

```html
<php-snippet name="external-example.php" src="/snippets/external-example.php" expected-output="Loaded from an external file"></php-snippet>
```

The URL resolves from the page that contains the snippet. If the file is hosted
on another origin, serve it with an `Access-Control-Allow-Origin` header that
allows the documentation page.

`src` loads only the snippet body. Use a Blueprint when you need support files,
plugins, options, or other setup before the snippet runs. The `expected-output`
attribute is still useful with `src` when you already know what the external PHP
file prints.

## Pin PHP or WordPress versions

The default PHP version is `8.4`, and the default WordPress version is `latest`.
Set `php` or `wp` when the example depends on a specific version.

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

See the [Query API reference](/developers/apis/query-api/#available-options)
for available PHP and WordPress versions.

## Show code without running it

Set `runnable="false"` for fragments that should be highlighted but not
executed, such as incomplete examples or code that depends on external services.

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

## Self-host the runtime

Most pages should use the hosted runtime from [playground.wordpress.net](https://playground.wordpress.net).
Set `playground-origin` when developing Playground itself, testing a self-hosted
deployment, or pinning examples to infrastructure you control.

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

## Runtime sharing

The first Run click on a page:

1. Loads the Playground client.
2. Creates a hidden iframe pointed at `remote.html`.
3. Boots PHP, and WordPress unless the snippet uses `wp="none"`.
4. Runs the snippet code and writes stdout into the output panel.

Later runs reuse an existing runtime when `playground-origin`, `php`, `wp`, and
the resolved Blueprint JSON all match. This keeps related snippets fast while
still isolating examples that need different setup.

## Security and CSP

Snippet PHP runs inside the Playground runtime iframe, not in the parent page.
The parent page still loads the web component script and creates the hidden
runtime iframe.

If your site has a Content Security Policy, allow:

- The module script from `https://playground.wordpress.net`.
- The hidden iframe from the same origin.
- Network requests for the PHP, WordPress, and Playground runtime assets.

For stricter environments, self-host the snippet script and use
`playground-origin` to point snippets at your deployment.

## Standalone PHP Playground

Use the standalone PHP Playground when you want a full-page editor, a shareable
URL, or an iframe instead of inline examples:

> [playground.wordpress.net/php-playground.html](https://playground.wordpress.net/php-playground.html)

You can embed it directly:

```html
<iframe src="https://playground.wordpress.net/php-playground.html#eyJjb2RlIjoiPD9waHBcblxuZWNobyBcIkkgYW0gYSBjb2RlIHNuaXBwZXQhXCI7XG4iLCJwaHAiOiI4LjQifQ==" width="100%" height="600"></iframe>
```

The URL fragment is a base64-encoded JSON payload with `code`, `php`, and `wp`
fields.

## Which embed should you use?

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

## Troubleshooting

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


**Marathi Translation**
---
title: PHP कोड स्निपेट्स आणि embeds
slug: /guides/php-code-snippets
description: <php-snippet> वेब कॉम्पोनंट वापरून कोणत्याही वेब पेजमध्ये संपादन करता येणारी, चालवता येणारी PHP आणि WordPress उदाहरणे embed करा.
sidebar_class_name: navbar-build-item
---

import PhpCodeSnippetLiveExample, { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

# PHP कोड स्निपेट्स आणि embeds

वाचकांनी docs पेज, ट्यूटोरियल, ब्लॉग पोस्ट किंवा डेमोमधूनच थेट PHP किंवा WordPress कोड चालवावा असे वाटत असेल, तेव्हा `<php-snippet>` वापरा. तो syntax-highlight केलेला कोड ब्लॉक आणि Run बटण दाखवतो, आणि वाचकाने मागणी केल्यावरच खरा Playground runtime सुरू करतो.

एकाच पेजवरील जुळणाऱ्या स्निपेट्समध्ये runtime शेअर केला जातो. त्यामुळे ट्यूटोरियलमध्ये अनेक चालवता येणारी उदाहरणे असली तरी WordPress वारंवार सुरू करावे लागत नाही.

## करून पहा

खालील उदाहरण संपादन करता येणारे आणि चालवता येणारे आहे. स्निपेट चालण्यापूर्वी ते एक छोटा mu-plugin इंस्टॉल करण्यासाठी Blueprint देखील वापरते, त्यामुळे PHP कोड असे helper फंक्शन कॉल करू शकतो जे डीफॉल्ट WordPress इन्स्टॉलमध्ये नव्हते.

<PhpCodeSnippetLiveExample />

हा संपूर्ण embed आहे:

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

प्रत्येक उदाहरण एकाच तयार केलेल्या साइटवरून सुरू व्हायला हवे असेल, तेव्हा हा पॅटर्न वापरा: helper फंक्शन्स, mu-plugins, options, थीम, डेमो फाइल्स किंवा नमुना कंटेंट.

## एका स्निपेटपासून सुरुवात करा

साध्या चालवता येणाऱ्या उदाहरणासाठी कॉम्पोनंट स्क्रिप्ट एकदाच जोडा आणि PHP `<php-snippet>` मध्ये ठेवा:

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

स्क्रिप्ट स्वतः लहान आहे. PHP, WordPress आणि WASM runtime पहिल्या Run क्लिकनंतरच fetch केले जातात. अपेक्षित आउटपुट Run करण्यापूर्वी दिसते आणि कोड चालल्यानंतर ते प्रत्यक्ष PHP आवृत्तीसह बदलले जाते.

## HTML मध्ये PHP सुरक्षितपणे लिहा

इनलाइन PHP हे `<script type="application/x-php">` चाइल्डमध्ये ठेवा. ब्राउझर अज्ञात type असलेल्या script टॅग्सकडे दुर्लक्ष करतात, त्यामुळे प्रत्येक `<` अक्षराला escape न करता PHP स्ट्रिंग्समध्ये HTML ठेवता येते.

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

शब्दशः `</script>` हे PHP स्ट्रिंगच्या आत असले तरी चाइल्ड script एलिमेंट बंद करते. PHP सोर्स किंवा अपेक्षित आउटपुटमध्ये हा क्रम असेल, तर JSON-encoded चाइल्ड payloads वापरा:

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

दोन्ही payloads JSON म्हणून parse केले जातात आणि त्यांचे decode होऊन स्ट्रिंग्स मिळणे आवश्यक आहे; इतर JSON व्हॅल्यूज नाकारल्या जातात. `<` हे `\u003C` असे encode करा, जेणेकरून HTML parser ला शब्दशः `</script>` कधीच दिसणार नाही. `JSON.stringify()` स्वतः `<` escape करत नाही. Encode न केलेले `application/x-php` आणि `text/expected-output` हे type देखील सपोर्टेड राहतात.

अगदी लहान स्निपेट्स मजकूर म्हणूनही लिहिता येतात, फक्त PHP opening tags escape केलेले असले पाहिजेत:

<PhpCodeSnippetExample name="sum" />

```html
<php-snippet name="sum.php" expected-output="42"> &lt;?php echo 20 + 22; </php-snippet>
```

## WordPress APIs वापरा

स्निपेट्स डीफॉल्टनुसार खऱ्या WordPress इन्स्टॉलेशनमध्ये चालतात. `require '/wordpress/wp-load.php'` ने WordPress लोड करा आणि नंतर नेहमीप्रमाणे core APIs कॉल करा.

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

तुमचे उदाहरण फक्त-PHP असेल आणि त्याला WordPress ची गरज नसेल, तर WordPress डाउनलोड आणि boot स्टेप वगळण्यासाठी `wp="none"` वापरा:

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

### लपवलेली PHP स्क्रिप्ट आपोआप prepend करा

`auto-prepend-script` हे PHP च्या [`auto_prepend_file`](https://www.php.net/manual/en/ini.core.php#ini.auto-prepend-file) `php.ini` डायरेक्टिव्हसारखे कार्य करते: संदर्भित PHP स्क्रिप्ट प्रत्येक request मध्ये स्निपेटच्या मुख्य फाइलपूर्वी चालते. PHP डायरेक्टिव्हपेक्षा वेगळे, हा attribute निष्क्रिय (inert) PHP `<script>` एलिमेंटचा id किंवा CSS selector घेतो. सेटअप कोड संपादन करता येणाऱ्या उदाहरणात दिसू नये असे वाटत असेल, तेव्हा हे वापरा:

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

संदर्भित स्क्रिप्ट `<?php` ने सुरू होणे आवश्यक आहे. ती दिसणाऱ्या editor च्या बाहेर राहते आणि प्रत्येक क्लिकपूर्वी चालते, वाचकाने स्निपेट संपादित केल्यानंतरही. वेगवेगळ्या auto-prepended स्क्रिप्ट्स असलेले स्निपेट्स तरीही एकच runtime शेअर करू शकतात.

`implicit-php-open-tag` दिसणाऱ्या सोर्समधून वगळलेला PHP opening tag जोडतो. Playground तो execution फाइलच्या पहिल्या ओळीवर जोडते, त्यामुळे PHP errors तरीही दाखवलेल्या ओळीकडेच निर्देश करतात. Diagnostics मध्ये `name` attribute चे filesystem-safe रूप फाइलनाव म्हणून वापरले जाते. कोणत्याही PHP opening tag ने (`<?php`, `<?=` किंवा `<?`) सुरू होणारा कोड नाकारला जातो; सोर्स आधीच पूर्ण PHP फाइल असेल तेव्हा `implicit-php-open-tag` काढून टाका.

`implicit-php-open-tag` नसल्यास, `auto-prepend-script` वापरणाऱ्या स्निपेट्समध्ये स्वतःचा PHP opening tag असणे आवश्यक आहे. दोन्ही attributes एकमेकांपासून स्वतंत्र आहेत, त्यामुळे auto-prepended स्क्रिप्टशिवायही implicit opening tag वापरता येतो.

## उदाहरणे जागेवरच संपादित करा

चालवता येणारे स्निपेट्स डीफॉल्टनुसार संपादनयोग्य असतात. संपादित केलेला कोड फक्त चालू पेज सेशनमध्ये राहतो; रिफ्रेश केल्यावर मूळ स्निपेट परत येते.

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

Editor फोकसमध्ये असताना संपादनयोग्य स्निपेट्स `Ctrl+Enter` किंवा `Cmd+Enter` नेही चालतात.

जशीच्या तशी कॉपी किंवा रन करायची उदाहरणे असतील, तर `readonly` वापरा:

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

`editable="false"` हे `readonly` साठी compatibility alias म्हणून काम करते.

## Run करण्यापूर्वी आउटपुट दाखवा

निकाल लगेच दिसावा असे वाटत असेल, तेव्हा अपेक्षित आउटपुट वापरा. वाचकाने Run क्लिक केल्यावर placeholder बदलून प्रत्यक्ष runtime आउटपुट दिसते.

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

एका ओळीच्या आउटपुटसाठी `expected-output` attribute वापरा:

<PhpCodeSnippetExample name="oneLine" />

```html
<php-snippet name="one-line.php" expected-output="Ready">
	<script type="application/x-php">
		<?php
		echo 'Ready';
	</script>
</php-snippet>
```

## Blueprint सह साइट तयार करा

PHP कोड चालण्यापूर्वी स्निपेट्सना सेटअप लागत असेल, तेव्हा `blueprint` वापरा. पेजमध्ये JSON [Blueprint {Blueprint}](/blueprints/) ठेवा आणि स्निपेट्सना id किंवा CSS selector द्वारे त्याकडे निर्देशित करा.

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

तयार (generated) markup साधे id देऊ शकत नसेल तेव्हा selector पद्धत उपयुक्त ठरते:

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

Blueprints साठी `<script type="application/json">` ला प्राधान्य द्या. त्याचा मजकूर raw text असतो, त्यामुळे `<?php` सारख्या embedded PHP स्ट्रिंग्स सुरक्षित असतात. `<template>` देखील चालू शकतो, पण त्याचा मजकूर HTML म्हणून parse होतो; तो वापरत असाल तर embedded PHP स्ट्रिंग्समधील `<` हे `\u003c` असे escape करा.

## दुसऱ्या फाइलमधून PHP लोड करा

PHP सोर्स वेगळ्या फाइलमध्ये ठेवायचा असेल, तेव्हा `src` वापरा:

```html
<php-snippet name="external-example.php" src="/snippets/external-example.php" expected-output="Loaded from an external file"></php-snippet>
```

URL हा स्निपेट असलेल्या पेजपासून resolve होतो. फाइल दुसऱ्या origin वर होस्ट केलेली असेल, तर ती documentation पेजला परवानगी देणाऱ्या `Access-Control-Allow-Origin` हेडरसह सर्व्ह करा.

`src` फक्त स्निपेटचा मुख्य भाग लोड करतो. स्निपेट चालण्यापूर्वी सपोर्ट फाइल्स, प्लगइन, options किंवा इतर सेटअप हवा असेल, तर Blueprint वापरा. बाह्य PHP फाइल काय प्रिंट करते हे तुम्हाला आधीच माहीत असेल, तेव्हा `src` सोबतही `expected-output` attribute उपयोगी ठरतो.

## PHP किंवा WordPress आवृत्त्या निश्चित करा

डीफॉल्ट PHP आवृत्ती `8.4` आणि डीफॉल्ट WordPress आवृत्ती `latest` आहे. उदाहरण विशिष्ट आवृत्तीवर अवलंबून असेल तेव्हा `php` किंवा `wp` सेट करा.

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

उपलब्ध PHP आणि WordPress आवृत्त्यांसाठी [Query API संदर्भ {Query API reference}](/developers/apis/query-api/#available-options) पहा.

## कोड न चालवता दाखवा

अपूर्ण उदाहरणे किंवा बाह्य सेवांवर अवलंबून असलेला कोड यांसारखे जे तुकडे highlight करायचे आहेत पण चालवायचे नाहीत, त्यांच्यासाठी `runnable="false"` सेट करा.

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

## Runtime स्वतः होस्ट करा

बहुतेक पेजेसनी [playground.wordpress.net](https://playground.wordpress.net) वरील होस्ट केलेला runtime वापरावा. Playground स्वतः विकसित करताना, स्वतः होस्ट केलेले deployment तपासताना किंवा उदाहरणे तुमच्या नियंत्रणातील इन्फ्रास्ट्रक्चरला जोडताना `playground-origin` सेट करा.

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

## Runtime शेअरिंग

पेजवरील पहिल्या Run क्लिकला:

1. Playground क्लायंट लोड होतो.
2. `remote.html` कडे निर्देश करणारा लपवलेला iframe तयार होतो.
3. PHP आणि (स्निपेट `wp="none"` वापरत नसेल तर) WordPress boot होते.
4. स्निपेट कोड चालतो आणि stdout आउटपुट पॅनेलमध्ये लिहिला जातो.

`playground-origin`, `php`, `wp` आणि resolve केलेला Blueprint JSON हे सर्व जुळत असतील, तर नंतरचे रन विद्यमान runtime पुन्हा वापरतात. यामुळे संबंधित स्निपेट्स जलद राहतात, आणि वेगळा सेटअप लागणारी उदाहरणे तरीही एकमेकांपासून वेगळी राहतात.

## सुरक्षा आणि CSP

स्निपेट PHP हे पॅरेंट पेजमध्ये नव्हे, तर Playground runtime iframe मध्ये चालते. पॅरेंट पेज तरीही वेब कॉम्पोनंट स्क्रिप्ट लोड करते आणि लपवलेला runtime iframe तयार करते.

तुमच्या साइटवर Content Security Policy असेल, तर खालील गोष्टींना परवानगी द्या:

- `https://playground.wordpress.net` वरील module स्क्रिप्ट.
- त्याच origin वरील लपवलेला iframe.
- PHP, WordPress आणि Playground runtime assets साठी नेटवर्क requests.

अधिक कडक एन्व्हायर्नमेंटसाठी, स्निपेट स्क्रिप्ट स्वतः होस्ट करा आणि स्निपेट्सना तुमच्या deployment कडे निर्देशित करण्यासाठी `playground-origin` वापरा.

## स्वतंत्र PHP Playground

इनलाइन उदाहरणांऐवजी पूर्ण-पेज editor, शेअर करता येणारी URL किंवा iframe हवा असेल, तेव्हा स्वतंत्र PHP Playground वापरा:

> [playground.wordpress.net/php-playground.html](https://playground.wordpress.net/php-playground.html)

तुम्ही तो थेट embed करू शकता:

```html
<iframe src="https://playground.wordpress.net/php-playground.html#eyJjb2RlIjoiPD9waHBcblxuZWNobyBcIkkgYW0gYSBjb2RlIHNuaXBwZXQhXCI7XG4iLCJwaHAiOiI4LjQifQ==" width="100%" height="600"></iframe>
```

URL fragment हा `code`, `php` आणि `wp` फील्ड्स असलेला base64-encoded JSON payload आहे.

## कोणता embed वापरावा?

| वापर प्रकरण                                            | काय वापरावे                               |
| ------------------------------------------------------ | ----------------------------------------- |
| एका लेखात अनेक चालवता येणारी उदाहरणे                    | `<php-snippet>`                           |
| ट्यूटोरियल स्टेप जिथे वाचकांनी कोड इनलाइन संपादित करावा | `<php-snippet>`                           |
| उदाहरणांमध्ये शेअर केलेला सेटअप                        | `<php-snippet blueprint="...">`           |
| प्रत्येक रनपूर्वी लपवलेला PHP सेटअप                    | `<php-snippet auto-prepend-script="...">` |
| opening tag नसलेला PHP सोर्स                           | `<php-snippet implicit-php-open-tag>`     |
| फक्त PHP भाषेचे उदाहरण                                 | `<php-snippet wp="none">`                 |
| संपादित करू नये असे चालवता येणारे उदाहरण               | `<php-snippet readonly>`                  |
| शेअर करता येणाऱ्या URL सह एकच पूर्ण-पेज editor          | स्वतंत्र PHP Playground                   |
| संपूर्ण WordPress साइटचा प्रीव्ह्यू                    | मानक Playground iframe                    |

## समस्यानिवारण (Troubleshooting)

स्निपेट रेंडर होत नसेल, तर module स्क्रिप्ट लोड झाली आहे आणि ब्राउझर custom elements ला सपोर्ट करतो हे तपासा.

Run कधीच पूर्ण होत नसेल, तर DevTools उघडा आणि `remote.html`, PHP `.wasm` फाइल्स, WordPress zip फाइल्स, Blueprint resources किंवा cross-origin `src` फाइल्ससाठी अयशस्वी requests तपासा.

Blueprint-आधारित स्निपेटला helper फंक्शन्स सापडत नसतील, तर `blueprint` attribute योग्य एलिमेंटकडे निर्देश करतो आणि JSON वैध आहे याची खात्री करा.

आउटपुट अपेक्षित placeholder पेक्षा वेगळे असेल, तर runtime आउटपुटवर विश्वास ठेवा. Placeholder हे स्थिर दस्तऐवजीकरण आहे; Run हे निवडलेल्या PHP, WordPress आणि Blueprint सेटअपवर सध्याचा कोड चालवते.

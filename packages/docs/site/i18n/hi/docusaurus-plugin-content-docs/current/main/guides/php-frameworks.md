---
title: Playground में PHP फ़्रेमवर्क चलाएँ
slug: /guides/php-frameworks
description: WordPress Playground को उन फ़्रेमवर्क और ऐप के लिए ब्राउज़र में चलने वाले PHP रनटाइम की तरह उपयोग करें, जो वर्डप्रेस नहीं हैं।
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

<!-- # Run PHP frameworks in Playground -->

# Playground में PHP फ़्रेमवर्क चलाएँ

<!-- WordPress Playground is also a browser-based PHP runtime. WordPress is the
most common app it boots, but a Blueprint can skip the WordPress download,
write any PHP files into the virtual filesystem, and run a framework such as
Symfony. -->

WordPress Playground ब्राउज़र में चलने वाला एक PHP रनटाइम भी है। यह सबसे ज़्यादा वर्डप्रेस को ही बूट करता है, लेकिन एक ब्लूप्रिंट वर्डप्रेस डाउनलोड को छोड़ सकता है, वर्चुअल फ़ाइल सिस्टम में कोई भी PHP फ़ाइल लिख सकता है और Symfony जैसा कोई फ़्रेमवर्क चला सकता है।

<!-- This guide shows the shape of that setup. Use it when you want a shareable demo,
a docs example, or a quick compatibility check for a PHP app that does not need
a server, database, Node.js, Sass, or a local Composer install. -->

यह गाइड इस सेटअप का ढाँचा दिखाती है। जब आपको किसी ऐसे PHP ऐप के लिए शेयर करने लायक डेमो, दस्तावेज़ीकरण का उदाहरण या संगतता की एक जल्दी जाँच चाहिए, जिसे सर्वर, डेटाबेस, Node.js, Sass या लोकल Composer स्थापना की ज़रूरत नहीं है, तब इसका उपयोग करें।

<!-- ## What changes when you skip WordPress -->

## वर्डप्रेस छोड़ने पर क्या बदलता है {#what-changes-when-you-skip-wordpress}

<!-- Set `preferredVersions.wp` to `false` in an inline Blueprint v1 (such as a URL
`#` hash fragment or a `startPlaygroundWeb()` call), or `wp="none"` on a
`<php-snippet>`. Playground still downloads PHP, mounts a writable filesystem,
runs Blueprint steps, and supports networking when `features.networking` is
`true`. In `<php-snippet>` embeds and inline Blueprint v1 browser sessions
(excluding JSON loaded via `blueprint-url`, which is wrapped as a bundle and
still installs WordPress), it skips downloading and booting WordPress. -->

इनलाइन ब्लूप्रिंट v1 में (जैसे यूआरएल का `#` हैश फ़्रैगमेंट या `startPlaygroundWeb()` कॉल) `preferredVersions.wp` को `false` पर सेट करें, या `<php-snippet>` पर `wp="none"` रखें। Playground फिर भी PHP डाउनलोड करता है, लिखने योग्य फ़ाइल सिस्टम माउंट करता है, ब्लूप्रिंट के चरण चलाता है, और `features.networking` के `true` होने पर नेटवर्किंग सपोर्ट करता है। `<php-snippet>` एम्बेड और इनलाइन ब्लूप्रिंट v1 वाले ब्राउज़र सेशन में यह वर्डप्रेस को डाउनलोड और बूट नहीं करता। इसमें `blueprint-url` से लोड किया गया JSON शामिल नहीं है, जिसे बंडल की तरह लपेटा जाता है और जो फिर भी वर्डप्रेस स्थापित करता है।

<!-- In Playground CLI, plain `run-blueprint` still installs WordPress even when the
Blueprint sets `preferredVersions.wp` to `false`. Pass
`--wordpress-install-mode=do-not-attempt-installing` to skip WordPress there as
well: -->

Playground CLI में, सामान्य `run-blueprint` फिर भी वर्डप्रेस स्थापित करता है, भले ही ब्लूप्रिंट `preferredVersions.wp` को `false` पर सेट करे। वहाँ भी वर्डप्रेस को छोड़ने के लिए `--wordpress-install-mode=do-not-attempt-installing` दें:

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

<!-- That makes Playground useful for generic PHP examples: -->

इससे Playground सामान्य PHP उदाहरणों के लिए उपयोगी बन जाता है:

<!--
- PHP libraries that need a real filesystem.
- Framework demos that can run behind `public/index.php`.
- Documentation snippets that should execute in the browser.
- Reproducible bug reports for PHP code that is not WordPress-specific.
-->

- ऐसी PHP लाइब्रेरी, जिन्हें असली फ़ाइल सिस्टम चाहिए।
- फ़्रेमवर्क डेमो, जो `public/index.php` के पीछे चल सकते हैं।
- दस्तावेज़ीकरण के ऐसे स्निपेट, जिन्हें ब्राउज़र में चलना चाहिए।
- ऐसे PHP कोड की दोहराई जा सकने वाली बग रिपोर्ट, जो सिर्फ़ वर्डप्रेस से जुड़ा नहीं है।

<!-- ## Try a Symfony app -->

## Symfony ऐप आज़माएँ {#try-a-symfony-app}

<!-- The example below uses a Blueprint to download and unzip a bundled Symfony app
into `/app`. Then a `<php-snippet>` boots the Symfony kernel and renders the
dashboard route. The app's Composer dependencies include the WordPress HTML API,
so the snippet can read the `<h1>` with `WP_HTML_Processor` without installing or
booting WordPress. -->

नीचे दिया गया उदाहरण एक ब्लूप्रिंट से बंडल किया हुआ Symfony ऐप डाउनलोड करता है और उसे `/app` में अनज़िप करता है। फिर एक `<php-snippet>` Symfony कर्नेल बूट करता है और डैशबोर्ड रूट रेंडर करता है। ऐप की Composer डिपेंडेंसी में WordPress HTML API शामिल है, इसलिए स्निपेट वर्डप्रेस को स्थापित या बूट किए बिना `WP_HTML_Processor` से `<h1>` पढ़ सकता है।

<PhpCodeSnippetExample name="symfonyBlueprint" />

<!-- Here is the complete embed: -->

पूरा एम्बेड यह है:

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

<!-- The same Symfony app is also available in the Blueprints gallery as a full-page
Playground demo. Unlike the verified PHP-only `<php-snippet>` embed above,
that gallery bundle still includes a WordPress installation in the session: -->

यही Symfony ऐप Blueprints गैलरी में पूरे पृष्ठ वाले Playground डेमो के रूप में भी उपलब्ध है। ऊपर दिए गए, सिर्फ़ PHP वाले और जाँचे गए `<php-snippet>` एम्बेड के उलट, गैलरी के उस बंडल के सेशन में फिर भी वर्डप्रेस की स्थापना शामिल रहती है:

<!-- [Open the Symfony Package Radar gallery demo](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json) -->

[Symfony Package Radar गैलरी डेमो खोलें](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

<!-- ## Package the app as a ZIP -->

## ऐप को ZIP के रूप में पैकेज करें {#package-the-app-as-a-zip}

<!-- For framework demos, prefer a ZIP that already contains `vendor/`. That keeps
the Playground startup path short and avoids asking every visitor to wait for
Composer, Git, and package registry downloads. The Symfony demo uses that path to
bundle both Symfony and a Composer-installed copy of the WordPress HTML API; it
still does not include a WordPress install. -->

फ़्रेमवर्क डेमो के लिए ऐसी ZIP को प्राथमिकता दें, जिसमें `vendor/` पहले से हो। इससे Playground के शुरू होने का रास्ता छोटा रहता है और हर विज़िटर को Composer, Git और पैकेज रजिस्ट्री से डाउनलोड का इंतज़ार नहीं करना पड़ता। Symfony डेमो इसी तरीके से Symfony और Composer से स्थापित WordPress HTML API की एक कॉपी, दोनों को बंडल करता है। फिर भी इसमें वर्डप्रेस स्थापना शामिल नहीं है।

<!-- For inline snippets, a small Blueprint can install the app into `/app` with one
step (for CLI runs that append a `runPHP` step, extract into `/wordpress/app` or
mount `/app` as noted below): -->

इनलाइन स्निपेट के लिए, एक छोटा ब्लूप्रिंट एक ही चरण में ऐप को `/app` में स्थापित कर सकता है (जो CLI रन बाद में `runPHP` चरण जोड़ते हैं, उनके लिए नीचे बताए अनुसार `/wordpress/app` में एक्सट्रैक्ट करें या `/app` को माउंट करें):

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

<!-- An inline `<php-snippet>` fetches the ZIP from the URL in the Blueprint. If you
distribute the ZIP alongside `blueprint.json` in a [Blueprint bundle](/blueprints/bundles),
use a `bundled` resource with the relative `path` to the ZIP. -->

इनलाइन `<php-snippet>` ब्लूप्रिंट में दिए यूआरएल से ZIP लाता है। अगर आप ZIP को [ब्लूप्रिंट बंडल](/blueprints/bundles) में `blueprint.json` के साथ बाँटते हैं, तो ZIP तक के सापेक्ष `path` के साथ `bundled` रिसोर्स उपयोग करें।

<!-- For a full-page Playground website, use a Blueprint like the gallery demo. It
adds a tiny router at the Playground document root so the Symfony `public/`
directory can respond to browser requests. -->

पूरे पृष्ठ वाली Playground वेबसाइट के लिए, गैलरी डेमो जैसा ब्लूप्रिंट उपयोग करें। यह Playground के दस्तावेज़ रूट पर एक छोटा राउटर जोड़ता है, ताकि Symfony की `public/` डायरेक्टरी ब्राउज़र के अनुरोधों का जवाब दे सके।

<!-- Because Blueprints loaded via `blueprint-url` (including that gallery demo) are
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
`--mount-before-install="$PWD/cli-app-mount:/app"`). -->

क्योंकि `blueprint-url` से लोड किए गए ब्लूप्रिंट (उस गैलरी डेमो समेत) इनलाइन ब्लूप्रिंट v1 घोषणा की जगह ब्लूप्रिंट बंडल के रूप में पढ़े जाते हैं, इसलिए `preferredVersions.wp` के `false` होने पर भी ब्राउज़र रनटाइम Symfony ऐप के साथ वर्डप्रेस स्थापित करता है। `run-blueprint` वाले CLI रन में सेशन को सिर्फ़ PHP वाला रखने के लिए `--wordpress-install-mode=do-not-attempt-installing` दें। अगर CLI ब्लूप्रिंट बाद में `runPHP` चरण जोड़ता है, तो `"extractToPath": "/wordpress/app"` सेट करें और `/app` की जगह `/wordpress/app/symfony-package-radar/vendor/autoload.php` को require करें, क्योंकि Playground CLI सभी चरणों में `/wordpress` को साझा करता है, जबकि बाद के PHP चरण बिना माउंट की गई `/app` डायरेक्टरी नहीं देख पाते (अगर आप `/app` ही रखना चाहते हैं, तो एक लोकल डायरेक्टरी बनाएँ और `--mount-before-install="$PWD/cli-app-mount:/app"` दें)।

<!-- ## Keep the demo browser-friendly -->

## डेमो को ब्राउज़र के अनुकूल रखें {#keep-the-demo-browser-friendly}

<!-- A Playground-hosted framework demo works best when it: -->

Playground पर होस्ट किया गया फ़्रेमवर्क डेमो तब सबसे अच्छा काम करता है, जब वह:

<!--
- Does not require a long-running background process.
- Stores generated files under the virtual filesystem.
- Avoids native extensions that are not compiled into PHP.wasm.
- Avoids frontend build steps at runtime.
- Keeps network calls optional or resilient, because browsers may require CORS
  proxying for third-party services.
-->

- लंबे समय तक चलने वाली बैकग्राउंड प्रोसेस पर निर्भर नहीं होता।
- बनाई गई फ़ाइलें वर्चुअल फ़ाइल सिस्टम में रखता है।
- ऐसे नेटिव एक्सटेंशन से बचता है, जो PHP.wasm में कंपाइल नहीं हैं।
- रनटाइम पर फ़्रंटएंड बिल्ड चरणों से बचता है।
- नेटवर्क कॉल को वैकल्पिक रखता है या उनकी विफलता संभाल लेता है, क्योंकि तीसरे पक्ष की सेवाओं के लिए ब्राउज़र को CORS प्रॉक्सी की ज़रूरत पड़ सकती है।

<!-- Those constraints still leave plenty of room for real framework behavior:
controllers, routing, dependency injection, templates, forms, HTTP clients, and
plain PHP libraries all work when their PHP dependencies are available. -->

इन सीमाओं के बावजूद असली फ़्रेमवर्क व्यवहार के लिए काफ़ी जगह बचती है: जब PHP डिपेंडेंसी उपलब्ध हों, तब कंट्रोलर, रूटिंग, डिपेंडेंसी इंजेक्शन, टेम्पलेट, फ़ॉर्म, HTTP क्लाइंट और सादी PHP लाइब्रेरी, सब काम करते हैं।

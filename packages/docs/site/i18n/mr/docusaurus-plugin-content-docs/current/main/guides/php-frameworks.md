---
title: Run PHP frameworks in Playground
slug: /guides/php-frameworks
description: Use WordPress Playground as a browser-based PHP runtime for frameworks and apps that are not WordPress.
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

# Run PHP frameworks in Playground

WordPress Playground is also a browser-based PHP runtime. WordPress is the
most common app it boots, but a Blueprint can skip the WordPress download,
write any PHP files into the virtual filesystem, and run a framework such as
Symfony.

This guide shows the shape of that setup. Use it when you want a shareable demo,
a docs example, or a quick compatibility check for a PHP app that does not need
a server, database, Node.js, Sass, or a local Composer install.

## What changes when you skip WordPress

Set `preferredVersions.wp` to `false` in an inline Blueprint v1 (such as a URL
`#` hash fragment or a `startPlaygroundWeb()` call), or `wp="none"` on a
`<php-snippet>`. Playground still downloads PHP, mounts a writable filesystem,
runs Blueprint steps, and supports networking when `features.networking` is
`true`. In `<php-snippet>` embeds and inline Blueprint v1 browser sessions
(excluding JSON loaded via `blueprint-url`, which is wrapped as a bundle and
still installs WordPress), it skips downloading and booting WordPress.

In Playground CLI, plain `run-blueprint` still installs WordPress even when the
Blueprint sets `preferredVersions.wp` to `false`. Pass
`--wordpress-install-mode=do-not-attempt-installing` to skip WordPress there as
well:

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

That makes Playground useful for generic PHP examples:

- PHP libraries that need a real filesystem.
- Framework demos that can run behind `public/index.php`.
- Documentation snippets that should execute in the browser.
- Reproducible bug reports for PHP code that is not WordPress-specific.

## Try a Symfony app

The example below uses a Blueprint to download and unzip a bundled Symfony app
into `/app`. Then a `<php-snippet>` boots the Symfony kernel and renders the
dashboard route. The app's Composer dependencies include the WordPress HTML API,
so the snippet can read the `<h1>` with `WP_HTML_Processor` without installing or
booting WordPress.

<PhpCodeSnippetExample name="symfonyBlueprint" />

Here is the complete embed:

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

The same Symfony app is also available in the Blueprints gallery as a full-page
Playground demo. Unlike the verified PHP-only `<php-snippet>` embed above,
that gallery bundle still includes a WordPress installation in the session:

[Open the Symfony Package Radar gallery demo](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

## Package the app as a ZIP

For framework demos, prefer a ZIP that already contains `vendor/`. That keeps
the Playground startup path short and avoids asking every visitor to wait for
Composer, Git, and package registry downloads. The Symfony demo uses that path to
bundle both Symfony and a Composer-installed copy of the WordPress HTML API; it
still does not include a WordPress install.

For inline snippets, a small Blueprint can install the app into `/app` with one
step (for CLI runs that append a `runPHP` step, extract into `/wordpress/app` or
mount `/app` as noted below):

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

An inline `<php-snippet>` fetches the ZIP from the URL in the Blueprint. If you
distribute the ZIP alongside `blueprint.json` in a [Blueprint bundle](/blueprints/bundles),
use a `bundled` resource with the relative `path` to the ZIP.

For a full-page Playground website, use a Blueprint like the gallery demo. It
adds a tiny router at the Playground document root so the Symfony `public/`
directory can respond to browser requests.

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

## Keep the demo browser-friendly

A Playground-hosted framework demo works best when it:

- Does not require a long-running background process.
- Stores generated files under the virtual filesystem.
- Avoids native extensions that are not compiled into PHP.wasm.
- Avoids frontend build steps at runtime.
- Keeps network calls optional or resilient, because browsers may require CORS
  proxying for third-party services.

Those constraints still leave plenty of room for real framework behavior:
controllers, routing, dependency injection, templates, forms, HTTP clients, and
plain PHP libraries all work when their PHP dependencies are available.


**Marathi Translation**

---
title: Playground मध्ये PHP फ्रेमवर्क्स चालवा
slug: /guides/php-frameworks
description: WordPress नसलेल्या फ्रेमवर्क्स आणि ॲप्ससाठी WordPress Playground चा ब्राउझर-आधारित PHP रनटाइम म्हणून वापर करा.
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

# Playground मध्ये PHP फ्रेमवर्क्स चालवा {#run-php-frameworks-in-playground}

WordPress Playground हा ब्राउझर-आधारित PHP रनटाइम देखील आहे. त्यावर सर्वाधिक
वेळा WordPress हेच ॲप चालवले जाते, पण Blueprint च्या मदतीने WordPress डाउनलोड
करणे वगळता येते, व्हर्च्युअल फाइलसिस्टममध्ये कोणत्याही PHP फाइल्स लिहिता येतात
आणि Symfony सारखे फ्रेमवर्क चालवता येते.

हे मार्गदर्शक अशा सेटअपची रचना दाखवते. सर्व्हर, डेटाबेस, Node.js, Sass किंवा
लोकल Composer इन्स्टॉलेशनची गरज नसलेल्या PHP ॲपसाठी शेअर करण्यायोग्य डेमो,
डॉक्युमेंटेशनमधील उदाहरण किंवा झटपट कम्पॅटिबिलिटी तपासणी हवी असेल, तेव्हा
याचा वापर करा.

## WordPress वगळल्यावर काय बदलते {#what-changes-when-you-skip-wordpress}

इनलाइन Blueprint v1 मध्ये (जसे की URL मधील `#` हॅश फ्रॅगमेंट किंवा
`startPlaygroundWeb()` कॉल) `preferredVersions.wp` ची किंमत `false` ठेवा,
किंवा `<php-snippet>` वर `wp="none"` वापरा. Playground तरीही PHP डाउनलोड करते,
लिहिण्यायोग्य फाइलसिस्टम माउंट करते, Blueprint च्या स्टेप्स चालवते आणि
`features.networking` ची किंमत `true` असल्यास नेटवर्किंगलाही सपोर्ट करते.
`<php-snippet>` एम्बेड्स आणि इनलाइन Blueprint v1 च्या ब्राउझर सेशन्समध्ये ते
WordPress डाउनलोड आणि बूट करणे वगळते (याला `blueprint-url` द्वारे लोड केलेला
JSON अपवाद आहे; तो बंडल म्हणून रॅप केला जातो आणि तरीही WordPress इन्स्टॉल करतो).

Playground CLI मध्ये, Blueprint मध्ये `preferredVersions.wp` ची किंमत `false`
ठेवली तरी साधी `run-blueprint` कमांड WordPress इन्स्टॉल करतेच. तिथेही WordPress
वगळण्यासाठी `--wordpress-install-mode=do-not-attempt-installing` हा पर्याय द्या:

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

यामुळे Playground सर्वसाधारण PHP उदाहरणांसाठी उपयुक्त ठरते:

- खरी फाइलसिस्टम आवश्यक असलेल्या PHP लायब्ररीज.
- `public/index.php` च्या मागे चालू शकणारे फ्रेमवर्क डेमो.
- ब्राउझरमध्ये एक्झिक्युट व्हायला हवेत असे डॉक्युमेंटेशन स्निपेट्स.
- विशेषतः WordPress शी संबंधित नसलेल्या PHP कोडसाठी पुन्हा निर्माण करता
  येण्याजोगे बग रिपोर्ट्स.

## Symfony ॲप वापरून पाहा {#try-a-symfony-app}

खालील उदाहरण Blueprint वापरून बंडल केलेले Symfony ॲप डाउनलोड करते आणि ते
`/app` मध्ये अनझिप करते. त्यानंतर `<php-snippet>` Symfony कर्नल बूट करतो आणि
डॅशबोर्ड रूट रेंडर करतो. ॲपच्या Composer डिपेंडन्सीजमध्ये WordPress HTML API
समाविष्ट आहे, त्यामुळे WordPress इन्स्टॉल किंवा बूट न करता स्निपेट
`WP_HTML_Processor` च्या मदतीने `<h1>` वाचू शकतो.

<PhpCodeSnippetExample name="symfonyBlueprint" />

हा आहे संपूर्ण एम्बेड:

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

हेच Symfony ॲप Blueprints गॅलरीमध्ये फुल-पेज Playground डेमो म्हणूनही उपलब्ध
आहे. वरील पडताळलेल्या, फक्त PHP वापरणाऱ्या `<php-snippet>` एम्बेडच्या उलट, त्या
गॅलरी बंडलच्या सेशनमध्ये WordPress इन्स्टॉलेशनही समाविष्ट असते:

[Symfony Package Radar गॅलरी डेमो उघडा](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

## ॲप ZIP म्हणून पॅकेज करा {#package-the-app-as-a-zip}

फ्रेमवर्क डेमोसाठी, ज्यात `vendor/` आधीपासून असेल अशा ZIP ला प्राधान्य द्या.
यामुळे Playground लवकर सुरू होते आणि प्रत्येक व्हिजिटरला Composer, Git व पॅकेज
रजिस्ट्रीच्या डाउनलोडसाठी थांबावे लागत नाही. Symfony डेमो याच पद्धतीने Symfony
आणि Composer द्वारे इन्स्टॉल केलेली WordPress HTML API ची प्रत असे दोन्ही बंडल
करतो; तरीही त्यात WordPress इन्स्टॉलेशन समाविष्ट नसते.

इनलाइन स्निपेट्ससाठी, एक छोटा Blueprint एकाच स्टेपमध्ये ॲप `/app` मध्ये
इन्स्टॉल करू शकतो (ज्या CLI रन्समध्ये शेवटी `runPHP` स्टेप जोडली जाते, त्यांसाठी
खाली नमूद केल्याप्रमाणे `/wordpress/app` मध्ये एक्स्ट्रॅक्ट करा किंवा `/app`
माउंट करा):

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

इनलाइन `<php-snippet>` हा Blueprint मधील URL वरून ZIP आणतो. तुम्ही
[Blueprint बंडल](/blueprints/bundles) मध्ये `blueprint.json` सोबत ZIP वितरित
करत असाल, तर ZIP च्या रिलेटिव्ह `path` सह `bundled` रिसोर्स वापरा.

फुल-पेज Playground वेबसाइटसाठी गॅलरी डेमोसारखा Blueprint वापरा. तो Playground
च्या डॉक्युमेंट रूटमध्ये एक छोटा राउटर जोडतो, जेणेकरून Symfony ची `public/`
डिरेक्टरी ब्राउझर रिक्वेस्ट्सना प्रतिसाद देऊ शकते.

`blueprint-url` द्वारे लोड केलेले Blueprints (वरील गॅलरी डेमोसह) हे इनलाइन
Blueprint v1 डिक्लरेशन्स म्हणून नव्हे, तर Blueprint बंडल्स म्हणून रिझॉल्व्ह
केले जातात. त्यामुळे `preferredVersions.wp` ची किंमत `false` असली तरी ब्राउझर
रनटाइम Symfony ॲपसोबत WordPress देखील इन्स्टॉल करतो. `run-blueprint` सह CLI
रन करताना, सेशन फक्त PHP पुरते ठेवण्यासाठी
`--wordpress-install-mode=do-not-attempt-installing` हा पर्याय द्या. CLI
Blueprint मध्ये शेवटी `runPHP` स्टेप जोडली असेल, तर
`"extractToPath": "/wordpress/app"` सेट करा आणि `/app` ऐवजी
`/wordpress/app/symfony-package-radar/vendor/autoload.php` रिक्वायर करा. कारण
Playground CLI सर्व स्टेप्समध्ये `/wordpress` शेअर करते, पण माउंट न केलेली
`/app` डिरेक्टरी नंतरच्या PHP स्टेप्सना दिसत नाही (तुम्हाला `/app`च ठेवायचे
असेल, तर एक लोकल डिरेक्टरी तयार करा आणि
`--mount-before-install="$PWD/cli-app-mount:/app"` हा पर्याय द्या).

## डेमो ब्राउझर-फ्रेंडली ठेवा {#keep-the-demo-browser-friendly}

Playground वर होस्ट केलेला फ्रेमवर्क डेमो पुढील गोष्टी पाळल्यास उत्तम चालतो:

- त्याला दीर्घकाळ चालणाऱ्या बॅकग्राउंड प्रोसेसची गरज नसावी.
- तयार होणाऱ्या फाइल्स व्हर्च्युअल फाइलसिस्टममध्ये साठवाव्यात.
- PHP.wasm मध्ये कंपाइल न केलेली नेटिव्ह एक्स्टेंशन्स टाळावीत.
- रनटाइमला फ्रंटएंड बिल्ड स्टेप्स टाळाव्यात.
- नेटवर्क कॉल्स ऐच्छिक ठेवावेत किंवा ते अयशस्वी झाले तरी डेमो चालू राहावा,
  कारण थर्ड-पार्टी सर्व्हिसेससाठी ब्राउझरला CORS प्रॉक्सीची गरज पडू शकते.

या मर्यादा असूनही खऱ्या फ्रेमवर्क वर्तनासाठी भरपूर वाव आहे: कंट्रोलर्स,
राउटिंग, डिपेंडन्सी इंजेक्शन, टेम्पलेट्स, फॉर्म्स, HTTP क्लायंट्स आणि साध्या
PHP लायब्ररीज — या सर्वांच्या PHP डिपेंडन्सीज उपलब्ध असल्यास सर्व काही चालते.

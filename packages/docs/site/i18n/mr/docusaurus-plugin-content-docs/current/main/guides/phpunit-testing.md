---
title: प्लेग्राउंड CLI वापरून PHPUnit चालवणे
slug: /guides/phpunit-testing
description: प्लेग्राउंड CLI वापरून वर्डप्रेस प्लगइन्स आणि थीम्ससाठी PHPUnit चाचण्या चालवा — डेटाबेसची गरज नाही आणि प्रत्येक रनमध्ये स्वच्छ वातावरण.
sidebar_class_name: navbar-build-item
---

[प्लेग्राउंड CLI](/developers/local-development/wp-playground-cli) मध्ये `php` नावाचा एक सबकमांड आहे, जो PHP स्क्रिप्ट्स थेट प्लेग्राउंड वातावरणात चालवतो. तुमचे प्लगइन किंवा थीम प्लेग्राउंड फाइलसिस्टममध्ये माउंट करून, तुम्ही स्थानिक डेटाबेसशिवाय PHPUnit चालवू शकता. प्रत्येक रन वर्डप्रेसच्या नव्या इंस्टॉलेशनने सुरू होतो. माउंट केलेली प्लगइन किंवा थीम डिरेक्टरी म्हणजे तुमच्या डिस्कवरील प्रत्यक्ष फोल्डर असतो, त्यामुळे चाचणीने तिथे लिहिलेल्या फाइल्स रन संपल्यानंतरही तशाच राहतात.

<!--
The [Playground CLI](/developers/local-development/wp-playground-cli) includes a `php` subcommand that runs PHP scripts directly inside the Playground environment. By mounting your plugin or theme into the Playground filesystem, you can run PHPUnit without a local database. Every run starts with a clean WordPress installation. Your mounted plugin or theme directory is the real folder on your disk, so files a test writes there remain after the run.
-->

<div class="callout callout-info">

या मार्गदर्शकात असे गृहीत धरले आहे की तुमच्या प्लगइन किंवा थीममध्ये Composer द्वारे PHPUnit इंस्टॉल केलेले आहे (`composer require --dev phpunit/phpunit`). खाली वापरलेला `vendor/bin/phpunit` पाथ Composer च्या नेहमीच्या सेटअपवर आधारित आहे.

<!--
This guide assumes your plugin or theme has PHPUnit installed via Composer (`composer require --dev phpunit/phpunit`). The `vendor/bin/phpunit` path used below assumes a standard Composer setup.
-->

</div>

## चाचण्या चालवणे {#running-tests}

<!--
## Running tests
-->

तुमच्या प्लगइन किंवा थीमच्या डिरेक्टरीमधून खालील कमांड चालवा. `themes/THEME_NAME` च्या जागी तुमच्या प्लगइन किंवा थीमचा पाथ लिहा:

<!--
From your plugin or theme directory, run the following command. Replace `themes/THEME_NAME` with the path to your plugin or theme:
-->

```bash
npx @wp-playground/cli@latest php \
  --auto-mount \
  -- \
  /wordpress/wp-content/themes/THEME_NAME/vendor/bin/phpunit \
  -c /wordpress/wp-content/themes/THEME_NAME/phpunit.xml.dist
```

`--auto-mount` फ्लॅग सध्याची डिरेक्टरी प्लगइन, थीम की वर्डप्रेस इंस्टॉलेशन आहे हे ओळखतो आणि तिला `/wordpress/` अंतर्गत संबंधित पाथवर माउंट करतो. `--` हे CLI फ्लॅग्सना PHP इंटरप्रिटरकडे पाठवल्या जाणाऱ्या आर्ग्युमेंट्सपासून वेगळे करते. तुमच्या PHPUnit कॉन्फिगरेशनमध्ये समर्थित असलेले कोणतेही आर्ग्युमेंट तुम्ही देऊ शकता.

<!--
The `--auto-mount` flag detects whether the current directory is a plugin, theme, or WordPress installation and mounts it at the matching path under `/wordpress/`. The `--` separates CLI flags from arguments passed to the PHP interpreter, and you can pass any arguments supported by your PHPUnit configuration.
-->

प्लगइनसाठी पाथमध्ये त्याऐवजी `plugins/` वापरले जाईल:

<!--
For a plugin, the path would use `plugins/` instead:
-->

```bash
npx @wp-playground/cli@latest php \
  --auto-mount \
  -- \
  /wordpress/wp-content/plugins/MY_PLUGIN/vendor/bin/phpunit \
  -c /wordpress/wp-content/plugins/MY_PLUGIN/phpunit.xml.dist
```

स्थानिक डिरेक्टरी प्लेग्राउंड फाइलसिस्टममधील एखाद्या पाथवर स्पष्टपणे मॅप करण्यासाठी तुम्ही `--mount` देखील वापरू शकता:

<!--
You can also use `--mount` to explicitly map a local directory to a path inside the Playground filesystem:
-->

```bash
npx @wp-playground/cli@latest php \
  --mount=.:/wordpress/wp-content/plugins/MY_PLUGIN \
  -- \
  /wordpress/wp-content/plugins/MY_PLUGIN/vendor/bin/phpunit \
  -c /wordpress/wp-content/plugins/MY_PLUGIN/phpunit.xml.dist
```

## PHP आणि वर्डप्रेस आवृत्त्या निवडणे {#choosing-php-and-wordpress-versions}

<!--
## Choosing PHP and WordPress versions
-->

विशिष्ट आवृत्त्यांवर चाचणी करण्यासाठी `--php` आणि `--wp` फ्लॅग्स वापरा:

<!--
Use the `--php` and `--wp` flags to test against specific versions:
-->

```bash
npx @wp-playground/cli@latest php \
  --auto-mount \
  --php=8.1 \
  --wp=6.5 \
  -- \
  /wordpress/wp-content/plugins/MY_PLUGIN/vendor/bin/phpunit \
  -c /wordpress/wp-content/plugins/MY_PLUGIN/phpunit.xml.dist
```

समर्थित PHP आवृत्त्या 7.4 ते 8.5 पर्यंत आहेत. वर्डप्रेससाठी तुम्ही विशिष्ट आवृत्ती क्रमांक, `latest`, `nightly` किंवा `beta` वापरू शकता.

<!--
Supported PHP versions range from 7.4 to 8.5. For WordPress, you can use a specific version number, `latest`, `nightly`, or `beta`.
-->

## पुढील पायऱ्या {#next-steps}

<!--
## Next steps
-->

- [प्लेग्राउंड CLI डॉक्युमेंटेशन](/developers/local-development/wp-playground-cli) — CLI चा संपूर्ण संदर्भ आणि कॉन्फिगरेशन पर्याय
- [Playwright वापरून E2E चाचणी](/guides/e2e-testing-with-playwright) — वर्डप्रेस प्लगइन्स आणि थीम्ससाठी ब्राउझर-आधारित एंड-टू-एंड चाचणी

<!--
- [Playground CLI documentation](/developers/local-development/wp-playground-cli) — full CLI reference and configuration options
- [E2E Testing with Playwright](/guides/e2e-testing-with-playwright) — browser-based end-to-end testing for WordPress plugins and themes
-->

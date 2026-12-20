---
title: यूआरएल से WordPress Playground कॉन्फ़िगर करें (Query API)
sidebar_position: 5
slug: /developers/apis/query-api
description: Query API से WordPress Playground का ऐसा यूआरएल शेयर करें, जो वर्डप्रेस और PHP संस्करण सेट करता है, प्लगइन या थीम स्थापित करता है, या ब्लूप्रिंट लोड करता है।
---

<!--
# Configure WordPress Playground with a URL (Query API)

Use a URL to open WordPress Playground with a specific setup. Add query parameters to choose a WordPress or PHP version, install a plugin or theme, or load a Blueprint. Share that URL so someone else can start with the same configuration.

When you open [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant), Playground installs and activates the Pendant theme and logs you in as an administrator.

You can also embed Playground on your website using the same URL in an `<iframe>`.

```html
<iframe src="https://playground.wordpress.net/?theme=pendant"></iframe>
```
-->

# यूआरएल से WordPress Playground कॉन्फ़िगर करें (Query API)

किसी खास सेटअप के साथ WordPress Playground खोलने के लिए यूआरएल का उपयोग करें। वर्डप्रेस या PHP संस्करण चुनने, प्लगइन या थीम स्थापित करने, या ब्लूप्रिंट लोड करने के लिए क्वेरी पैरामीटर जोड़ें। वह यूआरएल शेयर करें, ताकि कोई और भी उसी कॉन्फ़िगरेशन के साथ शुरू कर सके।

जब आप [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant) खोलते हैं, तो Playground Pendant थीम स्थापित और सक्रिय करता है और आपको प्रशासक के रूप में लॉग इन करता है।

आप उसी यूआरएल को `<iframe>` में इस्तेमाल करके Playground को अपनी वेबसाइट पर एम्बेड भी कर सकते हैं।

```html
<iframe src="https://playground.wordpress.net/?theme=pendant"></iframe>
```

<!--
## Available options

| Option             | Default Value         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------ | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `php`              | `8.5`                 | Loads the specified PHP version. Accepts `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest`, or `next`. Use `next` to preview the next PHP version from the php-src development branch; it is currently supported by the web runtime only.                                                                                                                                                                                                                           |
| `php-extension`    |                       | Loads a custom PHP.wasm extension manifest before PHP starts. Accepts absolute, root-relative, or page-relative HTTP(S) URLs. Can be used multiple times.                                                                                                                                                                                                                                                                                                                   |
| `wp`               | `latest`              | Loads the specified WordPress version. Accepts the last three major WordPress versions. As of June 1, 2024, that's `6.3`, `6.4`, or `6.5`. You can also use the generic values `latest`, `nightly`, or `beta`.                                                                                                                                                                                                                                                              |
| `blueprint-url`    |                       | The URL of the Blueprint that will be used to configure this Playground instance.                                                                                                                                                                                                                                                                                                                                                                                           |
| `networking`       | `yes`                 | Enables or disables the networking support for Playground. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                           |
| `plugin`           |                       | Installs the specified plugin. Use the plugin name from the WordPress Plugins Directory URL. For example, if the URL is `https://wordpress.org/plugins/wp-lazy-loading/`, the plugin name would be `wp-lazy-loading`. You can pre-install multiple plugins by saying `plugin=coblocks&plugin=wp-lazy-loading&…`. Installing a plugin automatically logs the user in as an admin. More than one plugin could be installed, just repeating the `plugin` attribute on the URL. |
| `theme`            |                       | Installs the specified theme. Use the theme name from the WordPress Themes Directory URL. For example, if the URL is `https://wordpress.org/themes/disco/`, the theme name would be `disco`. Installing a theme automatically logs the user in as an admin. Multiples themes could be installed just repeating the `theme` attribute on the URL.                                                                                                                            |
| `url`              | `/wp-admin/`          | Load the specified initial WordPress page in this Playground instance.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `mode`             | `browser-full-screen` | Determines how the WordPress instance is displayed. Either wrapped in a browser UI or full width as a seamless experience. Accepts `browser-full-screen`, or `seamless`.                                                                                                                                                                                                                                                                                                    |
| `lazy`             |                       | Defer loading the Playground assets until someone clicks on the "Run" button. Does not accept any values. If `lazy` is added as a URL parameter, loading will be deferred.                                                                                                                                                                                                                                                                                                  |
| `login`            | `yes`                 | Log the user in as an admin. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `multisite`        | `no`                  | Enables the WordPress multisite mode. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `import-site`      |                       | Imports site files and database from a ZIP file specified by a URL.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `import-wxr`       |                       | Imports site content from a WXR file specified by a URL. It uses the WordPress Importer plugin, so the default admin user must be logged in.                                                                                                                                                                                                                                                                                                                                |
| `site-slug`        |                       | Selects which site to load from browser storage. If the specified site does not exist, Playground creates a new browser-saved site with the specified slug unless temporary storage is requested.                                                                                                                                                                                                                                                                           |
| `storage`          |                       | Controls the storage lifecycle. Use `storage=temp` to create a genuinely temporary Playground that is discarded when the page is refreshed or closed. Without it, Playground may autosave the new Playground when browser storage and saving are available.                                                                                                                                                                                                                 |
| `language`         | `en_US`               | Sets the locale for the WordPress instance and the Playground website interface. Use a WordPress locale such as `de_DE` or choose `browser`. See [Language](#language).                                                                                                                                                                                                                                                                                                     |
| `core-pr`          |                       | Installs a specific https://github.com/WordPress/wordpress-develop core PR. Accepts the PR number. For example, `core-pr=6883`.                                                                                                                                                                                                                                                                                                                                             |
| `gutenberg-pr`     |                       | Installs a specific https://github.com/WordPress/gutenberg PR. Accepts the PR number. For example, `gutenberg-pr=65337`.                                                                                                                                                                                                                                                                                                                                                    |
| `gutenberg-branch` |                       | Installs a specific branch from https://github.com/WordPress/gutenberg. Accepts the branch name. For example, `gutenberg-branch=trunk`.                                                                                                                                                                                                                                                                                                                                     |
| `page-title`       |                       | Customizes the browser tab title. Useful for identifying different Playground instances when working with multiple tabs. The parameter is preserved when navigating between sites.                                                                                                                                                                                                                                                                                          |
| `can-save`         |                       | Controls whether the Playground shell offers automatic browser saving. Use `can-save=no` to start a temporary Playground and hide the Dock save status/persistence prompt.                                                                                                                                                                                                                                                                                                  |
| `mcp-port`         | `7999`                | Sets the WebSocket port used by the MCP bridge to communicate with the MCP server. For example, `mcp-port=8080`.                                                                                                                                                                                                                                                                                                                                                            |
| `overlay`          |                       | Opens a Playground tool on page load. Supports `new` for the Dock's **New** pane. For example, `?overlay=new`. `blueprints` is kept as a compatibility alias that opens the same **New** pane, so `?overlay=blueprints` still works. The parameter is removed from the URL when the pane is closed.                                                                                                                                                                         |
| `filebrowser`      |                       | Opens the Dock’s **Files** pane. Accepts an optional file path relative to the WordPress document root, and an optional `:<line>` suffix to place the editor cursor on a 1-based line. Ignored inside embedded iframes and when `mode=seamless`.                                                                                                                                                                                                                            |
| `dock`             |                       | Sets the initial Dock state. Accepts `minimized`, `collapsed`, `expanded`, `full-width`, or `full-width-collapsed`. Overrides the saved width preference for this visit. Ignored in seamless mode. Minimized and collapsed states are ignored on small screens. Opening a pane restores the Dock as needed.                                                                                                                                                                 |

For example, the following code embeds a Playground with a preinstalled Gutenberg plugin and opens the post editor:

```html
<iframe src="https://playground.wordpress.net/?plugin=gutenberg&url=/wp-admin/post-new.php&mode=seamless"> </iframe>
```

To open the Dock’s **Files** pane, use:

```text
https://playground.wordpress.net/?filebrowser
```

To open the Dock’s **Files** pane with a specific file, use a path relative to the WordPress document root:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php
```

To place the cursor on a specific 1-based line number, append `:<line>` to the path:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php:20
```
-->

## उपलब्ध विकल्प {#available-options}

| विकल्प             | डिफ़ॉल्ट मान          | विवरण                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------ | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `php`              | `8.5`                 | दिया गया PHP संस्करण लोड करता है। `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest` या `next` स्वीकार करता है। `next` से php-src की डेवलपमेंट ब्रांच वाले अगले PHP संस्करण का प्रीव्यू देखें। फ़िलहाल यह सिर्फ़ वेब रनटाइम में उपलब्ध है।                                                                                                                                               |
| `php-extension`    |                       | PHP शुरू होने से पहले कस्टम PHP.wasm एक्सटेंशन मैनिफ़ेस्ट लोड करता है। ऐब्सलूट, रूट से रिलेटिव या पृष्ठ से रिलेटिव HTTP(S) यूआरएल स्वीकार करता है। इसे कई बार इस्तेमाल कर सकते हैं।                                                                                                                                                                                                             |
| `wp`               | `latest`              | दिया गया वर्डप्रेस संस्करण लोड करता है। पिछले तीन प्रमुख वर्डप्रेस संस्करण स्वीकार करता है। 1 जून 2024 को ये `6.3`, `6.4` और `6.5` थे। आप `latest`, `nightly` या `beta` भी इस्तेमाल कर सकते हैं।                                                                                                                                                                                                |
| `blueprint-url`    |                       | इस Playground इंस्टेंस को कॉन्फ़िगर करने वाले ब्लूप्रिंट का यूआरएल।                                                                                                                                                                                                                                                                                                                             |
| `networking`       | `yes`                 | Playground में नेटवर्किंग चालू या बंद करता है। `yes` या `no` स्वीकार करता है।                                                                                                                                                                                                                                                                                                                   |
| `plugin`           |                       | दिया गया प्लगइन स्थापित करता है। वर्डप्रेस प्लगइन डायरेक्टरी के यूआरएल से प्लगइन का नाम लें। उदाहरण के लिए, `https://wordpress.org/plugins/wp-lazy-loading/` के लिए नाम `wp-lazy-loading` है। कई प्लगइन पहले से स्थापित करने के लिए `plugin` पैरामीटर दोहराएँ, जैसे `plugin=coblocks&plugin=wp-lazy-loading&…`। प्लगइन स्थापित होने पर उपयोगकर्ता अपने आप प्रशासक के रूप में लॉग इन हो जाता है। |
| `theme`            |                       | दी गई थीम स्थापित करता है। वर्डप्रेस थीम डायरेक्टरी के यूआरएल से थीम का नाम लें। उदाहरण के लिए, `https://wordpress.org/themes/disco/` के लिए नाम `disco` है। थीम स्थापित होने पर उपयोगकर्ता अपने आप प्रशासक के रूप में लॉग इन हो जाता है। कई थीम स्थापित करने के लिए यूआरएल में `theme` पैरामीटर दोहराएँ।                                                                                       |
| `url`              | `/wp-admin/`          | Playground के इस इंस्टेंस में दिया गया शुरुआती वर्डप्रेस पृष्ठ खोलता है।                                                                                                                                                                                                                                                                                                                        |
| `mode`             | `browser-full-screen` | तय करता है कि वर्डप्रेस इंस्टेंस ब्राउज़र इंटरफ़ेस में दिखेगा या पूरी चौड़ाई वाले सीमलेस मोड में। `browser-full-screen` या `seamless` स्वीकार करता है।                                                                                                                                                                                                                                          |
| `lazy`             |                       | उपयोगकर्ता के **Run** पर क्लिक करने तक Playground की फ़ाइलों का लोड होना टालता है। इसे सक्रिय करने के लिए यूआरएल में `lazy` को बिना किसी मान के जोड़ें।                                                                                                                                                                                                                                         |
| `login`            | `yes`                 | उपयोगकर्ता को प्रशासक के रूप में लॉग इन करता है। `yes` या `no` स्वीकार करता है।                                                                                                                                                                                                                                                                                                                 |
| `multisite`        | `no`                  | वर्डप्रेस मल्टीसाइट मोड चालू करता है। `yes` या `no` स्वीकार करता है।                                                                                                                                                                                                                                                                                                                            |
| `import-site`      |                       | दिए गए यूआरएल की ZIP फ़ाइल से साइट की फ़ाइलें और डेटाबेस इंपोर्ट करता है।                                                                                                                                                                                                                                                                                                                       |
| `import-wxr`       |                       | दिए गए यूआरएल की WXR फ़ाइल से साइट की सामग्री इंपोर्ट करता है। यह WordPress Importer प्लगइन का उपयोग करता है, इसलिए डिफ़ॉल्ट प्रशासक उपयोगकर्ता का लॉग इन होना ज़रूरी है।                                                                                                                                                                                                                       |
| `site-slug`        |                       | तय करता है कि ब्राउज़र स्टोरेज से कौन-सी साइट लोड होगी। दी गई साइट मौजूद न होने पर Playground उसी स्लग से ब्राउज़र में सेव की गई नई साइट बनाता है, बशर्ते अस्थायी स्टोरेज न चुना गया हो।                                                                                                                                                                                                        |
| `storage`          |                       | तय करता है कि Playground कैसे सहेजा जाए। पूरी तरह अस्थायी Playground बनाने के लिए `storage=temp` का उपयोग करें। पृष्ठ रीफ़्रेश करने या बंद करने पर वह हट जाता है। इस पैरामीटर के बिना, ब्राउज़र स्टोरेज और सेव करने की सुविधा उपलब्ध होने पर Playground नई साइट को अपने आप सेव कर सकता है।                                                                                                      |
| `language`         | `en_US`               | वर्डप्रेस इंस्टेंस और Playground वेबसाइट के इंटरफ़ेस का लोकेल सेट करता है। `de_DE` जैसा वर्डप्रेस लोकेल या `browser` का उपयोग करें। [भाषा](#language) देखें।                                                                                                                                                                                                                                    |
| `core-pr`          |                       | https://github.com/WordPress/wordpress-develop से वर्डप्रेस कोर की कोई खास पुल रिक्वेस्ट (PR) स्थापित करता है। PR का नंबर दें, जैसे `core-pr=6883`।                                                                                                                                                                                                                                             |
| `gutenberg-pr`     |                       | https://github.com/WordPress/gutenberg से Gutenberg की कोई खास पुल रिक्वेस्ट (PR) स्थापित करता है। PR का नंबर दें, जैसे `gutenberg-pr=65337`।                                                                                                                                                                                                                                                   |
| `gutenberg-branch` |                       | https://github.com/WordPress/gutenberg से Gutenberg की कोई खास ब्रांच स्थापित करता है। ब्रांच का नाम दें, जैसे `gutenberg-branch=trunk`।                                                                                                                                                                                                                                                        |
| `page-title`       |                       | ब्राउज़र टैब का शीर्षक कस्टमाइज़ करता है। कई टैब में अलग-अलग Playground इंस्टेंस पहचानने में मदद करता है। साइट बदलने पर भी यह पैरामीटर बना रहता है।                                                                                                                                                                                                                                             |
| `can-save`         |                       | तय करता है कि Playground इंटरफ़ेस ब्राउज़र में अपने आप सेव करने की सुविधा दे या नहीं। अस्थायी Playground शुरू करने और Dock में सेव स्टेटस तथा स्थायी रूप से सहेजने का संदेश छिपाने के लिए `can-save=no` का उपयोग करें।                                                                                                                                                                          |
| `mcp-port`         | `7999`                | MCP ब्रिज और MCP सर्वर के बीच संचार के लिए WebSocket पोर्ट सेट करता है। उदाहरण के लिए, `mcp-port=8080`।                                                                                                                                                                                                                                                                                         |
| `overlay`          |                       | पृष्ठ लोड होने पर Playground का कोई टूल खोलता है। Dock का **New** पैन खोलने के लिए `new` दें, जैसे `?overlay=new`। पुराना `blueprints` एलियस भी वही **New** पैन खोलता है, इसलिए `?overlay=blueprints` अब भी काम करता है। पैन बंद करने पर यह पैरामीटर यूआरएल से हट जाता है।                                                                                                                      |
| `filebrowser`      |                       | Dock का **Files** पैन खोलता है। आप वर्डप्रेस के दस्तावेज़ रूट से फ़ाइल का रिलेटिव पाथ दे सकते हैं और संपादक का कर्सर किसी खास पंक्ति पर रखने के लिए `:<line>` जोड़ सकते हैं। पंक्ति की गिनती 1 से शुरू होती है। एम्बेड किए गए iframe के अंदर और `mode=seamless` में इस पैरामीटर को अनदेखा किया जाता है।                                                                                         |
| `dock`             |                       | Dock की शुरुआती अवस्था सेट करता है। `minimized`, `collapsed`, `expanded`, `full-width` या `full-width-collapsed` स्वीकार करता है। इस विज़िट में यह पैरामीटर चौड़ाई की सेव की गई पसंद की जगह लेता है। `seamless` मोड में इसे अनदेखा किया जाता है। छोटी स्क्रीन पर `minimized` और `collapsed` लागू नहीं होते। कोई पैन खोलने पर ज़रूरत के मुताबिक Dock फिर से खुल जाता है।                         |

यह उदाहरण पहले से स्थापित किए गए Gutenberg प्लगइन के साथ Playground एम्बेड करता है और पोस्ट संपादक खोलता है।

```html
<iframe src="https://playground.wordpress.net/?plugin=gutenberg&url=/wp-admin/post-new.php&mode=seamless"> </iframe>
```

Dock का **Files** पैन खोलने के लिए इस यूआरएल का उपयोग करें।

```text
https://playground.wordpress.net/?filebrowser
```

किसी खास फ़ाइल के साथ **Files** पैन खोलने के लिए वर्डप्रेस के दस्तावेज़ रूट से फ़ाइल का रिलेटिव पाथ दें।

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php
```

संपादक का कर्सर किसी खास पंक्ति पर रखने के लिए पाथ के आखिर में `:<line>` जोड़ें। पंक्ति की गिनती 1 से शुरू होती है।

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php:20
```

<!--
## Language

The `language` parameter sets the locale for both the Playground website interface and the WordPress instance.
The website uses translation catalogs bundled at build time, even with `networking=no`.
If the requested catalog is unavailable, the interface falls back to US English (`en_US`).

You can also use a language code such as `es`, `hi`, or `ru`. WordPress first looks for an exact match, then for a regional translation. Use a full locale such as `es_MX` to select a specific region.
If the code is unknown or the core translation cannot be downloaded, a new site starts in US English and an existing site keeps its current language.

When `language` sets the locale for a fresh WordPress site, Playground downloads the WordPress core translations in the browser before installation, even with `networking=no`.
Translation downloads that WordPress makes through PHP after installation need `networking=yes`. For example, WordPress uses PHP to install a language from **Settings → General → Site Language**.

With `language=browser`, the Playground website checks `navigator.languages` in preference order against its bundled catalogs.
For each preference, it tries an exact locale match before looking for a catalog for the same language.
WordPress resolves the browser's preferences independently against its own available translations.
Both use US English if no translation matches.

[Open Playground in your browser's language](https://playground.wordpress.net/?language=browser).
-->

## भाषा {#language}

`language` पैरामीटर Playground वेबसाइट के इंटरफ़ेस और वर्डप्रेस इंस्टेंस, दोनों का लोकेल सेट करता है।
वेबसाइट बिल्ड के समय शामिल किए गए अनुवाद कैटलॉग का उपयोग करती है। ये `networking=no` के साथ भी काम करते हैं।
माँगी गई भाषा का कैटलॉग उपलब्ध न होने पर इंटरफ़ेस अमेरिकी अंग्रेज़ी (`en_US`) में दिखता है।

आप `es`, `hi` या `ru` जैसा भाषा कोड भी इस्तेमाल कर सकते हैं। वर्डप्रेस पहले बिल्कुल मेल खाने वाला अनुवाद ढूँढता है, फिर किसी क्षेत्रीय अनुवाद को। किसी खास क्षेत्र को चुनने के लिए `es_MX` जैसा पूरा लोकेल इस्तेमाल करें।
अगर कोड पहचाना नहीं जाता या कोर अनुवाद डाउनलोड नहीं हो पाता, तो नई साइट अमेरिकी अंग्रेज़ी में शुरू होती है और मौजूदा साइट अपनी मौजूदा भाषा में रहती है।

जब `language` किसी नई वर्डप्रेस साइट का लोकेल सेट करता है, तो Playground स्थापना से पहले ब्राउज़र के ज़रिए वर्डप्रेस कोर के अनुवाद डाउनलोड करता है। यह डाउनलोड `networking=no` के साथ भी काम करता है।
स्थापना के बाद वर्डप्रेस को PHP के ज़रिए अनुवाद डाउनलोड करने के लिए `networking=yes` चाहिए। उदाहरण के लिए, वर्डप्रेस **सेटिंग्स → सामान्य → साइट की भाषा** से नई भाषा स्थापित करने के लिए PHP का उपयोग करता है।

`language=browser` के साथ Playground वेबसाइट `navigator.languages` में दी गई भाषाओं को प्राथमिकता के क्रम में अपने कैटलॉग से मिलाती है।
हर पसंद के लिए वेबसाइट पहले उसी लोकेल का कैटलॉग ढूँढती है, फिर उसी भाषा का कोई दूसरा कैटलॉग ढूँढती है।
वर्डप्रेस ब्राउज़र की पसंद को अपने उपलब्ध अनुवादों से अलग से मिलाता है।
कोई अनुवाद न मिलने पर दोनों अमेरिकी अंग्रेज़ी का उपयोग करते हैं।

[ब्राउज़र की भाषा में Playground खोलें](https://playground.wordpress.net/?language=browser)।

<!--
## Loading PHP.wasm extensions

Use `php-extension` to load an external PHP.wasm extension manifest before PHP
starts. This is useful for demos that need native extension performance, such
as the SQLite Database Integration plugin's `wp_mysql_parser` extension. You do
not need custom JavaScript for this — the Query API turns each parameter into a
runtime extension request before Playground boots.

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

A PHP extension is native code that runs inside the PHP runtime, so Playground
asks the visitor for permission before it downloads the manifest. If the visitor
declines, Playground starts without the extension. A Playground embedded in an
iframe does not ask and does not load the extension; embedders can pass
`extensions` to `startPlaygroundWeb()` instead.

Playground loads the extensions published by the
[SQLite Database Integration](https://wordpress.github.io/sqlite-database-integration/native-extension/)
and [PHP Toolkit](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension)
projects without asking, including inside an iframe.

Use `/latest/manifest.json` for a quick demo. Use a pinned manifest from the
extension release page when you need a stable URL for tests or documentation.

You can repeat `php-extension` to load multiple manifests:

```text
https://playground.wordpress.net/?php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

The parameter accepts absolute, root-relative, and page-relative manifest URLs:

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

Relative values are resolved against the current Playground page URL. The
manifest URL must use HTTP(S) once resolved. `file:` URLs are rejected in the
browser. For local CLI workflows, use
the [`--php-extension` flag](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions)
instead.

<div class="callout callout-info">

**CORS policy**

When Playground imports a file from another origin, such as a site ZIP, PHP
extension manifest, or `.so` artifact, the server must send an
`Access-Control-Allow-Origin` header that allows the Playground origin. See
[Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers).

</div>
-->

## PHP.wasm एक्सटेंशन लोड करें {#loading-phpwasm-extensions}

PHP शुरू होने से पहले कोई बाहरी PHP.wasm एक्सटेंशन मैनिफ़ेस्ट लोड करने के लिए `php-extension` का उपयोग करें। यह उन डेमो के लिए उपयोगी है जिनके लिए नेटिव एक्सटेंशन की परफ़ॉर्मेंस चाहिए, जैसे SQLite Database Integration प्लगइन का `wp_mysql_parser` एक्सटेंशन। Query API Playground शुरू होने से पहले हर पैरामीटर को एक्सटेंशन लोड करने के अनुरोध में बदल देती है। इसके लिए अलग से JavaScript लिखने की ज़रूरत नहीं है।

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

PHP एक्सटेंशन नेटिव कोड होता है, जो PHP रनटाइम के अंदर चलता है, इसलिए Playground मैनिफ़ेस्ट डाउनलोड करने से पहले विज़िटर से अनुमति माँगता है। अगर विज़िटर मना कर देता है, तो Playground एक्सटेंशन के बिना शुरू होता है। किसी iframe में एम्बेड किया गया Playground अनुमति नहीं माँगता और एक्सटेंशन लोड नहीं करता। एम्बेड करने वाले इसकी जगह `startPlaygroundWeb()` को `extensions` दे सकते हैं।

Playground, [SQLite Database Integration](https://wordpress.github.io/sqlite-database-integration/native-extension/) और [PHP Toolkit](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension) प्रोजेक्ट के प्रकाशित एक्सटेंशन बिना पूछे लोड करता है, iframe के अंदर भी।

जल्दी डेमो चलाने के लिए `/latest/manifest.json` का उपयोग करें। परीक्षण या दस्तावेज़ीकरण के लिए स्थिर यूआरएल चाहिए, तो एक्सटेंशन के रिलीज़ पृष्ठ से किसी निश्चित संस्करण का मैनिफ़ेस्ट चुनें।

कई मैनिफ़ेस्ट लोड करने के लिए `php-extension` पैरामीटर दोहराएँ।

```text
https://playground.wordpress.net/?php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

यह पैरामीटर ऐब्सलूट यूआरएल, रूट से रिलेटिव यूआरएल या पृष्ठ से रिलेटिव यूआरएल स्वीकार करता है।

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

Playground मौजूदा पृष्ठ के यूआरएल के आधार पर रिलेटिव यूआरएल का पूरा पता तय करता है। इससे मिला मैनिफ़ेस्ट यूआरएल HTTP(S) का होना चाहिए। ब्राउज़र में `file:` यूआरएल स्वीकार नहीं किए जाते। लोकल CLI में [`--php-extension` फ़्लैग](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions) का उपयोग करें।

<div class="callout callout-info">

**CORS नीति**

जब Playground किसी दूसरे ओरिजिन से कोई फ़ाइल इंपोर्ट करता है, जैसे साइट की ZIP, PHP एक्सटेंशन मैनिफ़ेस्ट या `.so` फ़ाइल, तो सर्वर को `Access-Control-Allow-Origin` हेडर भेजना चाहिए जो Playground के ओरिजिन को अनुमति देता हो। [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers) देखें।

</div>

<!--
## GitHub Export Options

The following additional query parameters may be used to pre-configure the GitHub export form:

- `gh-ensure-auth`: If set to `yes`, Playground will display a modal to ensure the
  user is authenticated with GitHub before proceeding.
- `ghexport-repo-url`: The URL of the GitHub repository to export to.
- `ghexport-pr-action`: The action to take when exporting (create or update).
- `ghexport-playground-root`: The root directory in the Playground to export from.
- `ghexport-repo-root`: The root directory in the repository to export to.
- `ghexport-content-type`: The content type of the export (plugin, theme, wp-content, custom-paths).
- `ghexport-plugin`: Plugin path. When the content type is `plugin`, pre-select the plugin to export.
- `ghexport-theme`: Theme directory name. When the content type is `theme`, pre-select the theme to export.
- `ghexport-path`: A path relative to `ghexport-playground-root`. Can be provided multiple times. When the
  content type is `custom-paths`, it pre-populates the list of paths to export.
- `ghexport-commit-message`: The commit message to use when exporting.
- `ghexport-allow-include-zip`: Whether to offer an option to include a zip file in the GitHub
  export (yes, no). Optional. Defaults to `yes`.
-->

## GitHub एक्सपोर्ट के विकल्प {#github-export-options}

इन अतिरिक्त क्वेरी पैरामीटर से GitHub एक्सपोर्ट फ़ॉर्म को पहले से कॉन्फ़िगर कर सकते हैं।

- `gh-ensure-auth` का मान `yes` होने पर Playground आगे बढ़ने से पहले एक डायलॉग दिखाता है, ताकि उपयोगकर्ता का GitHub में लॉग इन होना पक्का हो सके।
- `ghexport-repo-url` उस GitHub रिपॉज़िटरी का यूआरएल है जिसमें एक्सपोर्ट करना है।
- `ghexport-pr-action` तय करता है कि एक्सपोर्ट करते समय पुल रिक्वेस्ट बनाएँ या अपडेट करें।
- `ghexport-playground-root` Playground की वह रूट डायरेक्टरी है जिससे एक्सपोर्ट करना है।
- `ghexport-repo-root` रिपॉज़िटरी की वह रूट डायरेक्टरी है जिसमें एक्सपोर्ट करना है।
- `ghexport-content-type` एक्सपोर्ट की जाने वाली सामग्री का प्रकार है (`plugin`, `theme`, `wp-content` या `custom-paths`)।
- `ghexport-plugin` प्लगइन का पाथ है। सामग्री का प्रकार `plugin` होने पर इससे एक्सपोर्ट के लिए प्लगइन पहले से चुना जाता है।
- `ghexport-theme` थीम की डायरेक्टरी का नाम है। सामग्री का प्रकार `theme` होने पर इससे एक्सपोर्ट के लिए थीम पहले से चुनी जाती है।
- `ghexport-path`, `ghexport-playground-root` से रिलेटिव पाथ है। सामग्री का प्रकार `custom-paths` होने पर Playground इससे एक्सपोर्ट फ़ॉर्म में पाथ की सूची भरता है। कई पाथ देने के लिए यह पैरामीटर दोहराएँ।
- `ghexport-commit-message` एक्सपोर्ट के लिए कमिट मैसेज है।
- `ghexport-allow-include-zip` तय करता है कि एक्सपोर्ट में ZIP शामिल करने का विकल्प दिखे या नहीं (`yes` या `no`)। यह वैकल्पिक है। डिफ़ॉल्ट मान `yes` है।

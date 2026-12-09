---
sidebar_position: 5
slug: /developers/apis/query-api
description: ह्या पृष्ठावर वर्डप्रेस प्लेग्राउंडच्या Query API चे तपशील आहेत, ज्याच्या मदतीने URL क्वेरी पॅरामीटर्सद्वारे वर्डप्रेस इन्स्टन्स कॉनफिगर करता येतो.
---

# Query API

<!--
# Query API
-->

ब्राउझरमधील प्लेग्राउंड कॉनफिगर करण्यासाठी वर्डप्रेस प्लेग्राउंड एक सोपे API उपलब्ध करून देते.

<!--
WordPress Playground exposes a simple API that you can use to configure the Playground in the browser.
-->

हे प्लेग्राउंड URL ला कॉनफिगरेशन पर्याय क्वेरी पॅरामीटर्स म्हणून देऊन काम करते. उदाहरणार्थ, pendant थिम इन्स्टॉल करण्यासाठी आपण खालील URL वापराल:

<!--
It works by passing configuration options as query parameters to the Playground URL. For example, to install the pendant theme, you would use the following URL:
-->

```text
https://playground.wordpress.net/?theme=pendant
```

आपण हे वापरून पाहू शकता. प्लेग्राउंड आपोआप थिम इन्स्टॉल करेल आणि आपल्याला प्रशासक म्हणून लॉग ईन करेल. ही URL आपण `<iframe>` टॅग वापरून आपल्या वेबसाईटमध्येही एम्बेड करू शकता:

<!--
You can go ahead and try it out. The Playground will automatically install the theme and log you in as an admin. You may even embed this URL in your website using an `<iframe>` tag:
-->

```html
<iframe src="https://playground.wordpress.net/?theme=pendant"></iframe>
```

## उपलब्ध पर्याय {#available-options}

<!--
## Available options
-->

| पर्याय             | डीफाॅल्ट मूल्य        | वर्णन                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------ | --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `php`              | `8.5`                 | दिलेली PHP आवृत्ती लोड करते. `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest` किंवा `next` स्वीकारते. php-src डेव्हलपमेंट ब्रँचमधील पुढील PHP आवृत्तीचा प्रिव्ह्यू पाहण्यासाठी `next` वापरा; सध्या त्याला फक्त वेब रनटाइममध्ये सपोर्ट आहे.                                                                                                                                                                                                                          |
| `php-extension`    |                       | PHP सुरू होण्यापूर्वी कस्टम PHP.wasm एक्स्टेंशन मॅनिफेस्ट लोड करते. absolute, root-relative किंवा page-relative HTTP(S) URLs स्वीकारते. अनेक वेळा वापरता येते.                                                                                                                                                                                                                                                                                                               |
| `wp`               | `latest`              | दिलेली वर्डप्रेस आवृत्ती लोड करते. वर्डप्रेसच्या शेवटच्या तीन मुख्य आवृत्त्या स्वीकारते. 1 जून 2024 रोजी त्या `6.3`, `6.4` किंवा `6.5` होत्या. आपण `latest`, `nightly` किंवा `beta` ही सामान्य मूल्येही वापरू शकता.                                                                                                                                                                                                                                                          |
| `blueprint-url`    |                       | ह्या प्लेग्राउंड इन्स्टन्सच्या कॉनफिगरेशनसाठी वापरल्या जाणाऱ्या ब्लूप्रिंटची URL.                                                                                                                                                                                                                                                                                                                                                                                            |
| `networking`       | `yes`                 | प्लेग्राउंडसाठी नेटवर्किंग सपोर्ट सक्षम किंवा बंद करते. `yes` किंवा `no` स्वीकारते.                                                                                                                                                                                                                                                                                                                                                                                          |
| `plugin`           |                       | दिलेला प्लगईन इन्स्टॉल करते. वर्डप्रेस प्लगईन्स डिरेक्टरीच्या URL मधील प्लगईनचे नाव वापरा. उदाहरणार्थ, URL `https://wordpress.org/plugins/wp-lazy-loading/` असल्यास, प्लगईनचे नाव `wp-lazy-loading` असेल. `plugin=coblocks&plugin=wp-lazy-loading&…` असे लिहून आपण अनेक प्लगईन्स आधीच इन्स्टॉल करू शकता. प्लगईन इन्स्टॉल केल्यावर वापरकर्ता आपोआप प्रशासक म्हणून लॉग ईन होतो. URL मध्ये `plugin` ॲट्रिब्यूट पुन्हा पुन्हा देऊन एकापेक्षा जास्त प्लगईन्स इन्स्टॉल करता येतात. |
| `theme`            |                       | दिलेली थिम इन्स्टॉल करते. वर्डप्रेस थिम्स डिरेक्टरीच्या URL मधील थिमचे नाव वापरा. उदाहरणार्थ, URL `https://wordpress.org/themes/disco/` असल्यास, थिमचे नाव `disco` असेल. थिम इन्स्टॉल केल्यावर वापरकर्ता आपोआप प्रशासक म्हणून लॉग ईन होतो. URL मध्ये `theme` ॲट्रिब्यूट पुन्हा पुन्हा देऊन अनेक थिम्स इन्स्टॉल करता येतात.                                                                                                                                                   |
| `url`              | `/wp-admin/`          | ह्या प्लेग्राउंड इन्स्टन्समध्ये दिलेले सुरुवातीचे वर्डप्रेस पृष्ठ लोड करते.                                                                                                                                                                                                                                                                                                                                                                                                  |
| `mode`             | `browser-full-screen` | वर्डप्रेस इन्स्टन्स कसा दाखवला जाईल हे ठरवते: ब्राउझर UI मध्ये गुंडाळलेला, किंवा अखंड अनुभवासाठी पूर्ण रुंदीत. `browser-full-screen` किंवा `seamless` स्वीकारते.                                                                                                                                                                                                                                                                                                             |
| `lazy`             |                       | कोणी "Run" बटणावर क्लिक करेपर्यंत प्लेग्राउंडचे ॲसेट्स लोड करणे पुढे ढकलते. कोणतेही मूल्य स्वीकारत नाही. URL पॅरामीटर म्हणून `lazy` जोडल्यास लोडिंग पुढे ढकलले जाईल.                                                                                                                                                                                                                                                                                                         |
| `login`            | `yes`                 | वापरकर्त्याला प्रशासक म्हणून लॉग ईन करते. `yes` किंवा `no` स्वीकारते.                                                                                                                                                                                                                                                                                                                                                                                                        |
| `multisite`        | `no`                  | वर्डप्रेस मल्टिसाईट मोड सक्षम करते. `yes` किंवा `no` स्वीकारते.                                                                                                                                                                                                                                                                                                                                                                                                              |
| `import-site`      |                       | URL ने दिलेल्या ZIP फाईलमधून साईटच्या फाईल्स आणि डेटाबेस इम्पोर्ट करते.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `import-wxr`       |                       | URL ने दिलेल्या WXR फाईलमधून साईटचा मजकूर इम्पोर्ट करते. हे WordPress Importer प्लगईन वापरते, त्यामुळे डीफाॅल्ट प्रशासक वापरकर्ता लॉग ईन असणे आवश्यक आहे.                                                                                                                                                                                                                                                                                                                    |
| `site-slug`        |                       | ब्राउझर स्टोरेजमधून कोणती साईट लोड करायची ते निवडते. दिलेली साईट अस्तित्वात नसल्यास, तात्पुरत्या स्टोरेजची मागणी केलेली नसेल तर प्लेग्राउंड त्या slug सह ब्राउझरमध्ये जतन होणारी नवी साईट तयार करते.                                                                                                                                                                                                                                                                         |
| `storage`          |                       | स्टोरेज लाइफसायकल नियंत्रित करते. पृष्ठ रिफ्रेश केल्यावर किंवा बंद केल्यावर नष्ट होणारे खरोखर तात्पुरते प्लेग्राउंड तयार करण्यासाठी `storage=temp` वापरा. हे नसल्यास, ब्राउझर स्टोरेज आणि सेव्हिंग उपलब्ध असताना प्लेग्राउंड नवे प्लेग्राउंड ऑटोसेव्ह करू शकते.                                                                                                                                                                                                              |
| `language`         | `en_US`               | वर्डप्रेस इन्स्टन्स आणि प्लेग्राउंड वेबसाईट इंटरफेससाठी लोकेल सेट करते. `de_DE` सारखे वर्डप्रेस लोकेल वापरा किंवा `browser` निवडा. [भाषा](#language) पाहा.                                                                                                                                                                                                                                                                                                                   |
| `core-pr`          |                       | https://github.com/WordPress/wordpress-develop मधील विशिष्ट कोअर PR इन्स्टॉल करते. PR क्रमांक स्वीकारते. उदाहरणार्थ, `core-pr=6883`.                                                                                                                                                                                                                                                                                                                                         |
| `gutenberg-pr`     |                       | https://github.com/WordPress/gutenberg मधील विशिष्ट PR इन्स्टॉल करते. PR क्रमांक स्वीकारते. उदाहरणार्थ, `gutenberg-pr=65337`.                                                                                                                                                                                                                                                                                                                                                |
| `gutenberg-branch` |                       | https://github.com/WordPress/gutenberg मधील विशिष्ट ब्रँच इन्स्टॉल करते. ब्रँचचे नाव स्वीकारते. उदाहरणार्थ, `gutenberg-branch=trunk`.                                                                                                                                                                                                                                                                                                                                        |
| `page-title`       |                       | ब्राउझर टॅबचे शीर्षक बदलते. अनेक टॅब्समध्ये काम करताना वेगवेगळे प्लेग्राउंड इन्स्टन्सेस ओळखण्यासाठी उपयुक्त. साईट्समध्ये नेव्हिगेट करताना हा पॅरामीटर कायम राहतो.                                                                                                                                                                                                                                                                                                            |
| `can-save`         |                       | प्लेग्राउंड शेल आपोआप ब्राउझर सेव्हिंगचा पर्याय देते की नाही हे नियंत्रित करते. तात्पुरते प्लेग्राउंड सुरू करण्यासाठी आणि डॉकमधील सेव्ह स्टेटस/पर्सिस्टन्स प्रॉम्प्ट लपवण्यासाठी `can-save=no` वापरा.                                                                                                                                                                                                                                                                        |
| `mcp-port`         | `7999`                | MCP ब्रिज MCP सर्व्हरशी संवाद साधण्यासाठी वापरत असलेला WebSocket पोर्ट सेट करते. उदाहरणार्थ, `mcp-port=8080`.                                                                                                                                                                                                                                                                                                                                                                |
| `overlay`          |                       | पृष्ठ लोड होताना प्लेग्राउंडचे एक साधन उघडते. डॉकच्या **New** पेनसाठी `new` ला सपोर्ट करते. उदाहरणार्थ, `?overlay=new`. `blueprints` हे सुसंगततेसाठी उपनाव म्हणून ठेवले आहे आणि तेच **New** पेन उघडते, त्यामुळे `?overlay=blueprints` अजूनही काम करते. पेन बंद केल्यावर हा पॅरामीटर URL मधून काढला जातो.                                                                                                                                                                     |
| `filebrowser`      |                       | डॉकचे **Files** पेन उघडते. वर्डप्रेस डॉक्युमेंट रूटच्या सापेक्ष ऐच्छिक फाईल पाथ, आणि एडीटरचा कर्सर 1 पासून मोजलेल्या ओळीवर ठेवण्यासाठी ऐच्छिक `:<line>` प्रत्यय स्वीकारते. एम्बेड केलेल्या iframes मध्ये आणि `mode=seamless` असताना दुर्लक्षित केले जाते.                                                                                                                                                                                                                    |
| `dock`             |                       | डॉकची सुरुवातीची स्थिती सेट करते. `minimized`, `collapsed`, `expanded`, `full-width` किंवा `full-width-collapsed` स्वीकारते. ह्या भेटीसाठी जतन केलेल्या रुंदीच्या पसंतीवर प्राधान्य घेते. seamless मोडमध्ये दुर्लक्षित केले जाते. लहान स्क्रीन्सवर minimized आणि collapsed स्थिती दुर्लक्षित केल्या जातात. पेन उघडल्यावर गरजेनुसार डॉक पुन्हा दिसू लागतो.                                                                                                                    |

<!--
| Option             | Default Value         | Description |
| ------------------ | --------------------- | ----------- |
| `php`              | `8.5`                 | Loads the specified PHP version. Accepts `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest`, or `next`. Use `next` to preview the next PHP version from the php-src development branch; it is currently supported by the web runtime only. |
| `php-extension`    |                       | Loads a custom PHP.wasm extension manifest before PHP starts. Accepts absolute, root-relative, or page-relative HTTP(S) URLs. Can be used multiple times. |
| `wp`               | `latest`              | Loads the specified WordPress version. Accepts the last three major WordPress versions. As of June 1, 2024, that's `6.3`, `6.4`, or `6.5`. You can also use the generic values `latest`, `nightly`, or `beta`. |
| `blueprint-url`    |                       | The URL of the Blueprint that will be used to configure this Playground instance. |
| `networking`       | `yes`                 | Enables or disables the networking support for Playground. Accepts `yes` or `no`. |
| `plugin`           |                       | Installs the specified plugin. Use the plugin name from the WordPress Plugins Directory URL. For example, if the URL is `https://wordpress.org/plugins/wp-lazy-loading/`, the plugin name would be `wp-lazy-loading`. You can pre-install multiple plugins by saying `plugin=coblocks&plugin=wp-lazy-loading&…`. Installing a plugin automatically logs the user in as an admin. More than one plugin could be installed, just repeating the `plugin` attribute on the URL. |
| `theme`            |                       | Installs the specified theme. Use the theme name from the WordPress Themes Directory URL. For example, if the URL is `https://wordpress.org/themes/disco/`, the theme name would be `disco`. Installing a theme automatically logs the user in as an admin. Multiples themes could be installed just repeating the `theme` attribute on the URL. |
| `url`              | `/wp-admin/`          | Load the specified initial WordPress page in this Playground instance. |
| `mode`             | `browser-full-screen` | Determines how the WordPress instance is displayed. Either wrapped in a browser UI or full width as a seamless experience. Accepts `browser-full-screen`, or `seamless`. |
| `lazy`             |                       | Defer loading the Playground assets until someone clicks on the "Run" button. Does not accept any values. If `lazy` is added as a URL parameter, loading will be deferred. |
| `login`            | `yes`                 | Log the user in as an admin. Accepts `yes` or `no`. |
| `multisite`        | `no`                  | Enables the WordPress multisite mode. Accepts `yes` or `no`. |
| `import-site`      |                       | Imports site files and database from a ZIP file specified by a URL. |
| `import-wxr`       |                       | Imports site content from a WXR file specified by a URL. It uses the WordPress Importer plugin, so the default admin user must be logged in. |
| `site-slug`        |                       | Selects which site to load from browser storage. If the specified site does not exist, Playground creates a new browser-saved site with the specified slug unless temporary storage is requested. |
| `storage`          |                       | Controls the storage lifecycle. Use `storage=temp` to create a genuinely temporary Playground that is discarded when the page is refreshed or closed. Without it, Playground may autosave the new Playground when browser storage and saving are available. |
| `language`         | `en_US`               | Sets the locale for the WordPress instance and the Playground website interface. Use a WordPress locale such as `de_DE` or choose `browser`. See [Language](#language). |
| `core-pr`          |                       | Installs a specific https://github.com/WordPress/wordpress-develop core PR. Accepts the PR number. For example, `core-pr=6883`. |
| `gutenberg-pr`     |                       | Installs a specific https://github.com/WordPress/gutenberg PR. Accepts the PR number. For example, `gutenberg-pr=65337`. |
| `gutenberg-branch` |                       | Installs a specific branch from https://github.com/WordPress/gutenberg. Accepts the branch name. For example, `gutenberg-branch=trunk`. |
| `page-title`       |                       | Customizes the browser tab title. Useful for identifying different Playground instances when working with multiple tabs. The parameter is preserved when navigating between sites. |
| `can-save`         |                       | Controls whether the Playground shell offers automatic browser saving. Use `can-save=no` to start a temporary Playground and hide the Dock save status/persistence prompt. |
| `mcp-port`         | `7999`                | Sets the WebSocket port used by the MCP bridge to communicate with the MCP server. For example, `mcp-port=8080`. |
| `overlay`          |                       | Opens a Playground tool on page load. Supports `new` for the Dock's **New** pane. For example, `?overlay=new`. `blueprints` is kept as a compatibility alias that opens the same **New** pane, so `?overlay=blueprints` still works. The parameter is removed from the URL when the pane is closed. |
| `filebrowser`      |                       | Opens the Dock’s **Files** pane. Accepts an optional file path relative to the WordPress document root, and an optional `:<line>` suffix to place the editor cursor on a 1-based line. Ignored inside embedded iframes and when `mode=seamless`. |
| `dock`             |                       | Sets the initial Dock state. Accepts `minimized`, `collapsed`, `expanded`, `full-width`, or `full-width-collapsed`. Overrides the saved width preference for this visit. Ignored in seamless mode. Minimized and collapsed states are ignored on small screens. Opening a pane restores the Dock as needed. |
-->

उदाहरणार्थ, खालील कोड गुटेनबर्ग प्लगईन आधीच इन्स्टॉल केलेले प्लेग्राउंड एम्बेड करतो आणि पोस्ट एडीटर उघडतो:

<!--
For example, the following code embeds a Playground with a preinstalled Gutenberg plugin and opens the post editor:
-->

```html
<iframe src="https://playground.wordpress.net/?plugin=gutenberg&url=/wp-admin/post-new.php&mode=seamless"> </iframe>
```

डॉकचे **Files** पेन उघडण्यासाठी हे वापरा:

<!--
To open the Dock’s **Files** pane, use:
-->

```text
https://playground.wordpress.net/?filebrowser
```

डॉकचे **Files** पेन एखाद्या विशिष्ट फाईलसह उघडण्यासाठी, वर्डप्रेस डॉक्युमेंट रूटच्या सापेक्ष पाथ वापरा:

<!--
To open the Dock’s **Files** pane with a specific file, use a path relative to the WordPress document root:
-->

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php
```

कर्सर 1 पासून मोजलेल्या विशिष्ट ओळ क्रमांकावर ठेवण्यासाठी, पाथच्या शेवटी `:<line>` जोडा:

<!--
To place the cursor on a specific 1-based line number, append `:<line>` to the path:
-->

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php:20
```

## भाषा {#language}

<!--
## Language
-->

`language` पॅरामीटर प्लेग्राउंड वेबसाईट इंटरफेस आणि वर्डप्रेस इन्स्टन्स ह्या दोन्हींसाठी लोकेल सेट करतो.
`networking=no` असतानाही, वेबसाईट बिल्डच्या वेळी समाविष्ट केलेले ट्रान्सलेशन कॅटलॉग्स वापरते.
मागितलेला कॅटलॉग उपलब्ध नसल्यास, इंटरफेस यूएस इंग्रजीकडे (`en_US`) परत जातो.

<!--
The `language` parameter sets the locale for both the Playground website interface and the WordPress instance.
The website uses translation catalogs bundled at build time, even with `networking=no`.
If the requested catalog is unavailable, the interface falls back to US English (`en_US`).
-->

`language` नव्या वर्डप्रेस साईटसाठी लोकेल सेट करत असताना, `networking=no` असले तरी, प्लेग्राउंड इन्स्टॉलेशनपूर्वी ब्राउझरमध्ये वर्डप्रेस कोअरची भाषांतरे डाउनलोड करते.
इन्स्टॉलेशननंतर वर्डप्रेस PHP द्वारे करत असलेल्या भाषांतर डाउनलोड्ससाठी `networking=yes` आवश्यक आहे. उदाहरणार्थ, **Settings → General → Site Language** मधून भाषा इन्स्टॉल करण्यासाठी वर्डप्रेस PHP वापरते.

<!--
When `language` sets the locale for a fresh WordPress site, Playground downloads the WordPress core translations in the browser before installation, even with `networking=no`.
Translation downloads that WordPress makes through PHP after installation need `networking=yes`. For example, WordPress uses PHP to install a language from **Settings → General → Site Language**.
-->

`language=browser` असताना, प्लेग्राउंड वेबसाईट `navigator.languages` पसंतीच्या क्रमाने आपल्या समाविष्ट कॅटलॉग्सशी पडताळून पाहते.
प्रत्येक पसंतीसाठी, त्याच भाषेचा कॅटलॉग शोधण्यापूर्वी ती आधी अचूक लोकेल जुळवण्याचा प्रयत्न करते.
वर्डप्रेस ब्राउझरच्या पसंती स्वतंत्रपणे स्वतःच्या उपलब्ध भाषांतरांशी जुळवते.
कोणतेही भाषांतर जुळले नाही तर दोन्ही यूएस इंग्रजी वापरतात.

<!--
With `language=browser`, the Playground website checks `navigator.languages` in preference order against its bundled catalogs.
For each preference, it tries an exact locale match before looking for a catalog for the same language.
WordPress resolves the browser's preferences independently against its own available translations.
Both use US English if no translation matches.
-->

[आपल्या ब्राउझरच्या भाषेत प्लेग्राउंड उघडा](https://playground.wordpress.net/?language=browser).

<!--
[Open Playground in your browser's language](https://playground.wordpress.net/?language=browser).
-->

## PHP.wasm एक्स्टेंशन्स लोड करणे {#loading-phpwasm-extensions}

<!--
## Loading PHP.wasm extensions
-->

PHP सुरू होण्यापूर्वी बाहेरील PHP.wasm एक्स्टेंशन मॅनिफेस्ट लोड करण्यासाठी `php-extension` वापरा. नेटिव्ह एक्स्टेंशनच्या कार्यक्षमतेची गरज असलेल्या डेमोसाठी हे उपयुक्त आहे, उदाहरणार्थ SQLite Database Integration प्लगईनचे `wp_mysql_parser` एक्स्टेंशन. ह्यासाठी आपल्याला कस्टम JavaScript ची गरज नाही — प्लेग्राउंड बूट होण्यापूर्वी Query API प्रत्येक पॅरामीटरचे रूपांतर रनटाइम एक्स्टेंशन रिक्वेस्टमध्ये करते.

<!--
Use `php-extension` to load an external PHP.wasm extension manifest before PHP
starts. This is useful for demos that need native extension performance, such
as the SQLite Database Integration plugin's `wp_mysql_parser` extension. You do
not need custom JavaScript for this — the Query API turns each parameter into a
runtime extension request before Playground boots.
-->

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

झटपट डेमोसाठी `/latest/manifest.json` वापरा. टेस्ट्स किंवा डॉक्युमेन्टेशनसाठी स्थिर URL हवी असल्यास, एक्स्टेंशनच्या रिलीज पृष्ठावरील निश्चित (pinned) मॅनिफेस्ट वापरा.

<!--
Use `/latest/manifest.json` for a quick demo. Use a pinned manifest from the
extension release page when you need a stable URL for tests or documentation.
-->

अनेक मॅनिफेस्ट्स लोड करण्यासाठी आपण `php-extension` पुन्हा पुन्हा वापरू शकता:

<!--
You can repeat `php-extension` to load multiple manifests:
-->

```text
https://playground.wordpress.net/?php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

हा पॅरामीटर absolute, root-relative आणि page-relative मॅनिफेस्ट URLs स्वीकारतो:

<!--
The parameter accepts absolute, root-relative, and page-relative manifest URLs:
-->

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

सापेक्ष मूल्ये सध्याच्या प्लेग्राउंड पृष्ठाच्या URL च्या आधारे ठरवली जातात. अंतिम मॅनिफेस्ट URL ने HTTP(S) वापरणे आवश्यक आहे. ब्राउझरमध्ये `file:` URLs नाकारल्या जातात. लोकल CLI वर्कफ्लोसाठी त्याऐवजी [`--php-extension` फ्लॅग](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions) वापरा.

<!--
Relative values are resolved against the current Playground page URL. The
manifest URL must use HTTP(S) once resolved. `file:` URLs are rejected in the
browser. For local CLI workflows, use
the [`--php-extension` flag](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions)
instead.
-->

<div class="callout callout-info">

**CORS धोरण**

प्लेग्राउंड दुसऱ्या ओरिजिनवरून फाईल इम्पोर्ट करते तेव्हा, उदाहरणार्थ साईट ZIP, PHP एक्स्टेंशन मॅनिफेस्ट किंवा `.so` आर्टिफॅक्ट, सर्व्हरने प्लेग्राउंडच्या ओरिजिनला परवानगी देणारा `Access-Control-Allow-Origin` हेडर पाठवणे आवश्यक आहे. [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers) पाहा.

</div>

<!--
<div class="callout callout-info">

**CORS policy**

When Playground imports a file from another origin, such as a site ZIP, PHP
extension manifest, or `.so` artifact, the server must send an
`Access-Control-Allow-Origin` header that allows the Playground origin. See
[Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers).

</div>
-->

## GitHub एक्स्पोर्ट पर्याय {#github-export-options}

<!--
## GitHub Export Options
-->

GitHub एक्स्पोर्ट फॉर्म आधीच कॉनफिगर करण्यासाठी खालील अतिरिक्त क्वेरी पॅरामीटर्स वापरता येतात:

- `gh-ensure-auth`: `yes` वर सेट केल्यास, पुढे जाण्यापूर्वी वापरकर्ता GitHub वर ऑथेंटिकेट असल्याची खात्री करण्यासाठी प्लेग्राउंड एक मोडल दाखवेल.
- `ghexport-repo-url`: ज्या GitHub रिपॉझिटरीमध्ये एक्स्पोर्ट करायचे आहे तिची URL.
- `ghexport-pr-action`: एक्स्पोर्ट करताना करायची कृती (create किंवा update).
- `ghexport-playground-root`: प्लेग्राउंडमधील ज्या रूट डिरेक्टरीमधून एक्स्पोर्ट करायचे आहे ती.
- `ghexport-repo-root`: रिपॉझिटरीमधील ज्या रूट डिरेक्टरीमध्ये एक्स्पोर्ट करायचे आहे ती.
- `ghexport-content-type`: एक्स्पोर्टचा मजकूर प्रकार (plugin, theme, wp-content, custom-paths).
- `ghexport-plugin`: प्लगईनचा पाथ. मजकूर प्रकार `plugin` असताना, एक्स्पोर्ट करायचा प्लगईन आधीच निवडतो.
- `ghexport-theme`: थिम डिरेक्टरीचे नाव. मजकूर प्रकार `theme` असताना, एक्स्पोर्ट करायची थिम आधीच निवडतो.
- `ghexport-path`: `ghexport-playground-root` च्या सापेक्ष पाथ. अनेक वेळा देता येतो. मजकूर प्रकार `custom-paths` असताना, एक्स्पोर्ट करायच्या पाथ्सची यादी आधीच भरतो.
- `ghexport-commit-message`: एक्स्पोर्ट करताना वापरायचा कमिट मेसेज.
- `ghexport-allow-include-zip`: GitHub एक्स्पोर्टमध्ये zip फाईल समाविष्ट करण्याचा पर्याय द्यायचा की नाही (yes, no). ऐच्छिक. डीफाॅल्ट `yes`.

<!--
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

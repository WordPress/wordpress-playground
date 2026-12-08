---
title: सीमाएँ
slug: /developers/limitations
description: WordPress Playground की मौजूदा सीमाओं के बारे में जानें, जिनमें ब्राउज़र के हिसाब से अलग व्यवहार, ब्राउज़र में सहेजने और रिकवरी की सीमाएँ, iframe की खामियाँ और WP-CLI का सपोर्ट शामिल हैं।
---

<!-- # Limitations -->

# सीमाएँ

<!-- WordPress Playground is under active development and has some limitations you should keep in mind when running it and developing with it. -->

WordPress Playground पर अभी सक्रिय रूप से काम चल रहा है। इसे चलाते और इसके साथ डेवलप करते समय इसकी कुछ सीमाओं का ध्यान रखें।

<!-- You can track the status of these issues on the [Playground Project board](https://github.com/orgs/WordPress/projects/180). -->

इन समस्याओं की स्थिति आप [Playground प्रोजेक्ट बोर्ड](https://github.com/orgs/WordPress/projects/180) पर देख सकते हैं।

<!-- ## In the browser -->

## ब्राउज़र में {#in-the-browser}

<!-- ### Browser storage and recovery -->

### ब्राउज़र स्टोरेज और रिकवरी {#browser-storage-and-recovery}

<!-- Playground runs WordPress in the browser. New Playgrounds are autosaved when
browser storage and saving are available, and they appear in **Your
Playgrounds**. Playground keeps up to five recent autosaves. After five exist,
creating another deletes the oldest one. Autosaves are recovery points, not
long-term backups. Store an autosave permanently or export a ZIP when you want
to keep it. -->

Playground, WordPress को ब्राउज़र में चलाता है। ब्राउज़र स्टोरेज और सेव करने की सुविधा उपलब्ध होने पर नए Playground अपने-आप सहेजे जाते हैं, और वे **Your Playgrounds** में दिखते हैं। Playground हाल के अधिकतम पाँच ऑटोसेव रखता है। पाँच ऑटोसेव हो जाने के बाद नया Playground बनाने पर सबसे पुराना ऑटोसेव हट जाता है। ऑटोसेव रिकवरी पॉइंट हैं, लंबे समय के बैकअप नहीं। किसी ऑटोसेव को रखना हो, तो उसे हमेशा के लिए सहेजें या ZIP एक्सपोर्ट करें।

<!-- Use these storage modes deliberately: -->

स्टोरेज के इन मोड को सोच-समझकर चुनें:

<!-- - **Autosaved**: stored in browser storage and retained only while it is one of up to five recent autosaves.
- **Saved**: stored permanently in browser storage or saved to a local directory.
- **Temporary**: created with `?storage=temp` or when saving is unavailable. It is discarded when the tab closes or the browser page refreshes. -->

- **Autosaved**: ब्राउज़र स्टोरेज में सहेजा जाता है और तभी तक रहता है, जब तक वह हाल के अधिकतम पाँच ऑटोसेव में से एक है।
- **Saved**: ब्राउज़र स्टोरेज में हमेशा के लिए सहेजा जाता है, या किसी लोकल डायरेक्टरी में सेव किया जाता है।
- **Temporary**: `?storage=temp` से, या सेव करने की सुविधा उपलब्ध न होने पर बनता है। टैब बंद करने या ब्राउज़र पेज रिफ़्रेश करने पर यह हट जाता है।

<!-- The Playground **Refresh page** button reloads the WordPress page inside the current Playground. Browser refresh (Cmd+R or F5) reloads the whole Playground app. A stored or autosaved Playground can recover after that reload, but a temporary Playground cannot. -->

Playground का **Refresh page** बटन मौजूदा Playground के अंदर WordPress पेज को फिर से लोड करता है। ब्राउज़र रिफ़्रेश (Cmd+R या F5) पूरे Playground ऐप को फिर से लोड करता है। सहेजा गया या ऑटोसेव किया गया Playground उस रीलोड के बाद वापस आ सकता है, लेकिन अस्थायी Playground नहीं।

<!-- ![The Dock controls for refreshing WordPress, opening storage choices, and exporting the Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp) -->

![WordPress को रिफ़्रेश करने, स्टोरेज के विकल्प खोलने और Playground को एक्सपोर्ट करने के लिए Dock के कंट्रोल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp)

<!-- Browser storage still belongs to the browser. Storage pressure, private browsing, profile changes, or clearing site data can remove it. Export a ZIP when you need a portable backup. -->

ब्राउज़र स्टोरेज आख़िरकार ब्राउज़र के ही नियंत्रण में रहता है। स्टोरेज कम पड़ने, प्राइवेट ब्राउज़िंग, प्रोफ़ाइल बदलने या साइट डेटा साफ़ करने से वह हट सकता है। जब आपको पोर्टेबल बैकअप चाहिए, तो ZIP एक्सपोर्ट करें।

<!-- ![The Your Playgrounds pane with the current Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp) -->

![मौजूदा Playground के साथ Your Playgrounds पैन](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

<!-- ### Browser support -->

### ब्राउज़र सपोर्ट {#browser-support}

<!-- WordPress Playground is designed to work across all major desktop and mobile browsers. This includes: -->

WordPress Playground सभी प्रमुख डेस्कटॉप और मोबाइल ब्राउज़र में काम करने के लिए बनाया गया है। इनमें ये शामिल हैं:

<!-- - **Desktop browsers**: Chrome, Firefox, Safari, Edge, and other Chromium-based browsers
- **Mobile browsers**: Safari (iOS), Chrome (Android), and other mobile browser variants -->

- **डेस्कटॉप ब्राउज़र**: Chrome, Firefox, Safari, Edge और Chromium पर आधारित दूसरे ब्राउज़र
- **मोबाइल ब्राउज़र**: Safari (iOS), Chrome (Android) और दूसरे मोबाइल ब्राउज़र

<!-- Playground leverages modern web technologies and should function consistently across these browser environments. However, some advanced features may have varying levels of support depending on the specific browser and its version. -->

Playground आधुनिक वेब तकनीकों का इस्तेमाल करता है और इन सभी ब्राउज़र में एक जैसा काम करना चाहिए। फिर भी, कुछ एडवांस्ड सुविधाओं का सपोर्ट ब्राउज़र और उसके संस्करण के हिसाब से अलग-अलग हो सकता है।

<!-- ### Performance expectations -->

### परफ़ॉर्मेंस से जुड़ी अपेक्षाएँ {#performance-expectations}

<!-- Loading times vary based on what Playground needs to set up: -->

लोड होने में लगने वाला समय इस पर निर्भर करता है कि Playground को क्या-क्या सेट अप करना है:

<!-- | Scenario                               | Typical Load Time          |
| -------------------------------------- | -------------------------- |
| Fresh WordPress (no plugins)           | 5-10 seconds               |
| With small plugins                     | 10-20 seconds              |
| With large plugins (e.g., WooCommerce) | 30-60 seconds              |
| On mobile devices                      | 1.5-2x slower than desktop | -->

| स्थिति                                | लोड होने का आम समय          |
| ------------------------------------- | --------------------------- |
| नया WordPress (बिना प्लगइन)           | 5-10 सेकंड                  |
| छोटे प्लगइन के साथ                    | 10-20 सेकंड                 |
| बड़े प्लगइन के साथ (जैसे WooCommerce) | 30-60 सेकंड                 |
| मोबाइल डिवाइस पर                      | डेस्कटॉप से 1.5-2 गुना धीमा |

<!-- ![Graph showing typical WordPress Playground load times](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp) -->

![WordPress Playground के लोड होने का आम समय दिखाने वाला ग्राफ़](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp)

<!-- **Factors that affect performance:** -->

**परफ़ॉर्मेंस पर असर डालने वाली बातें:**

<!-- - **Plugin size**: Large plugins take longer to install at runtime
- **Network speed**: The first load downloads the PHP WebAssembly runtime. Download size varies by PHP version and build
- **Device memory**: Initial WASM memory allocation is 64MB, growing dynamically as needed. Low-memory devices may experience slowdowns
- **Browser**: Chrome/Edge perform best; Safari slightly slower -->

- **प्लगइन का आकार**: बड़े प्लगइन रनटाइम पर इंस्टॉल होने में ज़्यादा समय लेते हैं
- **नेटवर्क की स्पीड**: पहली बार लोड होने पर PHP WebAssembly रनटाइम डाउनलोड होता है। डाउनलोड का आकार PHP संस्करण और बिल्ड के हिसाब से बदलता है
- **डिवाइस की मेमोरी**: शुरुआत में WASM को 64MB मेमोरी मिलती है, जो ज़रूरत के हिसाब से बढ़ती है। कम मेमोरी वाले डिवाइस पर Playground धीमा चल सकता है
- **ब्राउज़र**: Chrome/Edge सबसे अच्छा परफ़ॉर्म करते हैं; Safari थोड़ा धीमा है

<!-- <blockquote>
<strong>Note:</strong> Opera Mini support is not currently confirmed.
</blockquote> -->

<blockquote>
<strong>नोट:</strong> Opera Mini का सपोर्ट अभी पक्का नहीं है।
</blockquote>

<!-- ## When developing with Playground -->

## Playground के साथ डेवलप करते समय {#when-developing-with-playground}

<!-- ### Iframe quirks -->

### iframe की खामियाँ {#iframe-quirks}

<!-- Playground renders WordPress in an [`iframe`](/developers/architecture/browser-iframe-rendering) so clicking links with `target="_top"` will reload the page you're working on.
Also, JavaScript popups originating in the `iframe` may not always display. -->

Playground, WordPress को एक [`iframe`](/developers/architecture/browser-iframe-rendering) में रेंडर करता है, इसलिए `target="_top"` वाले लिंक पर क्लिक करने से वह पेज रीलोड हो जाएगा, जिस पर आप काम कर रहे हैं।
साथ ही, `iframe` से आने वाले JavaScript पॉपअप हमेशा नहीं दिखते।

<!-- ### Run WordPress PHP functions -->

### WordPress के PHP फ़ंक्शन चलाना {#run-wordpress-php-functions}

<!-- Playground supports running PHP code in Blueprints using the [`runPHP` step](/blueprints/steps#RunPHPStep). To run WordPress-specific PHP functions, you'd need to first require [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php): -->

Playground, ब्लूप्रिंट में [`runPHP` स्टेप](/blueprints/steps#RunPHPStep) से PHP कोड चलाने का सपोर्ट देता है। WordPress के अपने PHP फ़ंक्शन चलाने के लिए आपको पहले [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php) को require करना होगा:

```json
{
	"step": "runPHP",
	"code": "<?php require_once('wordpress/wp-load.php'); OTHER_CODE ?>"
}
```

<!-- ### Using WP-CLI -->

### WP-CLI का इस्तेमाल {#using-wp-cli}

<!-- You can execute `wp-cli` commands via the Blueprints [`wp-cli`](/blueprints/steps#WPCLIStep) step. However, since Playground runs in the browser, it doesn't support the [full array](https://developer.wordpress.org/cli/commands/) of available commands. While there is no definite list of supported commands, experimenting in [the online demo](https://playground.wordpress.net/demos/wp-cli.html) will help you assess what's possible. -->

आप ब्लूप्रिंट के [`wp-cli`](/blueprints/steps#WPCLIStep) स्टेप से `wp-cli` कमांड चला सकते हैं। लेकिन Playground ब्राउज़र में चलता है, इसलिए यह उपलब्ध कमांड की [पूरी सूची](https://developer.wordpress.org/cli/commands/) का सपोर्ट नहीं देता। सपोर्ट होने वाली कमांड की कोई तय सूची नहीं है, लेकिन [ऑनलाइन डेमो](https://playground.wordpress.net/demos/wp-cli.html) में आज़माकर आप देख सकते हैं कि क्या-क्या संभव है।

<!-- When using the [Playground CLI](/developers/local-development/wp-playground-cli), the `php` command can run PHP scripts, including a mounted `wp-cli.phar`, directly in the WASM PHP runtime. -->

[Playground CLI](/developers/local-development/wp-playground-cli) इस्तेमाल करते समय, `php` कमांड PHP स्क्रिप्ट को सीधे WASM PHP रनटाइम में चला सकती है, जिसमें माउंट की गई `wp-cli.phar` भी शामिल है।

<!-- ## Resolved limitations -->

## हल हो चुकी सीमाएँ {#resolved-limitations}

<!-- Several previous limitations have been addressed: -->

पहले की कई सीमाएँ दूर की जा चुकी हैं:

<!-- - **Large file downloads in Playground CLI (>2 GB)**: The CLI can now stream responses directly instead of buffering them in memory, enabling large site exports (e.g., All-in-One WP Migration backups) that previously failed.
- **PHP cURL file uploads**: Multipart form uploads via `CURLFile` now work correctly in the browser. The `Expect: 100-continue` deadlock and CORS proxy multipart forwarding issues have been resolved.
- **Long-running PHP responses**: The service worker now streams the response body after receiving the headers instead of buffering the entire response. This keeps the response body outside the 25-second message timeout, so site imports and other long-running operations can continue after the headers are received.
- **Download error handling**: When a required WASM or script download fails because of a network issue, an ad blocker, or a similar problem, Playground displays a helpful error modal instead of a blank page. -->

- **Playground CLI में बड़ी फ़ाइलों के डाउनलोड (>2 GB)**: CLI अब रिस्पॉन्स को मेमोरी में बफ़र करने के बजाय सीधे स्ट्रीम कर सकता है। इससे बड़ी साइटों के एक्सपोर्ट (जैसे All-in-One WP Migration बैकअप) संभव हो गए हैं, जो पहले विफल हो जाते थे।
- **PHP cURL से फ़ाइल अपलोड**: `CURLFile` से मल्टीपार्ट फ़ॉर्म अपलोड अब ब्राउज़र में सही तरह काम करते हैं। `Expect: 100-continue` डेडलॉक और CORS प्रॉक्सी में मल्टीपार्ट फ़ॉरवर्डिंग की समस्याएँ हल हो चुकी हैं।
- **लंबे समय तक चलने वाले PHP रिस्पॉन्स**: सर्विस वर्कर अब पूरे रिस्पॉन्स को बफ़र करने के बजाय हेडर मिलने के बाद रिस्पॉन्स बॉडी को स्ट्रीम करता है। इससे रिस्पॉन्स बॉडी 25 सेकंड के मैसेज टाइमआउट से बाहर रहती है, इसलिए हेडर मिलने के बाद साइट इंपोर्ट और लंबे समय तक चलने वाले दूसरे काम जारी रह सकते हैं।
- **डाउनलोड एरर संभालना**: जब नेटवर्क की समस्या, ऐड ब्लॉकर या ऐसी ही किसी वजह से ज़रूरी WASM या स्क्रिप्ट डाउनलोड विफल होता है, तो Playground खाली पेज के बजाय एक मददगार एरर मोडल दिखाता है।

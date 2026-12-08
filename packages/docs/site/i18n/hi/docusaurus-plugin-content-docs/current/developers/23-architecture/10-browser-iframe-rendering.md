---
title: iframe में रेंडरिंग
slug: /developers/architecture/browser-iframe-rendering
---

<!-- # Iframe-based rendering -->

# iframe में रेंडरिंग

<!-- To avoid page reloads, all the `PHPRequestHandler` responses must be rendered in an iframe. Remember, the entire setup only lives as long as the main `index.html`. We want to avoid reloading the main app at all costs. -->

पेज रीलोड होने से बचाने के लिए `PHPRequestHandler` के सभी रिस्पॉन्स एक iframe में रेंडर होने चाहिए। याद रखें, पूरा सेटअप सिर्फ़ तब तक चलता है, जब तक मुख्य `index.html` खुली है। हम मुख्य ऐप को किसी भी हाल में रीलोड होने से बचाना चाहते हैं।

<!-- In our app example above, `index.php` renders the following HTML: -->

ऊपर दिए गए हमारे ऐप के उदाहरण में `index.php` यह HTML रेंडर करती है:

```html
<a href="page.php">Go to page.php</a>
```

<!-- Imagine our `index.html` rendered it in a `<div>` instead of an `<iframe>`. As soon as you click on that link, the browser will try to navigate from `index.html` to `page.php`. However, `index.html` runs the entire PHP app, including the Worker Thread, the PHPRequestHandler, and the traffic control connecting them to the Service Worker. Navigating away from it would destroy the app. -->

मान लीजिए, हमारी `index.html` इसे `<iframe>` की जगह एक `<div>` में रेंडर करती। जैसे ही आप उस लिंक पर क्लिक करेंगे, ब्राउज़र `index.html` से `page.php` पर जाने की कोशिश करेगा। लेकिन `index.html` पूरा PHP ऐप चलाती है, जिसमें Worker Thread, PHPRequestHandler, और उन्हें Service Worker से जोड़ने वाला ट्रैफ़िक कंट्रोल शामिल है। उस पेज से हटने पर ऐप खत्म हो जाएगा।

<!-- Now, consider an iframe with the same link in it: -->

अब उसी लिंक वाले एक iframe के बारे में सोचिए:

```html
<iframe srcdoc='<a href="page.php">Go to page.php</a>'></iframe>
```

<!-- This time, click the link in the browser to load `page.php` **inside the iframe**. The top-level `index.html`, where the PHP application runs, remains unaffected. That's why iframes are crucial for the `@php-wasm/web` setup. -->

इस बार ब्राउज़र में लिंक पर क्लिक करने से `page.php` **iframe के अंदर** लोड होती है। सबसे ऊपर की `index.html`, जहाँ PHP ऐप्लिकेशन चलता है, उस पर कोई असर नहीं पड़ता। इसीलिए `@php-wasm/web` के सेटअप के लिए iframe बहुत ज़रूरी हैं।

<div class="callout callout-info">

<!-- **Crash reports** -->

**क्रैश रिपोर्ट**

<!-- Playground doesn't collect crash reports automatically. Instead, it prompts users to submit a crash report when an instance fails to run in the browser. -->

Playground अपने आप क्रैश रिपोर्ट इकट्ठा नहीं करता। इसकी जगह, जब कोई इंस्टेंस ब्राउज़र में नहीं चल पाता, तब वह यूज़र से क्रैश रिपोर्ट भेजने के लिए कहता है।

<!-- The report includes a log, description, and a URL, and users can modify it before submitting it. -->

रिपोर्ट में एक लॉग, विवरण और एक URL होता है, और यूज़र भेजने से पहले इसमें बदलाव कर सकते हैं।

<!-- The [Logger API](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/public/logger.php) handles it from there. This simple REST API validates the data and sends it to the **Making WordPress** [#playground-logs Slack channel](https://wordpress.slack.com/archives/C06Q5DCKZ3L). -->

इसके बाद [Logger API](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/public/logger.php) इसे संभालता है। यह सरल REST API डेटा की जाँच करता है और उसे **Making WordPress** के [#playground-logs Slack चैनल](https://wordpress.slack.com/archives/C06Q5DCKZ3L) पर भेजता है।

</div>

<!-- ## Iframes caveats -->

## iframe की सीमाएँ {#iframes-caveats}

<!--
- `target="_top"` isn't handled yet, so clicking links with `target="_top"` will reload the page you’re working on.
- JavaScript popups originating in the `iframe` may not always display.
-->

- `target="_top"` अभी संभाला नहीं जाता, इसलिए `target="_top"` वाले लिंक पर क्लिक करने से वह पेज रीलोड हो जाएगा, जिस पर आप काम कर रहे हैं।
- `iframe` से खुलने वाले JavaScript पॉपअप हमेशा दिखें, यह ज़रूरी नहीं।

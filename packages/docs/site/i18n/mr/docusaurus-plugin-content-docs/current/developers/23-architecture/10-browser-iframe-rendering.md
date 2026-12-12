---
title: iframe मध्ये PHP रिस्पॉन्सेस रेंडर करणे
description: रनटाइम पुन्हा सुरू न करता युजर्सना लिंक उघडता यावी म्हणून वर्डप्रेस प्लेग्राउंड PHP रिस्पॉन्सेस iframe मध्ये कसे रेंडर करते ते पाहा.
slug: /developers/architecture/browser-iframe-rendering
---

# Iframe-आधारित रेंडरिंग

<!--
# Iframe-based rendering
-->

पृष्ठ रीलोड होऊ नये म्हणून, सर्व `PHPRequestHandler` रिस्पॉन्सेस iframe मध्ये रेंडर करणे आवश्यक आहे. लक्षात ठेवा, संपूर्ण सेटअप मुख्य `index.html` जोपर्यंत आहे तोपर्यंतच टिकतो. मुख्य ॲप रीलोड होणे आम्हाला कोणत्याही परिस्थितीत टाळायचे आहे.

<!--
To avoid page reloads, all the `PHPRequestHandler` responses must be rendered in an iframe. Remember, the entire setup only lives as long as the main `index.html`. We want to avoid reloading the main app at all costs.
-->

वरील आपल्या ॲपच्या उदाहरणात, `index.php` पुढील HTML रेंडर करते:

<!--
In our app example above, `index.php` renders the following HTML:
-->

```html
<a href="page.php">Go to page.php</a>
```

कल्पना करा की आपल्या `index.html` ने ते `<iframe>` ऐवजी `<div>` मध्ये रेंडर केले. आपण त्या लिंकवर क्लिक करताच, ब्राउझर `index.html` वरून `page.php` कडे जाण्याचा प्रयत्न करेल. मात्र, Worker Thread, PHPRequestHandler आणि त्यांना Service Worker शी जोडणारे ट्रॅफिक नियंत्रण यांसह संपूर्ण PHP ॲप `index.html` चालवते. त्यावरून दुसरीकडे गेल्यास ॲप नष्ट होईल.

<!--
Imagine our `index.html` rendered it in a `<div>` instead of an `<iframe>`. As soon as you click on that link, the browser will try to navigate from `index.html` to `page.php`. However, `index.html` runs the entire PHP app, including the Worker Thread, the PHPRequestHandler, and the traffic control connecting them to the Service Worker. Navigating away from it would destroy the app.
-->

आता, तीच लिंक असलेल्या iframe चा विचार करा:

<!--
Now, consider an iframe with the same link in it:
-->

```html
<iframe srcdoc='<a href="page.php">Go to page.php</a>'></iframe>
```

ह्या वेळी, `page.php` **iframe मध्ये** लोड करण्यासाठी ब्राउझरमधील लिंकवर क्लिक करा. PHP ॲप्लिकेशन जिथे चालते ते सर्वात वरचे `index.html` तसेच राहते. म्हणूनच `@php-wasm/web` सेटअपसाठी iframes अत्यंत महत्त्वाचे आहेत.

<!--
This time, click the link in the browser to load `page.php` **inside the iframe**. The top-level `index.html`, where the PHP application runs, remains unaffected. That's why iframes are crucial for the `@php-wasm/web` setup.
-->

<div class="callout callout-info">

**क्रॅश रिपोर्ट्स**

<!--
**Crash reports**
-->

प्लेग्राउंड क्रॅश रिपोर्ट्स आपोआप गोळा करत नाही. त्याऐवजी, एखादा इन्स्टन्स ब्राउझरमध्ये चालण्यात अयशस्वी झाल्यास ते युजर्सना क्रॅश रिपोर्ट सबमिट करण्यास सांगते.

<!--
Playground doesn't collect crash reports automatically. Instead, it prompts users to submit a crash report when an instance fails to run in the browser.
-->

रिपोर्टमध्ये लॉग, वर्णन आणि URL असते, आणि युजर्स सबमिट करण्यापूर्वी त्यात बदल करू शकतात.

<!--
The report includes a log, description, and a URL, and users can modify it before submitting it.
-->

त्यापुढील काम [Logger API](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/public/logger.php) हाताळतो. हा साधा REST API डेटा तपासतो आणि तो **Making WordPress** च्या [#playground-logs Slack चॅनेल](https://wordpress.slack.com/archives/C06Q5DCKZ3L) वर पाठवतो.

<!--
The [Logger API](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/public/logger.php) handles it from there. This simple REST API validates the data and sends it to the **Making WordPress** [#playground-logs Slack channel](https://wordpress.slack.com/archives/C06Q5DCKZ3L).
-->

</div>

## Iframes बाबतच्या मर्यादा {#iframes-caveats}

<!--
## Iframes caveats
-->

- `target="_top"` अजून हाताळले जात नाही, त्यामुळे `target="_top"` असलेल्या लिंक्सवर क्लिक केल्यास आपण काम करत असलेले पृष्ठ रीलोड होईल.
- `iframe` मधून उघडणारे JavaScript पॉपअप्स नेहमी दिसतीलच असे नाही.

<!--
- `target="_top"` isn't handled yet, so clicking links with `target="_top"` will reload the page you’re working on.
- JavaScript popups originating in the `iframe` may not always display.
-->

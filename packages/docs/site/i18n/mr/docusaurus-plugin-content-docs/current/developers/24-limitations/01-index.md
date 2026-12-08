---
slug: /developers/limitations
description: वर्डप्रेस प्लेग्राउंडच्या सध्याच्या मर्यादांविषयी जाणून घ्या – ब्राउझरनुसार बदलणारी वर्तणूक, ब्राउझर स्टोरेज आणि पुनर्प्राप्तीच्या मर्यादा, iframe च्या खास वैशिष्ट्यां आणि WP-CLI समर्थनासह.
---

# मर्यादा

<!--
# Limitations
-->

वर्डप्रेस प्लेग्राउंडचा सक्रिय विकास सुरू आहे आणि ते चालवताना तसेच त्यासोबत डेव्हलपमेंट करताना आपण लक्षात ठेवाव्यात अशा काही मर्यादा त्यात आहेत.

<!--
WordPress Playground is under active development and has some limitations you should keep in mind when running it and developing with it.
-->

ह्या समस्यांची सद्यस्थिती आपण [प्लेग्राउंड प्रोजेक्ट बोर्डवर](https://github.com/orgs/WordPress/projects/180) पाहू शकता.

<!--
You can track the status of these issues on the [Playground Project board](https://github.com/orgs/WordPress/projects/180).
-->

## ब्राउझरमध्ये {#in-the-browser}

<!--
## In the browser
-->

### ब्राउझर स्टोरेज आणि पुनर्प्राप्ती {#browser-storage-and-recovery}

<!--
### Browser storage and recovery
-->

प्लेग्राउंड वर्डप्रेस ब्राउझरमध्ये चालवते. ब्राउझर स्टोरेज आणि जतन करण्याची सुविधा उपलब्ध असताना नवीन प्लेग्राउंड आपोआप जतन केले जातात आणि ते **Your Playgrounds** मध्ये दिसतात. प्लेग्राउंड जास्तीत जास्त पाच अलीकडील ऑटोसेव्ह ठेवते. पाच झाल्यानंतर आणखी एक तयार केल्यास सर्वात जुना हटवला जातो. ऑटोसेव्ह हे पुनर्प्राप्ती बिंदू आहेत, दीर्घकालीन बॅकअप नव्हेत. एखादा ऑटोसेव्ह ठेवायचा असेल, तर तो कायमस्वरूपी जतन करा किंवा ZIP एक्सपोर्ट करा.

<!--
Playground runs WordPress in the browser. New Playgrounds are autosaved when
browser storage and saving are available, and they appear in **Your
Playgrounds**. Playground keeps up to five recent autosaves. After five exist,
creating another deletes the oldest one. Autosaves are recovery points, not
long-term backups. Store an autosave permanently or export a ZIP when you want
to keep it.
-->

हे स्टोरेज मोड जाणीवपूर्वक वापरा:

<!--
Use these storage modes deliberately:
-->

- **Autosaved**: ब्राउझर स्टोरेजमध्ये साठवलेला असतो आणि जास्तीत जास्त पाच अलीकडील ऑटोसेव्हपैकी एक असेपर्यंतच टिकतो.
- **Saved**: ब्राउझर स्टोरेजमध्ये कायमस्वरूपी साठवलेला किंवा लोकल डिरेक्टरीमध्ये जतन केलेला असतो.
- **Temporary**: `?storage=temp` वापरून किंवा जतन करण्याची सुविधा उपलब्ध नसताना तयार होतो. टॅब बंद केल्यावर किंवा ब्राउझर पृष्ठ रिफ्रेश केल्यावर तो टाकून दिला जातो.

<!--
- **Autosaved**: stored in browser storage and retained only while it is one of up to five recent autosaves.
- **Saved**: stored permanently in browser storage or saved to a local directory.
- **Temporary**: created with `?storage=temp` or when saving is unavailable. It is discarded when the tab closes or the browser page refreshes.
-->

प्लेग्राउंडचे **Refresh page** बटण चालू प्लेग्राउंडमधील वर्डप्रेस पृष्ठ पुन्हा लोड करते. ब्राउझर रिफ्रेश (Cmd+R किंवा F5) संपूर्ण प्लेग्राउंड ॲप पुन्हा लोड करतो. त्या रीलोडनंतर साठवलेला किंवा ऑटोसेव्ह केलेला प्लेग्राउंड पुन्हा मिळू शकतो, पण तात्पुरता प्लेग्राउंड मिळू शकत नाही.

<!--
The Playground **Refresh page** button reloads the WordPress page inside the current Playground. Browser refresh (Cmd+R or F5) reloads the whole Playground app. A stored or autosaved Playground can recover after that reload, but a temporary Playground cannot.
-->

![वर्डप्रेस रिफ्रेश करणे, स्टोरेजचे पर्याय उघडणे आणि प्लेग्राउंड एक्सपोर्ट करणे यासाठीची Dock नियंत्रणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp)

<!--
![The Dock controls for refreshing WordPress, opening storage choices, and exporting the Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/persistence-controls.webp)
-->

ब्राउझर स्टोरेज तरीही ब्राउझरचेच असते. स्टोरेजवरील ताण, खाजगी ब्राउझिंग, प्रोफाईलमधील बदल किंवा साईट डेटा साफ करणे यामुळे ते काढले जाऊ शकते. पोर्टेबल बॅकअप हवा असेल, तेव्हा ZIP एक्सपोर्ट करा.

<!--
Browser storage still belongs to the browser. Storage pressure, private browsing, profile changes, or clearing site data can remove it. Export a ZIP when you need a portable backup.
-->

![सध्याच्या प्लेग्राउंडसह Your Playgrounds पॅन](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

<!--
![The Your Playgrounds pane with the current Playground](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)
-->

### ब्राउझर समर्थन {#browser-support}

<!--
### Browser support
-->

वर्डप्रेस प्लेग्राउंड सर्व प्रमुख डेस्कटॉप आणि मोबाइल ब्राउझरवर चालण्यासाठी तयार केले आहे. यामध्ये पुढील गोष्टींचा समावेश आहे:

<!--
WordPress Playground is designed to work across all major desktop and mobile browsers. This includes:
-->

- **डेस्कटॉप ब्राउझर**: Chrome, Firefox, Safari, Edge आणि इतर Chromium-आधारित ब्राउझर
- **मोबाइल ब्राउझर**: Safari (iOS), Chrome (Android) आणि इतर मोबाइल ब्राउझर प्रकार

<!--
- **Desktop browsers**: Chrome, Firefox, Safari, Edge, and other Chromium-based browsers
- **Mobile browsers**: Safari (iOS), Chrome (Android), and other mobile browser variants
-->

प्लेग्राउंड आधुनिक वेब तंत्रज्ञानांचा वापर करते आणि ह्या सर्व ब्राउझर वातावरणांमध्ये सातत्याने कार्य करायला हवे. मात्र, विशिष्ट ब्राउझर आणि त्याच्या आवृत्तीनुसार काही प्रगत वैशिष्ट्यांच्या समर्थनाची पातळी वेगवेगळी असू शकते.

<!--
Playground leverages modern web technologies and should function consistently across these browser environments. However, some advanced features may have varying levels of support depending on the specific browser and its version.
-->

### कार्यक्षमतेबाबत अपेक्षा {#performance-expectations}

<!--
### Performance expectations
-->

प्लेग्राउंडला काय सेट करावे लागते, त्यानुसार लोडिंग वेळ बदलतो:

<!--
Loading times vary based on what Playground needs to set up:
-->

| परिस्थिती                          | सामान्य लोडिंग वेळ          |
| ---------------------------------- | --------------------------- |
| नवीन वर्डप्रेस (प्लगईनशिवाय)       | 5-10 सेकंद                  |
| लहान प्लगईनसह                      | 10-20 सेकंद                 |
| मोठ्या प्लगईनसह (उदा. WooCommerce) | 30-60 सेकंद                 |
| मोबाइल डिव्हाइसवर                  | डेस्कटॉपपेक्षा 1.5-2 पट हळू |

<!--
| Scenario                               | Typical Load Time          |
| -------------------------------------- | -------------------------- |
| Fresh WordPress (no plugins)           | 5-10 seconds               |
| With small plugins                     | 10-20 seconds              |
| With large plugins (e.g., WooCommerce) | 30-60 seconds              |
| On mobile devices                      | 1.5-2x slower than desktop |
-->

![वर्डप्रेस प्लेग्राउंडचे सामान्य लोडिंग वेळ दाखवणारा आलेख](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp)

<!--
![Graph showing typical WordPress Playground load times](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/playground-performance-graph.webp)
-->

**कार्यक्षमतेवर परिणाम करणारे घटक:**

<!--
**Factors that affect performance:**
-->

- **प्लगईनचा आकार**: मोठे प्लगईन रनटाइमवेळी इन्स्टॉल होण्यास जास्त वेळ घेतात
- **नेटवर्कचा वेग**: पहिल्या लोडमध्ये PHP WebAssembly रनटाइम डाउनलोड होतो. डाउनलोडचा आकार PHP आवृत्ती आणि बिल्डनुसार बदलतो
- **डिव्हाइसची मेमरी**: सुरुवातीचे WASM मेमरी वाटप 64MB असते आणि गरजेनुसार ते आपोआप वाढत जाते. कमी मेमरी असलेल्या डिव्हाइसवर कामाचा वेग मंदावू शकतो
- **ब्राउझर**: Chrome/Edge सर्वोत्तम कामगिरी करतात; Safari थोडा हळू आहे

<!--
- **Plugin size**: Large plugins take longer to install at runtime
- **Network speed**: The first load downloads the PHP WebAssembly runtime. Download size varies by PHP version and build
- **Device memory**: Initial WASM memory allocation is 64MB, growing dynamically as needed. Low-memory devices may experience slowdowns
- **Browser**: Chrome/Edge perform best; Safari slightly slower
-->

<blockquote>
<strong>टीप:</strong> Opera Mini समर्थनाची सध्या खात्री झालेली नाही.
</blockquote>

<!--
<blockquote>
<strong>Note:</strong> Opera Mini support is not currently confirmed.
</blockquote>
-->

## प्लेग्राउंडसोबत डेव्हलपमेंट करताना {#when-developing-with-playground}

<!--
## When developing with Playground
-->

### Iframe ची खास वैशिष्ट्ये {#iframe-quirks}

<!--
### Iframe quirks
-->

प्लेग्राउंड वर्डप्रेसला [`iframe`](/developers/architecture/browser-iframe-rendering) मध्ये रेंडर करते, त्यामुळे `target="_top"` असलेल्या लिंकवर क्लिक केल्यास आपण ज्या पृष्ठावर काम करत आहात ते पृष्ठ रीलोड होईल.
तसेच, `iframe` मधून सुरू होणारे JavaScript पॉपअप नेहमीच दिसतील असे नाही.

<!--
Playground renders WordPress in an [`iframe`](/developers/architecture/browser-iframe-rendering) so clicking links with `target="_top"` will reload the page you're working on.
Also, JavaScript popups originating in the `iframe` may not always display.
-->

### वर्डप्रेस PHP फंक्शन्स चालवा {#run-wordpress-php-functions}

<!--
### Run WordPress PHP functions
-->

प्लेग्राउंड ब्लूप्रिंट्समध्ये [`runPHP` स्टेप](/blueprints/steps#RunPHPStep) वापरून PHP कोड चालवण्यास समर्थन देते. वर्डप्रेसशी संबंधित PHP फंक्शन्स चालवण्यासाठी आपल्याला आधी [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php) require करावी लागेल:

<!--
Playground supports running PHP code in Blueprints using the [`runPHP` step](/blueprints/steps#RunPHPStep). To run WordPress-specific PHP functions, you'd need to first require [wp-load.php](https://github.com/WordPress/WordPress/blob/master/wp-load.php):
-->

```json
{
	"step": "runPHP",
	"code": "<?php require_once('wordpress/wp-load.php'); OTHER_CODE ?>"
}
```

### WP-CLI वापरणे {#using-wp-cli}

<!--
### Using WP-CLI
-->

आपण ब्लूप्रिंट्सच्या [`wp-cli`](/blueprints/steps#WPCLIStep) स्टेपद्वारे `wp-cli` कमांड्स चालवू शकता. मात्र, प्लेग्राउंड ब्राउझरमध्ये चालत असल्यामुळे ते उपलब्ध असलेल्या [सर्व कमांड्सना](https://developer.wordpress.org/cli/commands/) समर्थन देत नाही. समर्थित कमांड्सची कोणतीही निश्चित यादी नसली, तरी [ऑनलाइन डेमोमध्ये](https://playground.wordpress.net/demos/wp-cli.html) प्रयोग केल्याने काय शक्य आहे याचा अंदाज घेता येईल.

<!--
You can execute `wp-cli` commands via the Blueprints [`wp-cli`](/blueprints/steps#WPCLIStep) step. However, since Playground runs in the browser, it doesn't support the [full array](https://developer.wordpress.org/cli/commands/) of available commands. While there is no definite list of supported commands, experimenting in [the online demo](https://playground.wordpress.net/demos/wp-cli.html) will help you assess what's possible.
-->

[प्लेग्राउंड CLI](/developers/local-development/wp-playground-cli) वापरताना, `php` कमांड PHP स्क्रिप्ट्स चालवू शकते, ज्यात माउंट केलेल्या `wp-cli.phar` चाही समावेश आहे; त्या थेट WASM PHP रनटाइममध्ये चालतात.

<!--
When using the [Playground CLI](/developers/local-development/wp-playground-cli), the `php` command can run PHP scripts, including a mounted `wp-cli.phar`, directly in the WASM PHP runtime.
-->

## निराकरण झालेल्या मर्यादा {#resolved-limitations}

<!--
## Resolved limitations
-->

अनेक जुन्या मर्यादांचे निराकरण झाले आहे:

<!--
Several previous limitations have been addressed:
-->

- **प्लेग्राउंड CLI मधील मोठ्या फाईल डाउनलोड्स (>2 GB)**: CLI आता प्रतिसाद मेमरीमध्ये बफर करण्याऐवजी थेट स्ट्रीम करू शकते, त्यामुळे यापूर्वी अपयशी ठरणारे मोठे साईट एक्सपोर्ट (उदा. All-in-One WP Migration बॅकअप) शक्य झाले आहेत.
- **PHP cURL फाईल अपलोड्स**: `CURLFile` द्वारे मल्टीपार्ट फॉर्म अपलोड्स आता ब्राउझरमध्ये योग्यरित्या कार्य करतात. `Expect: 100-continue` डेडलॉक आणि CORS प्रॉक्सीद्वारे मल्टीपार्ट फॉरवर्डिंगच्या समस्यांचे निराकरण झाले आहे.
- **दीर्घकाळ चालणारे PHP प्रतिसाद**: सर्व्हिस वर्कर आता हेडर्स मिळाल्यानंतर संपूर्ण प्रतिसाद बफर करण्याऐवजी प्रतिसादाचा मुख्य भाग स्ट्रीम करतो. त्यामुळे प्रतिसादाचा मुख्य भाग 25 सेकंदांच्या मेसेज टाइमआउटच्या बाहेर राहतो आणि हेडर्स मिळाल्यानंतरही साईट इम्पोर्ट व इतर दीर्घकाळ चालणाऱ्या क्रिया सुरू राहू शकतात.
- **डाउनलोड त्रुटी हाताळणी**: नेटवर्क समस्या, जाहिरात ब्लॉकर किंवा तत्सम कारणांमुळे आवश्यक WASM किंवा स्क्रिप्ट डाउनलोड अयशस्वी झाल्यास, प्लेग्राउंड रिकामे पृष्ठ दाखवण्याऐवजी उपयुक्त त्रुटी मोडल दाखवते.

<!--
- **Large file downloads in Playground CLI (>2 GB)**: The CLI can now stream responses directly instead of buffering them in memory, enabling large site exports (e.g., All-in-One WP Migration backups) that previously failed.
- **PHP cURL file uploads**: Multipart form uploads via `CURLFile` now work correctly in the browser. The `Expect: 100-continue` deadlock and CORS proxy multipart forwarding issues have been resolved.
- **Long-running PHP responses**: The service worker now streams the response body after receiving the headers instead of buffering the entire response. This keeps the response body outside the 25-second message timeout, so site imports and other long-running operations can continue after the headers are received.
- **Download error handling**: When a required WASM or script download fails because of a network issue, an ad blocker, or a similar problem, Playground displays a helpful error modal instead of a blank page.
-->

---
title: index.html आणि remote.html वापरणे
description: एम्बेडसाठी वर्डप्रेस प्लेग्राउंडचा एंडपॉइंट निवडा. URL सेटिंग्जसाठी index.html आणि JavaScript नियंत्रणासाठी remote.html वापरा.
slug: /developers/apis/javascript-api/-html-vs-remote-html
---

# `remote.html` विरुद्ध `index.html`

<!--
# `remote.html` vs `index.html`
-->

[playground.wordpress.net](https://playground.wordpress.net/) दोन वेगवेगळ्या HTML फाईल्सद्वारे दोन स्वतंत्र API उपलब्ध करून देते: `remote.html` आणि `index.html`. त्यांची कार्ये आणि त्यांच्यातील फरक यांचा हा आढावा:

-   `index.html` हे `remote.html` ह्या "एंडपॉइंट" ला नियंत्रित करण्यासाठी वर्डप्रेस प्लेग्राउंड API क्लायंट वापरते.
-   [Query API](../query-api/) फक्त `index.html` पुरवते, आणि ते वर्डप्रेस प्लेग्राउंड JavaScript API पासून स्वतंत्र आहे.
-   [JavaScript API](../javascript-api/) फक्त `remote.html` पुरवते. `PlaygroundClient` क्लाससाठी "एंडपॉइंट" म्हणून फक्त हीच फाईल वापरता येते.

<!--
[playground.wordpress.net](https://playground.wordpress.net/) exposes two distinct APIs through two separate HTML files: `remote.html` and `index.html`. Here's an overview of their functions and differences:

-   `index.html` uses the WordPress Playground API client to control the "endpoint" that is `remote.html`.
-   The [Query API](../query-api/) is exclusively provided by `index.html`, independent of the WordPress Playground JavaScript API.
-   The [JavaScript API](../javascript-api/) is exclusively provided by `remote.html`. Only that file can be used as an "endpoint" for the `PlaygroundClient` class.
-->

ह्या प्रत्येक फाईलबद्दल थोडी अधिक माहिती:

<!--
Here's a bit more about each of these files:
-->

## Remote.html {#remotehtml}

<!--
## Remote.html
-->

`remote.html` वर्डप्रेस चालवते आणि रेंडर करते, तसेच डेव्हलपर्सना ते नियंत्रित करता यावे यासाठी एक API ही उपलब्ध करून देते. महत्त्वाचे म्हणजे, `remote.html` ब्राउझर UI किंवा आवृत्ती बदलण्याचे पर्याय यांसारखे कोणतेही UI एलिमेंट्स रेंडर करत नाही. त्यात फक्त वर्डप्रेस असते. `remote.html` ची मुख्य कार्ये अशी आहेत:

-   PHP चा WebAssembly बिल्ड असलेल्या php.wasm ची योग्य आवृत्ती लोड करणे.
-   युजरच्या वापरासाठी वर्डप्रेसची योग्य आवृत्ती लोड करणे.
-   WebWorker मध्ये PHP सुरू करणे आणि HTTP रिक्वेस्ट्ससाठी ServiceWorker नोंदवणे.
-   पॅरेंट विंडोकडून येणाऱ्या `message` इव्हेंटकडे लक्ष ठेवणे आणि योग्य कोड कमांड चालवणे.

<!--
`remote.html` runs and renders WordPress and also exposes an API for developers to control it. Importantly, `remote.html` does not render any UI elements, such as browser UI or version switchers. It's just WordPress. The primary functions of `remote.html` are:

-   Loading the suitable version of php.wasm, the WebAssembly build of PHP.
-   Loading the correct version of WordPress for user interaction.
-   Initiating PHP in a WebWorker and registering a ServiceWorker for HTTP requests.
-   Listening to the `message` event from the parent window and executing the appropriate code command.
-->

सार्वजनिक API शेवटच्या भागामुळेच काम करते. पॅरेंट विंडो (`index.html`) कमांड आणि आर्ग्युमेंट्ससह `iframe` (`remote.html`) ला मेसेज पाठवते, आणि मग `iframe` ती कमांड चालवून निकाल दुसऱ्या मेसेजद्वारे परत पाठवते.

<!--
That last part is how the public API works. The parent window (`index.html`) sends a message to the `iframe` (`remote.html`) with a command and arguments, and the `iframe` then executes that command and sends the result back with another message.
-->

मेसेज पाठवणे किचकट असते, म्हणून `PlaygroundClient` क्लास एक ऑब्जेक्ट-ओरिएंटेड API पुरवतो, जो मेसेजेस आतल्या आत हाताळतो.

<!--
Sending messages is cumbersome, so the `PlaygroundClient` class provides an object-oriented API that handles the messages internally.
-->

झटपट टेस्टिंग आणि डीबगिंगसाठी, `remote.html` सुद्धा JavaScript API क्लायंट `window.playground` म्हणून उपलब्ध करून देते. आपल्या डेव्हटूल्समधून आपण तो पुढीलप्रमाणे वापरू शकता:

<!--
For quick testing and debugging, `remote.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows:
-->

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

येथेही `playground` हा Proxy ऑब्जेक्ट आहे, त्यामुळे ब्राउझर त्याच्या मेथड्स ऑटोकम्प्लीट करू शकणार नाही.

<!--
`playground` is a Proxy object in this context too, so the browser may not autocomplete its methods.
-->

## Index.html {#indexhtml}

<!--
## Index.html
-->

`index.html` हे वर्डप्रेस प्लेग्राउंड API क्लायंट वापरून `remote.html` भोवती तयार केलेले एक स्वतंत्र ॲप आहे.

<!--
`index.html` is an independent app built around `remote.html` using the WordPress Playground API client.
-->

ते ब्राउझर UI आणि आवृत्ती निवडण्याचे पर्याय रेंडर करते, आणि `iframe` द्वारे `remote.html` एम्बेड करून वर्डप्रेस रेंडर करते. ॲड्रेस बार किंवा आवृत्ती निवडण्याचा पर्याय यांसारखी UI वैशिष्ट्ये `PlaygroundClient` वापरून `remote.html` शी संवाद साधून अंमलात आणली जातात.

<!--
It renders the browser UI, version selectors, and renders WordPress by embedding `remote.html` via an `iframe`. UI features, such as an address bar or a version selector, are implemented by communicating with `remote.html` using `PlaygroundClient`.
-->

`index.html` त्याला मिळालेले क्वेरी पॅरामीटर्स वाचते आणि त्यांचे ब्लूप्रिंटमध्ये रूपांतर करते, जे ते वर्डप्रेस प्लेग्राउंड API क्लायंटद्वारे चालवते. उदाहरणार्थ, `?plugin=coblocks` हे WordPress.org प्लगईन डिरेक्टरीमधून `coblocks` प्लगईन इन्स्टॉल करणाऱ्या ब्लूप्रिंटमध्ये रूपांतरित होते. Query API ह्याच यंत्रणेवर आधारित आहे.

<!--
`index.html` reads the query parameters it receives and turns them into a Blueprint, which it runs with the WordPress Playground API client. For instance, `?plugin=coblocks` becomes a Blueprint that installs the `coblocks` plugin from the WordPress.org plugin directory. This mechanism forms the basis of the Query API.
-->

झटपट टेस्टिंग आणि डीबगिंगसाठी, `index.html` सुद्धा JavaScript API क्लायंट `window.playground` म्हणून उपलब्ध करून देते. आपल्या डेव्हटूल्समधून आपण तो पुढीलप्रमाणे वापरू शकता:

<!--
For quick testing and debugging, `index.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows:
-->

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

लक्षात घ्या की येथे `playground` हा Proxy ऑब्जेक्ट आहे, त्यामुळे ब्राउझरकडून कोणतेही ऑटोकम्प्लीशन मिळणार नाही.

<!--
Note that `playground` is a Proxy object in this context and you won't get any autocompletion from the browser.
-->

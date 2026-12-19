---
title: remote.html बनाम index.html
slug: /developers/apis/javascript-api/-html-vs-remote-html
---

<!-- # `remote.html` vs `index.html` -->

# `remote.html` बनाम `index.html`

<!-- [playground.wordpress.net](https://playground.wordpress.net/) exposes two distinct APIs through two separate HTML files: `remote.html` and `index.html`. Here's an overview of their functions and differences: -->

[playground.wordpress.net](https://playground.wordpress.net/) दो अलग-अलग HTML फ़ाइलों, `remote.html` और `index.html`, के ज़रिए दो अलग API उपलब्ध कराता है। इनके काम और इनके बीच के अंतर का एक संक्षिप्त परिचय यह है:

<!-- -   `index.html` uses the WordPress Playground API client to control the "endpoint" that is `remote.html`.
-   The [Query API](../query-api/) is exclusively provided by `index.html`, independent of the WordPress Playground JavaScript API.
-   The [JavaScript API](../javascript-api/) is exclusively provided by `remote.html`. Only that file can be used as an "endpoint" for the `PlaygroundClient` class. -->

- `index.html`, WordPress Playground API क्लाइंट की मदद से उस "एंडपॉइंट" को नियंत्रित करता है, जो `remote.html` है।
- [Query API](../query-api/) सिर्फ़ `index.html` देता है, और यह WordPress Playground JavaScript API से अलग है।
- [JavaScript API](../javascript-api/) सिर्फ़ `remote.html` देता है। `PlaygroundClient` क्लास के लिए सिर्फ़ यही फ़ाइल "एंडपॉइंट" के रूप में इस्तेमाल की जा सकती है।

<!-- Here's a bit more about each of these files: -->

इन दोनों फ़ाइलों के बारे में थोड़ी और जानकारी:

<!-- ## Remote.html -->

## Remote.html {#remotehtml}

<!-- `remote.html` runs and renders WordPress and also exposes an API for developers to control it. Importantly, `remote.html` does not render any UI elements, such as browser UI or version switchers. It's just WordPress. The primary functions of `remote.html` are: -->

`remote.html` WordPress को चलाता और रेंडर करता है, और डेवलपर्स के लिए उसे नियंत्रित करने का एक API भी देता है। ध्यान देने वाली बात यह है कि `remote.html` कोई UI एलिमेंट रेंडर नहीं करता, जैसे ब्राउज़र UI या संस्करण स्विचर। इसमें सिर्फ़ WordPress होता है। `remote.html` के मुख्य काम ये हैं:

<!-- -   Loading the suitable version of php.wasm, the WebAssembly build of PHP.
-   Loading the correct version of WordPress for user interaction.
-   Initiating PHP in a WebWorker and registering a ServiceWorker for HTTP requests.
-   Listening to the `message` event from the parent window and executing the appropriate code command. -->

- php.wasm, यानी PHP के WebAssembly बिल्ड, का सही संस्करण लोड करना।
- उपयोगकर्ता के इस्तेमाल के लिए WordPress का सही संस्करण लोड करना।
- WebWorker में PHP शुरू करना और HTTP रिक्वेस्ट के लिए ServiceWorker रजिस्टर करना।
- पैरेंट विंडो से आने वाले `message` इवेंट को सुनना और सही कोड कमांड चलाना।

<!-- That last part is how the public API works. The parent window (`index.html`) sends a message to the `iframe` (`remote.html`) with a command and arguments, and the `iframe` then executes that command and sends the result back with another message. -->

पब्लिक API इसी आखिरी हिस्से से काम करता है। पैरेंट विंडो (`index.html`) `iframe` (`remote.html`) को एक कमांड और उसके आर्गुमेंट के साथ मैसेज भेजती है, और फिर `iframe` वह कमांड चलाता है और नतीजा एक और मैसेज के साथ वापस भेजता है।

<!-- Sending messages is cumbersome, so the `PlaygroundClient` class provides an object-oriented API that handles the messages internally. -->

मैसेज भेजना झंझट वाला काम है, इसलिए `PlaygroundClient` क्लास एक ऑब्जेक्ट-ओरिएंटेड API देती है, जो मैसेज को अंदर ही अंदर संभालता है।

<!-- For quick testing and debugging, `remote.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows: -->

जल्दी टेस्ट और डीबग करने के लिए `remote.html` भी JavaScript API क्लाइंट को `window.playground` के रूप में उपलब्ध कराता है। आप इसे अपने devtools से इस तरह इस्तेमाल कर सकते हैं:

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

<!-- `playground` is a Proxy object in this context too, so the browser may not autocomplete its methods. -->

इस संदर्भ में भी `playground` एक Proxy ऑब्जेक्ट है, इसलिए हो सकता है कि ब्राउज़र इसके मेथड ऑटोकंप्लीट न करे।

<!-- ## Index.html -->

## Index.html {#indexhtml}

<!-- `index.html` is an independent app built around `remote.html` using the WordPress Playground API client. -->

`index.html` एक अलग ऐप है, जो WordPress Playground API क्लाइंट की मदद से `remote.html` के इर्द-गिर्द बनाया गया है।

<!-- It renders the browser UI, version selectors, and renders WordPress by embedding `remote.html` via an `iframe`. UI features, such as an address bar or a version selector, are implemented by communicating with `remote.html` using `PlaygroundClient`. -->

यह ब्राउज़र UI और संस्करण चुनने के विकल्प रेंडर करता है, और `remote.html` को `iframe` में एम्बेड करके WordPress रेंडर करता है। एड्रेस बार या संस्करण चुनने जैसे UI फ़ीचर `PlaygroundClient` के ज़रिए `remote.html` से बातचीत करके बनाए गए हैं।

<!-- `index.html` reads the query parameters it receives and turns them into a Blueprint, which it runs with the WordPress Playground API client. For instance, `?plugin=coblocks` becomes a Blueprint that installs the `coblocks` plugin from the WordPress.org plugin directory. This mechanism forms the basis of the Query API. -->

`index.html` मिलने वाले क्वेरी पैरामीटर को पढ़ता है और उनसे एक ब्लूप्रिंट बनाता है, जिसे वह WordPress Playground API क्लाइंट की मदद से चलाता है। उदाहरण के लिए, `?plugin=coblocks` से एक ऐसा ब्लूप्रिंट बनता है, जो WordPress.org प्लगइन डायरेक्टरी से `coblocks` प्लगइन इंस्टॉल करता है। Query API इसी तरीके पर आधारित है।

<!-- For quick testing and debugging, `index.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows: -->

जल्दी टेस्ट और डीबग करने के लिए `index.html` भी JavaScript API क्लाइंट को `window.playground` के रूप में उपलब्ध कराता है। आप इसे अपने devtools से इस तरह इस्तेमाल कर सकते हैं:

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

<!-- Note that `playground` is a Proxy object in this context and you won't get any autocompletion from the browser. -->

ध्यान दें कि इस संदर्भ में `playground` एक Proxy ऑब्जेक्ट है, और आपको ब्राउज़र से कोई ऑटोकंप्लीट नहीं मिलेगा।

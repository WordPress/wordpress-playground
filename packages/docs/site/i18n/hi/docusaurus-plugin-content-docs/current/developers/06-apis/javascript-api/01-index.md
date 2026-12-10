---
title: JavaScript API
slug: /developers/apis/javascript-api
---

<!-- # JavaScript API -->

# JavaScript API

<!-- WordPress Playground comes with a JavaScript API client that grants you full control over your WordPress. -->

WordPress Playground के साथ एक JavaScript API क्लाइंट आता है, जिससे आपको अपने WordPress पर पूरा नियंत्रण मिलता है।

<div class="callout callout-info">

<!-- **API here doesn't mean "REST API"** -->

**यहाँ API का मतलब "REST API" नहीं है**

<!-- WordPress Playground is a browser-based application.
The term API here refers to a set of functions you can
call inside JavaScript. This is **not** a network-based REST API. -->

WordPress Playground ब्राउज़र में चलने वाला ऐप्लिकेशन है। यहाँ API का मतलब उन फ़ंक्शन के सेट से है, जिन्हें आप JavaScript के अंदर कॉल कर सकते हैं। यह नेटवर्क पर चलने वाला REST API **नहीं** है।

</div>

<!-- ## Quick start -->

## क्विक स्टार्ट {#quick-start}

<!-- To use the JavaScript API, you'll need: -->

JavaScript API इस्तेमाल करने के लिए आपको ये चाहिए:

<!-- - An `<iframe>` element
- The Playground JavaScript client, loaded from `playground.wordpress.net` or installed from npm -->

- एक `<iframe>` एलिमेंट
- Playground JavaScript क्लाइंट, जो `playground.wordpress.net` से लोड किया गया हो या npm से इंस्टॉल किया गया हो

<!-- ### Load the client from playground.wordpress.net -->

### playground.wordpress.net से क्लाइंट लोड करें {#load-the-client-from-playgroundwordpressnet}

<!-- You can load the client directly from `https://playground.wordpress.net/client/index.js`. No npm installation or build step is required. Use a `<script type="module">` element so you can import the client and use `await`. -->

आप क्लाइंट को सीधे `https://playground.wordpress.net/client/index.js` से लोड कर सकते हैं। इसके लिए न npm इंस्टॉलेशन चाहिए, न कोई बिल्ड चरण। `<script type="module">` एलिमेंट इस्तेमाल करें, ताकि आप क्लाइंट को इंपोर्ट कर सकें और `await` इस्तेमाल कर सकें।

<!-- Save the following example as `index.html` and serve it from a local web server, or paste it into an online HTML editor such as CodePen or JSFiddle: -->

नीचे दिए गए उदाहरण को `index.html` नाम से सेव करें और किसी लोकल वेब सर्वर से सर्व करें, या इसे CodePen या JSFiddle जैसे किसी ऑनलाइन HTML एडिटर में पेस्ट करें:

```html
<iframe id="wp" style="width: 100%; height: 300px; border: 1px solid #000;"></iframe>
<script type="module">
	const { startPlaygroundWeb } = await import('https://playground.wordpress.net/client/index.js');

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: 'https://playground.wordpress.net/remote.html',
	});
	// Let's wait until Playground is fully loaded
	await client.isReady();
</script>
```

<!-- The import loads the JavaScript client into your page. `startPlaygroundWeb()` then loads WordPress in the iframe using `remoteUrl` and returns a client you can use to control it. -->

यह इंपोर्ट आपके पेज में JavaScript क्लाइंट लोड करता है। इसके बाद `startPlaygroundWeb()` `remoteUrl` की मदद से iframe में WordPress लोड करता है और एक क्लाइंट लौटाता है, जिससे आप उसे नियंत्रित कर सकते हैं।

<div class="callout callout-info">

<!-- **/remote.html is a special URL** -->

**/remote.html एक खास URL है**

<!-- `/remote.html` is a special URL that loads the Playground
API endpoint instead of the demo app with the browser UI. Read more about [the difference between `/` and `/remote.html`](/developers/apis/javascript-api/-html-vs-remote-html). -->

`/remote.html` एक खास URL है, जो ब्राउज़र UI वाले डेमो ऐप की जगह Playground API एंडपॉइंट लोड करता है। [`/` और `/remote.html` के बीच के अंतर](/developers/apis/javascript-api/-html-vs-remote-html) के बारे में और पढ़ें।

<!-- Use `https://playground.wordpress.net/remote.html` for `remoteUrl` to connect to Playground. WordPress pages load from `wpsandbox.wordpress.net` automatically. You don't need to configure that address. -->

Playground से जुड़ने के लिए `remoteUrl` में `https://playground.wordpress.net/remote.html` इस्तेमाल करें। WordPress पेज अपने आप `wpsandbox.wordpress.net` से लोड होते हैं। आपको वह पता कॉन्फ़िगर करने की ज़रूरत नहीं है।

</div>

<!-- ### Install the client from npm -->

### npm से क्लाइंट इंस्टॉल करें {#install-the-client-from-npm}

<!-- If your application uses a bundler, install the client package: -->

अगर आपका ऐप्लिकेशन बंडलर इस्तेमाल करता है, तो क्लाइंट पैकेज इंस्टॉल करें:

```bash
npm install @wp-playground/client
```

<!-- Then replace the URL import in the example above with this import in your JavaScript module: -->

फिर ऊपर के उदाहरण में URL वाले इंपोर्ट की जगह अपने JavaScript मॉड्यूल में यह इंपोर्ट लिखें:

```javascript
const { startPlaygroundWeb } = await import('@wp-playground/client');
```

<!-- For the hosted runtime at `https://playground.wordpress.net/remote.html`, use the URL import above to keep the client and runtime in sync. With npm, use matching client and runtime versions and update them together. -->

`https://playground.wordpress.net/remote.html` पर होस्ट किए गए रनटाइम के लिए ऊपर वाला URL इंपोर्ट इस्तेमाल करें, ताकि क्लाइंट और रनटाइम आपस में मेल खाते रहें। npm के साथ, क्लाइंट और रनटाइम के मेल खाते संस्करण इस्तेमाल करें और दोनों को एक साथ अपडेट करें।

<!-- ## Controlling the website -->

## वेबसाइट को नियंत्रित करना {#controlling-the-website}

<!-- Now that you have a `client` object, you can use it to control the website inside the iframe. There are three ways to do that: -->

अब आपके पास `client` ऑब्जेक्ट है, तो आप इससे iframe के अंदर की वेबसाइट को नियंत्रित कर सकते हैं। ऐसा करने के तीन तरीके हैं:

<!-- - [Playground API Client](/developers/apis/javascript-api/playground-api-client)
- [Blueprint JSON](/developers/apis/javascript-api/blueprint-json-in-api-client)
- [Blueprint functions](/developers/apis/javascript-api/blueprint-functions-in-api-client) -->

- [Playground API Client](/developers/apis/javascript-api/playground-api-client)
- [ब्लूप्रिंट JSON](/developers/apis/javascript-api/blueprint-json-in-api-client)
- [ब्लूप्रिंट फ़ंक्शन](/developers/apis/javascript-api/blueprint-functions-in-api-client)

<!-- ## Debugging and testing -->

## डीबगिंग और टेस्टिंग {#debugging-and-testing}

<!-- For quick testing and debugging, the JavaScript API client is exposed as `window.playground` by both `index.html` and `remote.html`. -->

जल्दी टेस्ट और डीबग करने के लिए `index.html` और `remote.html`, दोनों JavaScript API क्लाइंट को `window.playground` के रूप में उपलब्ध कराते हैं।

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

<!-- Note that `playground` is a Proxy object in both `index.html` and `remote.html`, so the browser may not autocomplete its methods. -->

ध्यान दें कि `index.html` और `remote.html`, दोनों में `playground` एक Proxy ऑब्जेक्ट है, इसलिए हो सकता है कि ब्राउज़र इसके मेथड ऑटोकंप्लीट न करे।

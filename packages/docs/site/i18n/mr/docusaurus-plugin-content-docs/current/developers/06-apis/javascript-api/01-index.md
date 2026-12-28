---
title: वर्डप्रेस प्लेग्राउंड JavaScript API
description: वर्डप्रेस प्लेग्राउंड iframe मध्ये एम्बेड करा आणि आपल्या ॲपमधून PHP चालवण्यासाठी व साईट नियंत्रित करण्यासाठी JavaScript API क्लायंट वापरा.
slug: /developers/apis/javascript-api
---

# JavaScript API

<!--
# JavaScript API
-->

वर्डप्रेस प्लेग्राउंडसोबत एक JavaScript API क्लायंट येतो, जो आपल्याला आपल्या वर्डप्रेसवर पूर्ण नियंत्रण देतो.

<!--
WordPress Playground comes with a JavaScript API client that grants you full control over your WordPress.
-->

<div class="callout callout-info">

**येथे API म्हणजे "REST API" नव्हे**

<!--
**API here doesn't mean "REST API"**
-->

वर्डप्रेस प्लेग्राउंड हे ब्राउझर-आधारित ॲप्लिकेशन आहे.
येथे API ही संज्ञा JavaScript मध्ये कॉल करता येणाऱ्या फंक्शन्सच्या संचासाठी वापरली आहे. हा नेटवर्क-आधारित REST API **नाही**.

<!--
WordPress Playground is a browser-based application.
The term API here refers to a set of functions you can
call inside JavaScript. This is **not** a network-based REST API.
-->

</div>

## क्विक स्टार्ट {#quick-start}

<!--
## Quick start
-->

JavaScript API वापरण्यासाठी आपल्याला पुढील गोष्टी लागतील:

- एक `<iframe>` एलिमेंट
- `playground.wordpress.net` वरून लोड केलेला किंवा npm वरून इन्स्टॉल केलेला प्लेग्राउंड JavaScript क्लायंट

<!--
To use the JavaScript API, you'll need:

- An `<iframe>` element
- The Playground JavaScript client, loaded from `playground.wordpress.net` or installed from npm
-->

### playground.wordpress.net वरून क्लायंट लोड करा {#load-the-client-from-playgroundwordpressnet}

<!--
### Load the client from playground.wordpress.net
-->

आपण क्लायंट थेट `https://playground.wordpress.net/client/index.js` वरून लोड करू शकता. npm इन्स्टॉलेशन किंवा बिल्ड स्टेपची गरज नाही. क्लायंट इम्पोर्ट करता यावा आणि `await` वापरता यावे यासाठी `<script type="module">` एलिमेंट वापरा.

<!--
You can load the client directly from `https://playground.wordpress.net/client/index.js`. No npm installation or build step is required. Use a `<script type="module">` element so you can import the client and use `await`.
-->

पुढील उदाहरण `index.html` म्हणून सेव्ह करा आणि लोकल वेब सर्व्हरवरून चालवा, किंवा CodePen किंवा JSFiddle सारख्या ऑनलाइन HTML एडिटरमध्ये पेस्ट करा:

<!--
Save the following example as `index.html` and serve it from a local web server, or paste it into an online HTML editor such as CodePen or JSFiddle:
-->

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

हा इम्पोर्ट आपल्या पृष्ठावर JavaScript क्लायंट लोड करतो. त्यानंतर `startPlaygroundWeb()` हे `remoteUrl` वापरून iframe मध्ये वर्डप्रेस लोड करते आणि ते नियंत्रित करण्यासाठी वापरता येणारा क्लायंट परत देते.

<!--
The import loads the JavaScript client into your page. `startPlaygroundWeb()` then loads WordPress in the iframe using `remoteUrl` and returns a client you can use to control it.
-->

<div class="callout callout-info">

**/remote.html ही एक विशेष URL आहे**

<!--
**/remote.html is a special URL**
-->

`/remote.html` ही एक विशेष URL आहे, जी ब्राउझर UI असलेल्या डेमो ॲपऐवजी प्लेग्राउंड API एंडपॉइंट लोड करते. [`/` आणि `/remote.html` यांमधील फरक](/developers/apis/javascript-api/-html-vs-remote-html) याबद्दल अधिक वाचा.

<!--
`/remote.html` is a special URL that loads the Playground
API endpoint instead of the demo app with the browser UI. Read more about [the difference between `/` and `/remote.html`](/developers/apis/javascript-api/-html-vs-remote-html).
-->

प्लेग्राउंडशी जोडण्यासाठी `remoteUrl` म्हणून `https://playground.wordpress.net/remote.html` वापरा. वर्डप्रेसची पृष्ठे `wpsandbox.wordpress.net` वरून आपोआप लोड होतात. तो पत्ता आपल्याला कॉनफिगर करावा लागत नाही.

<!--
Use `https://playground.wordpress.net/remote.html` for `remoteUrl` to connect to Playground. WordPress pages load from `wpsandbox.wordpress.net` automatically. You don't need to configure that address.
-->

</div>

### npm वरून क्लायंट इन्स्टॉल करा {#install-the-client-from-npm}

<!--
### Install the client from npm
-->

आपले ॲप्लिकेशन बंडलर वापरत असल्यास, क्लायंट पॅकेज इन्स्टॉल करा:

<!--
If your application uses a bundler, install the client package:
-->

```bash
npm install @wp-playground/client
```

त्यानंतर वरील उदाहरणातील URL इम्पोर्टऐवजी आपल्या JavaScript मॉड्यूलमध्ये हा इम्पोर्ट वापरा:

<!--
Then replace the URL import in the example above with this import in your JavaScript module:
-->

```javascript
const { startPlaygroundWeb } = await import('@wp-playground/client');
```

`https://playground.wordpress.net/remote.html` वरील होस्टेड रनटाइमसाठी, क्लायंट आणि रनटाइम एकमेकांशी जुळलेले राहावेत म्हणून वरील URL इम्पोर्ट वापरा. npm वापरत असल्यास, क्लायंट आणि रनटाइमच्या जुळणाऱ्या आवृत्त्या वापरा आणि त्या एकत्रच अपडेट करा.

<!--
For the hosted runtime at `https://playground.wordpress.net/remote.html`, use the URL import above to keep the client and runtime in sync. With npm, use matching client and runtime versions and update them together.
-->

## वेबसाईट नियंत्रित करणे {#controlling-the-website}

<!--
## Controlling the website
-->

आता आपल्याकडे `client` ऑब्जेक्ट आहे, त्यामुळे iframe मधील वेबसाईट नियंत्रित करण्यासाठी आपण तो वापरू शकता. हे करण्याचे तीन मार्ग आहेत:

- [प्लेग्राउंड API क्लायंट](/developers/apis/javascript-api/playground-api-client)
- [ब्लूप्रिंट JSON](/developers/apis/javascript-api/blueprint-json-in-api-client)
- [ब्लूप्रिंट फंक्शन्स](/developers/apis/javascript-api/blueprint-functions-in-api-client)

<!--
Now that you have a `client` object, you can use it to control the website inside the iframe. There are three ways to do that:

- [Playground API Client](/developers/apis/javascript-api/playground-api-client)
- [Blueprint JSON](/developers/apis/javascript-api/blueprint-json-in-api-client)
- [Blueprint functions](/developers/apis/javascript-api/blueprint-functions-in-api-client)
-->

## डीबगिंग आणि टेस्टिंग {#debugging-and-testing}

<!--
## Debugging and testing
-->

झटपट टेस्टिंग आणि डीबगिंगसाठी, `index.html` आणि `remote.html` हे दोन्ही JavaScript API क्लायंट `window.playground` म्हणून उपलब्ध करून देतात.

<!--
For quick testing and debugging, the JavaScript API client is exposed as `window.playground` by both `index.html` and `remote.html`.
-->

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

लक्षात घ्या की `index.html` आणि `remote.html` ह्या दोन्हींमध्ये `playground` हा Proxy ऑब्जेक्ट आहे, त्यामुळे ब्राउझर त्याच्या मेथड्स ऑटोकम्प्लीट करू शकणार नाही.

<!--
Note that `playground` is a Proxy object in both `index.html` and `remote.html`, so the browser may not autocomplete its methods.
-->

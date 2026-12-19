---
title: API चा आढावा
slug: /developers/apis/
---

## वर्डप्रेस प्लेग्राउंड API चा आढावा {#wordpress-playground-apis-overview}

<!--
## WordPress Playground APIs overview
-->

वर्डप्रेस प्लेग्राउंड काही API उपलब्ध करून देते, ज्यांचा वापर करून आपण प्लेग्राउंडसोबत संवाद साधू शकता:

<!--
WordPress Playground exposes a few APIs that you can use to interact with the Playground:
-->

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

### Query API {#query-api}

<!--
### Query API
-->

URL बदलून मूलभूत क्रिया करता येतात, उदाहरणार्थ coblocks प्लगईन आधीच इन्स्टॉल करण्याची पद्धत अशी आहे:

<!--
Basic operations can be done by adjusting the URL, for example here's how you can preinstall a coblocks plugin:
-->

[https://playground.wordpress.net/?plugin=coblocks](https://playground.wordpress.net/?plugin=coblocks)

किंवा एखादी थिम:

<!--
Or a theme:
-->

[https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant)

ह्याला [Query API](/developers/apis/query-api/) म्हणतात आणि त्याविषयी अधिक माहिती आपण [इथे](/developers/apis/query-api/) जाणून घेऊ शकता. आपल्याला आवडेल असा URL तयार झाला की, आपण तो iframe वापरून आपल्या वेबसाईटमध्ये एम्बेड करू शकता:

<!--
This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/). Once you have a URL that you like, you can embed it in your website using an iframe:
-->

```html
<iframe style="width: 800px; height: 500px;" src="https://playground.wordpress.net/?plugin=coblocks"></iframe>
```

<div class="callout callout-info">

अधिक माहितीसाठी [Query API](/developers/apis/query-api) विभाग पाहा.

<!--
Check the [Query API](/developers/apis/query-api) section for more info.
-->

</div>

### ब्लूप्रिंट्स {#blueprints}

<!--
### Blueprints
-->

आपल्याला प्लेग्राउंडवर अधिक नियंत्रण हवे असेल, तर आपण JSON ब्लूप्रिंट्स वापरू शकता. उदाहरणार्थ, पोस्ट तयार करून प्लगईन इन्स्टॉल कसा करावा ते येथे आहे:

<!--
If you need more control over your Playground, you can use JSON Blueprints. For example, here's how to create a post and install a plugin:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample
display={`{
  "steps": [
    {
      "step": "login"
    },
    {
      "step": "installPlugin",
      "pluginData": {
        "resource": "wordpress.org/plugins",
        "slug": "friends"
      }
    },
    {
      "step": "runPHP",
      "code": "<?php require_once '/wordpress/wp-load.php'; wp_insert_post(array('post_title' => 'Post title', 'post_content' => 'Post content', 'post_status' => 'publish', 'post_author' => 1)); ?>"
    }
  ]
}` }
blueprint={{
		"steps": [
            {
                "step": "login"
            },
            {
            step: 'installPlugin',
                pluginData: {
                    resource: 'wordpress.org/plugins',
                    slug: 'friends',
                },
            },
			{
				"step": "runPHP",
				"code": `<?php
require_once '/wordpress/wp-load.php';
wp_insert_post(array(
'post_title' => 'Post title',
'post_content' => 'Post content',
'post_status' => 'publish',
'post_author' => 1
));
`
}
]
}} />

<p></p>

<div class="callout callout-info">

वर्डप्रेस प्लेग्राउंडमध्ये ब्लूप्रिंट्सची भूमिका महत्त्वाची आहे, त्यामुळे त्यांचा स्वतंत्र डॉक्युमेन्टेशन विभाग आहे. JSON ब्लूप्रिंट्सविषयी अधिक माहिती [ब्लूप्रिंट्स डॉक्युमेन्टेशन विभागात](/blueprints) जाणून घ्या.

<!--
Blueprints play a significant role in WordPress Playground, so they have their own dedicated documentation hub. Learn more about JSON Blueprints at the [Blueprints Docs Hub](/blueprints).
-->

</div>

### Sites API {#sites-api}

<!--
### Sites API
-->

[playground.wordpress.net](https://playground.wordpress.net) येथील प्लेग्राउंड वेबसाईट `window.playgroundSites` ऑब्जेक्ट उपलब्ध करून देते, ज्याद्वारे Dock मधील **Playgrounds** पॅनमध्ये दिसणाऱ्या साईट्स व्यवस्थापित करता येतात – त्यांची यादी करणे, नवीन साईट्स तयार करणे, तात्पुरत्या साईट्स OPFS किंवा लोकल डिस्कवर कायम ठेवणे, त्यांच्यामध्ये स्विच करणे आणि PHP आवृत्ती किंवा नेटवर्किंग बदलणे.

<!--
The Playground website at [playground.wordpress.net](https://playground.wordpress.net) exposes a `window.playgroundSites` object for managing the sites shown in the Dock's **Playgrounds** pane — listing them, creating new ones, persisting temporary sites to OPFS or local disk, switching between them, and changing PHP version or networking.
-->

```javascript
await playgroundSites.createNewTemporarySite('demo', { phpVersion: '8.4' });
await playgroundSites.saveInBrowser('My demo site');
const client = playgroundSites.getClient();
```

<div class="callout callout-info">

अधिक माहितीसाठी [Sites API](/developers/apis/sites-api) विभाग पाहा.

<!--
Check the [Sites API](/developers/apis/sites-api) section for more info.
-->

</div>

### JavaScript API {#javascript-api}

<!--
### JavaScript API
-->

`@wp-playground/client` पॅकेज JavaScript API पुरवते, ज्याचा वापर करून आपण आपला प्लेग्राउंड इन्स्टन्स पूर्णपणे नियंत्रित करू शकता. आपण काय करू शकता याचे हे एक साधे उदाहरण:

<!--
The `@wp-playground/client` package provides a JavaScript API you can use to fully control your Playground instance. Here's a simple example of what you can do:
-->

```html
<iframe id="wp" style="width: 100%; height: 300px; border: 1px solid #000;"></iframe>
<script type="module">
	const { startPlaygroundWeb } = await import('https://playground.wordpress.net/client/index.js');

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: `https://playground.wordpress.net/remote.html`,
	});
	// Let's wait until Playground is fully loaded
	await client.isReady();
</script>
```

<div class="callout callout-info">

अधिक माहितीसाठी [JavaScript API](/developers/apis/javascript-api/) विभाग पाहा.

<!--
Check the [JavaScript API](/developers/apis/javascript-api/) section for more info.
-->

</div>

## प्लेग्राउंड API च्या संकल्पना {#playground-apis-concepts}

<!--
## Playground APIs Concepts
-->

ब्राउझरमधील वर्डप्रेस प्लेग्राउंड म्हणजे सर्वस्वी लिंक्स आणि iframe. आपण कोणताही API निवडला, तरी त्याचा वापर पुढीलपैकी एका प्रकारे कराल:

<!--
WordPress Playground in the browser is all about links and iframes. Regardless of which API you choose, you will use it in one of the following ways:
-->

### प्लेग्राउंड साईटची लिंक {#link-to-the-playground-site}

<!--
### Link to the Playground site
-->

आपण https://playground.wordpress.net/ ही लिंक बदलून वर्डप्रेस प्लेग्राउंड सानुकूल करू शकता. उदाहरणार्थ, आपण पोस्ट तयार करू शकता, विशिष्ट प्लगईन मागवू शकता किंवा कोणताही PHP कोड चालवू शकता.

<!--
You can customize WordPress Playground by modifying the https://playground.wordpress.net/ link. You can, for example, create a post, request a specific plugin, or run any PHP code.
-->

अशी लिंक तयार करण्यासाठी [Query API](/developers/apis/query-api) (सोपे) किंवा [JSON ब्लूप्रिंट्स API](/blueprints) (मध्यम) वापरा.

<!--
To prepare such a link, use either the [Query API](/developers/apis/query-api) (easy) or the [JSON Blueprints API](/blueprints) (medium).
-->

ती तयार झाली की, फक्त आपल्या साईटवर पोस्ट करा. उदाहरणार्थ, ट्यूटोरियलमधील "स्वतः करून पाहा" बटणासाठी ती उत्तम आहे.

<!--
Once it's ready, simply post it on your site. It makes a great "Try it yourself" button in a tutorial, for example.
-->

### `<iframe>` मध्ये एम्बेड करा {#embed-in-an-iframe}

<!--
### Embed in an `<iframe>`
-->

वर्डप्रेस प्लेग्राउंड आपल्या ॲपमध्ये `<iframe>` वापरून एम्बेड करता येते:

<!--
WordPress Playground can be embedded in your app using an `<iframe>`:
-->

```html
<iframe src="https://playground.wordpress.net/"></iframe>
```

तो प्लेग्राउंड इन्स्टन्स सानुकूल करण्यासाठी आपण हे करू शकता:

<!--
To customize that Playground instance, you can:
-->

- [Query API](/developers/apis/query-api) (सोपे) किंवा [JSON ब्लूप्रिंट्स API](/blueprints) (मध्यम) वापरून तयार केलेल्या विशेष लिंकवरून तो लोड करा.
- [JavaScript API](/developers/apis/javascript-api/) वापरून तो नियंत्रित करा.

<!--
- Load it from a special link prepared using the [Query API](/developers/apis/query-api) (easy) or the [JSON Blueprints API](/blueprints) (medium).
- Control it using the [JavaScript API](/developers/apis/javascript-api/).
-->

JavaScript API सर्वाधिक नियंत्रण देते, पण प्लेग्राउंड क्लायंट लायब्ररी लोड करावी लागत असल्यामुळे तो सर्वात कमी सोयीचा पर्यायही आहे.

<!--
The JavaScript API gives you the most control, but it is also the least convenient option as it requires loading the Playground Client library.
-->

<div class="callout callout-warning">

**डेमो साईटबाबत काळजी घ्या**

<!--
**Careful with the demo site**
-->

https://playground.wordpress.net ही साईट समुदायाला पाठबळ देण्यासाठी आहे, पण रहदारी लक्षणीयरीत्या वाढल्यास ती चालू राहील याची कोणतीही हमी नाही.

<!--
The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.
-->

आपल्याला विशिष्ट उपलब्धता हवी असल्यास, आपण [स्वतःचे वर्डप्रेस प्लेग्राउंड होस्ट](/developers/architecture/host-your-own-playground) करावे.

<!--
If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).
-->

</div>

### ब्राउझर API {#browser-apis}

<!--
### Browser APIs
-->

ब्राउझरमध्ये पुढील प्लेग्राउंड API उपलब्ध आहेत:

<!--
The following Playground APIs are available in the browser:
-->

- [Query API](/developers/apis/query-api) फक्त क्वेरी पॅरामीटर्स वापरून मूलभूत क्रिया करण्यास सक्षम करते
- [ब्लूप्रिंट्स API](/blueprints) साध्या JSON फाईलद्वारे आपल्याला उत्तम प्रमाणात नियंत्रण देते
- [Sites API](/developers/apis/sites-api) playground.wordpress.net वर चालणाऱ्या स्क्रिप्ट्सना जतन केलेल्या साईट्स व्यवस्थापित करू देते
- [JavaScript API](/developers/apis/javascript-api) npm पॅकेजमधील JavaScript क्लायंटद्वारे आपल्याला संपूर्ण नियंत्रण देते

<!--
- [Query API](/developers/apis/query-api) enables basic operations using only query parameters
- [Blueprints API](/blueprints) gives you a great degree of control with a simple JSON file
- [Sites API](/developers/apis/sites-api) lets scripts running on playground.wordpress.net manage saved sites
- [JavaScript API](/developers/apis/javascript-api) gives you full control via a JavaScript client from an npm package
-->

### Node.js मध्ये {#in-nodejs}

<!--
### In Node.js
-->

Node.js मध्ये पुढील प्लेग्राउंड API उपलब्ध आहेत:

<!--
The following Playground APIs are available in Node.js:
-->

- [JSON ब्लूप्रिंट्स API](/blueprints)
- [JavaScript API](/developers/apis/javascript-api/)

<!--
- [JSON Blueprints API](/blueprints)
- [JavaScript API](/developers/apis/javascript-api/)
-->

हे API त्यांच्या वेब समकक्षांसारखेच आहेत, पण अपेक्षेप्रमाणेच ते लिंक्स किंवा iframe वर आधारित नाहीत.

<!--
These APIs are very similar to their web counterparts, but, unsurprisingly, they are not based on links or iframes.
-->

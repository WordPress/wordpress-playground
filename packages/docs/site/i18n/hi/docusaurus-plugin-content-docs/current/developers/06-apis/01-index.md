---
title: API का अवलोकन
slug: /developers/apis/
---

<!-- ## WordPress Playground APIs overview -->

## WordPress Playground API का अवलोकन {#wordpress-playground-apis-overview}

<!-- WordPress Playground exposes a few APIs that you can use to interact with the Playground: -->

WordPress Playground कुछ API उपलब्ध कराता है, जिनसे आप Playground के साथ काम कर सकते हैं:

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

<!-- ### Query API -->

### Query API {#query-api}

<!-- Basic operations can be done by adjusting the URL, for example here's how you can preinstall a coblocks plugin: -->

बुनियादी काम URL बदलकर किए जा सकते हैं। उदाहरण के लिए, coblocks प्लगइन को पहले से इंस्टॉल करने का तरीका यह है:

<!-- [https://playground.wordpress.net/?plugin=coblocks](https://playground.wordpress.net/?plugin=coblocks) -->

[https://playground.wordpress.net/?plugin=coblocks](https://playground.wordpress.net/?plugin=coblocks)

<!-- Or a theme: -->

या कोई थीम:

<!-- [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant) -->

[https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant)

<!-- This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/). Once you have a URL that you like, you can embed it in your website using an iframe: -->

इसे [Query API](/developers/apis/query-api/) कहते हैं, और इसके बारे में आप [यहाँ](/developers/apis/query-api/) और जान सकते हैं। पसंद का URL मिल जाए, तो आप उसे iframe की मदद से अपनी वेबसाइट में एम्बेड कर सकते हैं:

```html
<iframe style="width: 800px; height: 500px;" src="https://playground.wordpress.net/?plugin=coblocks"></iframe>
```

<div class="callout callout-info">

<!-- Check the [Query API](/developers/apis/query-api) section for more info. -->

ज़्यादा जानकारी के लिए [Query API](/developers/apis/query-api) सेक्शन देखें।

</div>

<!-- ### Blueprints -->

### ब्लूप्रिंट {#blueprints}

<!-- If you need more control over your Playground, you can use JSON Blueprints. For example, here's how to create a post and install a plugin: -->

अगर आपको अपने Playground पर ज़्यादा नियंत्रण चाहिए, तो आप JSON ब्लूप्रिंट इस्तेमाल कर सकते हैं। उदाहरण के लिए, पोस्ट बनाने और प्लगइन इंस्टॉल करने का तरीका यह है:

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

<!-- Blueprints play a significant role in WordPress Playground, so they have their own dedicated documentation hub. Learn more about JSON Blueprints at the [Blueprints Docs Hub](/blueprints). -->

WordPress Playground में ब्लूप्रिंट की बड़ी भूमिका है, इसलिए उनका अपना अलग डॉक्यूमेंटेशन हब है। JSON ब्लूप्रिंट के बारे में और जानने के लिए [ब्लूप्रिंट डॉक्स हब](/blueprints) देखें।

</div>

<!-- ### Sites API -->

### Sites API {#sites-api}

<!-- The Playground website at [playground.wordpress.net](https://playground.wordpress.net) exposes a `window.playgroundSites` object for managing the sites shown in the Dock's **Playgrounds** pane — listing them, creating new ones, persisting temporary sites to OPFS or local disk, switching between them, and changing PHP version or networking. -->

[playground.wordpress.net](https://playground.wordpress.net) पर Playground वेबसाइट एक `window.playgroundSites` ऑब्जेक्ट देती है। इससे Dock के **Playgrounds** पैन में दिखने वाली साइटें मैनेज की जा सकती हैं: उनकी सूची देखना, नई साइट बनाना, अस्थायी साइटों को OPFS या लोकल डिस्क में सेव करना, एक साइट से दूसरी पर जाना, और PHP संस्करण या नेटवर्किंग बदलना।

```javascript
await playgroundSites.createNewTemporarySite('demo', { phpVersion: '8.4' });
await playgroundSites.saveInBrowser('My demo site');
const client = playgroundSites.getClient();
```

<div class="callout callout-info">

<!-- Check the [Sites API](/developers/apis/sites-api) section for more info. -->

ज़्यादा जानकारी के लिए [Sites API](/developers/apis/sites-api) सेक्शन देखें।

</div>

<!-- ### JavaScript API -->

### JavaScript API {#javascript-api}

<!-- The `@wp-playground/client` package provides a JavaScript API you can use to fully control your Playground instance. Here's a simple example of what you can do: -->

`@wp-playground/client` पैकेज एक JavaScript API देता है, जिससे आप अपने Playground इंस्टेंस को पूरी तरह नियंत्रित कर सकते हैं। आप क्या-क्या कर सकते हैं, इसका एक आसान उदाहरण यह है:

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

<!-- Check the [JavaScript API](/developers/apis/javascript-api/) section for more info. -->

ज़्यादा जानकारी के लिए [JavaScript API](/developers/apis/javascript-api/) सेक्शन देखें।

</div>

<!-- ## Playground APIs Concepts -->

## Playground API की अवधारणाएँ {#playground-apis-concepts}

<!-- WordPress Playground in the browser is all about links and iframes. Regardless of which API you choose, you will use it in one of the following ways: -->

ब्राउज़र में WordPress Playground का सारा काम लिंक और iframe पर टिका है। आप कोई भी API चुनें, उसे इनमें से किसी एक तरीके से इस्तेमाल करेंगे:

<!-- ### Link to the Playground site -->

### Playground साइट का लिंक {#link-to-the-playground-site}

<!-- You can customize WordPress Playground by modifying the https://playground.wordpress.net/ link. You can, for example, create a post, request a specific plugin, or run any PHP code. -->

आप https://playground.wordpress.net/ लिंक में बदलाव करके WordPress Playground को अपनी ज़रूरत के हिसाब से बदल सकते हैं। उदाहरण के लिए, आप कोई पोस्ट बना सकते हैं, कोई खास प्लगइन लोड करवा सकते हैं, या कोई भी PHP कोड चला सकते हैं।

<!-- To prepare such a link, use either the [Query API](/developers/apis/query-api) (easy) or the [JSON Blueprints API](/blueprints) (medium). -->

ऐसा लिंक तैयार करने के लिए [Query API](/developers/apis/query-api) (आसान) या [JSON Blueprints API](/blueprints) (मध्यम) इस्तेमाल करें।

<!-- Once it's ready, simply post it on your site. It makes a great "Try it yourself" button in a tutorial, for example. -->

लिंक तैयार हो जाए, तो उसे बस अपनी साइट पर डाल दें। उदाहरण के लिए, किसी ट्यूटोरियल में यह "खुद आज़माएँ" बटन के लिए बढ़िया रहता है।

<!-- ### Embed in an `<iframe>` -->

### `<iframe>` में एम्बेड करना {#embed-in-an-iframe}

<!-- WordPress Playground can be embedded in your app using an `<iframe>`: -->

WordPress Playground को `<iframe>` की मदद से आपके ऐप में एम्बेड किया जा सकता है:

```html
<iframe src="https://playground.wordpress.net/"></iframe>
```

<!-- To customize that Playground instance, you can: -->

उस Playground इंस्टेंस को अपनी ज़रूरत के हिसाब से बदलने के लिए आप:

<!-- - Load it from a special link prepared using the [Query API](/developers/apis/query-api) (easy) or the [JSON Blueprints API](/blueprints) (medium).
- Control it using the [JavaScript API](/developers/apis/javascript-api/). -->

- उसे [Query API](/developers/apis/query-api) (आसान) या [JSON Blueprints API](/blueprints) (मध्यम) से तैयार किए गए खास लिंक से लोड कर सकते हैं।
- [JavaScript API](/developers/apis/javascript-api/) से उसे नियंत्रित कर सकते हैं।

<!-- The JavaScript API gives you the most control, but it is also the least convenient option as it requires loading the Playground Client library. -->

JavaScript API आपको सबसे ज़्यादा नियंत्रण देता है, लेकिन यह सबसे कम सुविधाजनक विकल्प भी है, क्योंकि इसके लिए Playground Client लाइब्रेरी लोड करनी पड़ती है।

<div class="callout callout-warning">

<!-- **Careful with the demo site** -->

**डेमो साइट को लेकर सावधान रहें**

<!-- The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly. -->

https://playground.wordpress.net पर मौजूद साइट समुदाय की मदद के लिए है, लेकिन ट्रैफ़िक बहुत ज़्यादा बढ़ने पर इसके चलते रहने की कोई गारंटी नहीं है।

<!-- If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground). -->

अगर आपको भरोसेमंद उपलब्धता चाहिए, तो आपको [अपना खुद का WordPress Playground होस्ट करना](/developers/architecture/host-your-own-playground) चाहिए।

</div>

<!-- ### Browser APIs -->

### ब्राउज़र API {#browser-apis}

<!-- The following Playground APIs are available in the browser: -->

ब्राउज़र में ये Playground API उपलब्ध हैं:

<!-- - [Query API](/developers/apis/query-api) enables basic operations using only query parameters
- [Blueprints API](/blueprints) gives you a great degree of control with a simple JSON file
- [Sites API](/developers/apis/sites-api) lets scripts running on playground.wordpress.net manage saved sites
- [JavaScript API](/developers/apis/javascript-api) gives you full control via a JavaScript client from an npm package -->

- [Query API](/developers/apis/query-api) से सिर्फ़ क्वेरी पैरामीटर के ज़रिए बुनियादी काम किए जा सकते हैं
- [Blueprints API](/blueprints) एक आसान JSON फ़ाइल से आपको काफ़ी नियंत्रण देता है
- [Sites API](/developers/apis/sites-api) से playground.wordpress.net पर चल रही स्क्रिप्ट सेव की गई साइटें मैनेज कर सकती हैं
- [JavaScript API](/developers/apis/javascript-api) npm पैकेज वाले JavaScript क्लाइंट के ज़रिए आपको पूरा नियंत्रण देता है

<!-- ### In Node.js -->

### Node.js में {#in-nodejs}

<!-- The following Playground APIs are available in Node.js: -->

Node.js में ये Playground API उपलब्ध हैं:

<!-- - [JSON Blueprints API](/blueprints)
- [JavaScript API](/developers/apis/javascript-api/) -->

- [JSON Blueprints API](/blueprints)
- [JavaScript API](/developers/apis/javascript-api/)

<!-- These APIs are very similar to their web counterparts, but, unsurprisingly, they are not based on links or iframes. -->

ये API अपने वेब वाले रूपों से काफ़ी मिलते-जुलते हैं, लेकिन ज़ाहिर है कि ये लिंक या iframe पर आधारित नहीं हैं।

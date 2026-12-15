---
title: ब्लूप्रिंट JSON और API क्लाइंट
slug: /developers/apis/javascript-api/blueprint-json-in-api-client
---

<!-- # Blueprints JSON and the API Client -->

# ब्लूप्रिंट JSON और API क्लाइंट

<!-- The Playground API client can be initialized with a [JSON Blueprint](/blueprints). This is a convenient way of preconfiguring it in any way you like without worrying about progress bars and fetching remote files. -->

Playground API क्लाइंट को एक [JSON ब्लूप्रिंट](/blueprints) के साथ शुरू किया जा सकता है। इससे आप प्रोग्रेस बार और रिमोट फ़ाइलें लाने की चिंता किए बिना इसे अपनी पसंद के हिसाब से पहले से कॉन्फ़िगर कर सकते हैं।

<!-- Add an iframe with the `wp` ID to your page: -->

अपने पेज में `wp` ID वाला एक iframe जोड़ें:

```html
<iframe id="wp"></iframe>
```

```ts
import { startPlaygroundWeb } from 'https://playground.wordpress.net/client/index.js';

const iframe = document.querySelector<HTMLIFrameElement>('iframe#wp');
if (!iframe) {
	throw new Error('Could not find <iframe id="wp"> on the page.');
}

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://playground.wordpress.net/remote.html`,
	blueprint: {
		preferredVersions: {
			wp: 'latest',
			php: '8.3',
		},
		steps: [
			{ step: 'login' },
			{
				step: 'installPlugin',
				pluginData: {
					resource: 'wordpress.org/plugins',
					slug: 'gutenberg',
				},
			},
		],
	},
});
await client.isReady();
```

<!-- To run a JSON Blueprint during initialization, pass it in the `blueprint` option of `startPlaygroundWeb()`. -->

शुरुआत के दौरान JSON ब्लूप्रिंट चलाने के लिए उसे `startPlaygroundWeb()` के `blueprint` विकल्प में दें।

<!-- If this is sufficient for your needs, read more about [JSON Blueprints](/blueprints). -->

अगर आपकी ज़रूरत इतने से पूरी हो जाती है, तो [JSON ब्लूप्रिंट](/blueprints) के बारे में और पढ़ें।

<!-- If you need to work with an already initialized client, you should look into [Blueprint functions](/developers/apis/javascript-api/blueprint-functions-in-api-client). -->

अगर आपको पहले से शुरू हो चुके क्लाइंट के साथ काम करना है, तो [ब्लूप्रिंट फ़ंक्शन](/developers/apis/javascript-api/blueprint-functions-in-api-client) देखें।

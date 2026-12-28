---
title: API क्लायंटसोबत JSON ब्लूप्रिंट्स वापरणे
description: JSON ब्लूप्रिंट वापरून वर्डप्रेस प्लेग्राउंड सेट करा. PHP आणि वर्डप्रेसच्या आवृत्त्या निश्चित करा, लॉग इन करा आणि सुरू होतानाच प्लगईन इन्स्टॉल करा.
slug: /developers/apis/javascript-api/blueprint-json-in-api-client
---

# ब्लूप्रिंट्स JSON आणि API क्लायंट

<!--
# Blueprints JSON and the API Client
-->

प्लेग्राउंड API क्लायंट [JSON ब्लूप्रिंट](/blueprints) वापरून इनिशियलाइझ करता येतो. प्रोग्रेस बार्स आणि रिमोट फाईल्स मिळवण्याची चिंता न करता, आपल्याला हवे त्या पद्धतीने तो आधीच कॉनफिगर करण्याचा हा एक सोयीस्कर मार्ग आहे.

<!--
The Playground API client can be initialized with a [JSON Blueprint](/blueprints). This is a convenient way of preconfiguring it in any way you like without worrying about progress bars and fetching remote files.
-->

आपल्या पृष्ठावर `wp` ID असलेला iframe जोडा:

<!--
Add an iframe with the `wp` ID to your page:
-->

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

इनिशियलायझेशनदरम्यान JSON ब्लूप्रिंट चालवण्यासाठी, तो `startPlaygroundWeb()` च्या `blueprint` पर्यायात द्या.

<!--
To run a JSON Blueprint during initialization, pass it in the `blueprint` option of `startPlaygroundWeb()`.
-->

आपल्या गरजांसाठी एवढे पुरेसे असल्यास, [JSON ब्लूप्रिंट्स](/blueprints) बद्दल अधिक वाचा.

<!--
If this is sufficient for your needs, read more about [JSON Blueprints](/blueprints).
-->

आधीच इनिशियलाइझ झालेल्या क्लायंटसोबत काम करायचे असल्यास, [ब्लूप्रिंट फंक्शन्स](/developers/apis/javascript-api/blueprint-functions-in-api-client) पाहा.

<!--
If you need to work with an already initialized client, you should look into [Blueprint functions](/developers/apis/javascript-api/blueprint-functions-in-api-client).
-->

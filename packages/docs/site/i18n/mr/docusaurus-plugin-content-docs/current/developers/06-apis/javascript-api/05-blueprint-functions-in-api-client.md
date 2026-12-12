---
title: API क्लायंटसोबत ब्लूप्रिंट स्टेप फंक्शन्स वापरणे
description: वर्डप्रेस प्लेग्राउंडमध्ये लॉग इन करण्यासाठी आणि ZIP आर्काइव्हमधून प्लगईन इन्स्टॉल करण्यासाठी JavaScript मध्ये ब्लूप्रिंट स्टेप फंक्शन्स कॉल करा.
slug: /developers/apis/javascript-api/blueprint-functions-in-api-client
---

# ब्लूप्रिंट्स फंक्शन्स आणि API क्लायंट

<!--
# Blueprints Functions and the API Client
-->

JSON ऑब्जेक्टमध्ये घोषित करता येणारी प्रत्येक ब्लूप्रिंट स्टेप एक हँडलर फंक्शनही पुरवते, जे थेट वापरता येते.

<!--
Every Blueprint step you can declare in the JSON object also provides a handler function that can be used directly.
-->

उदाहरणार्थ:

<!--
For example:
-->

```ts
import { startPlaygroundWeb, login, installPlugin } from 'https://playground.wordpress.net/client/index.js';

const client = await startPlaygroundWeb({
	iframe: document.getElementById('wp'),
	remoteUrl: `https://playground.wordpress.net/remote.html`,
});
await client.isReady();

await login(client, {
	username: 'admin',
});

// The URL of your plugin's ZIP file.
const pluginUrl = 'https://example.com/my-plugin.zip';
const response = await fetch(pluginUrl);
await installPlugin(client, {
	// Resources can only be used with JSON Blueprints.
	// If you use functions, you must provide the resolved
	// file.
	pluginData: new File([await response.blob()], 'my-plugin.zip'),
});
```

अधिक माहिती आणि लाइव्ह उदाहरणांसाठी [ब्लूप्रिंट स्टेप्स पृष्ठ](/blueprints/steps) ला भेट द्या.

<!--
For more information and live examples visit the [Blueprints Steps page](/blueprints/steps).
-->

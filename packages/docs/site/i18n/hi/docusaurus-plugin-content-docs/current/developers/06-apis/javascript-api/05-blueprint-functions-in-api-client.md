---
title: ब्लूप्रिंट फ़ंक्शन और API क्लाइंट
slug: /developers/apis/javascript-api/blueprint-functions-in-api-client
---

<!-- # Blueprints Functions and the API Client -->

# ब्लूप्रिंट फ़ंक्शन और API क्लाइंट

<!-- Every Blueprint step you can declare in the JSON object also provides a handler function that can be used directly. -->

JSON ऑब्जेक्ट में घोषित किए जा सकने वाले हर ब्लूप्रिंट स्टेप का एक हैंडलर फ़ंक्शन भी होता है, जिसे सीधे इस्तेमाल किया जा सकता है।

<!-- For example: -->

उदाहरण के लिए:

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

<!-- For more information and live examples visit the [Blueprints Steps page](/blueprints/steps). -->

ज़्यादा जानकारी और लाइव उदाहरणों के लिए [ब्लूप्रिंट स्टेप पेज](/blueprints/steps) देखें।

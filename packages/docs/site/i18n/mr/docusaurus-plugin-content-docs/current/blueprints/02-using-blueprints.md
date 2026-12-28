---
title: ब्लूप्रिंट्स वापरणे
slug: /blueprints/using-blueprints
description: URL फ्रॅगमेंट, क्वेरी पॅरामीटर, बंडल्स आणि JavaScript API यांसह ब्लूप्रिंट्स वापरण्याचे विविध मार्ग जाणून घ्या.
---

# ब्लूप्रिंट्स वापरणे {#using-blueprints}

<!--
# Using Blueprints
-->

आपण पुढीलपैकी कोणत्याही एका प्रकारे ब्लूप्रिंट्स वापरू शकता:

<!--
You can use Blueprints in one of the following ways:
-->

- प्लेग्राउंड डॉकमध्ये **New → Blueprint gallery** उघडा आणि एखादे उदाहरण निवडा.
- **New → From a URL** उघडा आणि सार्वजनिक ब्लूप्रिंट JSON किंवा ZIP बंडलची URL टाका.
- ब्राउझरमध्येच ब्लूप्रिंट लिहिण्यासाठी **New → Write a Blueprint** उघडा.
- सध्याच्या प्लेग्राउंडचा ब्लूप्रिंट पाहण्यासाठी किंवा संपादित करण्यासाठी **Blueprint** उघडा.
- ब्लूप्रिंट URL फ्रॅगमेंट म्हणून पाठवा.
- `blueprint-url` पॅरामीटर वापरून URL मधून ब्लूप्रिंट लोड करा.
- ब्लूप्रिंट बंडल्स (ZIP फाईल्स किंवा डिरेक्टरीज) वापरा.
- JavaScript API वापरा.

<!--
- Open **New → Blueprint gallery** in the Playground Dock and choose an example.
- Open **New → From a URL** and enter a public Blueprint JSON or ZIP bundle URL.
- Open **New → Write a Blueprint** to author a Blueprint in the browser.
- Open **Blueprint** to inspect or edit the current Playground's Blueprint.
- Pass a Blueprint as a URL fragment.
- Load a Blueprint from a URL using the `blueprint-url` parameter.
- Use Blueprint bundles (ZIP files or directories).
- Use the JavaScript API.
-->

प्लेग्राउंड URL मध्ये `mcp-port` पॅरामीटर असल्यास, URL फ्रॅगमेंट म्हणून किंवा `blueprint-url` पॅरामीटरद्वारे पाठवलेले ब्लूप्रिंट्स प्लेग्राउंड नाकारते. MCP सर्व्हर सक्रिय असताना प्रॉम्प्ट इंजेक्शन टाळण्यासाठी असे केले जाते. ह्या पद्धतीने ब्लूप्रिंट लोड करण्यासाठी URL मधून `mcp-port` काढून टाका.

<!--
When the Playground URL includes the `mcp-port` parameter, Playground rejects Blueprints passed as a URL fragment or through the `blueprint-url` parameter. This prevents prompt injection while the MCP server is active. Remove `mcp-port` from the URL to load a Blueprint this way.
-->

![ब्लूप्रिंट गॅलरी निवडलेले New Playground पॅनल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

<!--
![The New Playground pane with the Blueprint gallery selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)
-->

## URL फ्रॅगमेंट {#url-fragment}

<!--
## URL Fragment
-->

ब्लूप्रिंट्स वापरायला सुरुवात करण्याचा सर्वात सोपा मार्ग म्हणजे वर्डप्रेस प्लेग्राउंड वेबसाईटच्या URL "फ्रॅगमेंट" मध्ये ब्लूप्रिंट पेस्ट करणे, उदा. `https://playground.wordpress.net/#{"preferredVersions...`.

<!--
The easiest way to start using Blueprints is to paste one into the URL "fragment" on WordPress Playground website, e.g. `https://playground.wordpress.net/#{"preferredVersions...`.
-->

उदाहरणार्थ, वर्डप्रेस आणि PHP च्या विशिष्ट आवृत्त्यांसह प्लेग्राउंड तयार करण्यासाठी आपण पुढील ब्लूप्रिंट वापराल:

<!--
For example, to create a Playground with specific versions of WordPress and PHP you would use the following Blueprint:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}
```

आणि नंतर आपण
`https://playground.wordpress.net/#{"preferredVersions":{"php":"8.3","wp":"6.5"}}` वर जाल.

<!--
And then you would go to
`https://playground.wordpress.net/#{"preferredVersions":{"php":"8.3","wp":"6.5"}}`.
-->

<div class="callout callout-tip">

JavaScript मध्ये, [`JSON.stringify`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) आणि [`JSON.parse`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) वापरून आपण कोणत्याही ब्लूप्रिंट JSON ची संक्षिप्त आवृत्ती मिळवू शकता.
उदाहरण:

<!--
In Javascript, you can get a compact version of any blueprint JSON with [`JSON.stringify`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) and [`JSON.parse`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
Example:
-->

```js
const blueprintJson = `{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}`;
const minifiedBlueprintJson = JSON.stringify(JSON.parse(blueprintJson)); // {"$schema":"https://playground.wordpress.net/blueprint-schema.json","preferredVersions":{"php":"8.3","wp":"6.5"}}
const encodedBlueprint = encodeURIComponent(minifiedBlueprintJson);
const playgroundUrl = `https://playground.wordpress.net/#${encodedBlueprint}`;
```

</div>

सोबत सराव करण्यासाठी आपल्याला लिंक्स पेस्ट कराव्या लागणार नाहीत. आम्ही "Try it out" बटण असलेली कोड उदाहरणे वापरू, जे उदाहरणे आपल्यासाठी आपोआप चालवेल:

<!--
You won't have to paste links to follow along. We'll use code examples with a "Try it out" button that will automatically run the examples for you:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample justButton={true} blueprint={{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}} />

### एन्कोड केलेले ब्लूप्रिंट फ्रॅगमेंट्स {#encoded-blueprint-fragments}

<!--
### Encoded Blueprint fragments
-->

JavaScript किंवा ऑटोमेशन साधनांमधून प्लेग्राउंड लिंक्स तयार करताना, मिनिफाय केलेले JSON `encodeURIComponent()` ने एकदाच एन्कोड करा आणि ते `#` नंतर जोडा:

<!--
When you create Playground links from JavaScript or automation tools, encode the minified JSON once with `encodeURIComponent()` and append it after `#`:
-->

```js
const blueprint = {
	$schema: 'https://playground.wordpress.net/blueprint-schema.json',
	preferredVersions: {
		php: '8.3',
		wp: '6.5',
	},
};
const playgroundUrl = `https://playground.wordpress.net/#${encodeURIComponent(JSON.stringify(blueprint))}`;
```

प्लेग्राउंड Base64-एन्कोड केलेल्या ब्लूप्रिंट्सलाही समर्थन देते. एखादा प्लॅटफॉर्म JSON फ्रॅगमेंट्समध्ये बदल करत असल्यास किंवा आपल्याला संक्षिप्त, कॉपी करता येणारी लिंक हवी असल्यास Base64 उपयुक्त ठरते. उदाहरणार्थ, वरील ब्लूप्रिंट Base64 फॉरमॅटमध्ये असा आहे: `eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19`.

<!--
Playground also supports Base64-encoded Blueprints. Base64 is useful when a platform modifies JSON fragments or when you want a compact, copyable link. For example, that's the above Blueprint in Base64 format: `eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19`.
-->

तो चालवण्यासाठी, https://playground.wordpress.net/#eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19 वर जा

<!--
To run it, go to https://playground.wordpress.net/#eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19
-->

#### URIError: URI malformed {#urierror-uri-malformed}

<!--
#### URIError: URI malformed
-->

एखादी प्लेग्राउंड लिंक `URIError: URI malformed` देऊन अयशस्वी झाल्यास, सहसा एन्कोड केलेला ब्लूप्रिंट फ्रॅगमेंट सदोष असतो. अवैध `%` एस्केप, दोनदा एन्कोड केलेला फ्रॅगमेंट किंवा एन्कोड न करता URL मध्ये पेस्ट केलेले JSON ही याची सामान्य कारणे आहेत.

<!--
If a Playground link fails with `URIError: URI malformed`, the encoded
Blueprint fragment is usually malformed. Common causes include an invalid `%`
escape, a fragment that was encoded twice, or JSON pasted into the URL without
encoding.
-->

मूळ ब्लूप्रिंट ऑब्जेक्टमधून लिंक पुन्हा तयार करा आणि ती एकदाच एन्कोड करा:

<!--
Rebuild the link from the original Blueprint object and encode it once:
-->

```js
const playgroundUrl = `https://playground.wordpress.net/#${encodeURIComponent(JSON.stringify(blueprint))}`;
```

दुसरे एखादे साधन URL फ्रॅगमेंट्समध्ये बदल करत असल्यास, त्याऐवजी Base64-एन्कोड केलेला ब्लूप्रिंट वापरा.

<!--
If another tool changes URL fragments, use a Base64-encoded Blueprint instead.
-->

<div class="callout callout-tip">

JavaScript मध्ये, `btoa()` ह्या ग्लोबल फंक्शनने आपण कोणताही ब्लूप्रिंट JSON [Base64 फॉरमॅटमध्ये](https://developer.mozilla.org/en-US/docs/Glossary/Base64#javascript_support) मिळवू शकता. आधी JSON ला UTF-8 बाइट्समध्ये एन्कोड करा, कारण हिंदी मजकुरासारख्या Latin-1 बाहेरील अक्षरांवर `btoa()` एरर देते.

<!--
In JavaScript, you can get any blueprint JSON in [Base64 format](https://developer.mozilla.org/en-US/docs/Glossary/Base64#javascript_support) with the global function `btoa()`. Encode the JSON as UTF-8 bytes first, because `btoa()` throws an error on characters outside Latin-1, such as Hindi text.
-->

उदाहरण:

<!--
Example:
-->

```js
const blueprintJson = `{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}`;
const utf8Bytes = new TextEncoder().encode(blueprintJson);
const minifiedBlueprintJson = btoa(String.fromCharCode(...utf8Bytes)); // ewoJIiRzY2hlbWEiOiAiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwKCSJwcmVmZXJyZWRWZXJzaW9ucyI6IHsKCQkicGhwIjogIjguMyIsCgkJIndwIjogIjYuNSIKCX0KfQ==
```

</div>

### URL मधून ब्लूप्रिंट लोड करा {#load-blueprint-from-a-url}

<!--
### Load Blueprint from a URL
-->

आपला ब्लूप्रिंट हाताळायला फार मोठा झाल्यास, आपण तो URL मधील `?blueprint-url` क्वेरी पॅरामीटरद्वारे असा लोड करू शकता:

<!--
When your Blueprint gets too wieldy, you can load it via the `?blueprint-url` query parameter in the URL, like this:
-->

[https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/adamziel/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/adamziel/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json)

लक्षात घ्या की ब्लूप्रिंट सार्वजनिकरित्या उपलब्ध असायला हवा आणि [योग्य `Access-Control-Allow-Origin` हेडरसह](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin) सर्व्ह केलेला असायला हवा:

<!--
Note that the Blueprint must be publicly accessible and served with [the correct `Access-Control-Allow-Origin` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin):
-->

```
Access-Control-Allow-Origin: *
```

ब्लूप्रिंट URL `BlueprintFetchError` देऊन अयशस्वी झाल्यास, पुढील गोष्टी तपासा:

<!--
When a Blueprint URL fails with `BlueprintFetchError`, check these details:
-->

- URL ने JSON फाईल किंवा ब्लूप्रिंट ZIP बंडल परत द्यायला हवा, HTML पेज नव्हे.
- GitHub URL साठी `raw.githubusercontent.com` वापरा, `github.com/.../blob/...` नव्हे.
- GitLab URL साठी रॉ फाईल URL वापरा, `/-/blob/` पेज नव्हे.
- फाईल लॉगिन, कुकीज, VPN ॲक्सेस किंवा तात्पुरत्या ब्राउझर सेशनशिवाय उपलब्ध असायला हवी.
- ड्राफ्ट रिलीझेस, कालबाह्य झालेले CI आर्टिफॅक्ट्स आणि तात्पुरत्या टनेल URL, ब्लूप्रिंट आधी वैध असला तरी, काम करणे थांबवू शकतात.
- फाईल आपण स्वतः होस्ट करत असल्यास, `https://playground.wordpress.net` ला ती फेच करता यावी म्हणून CORS कॉन्फिगर करा.

<!--
- The URL must return a JSON file or a Blueprint ZIP bundle, not an HTML page.
- GitHub URLs should use `raw.githubusercontent.com`, not `github.com/.../blob/...`.
- GitLab URLs should use the raw file URL, not a `/-/blob/` page.
- The file must be reachable without login, cookies, VPN access, or a temporary browser session.
- Draft releases, expired CI artifacts, and temporary tunnel URLs can stop working even if the Blueprint was valid earlier.
- If you host the file yourself, configure CORS so `https://playground.wordpress.net` can fetch it.
-->

#### ब्लूप्रिंट बंडल्स {#blueprint-bundles}

<!--
#### Blueprint Bundles
-->

`?blueprint-url` पॅरामीटर आता ZIP फॉरमॅटमधील ब्लूप्रिंट बंडल्सलाही समर्थन देतो. ब्लूप्रिंट बंडल म्हणजे एक ZIP फाईल, ज्याच्या रूट लेव्हलवर `blueprint.json` फाईल असते आणि सोबत ब्लूप्रिंटमध्ये संदर्भ दिलेली इतर संसाधनेही असतात.

<!--
The `?blueprint-url` parameter now also supports Blueprint bundles in ZIP format. A Blueprint bundle is a ZIP file that contains a `blueprint.json` file at the root level, along with any additional resources referenced by the Blueprint.
-->

उदाहरणार्थ, आपण ब्लूप्रिंट बंडल असा लोड करू शकता:

<!--
For example, you can load a Blueprint bundle like this:
-->

[https://playground.wordpress.net/?blueprint-url=https://example.com/my-blueprint-bundle.zip](https://playground.wordpress.net/?blueprint-url=https://example.com/my-blueprint-bundle.zip)

ब्लूप्रिंट बंडल वापरताना, `bundled` संसाधन प्रकार वापरून आपण बंडलमधील संसाधनांचा संदर्भ देऊ शकता:

<!--
When using a Blueprint bundle, you can reference bundled resources using the `bundled` resource type:
-->

```json
{
	"landingPage": "/my-file.txt",
	"steps": [
		{
			"step": "writeFile",
			"path": "/wordpress/my-file.txt",
			"data": {
				"resource": "bundled",
				"path": "/bundled-text-file.txt"
			}
		}
	]
}
```

ब्लूप्रिंट बंडल्सविषयी अधिक माहितीसाठी, [ब्लूप्रिंट बंडल्स](/blueprints/bundles) डॉक्युमेन्टेशन पहा.

<!--
For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation.
-->

## JavaScript API {#javascript-api}

<!--
## JavaScript API
-->

`@wp-playground/client` पॅकेजमधील `startPlaygroundWeb()` फंक्शन वापरून आपण JavaScript API सोबतही ब्लूप्रिंट्स वापरू शकता. JSFiddle किंवा CodePen वर चालवता येईल असे एक छोटे, स्वयंपूर्ण उदाहरण हे आहे:

<!--
You can also use Blueprints with the JavaScript API using the `startPlaygroundWeb()` function from the `@wp-playground/client` package. Here's a small, self-contained example you can run on JSFiddle or CodePen:
-->

```html
<iframe id="wp-playground" style="width: 1200px; height: 800px"></iframe>
<script type="module">
	import { startPlaygroundWeb } from 'https://playground.wordpress.net/client/index.js';

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp-playground'),
		remoteUrl: `https://playground.wordpress.net/remote.html`,
		blueprint: {
			landingPage: '/wp-admin/',
			preferredVersions: {
				php: '8.3',
				wp: 'latest',
			},
			steps: [
				{
					step: 'login',
					username: 'admin',
					password: 'password',
				},
				{
					step: 'installPlugin',
					pluginData: {
						resource: 'wordpress.org/plugins',
						slug: 'friends',
					},
				},
			],
		},
	});

	const response = await client.run({
		// wp-load.php is only required if you want to interact with WordPress.
		code: '<?php require_once "/wordpress/wp-load.php"; $posts = get_posts(); echo "Post Title: " . $posts[0]->post_title;',
	});
	console.log(response.text);
</script>
```

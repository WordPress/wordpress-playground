---
title: બ્લુપ્રિન્ટ્સનો ઉપયોગ
slug: /blueprints/using-blueprints
description: URL ફ્રેગમેન્ટ, ક્વેરી પેરામીટર, બંડલ્સ અને JavaScript API સહિત બ્લુપ્રિન્ટ્સનો ઉપયોગ કરવાની વિવિધ રીતો જાણો.
---

<!-- # Using Blueprints -->

# બ્લુપ્રિન્ટ્સનો ઉપયોગ

<!-- You can use Blueprints in one of the following ways: -->

તમે નીચેનામાંથી કોઈપણ રીતે બ્લુપ્રિન્ટ્સનો ઉપયોગ કરી શકો છો:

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

- પ્લેગ્રાઉન્ડ ડૉકમાં **New → Blueprint gallery** ખોલો અને કોઈ ઉદાહરણ પસંદ કરો.
- **New → From a URL** ખોલો અને સાર્વજનિક બ્લુપ્રિન્ટ JSON અથવા ZIP બંડલની URL દાખલ કરો.
- બ્રાઉઝરમાં જ બ્લુપ્રિન્ટ લખવા માટે **New → Write a Blueprint** ખોલો.
- હાલના પ્લેગ્રાઉન્ડની બ્લુપ્રિન્ટ જોવા અથવા તેમાં ફેરફાર કરવા માટે **Blueprint** ખોલો.
- URL ફ્રેગમેન્ટ તરીકે બ્લુપ્રિન્ટ આપો.
- `blueprint-url` પેરામીટરનો ઉપયોગ કરીને URL પરથી બ્લુપ્રિન્ટ લોડ કરો.
- બ્લુપ્રિન્ટ બંડલ્સ (ZIP ફાઇલો અથવા ડિરેક્ટરીઓ) નો ઉપયોગ કરો.
- JavaScript API નો ઉપયોગ કરો.

<!-- When the Playground URL includes the `mcp-port` parameter, Playground rejects Blueprints passed as a URL fragment or through the `blueprint-url` parameter. This prevents prompt injection while the MCP server is active. Remove `mcp-port` from the URL to load a Blueprint this way. -->

જ્યારે પ્લેગ્રાઉન્ડની URL માં `mcp-port` પેરામીટર હોય, ત્યારે URL ફ્રેગમેન્ટ તરીકે અથવા `blueprint-url` પેરામીટર દ્વારા આપેલી બ્લુપ્રિન્ટ્સને પ્લેગ્રાઉન્ડ નકારે છે. આનાથી MCP સર્વર સક્રિય હોય ત્યારે પ્રોમ્પ્ટ ઇન્જેક્શન અટકે છે. આ રીતે બ્લુપ્રિન્ટ લોડ કરવા માટે, URL માંથી `mcp-port` દૂર કરો.

<!-- ![The New Playground pane with the Blueprint gallery selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp) -->

![New Playground પેન, જેમાં બ્લુપ્રિન્ટ ગેલેરી પસંદ કરેલી છે](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

<!-- ## URL Fragment -->

## URL ફ્રેગમેન્ટ {#url-fragment}

<!-- The easiest way to start using Blueprints is to paste one into the URL "fragment" on WordPress Playground website, e.g. `https://playground.wordpress.net/#{"preferredVersions...`. -->

બ્લુપ્રિન્ટ્સનો ઉપયોગ શરૂ કરવાની સૌથી સરળ રીત એ છે કે વર્ડપ્રેસ પ્લેગ્રાઉન્ડ વેબસાઇટ પર URL ના "ફ્રેગમેન્ટ" માં બ્લુપ્રિન્ટ પેસ્ટ કરો, દા.ત. `https://playground.wordpress.net/#{"preferredVersions...`.

<!-- For example, to create a Playground with specific versions of WordPress and PHP you would use the following Blueprint: -->

ઉદાહરણ તરીકે, વર્ડપ્રેસ અને PHPની ચોક્કસ આવૃત્તિઓ સાથે પ્લેગ્રાઉન્ડ બનાવવા માટે તમે નીચેની બ્લુપ્રિન્ટનો ઉપયોગ કરશો:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}
```

<!--
And then you would go to
`https://playground.wordpress.net/#{"preferredVersions":{"php":"8.3","wp":"6.5"}}`.
-->

અને પછી તમે આ URL પર જશો:
`https://playground.wordpress.net/#{"preferredVersions":{"php":"8.3","wp":"6.5"}}`.

<div class="callout callout-tip">

<!--
In Javascript, you can get a compact version of any blueprint JSON with [`JSON.stringify`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) and [`JSON.parse`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)
Example:
-->

JavaScript માં, તમે [`JSON.stringify`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) અને [`JSON.parse`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) વડે કોઈપણ બ્લુપ્રિન્ટ JSON નું ટૂંકું સ્વરૂપ મેળવી શકો છો.
ઉદાહરણ:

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

<!-- You won't have to paste links to follow along. We'll use code examples with a "Try it out" button that will automatically run the examples for you: -->

ઉદાહરણો અજમાવવા માટે તમારે લિંક્સ પેસ્ટ કરવાની જરૂર નહીં પડે. અમે "Try it out" બટનવાળા કોડ ઉદાહરણોનો ઉપયોગ કરીશું, જે તમારા માટે ઉદાહરણોને આપમેળે ચલાવશે:

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample justButton={true} blueprint={{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	}
}} />

<!-- ### Encoded Blueprint fragments -->

### એન્કોડ કરેલા બ્લુપ્રિન્ટ ફ્રેગમેન્ટ {#encoded-blueprint-fragments}

<!-- When you create Playground links from JavaScript or automation tools, encode the minified JSON once with `encodeURIComponent()` and append it after `#`: -->

જ્યારે તમે JavaScript અથવા ઓટોમેશન ટૂલ્સ વડે પ્લેગ્રાઉન્ડ લિંક્સ બનાવો, ત્યારે મિનિફાય કરેલા JSON ને `encodeURIComponent()` વડે એક વાર એન્કોડ કરો અને તેને `#` પછી ઉમેરો:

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

<!-- Playground also supports Base64-encoded Blueprints. Base64 is useful when a platform modifies JSON fragments or when you want a compact, copyable link. For example, that's the above Blueprint in Base64 format: `eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19`. -->

પ્લેગ્રાઉન્ડ Base64 માં એન્કોડ કરેલી બ્લુપ્રિન્ટ્સને પણ સપોર્ટ કરે છે. જ્યારે કોઈ પ્લેટફોર્મ JSON ફ્રેગમેન્ટમાં ફેરફાર કરતું હોય અથવા તમને ટૂંકી, કૉપિ કરી શકાય તેવી લિંક જોઈતી હોય, ત્યારે Base64 ઉપયોગી છે. ઉદાહરણ તરીકે, ઉપરની બ્લુપ્રિન્ટ Base64 ફોર્મેટમાં આવી દેખાય છે: `eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19`.

<!-- To run it, go to https://playground.wordpress.net/#eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19 -->

તેને ચલાવવા માટે, આ લિંક ખોલો: https://playground.wordpress.net/#eyIkc2NoZW1hIjogImh0dHBzOi8vcGxheWdyb3VuZC53b3JkcHJlc3MubmV0L2JsdWVwcmludC1zY2hlbWEuanNvbiIsInByZWZlcnJlZFZlcnNpb25zIjogeyJwaHAiOiAiOC4zIiwid3AiOiAiNi41In19

<!-- #### URIError: URI malformed -->

#### URIError: URI malformed {#urierror-uri-malformed}

<!--
If a Playground link fails with `URIError: URI malformed`, the encoded
Blueprint fragment is usually malformed. Common causes include an invalid `%`
escape, a fragment that was encoded twice, or JSON pasted into the URL without
encoding.
-->

જો કોઈ પ્લેગ્રાઉન્ડ લિંક `URIError: URI malformed` ભૂલ સાથે નિષ્ફળ જાય, તો સામાન્ય રીતે એન્કોડ કરેલું બ્લુપ્રિન્ટ ફ્રેગમેન્ટ ખામીવાળું હોય છે. તેના સામાન્ય કારણોમાં અમાન્ય `%` એસ્કેપ, બે વાર એન્કોડ થયેલું ફ્રેગમેન્ટ, અથવા એન્કોડ કર્યા વિના URL માં પેસ્ટ કરેલું JSON સામેલ છે.

<!-- Rebuild the link from the original Blueprint object and encode it once: -->

મૂળ બ્લુપ્રિન્ટ ઑબ્જેક્ટમાંથી લિંક ફરીથી બનાવો અને તેને એક જ વાર એન્કોડ કરો:

```js
const playgroundUrl = `https://playground.wordpress.net/#${encodeURIComponent(JSON.stringify(blueprint))}`;
```

<!-- If another tool changes URL fragments, use a Base64-encoded Blueprint instead. -->

જો બીજું કોઈ ટૂલ URL ફ્રેગમેન્ટમાં ફેરફાર કરતું હોય, તો તેના બદલે Base64 માં એન્કોડ કરેલી બ્લુપ્રિન્ટનો ઉપયોગ કરો.

<div class="callout callout-tip">

<!-- In JavaScript, you can get any blueprint JSON in [Base64 format](https://developer.mozilla.org/en-US/docs/Glossary/Base64#javascript_support) with the global function `btoa()`. Encode the JSON as UTF-8 bytes first, because `btoa()` throws an error on characters outside Latin-1, such as Hindi text. -->

JavaScript માં, તમે ગ્લોબલ ફંક્શન `btoa()` વડે કોઈપણ બ્લુપ્રિન્ટ JSON ને [Base64 ફોર્મેટ](https://developer.mozilla.org/en-US/docs/Glossary/Base64#javascript_support) માં મેળવી શકો છો. પહેલાં JSON ને UTF-8 બાઇટ્સ તરીકે એન્કોડ કરો, કારણ કે હિન્દી લખાણ જેવા Latin-1 ની બહારના અક્ષરો પર `btoa()` એરર આપે છે.

<!-- Example: -->

ઉદાહરણ:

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

<!-- ### Load Blueprint from a URL -->

### URL પરથી બ્લુપ્રિન્ટ લોડ કરો {#load-blueprint-from-a-url}

<!-- When your Blueprint gets too wieldy, you can load it via the `?blueprint-url` query parameter in the URL, like this: -->

જ્યારે તમારી બ્લુપ્રિન્ટ ખૂબ મોટી થઈ જાય અને સંભાળવી મુશ્કેલ બને, ત્યારે તમે તેને URL માં `?blueprint-url` ક્વેરી પેરામીટર દ્વારા આ રીતે લોડ કરી શકો છો:

[https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/adamziel/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/adamziel/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json)

<!-- Note that the Blueprint must be publicly accessible and served with [the correct `Access-Control-Allow-Origin` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin): -->

ધ્યાન રાખો કે બ્લુપ્રિન્ટ સાર્વજનિક રીતે ઉપલબ્ધ હોવી જોઈએ અને [યોગ્ય `Access-Control-Allow-Origin` હેડર](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin) સાથે મોકલાતી હોવી જોઈએ:

```
Access-Control-Allow-Origin: *
```

<!-- When a Blueprint URL fails with `BlueprintFetchError`, check these details: -->

જ્યારે કોઈ બ્લુપ્રિન્ટ URL `BlueprintFetchError` સાથે નિષ્ફળ જાય, ત્યારે આ વિગતો તપાસો:

<!--
- The URL must return a JSON file or a Blueprint ZIP bundle, not an HTML page.
- GitHub URLs should use `raw.githubusercontent.com`, not `github.com/.../blob/...`.
- GitLab URLs should use the raw file URL, not a `/-/blob/` page.
- The file must be reachable without login, cookies, VPN access, or a temporary browser session.
- Draft releases, expired CI artifacts, and temporary tunnel URLs can stop working even if the Blueprint was valid earlier.
- If you host the file yourself, configure CORS so `https://playground.wordpress.net` can fetch it.
-->

- URL પરથી HTML પેજ નહીં, પણ JSON ફાઇલ અથવા બ્લુપ્રિન્ટ ZIP બંડલ મળવું જોઈએ.
- GitHub ની URLs માં `github.com/.../blob/...` નહીં, પણ `raw.githubusercontent.com` નો ઉપયોગ થવો જોઈએ.
- GitLab ની URLs માં `/-/blob/` પેજ નહીં, પણ raw ફાઇલની URL નો ઉપયોગ થવો જોઈએ.
- ફાઇલ લોગિન, કૂકીઝ, VPN ઍક્સેસ અથવા કામચલાઉ બ્રાઉઝર સેશન વિના ઉપલબ્ધ હોવી જોઈએ.
- બ્લુપ્રિન્ટ પહેલાં બરાબર ચાલતી હોય તો પણ, ડ્રાફ્ટ રિલીઝ, સમયમર્યાદા પૂરી થયેલા CI આર્ટિફેક્ટ્સ અને કામચલાઉ ટનલ URLs કામ કરવાનું બંધ કરી શકે છે.
- જો તમે ફાઇલ જાતે હોસ્ટ કરતા હો, તો CORS ને એવી રીતે ગોઠવો કે `https://playground.wordpress.net` તે ફાઇલ મેળવી શકે.

<!-- #### Blueprint Bundles -->

#### બ્લુપ્રિન્ટ બંડલ્સ {#blueprint-bundles}

<!-- The `?blueprint-url` parameter now also supports Blueprint bundles in ZIP format. A Blueprint bundle is a ZIP file that contains a `blueprint.json` file at the root level, along with any additional resources referenced by the Blueprint. -->

`?blueprint-url` પેરામીટર હવે ZIP ફોર્મેટમાં બ્લુપ્રિન્ટ બંડલ્સને પણ સપોર્ટ કરે છે. બ્લુપ્રિન્ટ બંડલ એ એવી ZIP ફાઇલ છે જેના રૂટ લેવલ પર `blueprint.json` ફાઇલ હોય છે અને સાથે બ્લુપ્રિન્ટમાં ઉલ્લેખિત વધારાના સંસાધનો હોય છે.

<!-- For example, you can load a Blueprint bundle like this: -->

ઉદાહરણ તરીકે, તમે આ રીતે બ્લુપ્રિન્ટ બંડલ લોડ કરી શકો છો:

[https://playground.wordpress.net/?blueprint-url=https://example.com/my-blueprint-bundle.zip](https://playground.wordpress.net/?blueprint-url=https://example.com/my-blueprint-bundle.zip)

<!-- When using a Blueprint bundle, you can reference bundled resources using the `bundled` resource type: -->

બ્લુપ્રિન્ટ બંડલનો ઉપયોગ કરતી વખતે, તમે `bundled` સંસાધન પ્રકાર વડે બંડલમાંના સંસાધનોનો સંદર્ભ આપી શકો છો:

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

<!-- For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation. -->

બ્લુપ્રિન્ટ બંડલ્સ વિશે વધુ માહિતી માટે, [બ્લુપ્રિન્ટ બંડલ્સ](/blueprints/bundles) દસ્તાવેજ જુઓ.

<!-- ## JavaScript API -->

## JavaScript API {#javascript-api}

<!-- You can also use Blueprints with the JavaScript API using the `startPlaygroundWeb()` function from the `@wp-playground/client` package. Here's a small, self-contained example you can run on JSFiddle or CodePen: -->

તમે `@wp-playground/client` પેકેજના `startPlaygroundWeb()` ફંક્શનનો ઉપયોગ કરીને JavaScript API સાથે પણ બ્લુપ્રિન્ટ્સ વાપરી શકો છો. અહીં એક નાનું, સ્વતંત્ર ઉદાહરણ છે, જેને તમે JSFiddle અથવા CodePen પર ચલાવી શકો છો:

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

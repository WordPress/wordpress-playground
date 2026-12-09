---
title: PHP एक्सटेंशन लोड करना
slug: /developers/apis/javascript-api/php-extensions
description: Node.js और ब्राउज़र रनटाइम में बंडल किए गए और बाहरी PHP.wasm एक्सटेंशन लोड करें।
---

<!-- # Loading PHP extensions -->

# PHP एक्सटेंशन लोड करना

<!--
PHP reads extension declarations while it starts. In PHP.wasm, that means
extensions must be declared before `loadNodeRuntime()` or `loadWebRuntime()`
creates the runtime.
-->

PHP शुरू होते समय एक्सटेंशन की घोषणाएँ पढ़ता है। PHP.wasm में इसका मतलब है कि एक्सटेंशन की घोषणा `loadNodeRuntime()` या `loadWebRuntime()` के रनटाइम बनाने से पहले करनी होगी।

<!--
Use the `extensions` array for both bundled extensions and external `.so`
artifacts.
-->

बंडल किए गए एक्सटेंशन और बाहरी `.so` आर्टिफ़ैक्ट, दोनों के लिए `extensions` ऐरे का उपयोग करें।

<!--
Use external PHP.wasm extensions when the code that must be fast or native-like
is too hot for PHP userland, but you still want to ship it with a Playground
demo, CLI workflow, or embedded app. The same manifest can be loaded by the
JavaScript API, the Playground web Query API, and Playground CLI.
-->

बाहरी PHP.wasm एक्सटेंशन तब उपयोग करें, जब जिस कोड को तेज़ या नेटिव जैसा होना चाहिए, वह PHP userland के लिए बहुत भारी हो, लेकिन आप उसे फिर भी किसी Playground डेमो, CLI वर्कफ़्लो या एम्बेड किए गए ऐप के साथ देना चाहते हों। एक ही मैनिफ़ेस्ट JavaScript API, Playground वेब Query API और Playground CLI, तीनों से लोड हो सकता है।

<!--
External extensions are JSPI side modules. If the browser or Node.js build does
not expose JSPI, PHP.wasm rejects the extension request instead of starting
with a partially loaded runtime.
-->

बाहरी एक्सटेंशन JSPI साइड मॉड्यूल होते हैं। अगर ब्राउज़र या Node.js बिल्ड JSPI उपलब्ध नहीं कराता, तो PHP.wasm आधा-अधूरा लोड हुआ रनटाइम शुरू करने के बजाय एक्सटेंशन का अनुरोध अस्वीकार कर देता है।

<!-- ## Bundled extensions -->

## बंडल किए गए एक्सटेंशन {#bundled-extensions}

<!-- `@php-wasm/node` ships `intl`, `xdebug`, `redis`, and `memcached`: -->

`@php-wasm/node` में `intl`, `xdebug`, `redis` और `memcached` शामिल हैं:

```ts
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(
	await loadNodeRuntime('8.4', {
		extensions: ['intl', 'redis', 'memcached', { name: 'xdebug', options: { ideKey: 'PLAYGROUND' } }],
	})
);
```

<!-- `@php-wasm/web` currently ships `intl`: -->

`@php-wasm/web` में फ़िलहाल `intl` शामिल है:

```ts
import { PHP } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

const php = new PHP(
	await loadWebRuntime('8.4', {
		extensions: ['intl'],
	})
);
```

<!--
The old `withIntl`, `withXdebug`, `withRedis`, and `withMemcached` options are
still accepted where they already existed. New code should use `extensions`
because it also supports external extensions.
-->

पुराने `withIntl`, `withXdebug`, `withRedis` और `withMemcached` विकल्प जहाँ पहले से मौजूद थे, वहाँ अब भी स्वीकार किए जाते हैं। नए कोड में `extensions` का उपयोग करें, क्योंकि यह बाहरी एक्सटेंशन को भी सपोर्ट करता है।

<!--
Each extension ships its own ini file, which PHP reads after `php.ini`. To
change a setting an extension sets itself, such as `xdebug.mode`, pass the
extension's ini file path to `setPhpIniEntries()` — see
[Tracing and Profiling with Xdebug](/developers/xdebug/trace-and-profile).
-->

हर एक्सटेंशन के साथ उसकी अपनी ini फ़ाइल आती है, जिसे PHP `php.ini` के बाद पढ़ता है। कोई ऐसी सेटिंग बदलने के लिए जिसे एक्सटेंशन खुद सेट करता है, जैसे `xdebug.mode`, एक्सटेंशन की ini फ़ाइल का पाथ `setPhpIniEntries()` में दें। देखें [Xdebug से ट्रेसिंग और प्रोफ़ाइलिंग](/developers/xdebug/trace-and-profile)।

<!-- ## External extensions -->

## बाहरी एक्सटेंशन {#external-extensions}

<!--
An external extension needs a WebAssembly `.so` built for the same PHP version
as the PHP.wasm JSPI runtime. Publish the artifact with a manifest:
-->

बाहरी एक्सटेंशन के लिए WebAssembly `.so` फ़ाइल चाहिए, जो PHP.wasm JSPI रनटाइम वाले PHP वर्शन के लिए ही बिल्ड की गई हो। आर्टिफ़ैक्ट को एक मैनिफ़ेस्ट के साथ प्रकाशित करें:

```json
{
	"name": "wp_mysql_parser",
	"version": "0.1.0",
	"artifacts": [
		{
			"phpVersion": "8.4",
			"sourcePath": "wp_mysql_parser-php8.4-jspi.so"
		}
	]
}
```

<!--
`sourcePath` may be an absolute URL or a path relative to the manifest URL. If
the manifest lives at
`https://cdn.example.com/extensions/wp_mysql_parser/manifest.json`, the
`sourcePath` above resolves to
`https://cdn.example.com/extensions/wp_mysql_parser/wp_mysql_parser-php8.4-jspi.so`.
-->

`sourcePath` एक पूरा (absolute) URL हो सकता है या मैनिफ़ेस्ट URL के सापेक्ष पाथ। अगर मैनिफ़ेस्ट `https://cdn.example.com/extensions/wp_mysql_parser/manifest.json` पर है, तो ऊपर वाला `sourcePath` `https://cdn.example.com/extensions/wp_mysql_parser/wp_mysql_parser-php8.4-jspi.so` बनता है।

<!--
If the extension ships sidecar assets (UI files, data, empty directories), list
them under `extraFiles`. Each `node` declares its final VFS path as
`vfsRoot + vfsPath`:
-->

अगर एक्सटेंशन के साथ साइडकार एसेट (UI फ़ाइलें, डेटा, खाली डायरेक्टरी) आते हैं, तो उन्हें `extraFiles` में लिखें। हर `node` अपना अंतिम VFS पाथ `vfsRoot + vfsPath` के रूप में बताता है:

```json
{
	"name": "spx",
	"artifacts": [
		{
			"phpVersion": "8.4",
			"sourcePath": "spx-php8.4-jspi.so",
			"extraFiles": {
				"vfsRoot": "/internal/shared/spx",
				"nodes": [
					{ "vfsPath": "data", "type": "directory" },
					{ "vfsPath": "ui/index.html", "sourcePath": "ui/index.html" }
				]
			}
		}
	]
}
```

<!--
In Node.js, `manifestUrl` may be a local path, a `file:` URL, or an HTTP(S)
URL. Relative local paths are resolved from the current working directory:
-->

Node.js में `manifestUrl` एक लोकल पाथ, `file:` URL या HTTP(S) URL हो सकता है। सापेक्ष लोकल पाथ मौजूदा वर्किंग डायरेक्टरी से तय होते हैं:

```ts
const php = new PHP(
	await loadNodeRuntime('8.4', {
		extensions: [
			{
				source: {
					format: 'manifest',
					manifestUrl: './dist/wp_mysql_parser/manifest.json',
				},
			},
		],
	})
);
```

<!--
Node.js applies the same local-path support to direct artifact URLs and inline
manifest `baseUrl` values. For an inline manifest, pass `baseUrl` as the
manifest's own file path, such as `./dist/wp_mysql_parser/manifest.json`, or as
a `file:` URL that ends with `/`. A plain directory path such as
`./dist/wp_mysql_parser/` loses its trailing slash, so artifact files would
resolve from the parent directory.
-->

Node.js यही लोकल-पाथ सपोर्ट सीधे आर्टिफ़ैक्ट URL और इनलाइन मैनिफ़ेस्ट की `baseUrl` वैल्यू पर भी लागू करता है। इनलाइन मैनिफ़ेस्ट के लिए `baseUrl` में मैनिफ़ेस्ट की अपनी फ़ाइल का पाथ दें, जैसे `./dist/wp_mysql_parser/manifest.json`, या ऐसा `file:` URL दें जो `/` पर खत्म होता हो। `./dist/wp_mysql_parser/` जैसे सादे डायरेक्टरी पाथ का आखिरी स्लैश हट जाता है, इसलिए आर्टिफ़ैक्ट फ़ाइलें पैरेंट डायरेक्टरी से खोजी जाएँगी।

<!--
External extensions are only supported when JSPI is available. Without JSPI,
only some bundled extensions work: `intl` and `xdebug` in Node.js, and `intl`
in the browser. `redis` and `memcached` also require JSPI.
-->

बाहरी एक्सटेंशन केवल तभी सपोर्ट होते हैं, जब JSPI उपलब्ध हो। JSPI के बिना कुछ ही बंडल किए गए एक्सटेंशन काम करते हैं: Node.js में `intl` और `xdebug`, और ब्राउज़र में `intl`। `redis` और `memcached` के लिए भी JSPI ज़रूरी है।

<!-- In the browser, pass an absolute URL or construct one with the base URL you want: -->

ब्राउज़र में एक पूरा (absolute) URL दें, या अपनी पसंद के बेस URL से उसे बनाएँ:

```ts
const php = new PHP(
	await loadWebRuntime('8.4', {
		extensions: [
			{
				source: {
					format: 'manifest',
					manifestUrl: new URL('/extensions/wp_mysql_parser/manifest.json', location.href),
				},
			},
		],
	})
);
```

<!--
If you already have the manifest object in memory, pass `baseUrl` so relative
artifact files can still be resolved:
-->

अगर मैनिफ़ेस्ट ऑब्जेक्ट पहले से मेमोरी में है, तो `baseUrl` दें, ताकि सापेक्ष आर्टिफ़ैक्ट फ़ाइलें फिर भी खोजी जा सकें:

```ts
await loadNodeRuntime('8.4', {
	extensions: [
		{
			source: {
				format: 'manifest',
				manifest,
				baseUrl: 'https://cdn.example.com/extensions/wp_mysql_parser/',
			},
		},
	],
});
```

<!-- If you already have the `.so` bytes, skip the manifest: -->

अगर आपके पास `.so` की बाइट्स पहले से हैं, तो मैनिफ़ेस्ट की ज़रूरत नहीं:

```ts
await loadNodeRuntime('8.4', {
	extensions: [
		{
			name: 'wp_mysql_parser',
			source: {
				format: 'so',
				bytes,
			},
		},
	],
});
```

<!-- Use a direct artifact URL when the caller, not a manifest, chooses the artifact: -->

जब आर्टिफ़ैक्ट मैनिफ़ेस्ट नहीं, बल्कि कॉल करने वाला कोड चुनता है, तब सीधे आर्टिफ़ैक्ट URL का उपयोग करें:

```ts
await loadWebRuntime('8.4', {
	extensions: [
		{
			source: {
				format: 'url',
				name: 'wp_mysql_parser',
				url: new URL('https://cdn.example.com/wp_mysql_parser-php8.4-jspi.so'),
			},
		},
	],
});
```

<!-- ## Try published PHP.wasm extensions -->

## प्रकाशित PHP.wasm एक्सटेंशन आज़माएँ {#try-published-phpwasm-extensions}

<!--
Two projects publish ready-to-use manifests you can inspect before building
your own:
-->

दो प्रोजेक्ट इस्तेमाल के लिए तैयार मैनिफ़ेस्ट प्रकाशित करते हैं, जिन्हें आप अपना एक्सटेंशन बनाने से पहले देख सकते हैं:

<!--
- [SQLite Database Integration native extension](https://wordpress.github.io/sqlite-database-integration/native-extension/)
  publishes `wp_mysql_parser`, a native lexer/parser used by the SQLite
  Database Integration plugin.
- [PHP Toolkit Native APIs WASM releases](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension)
  publishes `wp_native_apis`, an experimental extension for WordPress native
  APIs.
-->

- [SQLite Database Integration नेटिव एक्सटेंशन](https://wordpress.github.io/sqlite-database-integration/native-extension/) `wp_mysql_parser` प्रकाशित करता है, जो SQLite Database Integration प्लगइन में इस्तेमाल होने वाला एक नेटिव lexer/parser है।
- [PHP Toolkit Native APIs WASM रिलीज़](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension) `wp_native_apis` प्रकाशित करता है, जो WordPress के नेटिव API के लिए एक प्रयोगात्मक एक्सटेंशन है।

<!--
To try a published extension in Playground web, pass its manifest URL with the
`php-extension` Query API parameter. This loads the extension before PHP starts,
without writing any JavaScript:
-->

Playground वेब में किसी प्रकाशित एक्सटेंशन को आज़माने के लिए उसका मैनिफ़ेस्ट URL `php-extension` Query API पैरामीटर के साथ दें। इससे एक्सटेंशन PHP शुरू होने से पहले लोड हो जाता है, बिना कोई JavaScript लिखे:

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

<!--
Use `/latest/manifest.json` for a quick demo. Use one of the pinned manifest
URLs from the extension release page for reproducible demos, tests, and
documentation links.
-->

जल्दी डेमो के लिए `/latest/manifest.json` का उपयोग करें। ऐसे डेमो, टेस्ट और दस्तावेज़ लिंक के लिए जिनका नतीजा हर बार एक जैसा रहे, एक्सटेंशन के रिलीज़ पेज से किसी तय (pinned) मैनिफ़ेस्ट URL का उपयोग करें।

<!-- Repeat the parameter to load more than one extension: -->

एक से ज़्यादा एक्सटेंशन लोड करने के लिए पैरामीटर दोहराएँ:

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

<!--
The Query API accepts absolute, root-relative, and page-relative manifest URLs.
After resolution, the manifest URL must use HTTP(S). For example, if your
Playground page is served from `https://example.com/tools/`, these are valid:
-->

Query API पूरे (absolute), रूट के सापेक्ष और पेज के सापेक्ष मैनिफ़ेस्ट URL स्वीकार करता है। URL तय होने के बाद मैनिफ़ेस्ट URL HTTP(S) होना चाहिए। उदाहरण के लिए, अगर आपका Playground पेज `https://example.com/tools/` से सर्व होता है, तो ये सभी मान्य हैं:

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

<!--
The same manifest-loading path is documented in the
[Query API reference](/developers/apis/query-api).
-->

मैनिफ़ेस्ट लोड करने का यही तरीका [Query API संदर्भ](/developers/apis/query-api) में भी बताया गया है।

<!-- The same manifest works in Playground CLI: -->

यही मैनिफ़ेस्ट Playground CLI में भी काम करता है:

```bash
npx @wp-playground/cli@latest server \
	--php=8.5 \
	--php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json \
	--blueprint=https://wordpress.github.io/sqlite-database-integration/blueprint.json
```

<!--
When you embed Playground with `@wp-playground/client`, pass the same manifest
through the `extensions` option:
-->

जब आप `@wp-playground/client` से Playground एम्बेड करते हैं, तो वही मैनिफ़ेस्ट `extensions` विकल्प में दें:

```html
<iframe id="wp"></iframe>
<script type="module">
	import { startPlaygroundWeb } from 'https://playground.wordpress.net/client/index.js';

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: 'https://playground.wordpress.net/remote.html',
		extensions: [
			{
				source: {
					format: 'manifest',
					manifestUrl: 'https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json',
				},
			},
		],
	});

	await client.isReady();
</script>
```

<!--
Use the lower-level runtime API when you are building directly on
`@php-wasm/node` or `@php-wasm/web`:
-->

जब आप सीधे `@php-wasm/node` या `@php-wasm/web` पर कुछ बना रहे हों, तब निचले स्तर के रनटाइम API का उपयोग करें:

```ts
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(
	await loadNodeRuntime('8.5', {
		extensions: [
			{
				source: {
					format: 'manifest',
					manifestUrl: 'https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json',
				},
			},
		],
	})
);
```

<!-- ## Build your own extension -->

## अपना एक्सटेंशन बनाएँ {#build-your-own-extension}

<!--
`@php-wasm/compile-extension` turns a normal `phpize` extension directory into
JSPI `.so` artifacts and a loadable manifest:
-->

`@php-wasm/compile-extension` एक सामान्य `phpize` एक्सटेंशन डायरेक्टरी को JSPI `.so` आर्टिफ़ैक्ट और लोड किए जा सकने वाले मैनिफ़ेस्ट में बदलता है:

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.0,8.1,8.2,8.3,8.4,8.5 \
	--out ./dist/wp_mysql_parser
```

<!--
Host the whole output directory from one static location. The manifest lets the
runtime select the artifact that matches the active PHP version and load it
before PHP starts.
-->

पूरी आउटपुट डायरेक्टरी को एक ही स्टैटिक जगह से होस्ट करें। मैनिफ़ेस्ट की मदद से रनटाइम सक्रिय PHP वर्शन से मेल खाने वाला आर्टिफ़ैक्ट चुनता है और उसे PHP शुरू होने से पहले लोड करता है।

<!-- ## Startup files -->

## स्टार्टअप फ़ाइलें {#startup-files}

<!--
PHP loads extensions from `.ini` files it reads during startup. PHP.wasm builds
those files from the extension request before the runtime starts:
-->

PHP एक्सटेंशन उन `.ini` फ़ाइलों से लोड करता है जिन्हें वह स्टार्टअप के दौरान पढ़ता है। PHP.wasm रनटाइम शुरू होने से पहले एक्सटेंशन के अनुरोध से ये फ़ाइलें बनाता है:

```ini
extension=/internal/shared/extensions/my_extension.so
my_extension.option=value
```

<!--
`loadWithIniDirective` chooses the first line of that generated `.ini` file.
Regular PHP extensions use `extension`. Zend extensions such as Xdebug use
`zend_extension`:
-->

`loadWithIniDirective` बनाई गई `.ini` फ़ाइल की पहली लाइन तय करता है। सामान्य PHP एक्सटेंशन `extension` का उपयोग करते हैं। Xdebug जैसे Zend एक्सटेंशन `zend_extension` का उपयोग करते हैं:

```ini
zend_extension=/internal/shared/extensions/xdebug.so
xdebug.mode=debug,develop
```

<!-- The remaining startup options describe what PHP.wasm writes before PHP starts: -->

बाकी स्टार्टअप विकल्प बताते हैं कि PHP.wasm, PHP शुरू होने से पहले क्या लिखता है:

<!--
- `iniEntries`: extra lines in the generated extension `.ini` file.
- `extraFiles`: sidecar files staged in the PHP virtual filesystem.
- `env`: environment variables set before PHP starts.
- `extensionDir`: the virtual directory for the `.so` and generated `.ini`
  files.
-->

- `iniEntries`: बनाई गई एक्सटेंशन `.ini` फ़ाइल में अतिरिक्त लाइनें।
- `extraFiles`: PHP के वर्चुअल फ़ाइल सिस्टम में रखी गई साइडकार फ़ाइलें।
- `env`: PHP शुरू होने से पहले सेट किए गए एनवायरनमेंट वेरिएबल।
- `extensionDir`: `.so` और बनाई गई `.ini` फ़ाइलों के लिए वर्चुअल डायरेक्टरी।

<!-- A Zend extension needs `zend_extension` and usually several `.ini` entries: -->

Zend एक्सटेंशन को `zend_extension` और आम तौर पर कई `.ini` एंट्री चाहिए होती हैं:

```ts
await loadNodeRuntime('8.4', {
	extensions: [
		{
			name: 'my_debugger',
			loadWithIniDirective: 'zend_extension',
			iniEntries: {
				'my_debugger.mode': 'debug',
				'my_debugger.start_with_request': 'yes',
			},
			source: { format: 'so', bytes },
		},
	],
});
```

<!--
An extension with data files can stage them before PHP starts and point the
extension at their virtual path. `extraFiles` keys are absolute VFS paths:
-->

डेटा फ़ाइलों वाला एक्सटेंशन उन्हें PHP शुरू होने से पहले रख सकता है और एक्सटेंशन को उनके वर्चुअल पाथ की ओर इशारा कर सकता है। `extraFiles` की कुंजियाँ (keys) पूरे VFS पाथ होती हैं:

```ts
await loadNodeRuntime('8.4', {
	extensions: [
		{
			name: 'my_text_extension',
			source: { format: 'so', bytes },
			env: {
				MY_TEXT_DATA: '/internal/shared/my_text_extension',
			},
			extraFiles: {
				files: {
					'/internal/shared/my_text_extension/data.bin': dataBytes,
				},
			},
		},
	],
});
```

<!-- ## Limits -->

## सीमाएँ {#limits}

<!--
Extension loading is startup-only. PHP.wasm writes a generated `.ini` file for
each extension, stages the `.so` and any sidecar files, updates
`PHP_INI_SCAN_DIR`, and then starts PHP. Loading an extension into an already
running PHP runtime with `dl()` is not supported by this API.
-->

एक्सटेंशन केवल स्टार्टअप पर लोड होते हैं। PHP.wasm हर एक्सटेंशन के लिए एक `.ini` फ़ाइल बनाकर लिखता है, `.so` और साइडकार फ़ाइलें रखता है, `PHP_INI_SCAN_DIR` अपडेट करता है और फिर PHP शुरू करता है। पहले से चल रहे PHP रनटाइम में `dl()` से एक्सटेंशन लोड करना यह API सपोर्ट नहीं करता।

<!--
Legacy PHP builds do not support extension loading. The runtime will reject
extension requests for those PHP versions instead of starting with a partially
loaded configuration.
-->

पुराने (legacy) PHP बिल्ड एक्सटेंशन लोड करना सपोर्ट नहीं करते। उन PHP वर्शन के लिए रनटाइम आधे-अधूरे कॉन्फ़िगरेशन के साथ शुरू होने के बजाय एक्सटेंशन के अनुरोध अस्वीकार कर देगा।

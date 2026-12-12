---
title: PHP एक्स्टेंशन्स लोड करणे
slug: /developers/apis/javascript-api/php-extensions
description: Node.js आणि ब्राउझर रनटाइम्समध्ये सोबत येणारी आणि बाह्य PHP.wasm एक्स्टेंशन्स लोड करा.
---

# PHP एक्स्टेंशन्स लोड करणे

<!--
# Loading PHP extensions
-->

PHP सुरू होताना एक्स्टेंशन्सच्या घोषणा वाचते. PHP.wasm मध्ये ह्याचा अर्थ असा की `loadNodeRuntime()` किंवा `loadWebRuntime()` रनटाइम तयार करण्यापूर्वीच एक्स्टेंशन्स घोषित करणे आवश्यक आहे.

<!--
PHP reads extension declarations while it starts. In PHP.wasm, that means
extensions must be declared before `loadNodeRuntime()` or `loadWebRuntime()`
creates the runtime.
-->

सोबत येणारी (bundled) एक्स्टेंशन्स आणि बाह्य `.so` आर्टिफॅक्ट्स, दोन्हींसाठी `extensions` ॲरे वापरा.

<!--
Use the `extensions` array for both bundled extensions and external `.so`
artifacts.
-->

ज्या कोडला वेगवान किंवा नेटिव्हसारखे असणे आवश्यक आहे आणि जो PHP युजरलँडसाठी खूप जड आहे, पण तरीही आपल्याला तो प्लेग्राउंड डेमो, CLI वर्कफ्लो किंवा एम्बेड केलेल्या ॲपसोबत द्यायचा आहे, अशा वेळी बाह्य PHP.wasm एक्स्टेंशन्स वापरा. तोच मॅनिफेस्ट JavaScript API, प्लेग्राउंड वेब Query API आणि प्लेग्राउंड CLI द्वारे लोड करता येतो.

<!--
Use external PHP.wasm extensions when the code that must be fast or native-like
is too hot for PHP userland, but you still want to ship it with a Playground
demo, CLI workflow, or embedded app. The same manifest can be loaded by the
JavaScript API, the Playground web Query API, and Playground CLI.
-->

बाह्य एक्स्टेंशन्स JSPI साइड मॉड्यूल्स असतात. ब्राउझर किंवा Node.js बिल्ड JSPI उपलब्ध करून देत नसल्यास, अर्धवट लोड झालेल्या रनटाइमसह सुरू होण्याऐवजी PHP.wasm एक्स्टेंशनची विनंती नाकारते.

<!--
External extensions are JSPI side modules. If the browser or Node.js build does
not expose JSPI, PHP.wasm rejects the extension request instead of starting
with a partially loaded runtime.
-->

## सोबत येणारी एक्स्टेंशन्स {#bundled-extensions}

<!--
## Bundled extensions
-->

`@php-wasm/node` सोबत `intl`, `xdebug`, `redis` आणि `memcached` येतात:

<!--
`@php-wasm/node` ships `intl`, `xdebug`, `redis`, and `memcached`:
-->

```ts
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(
	await loadNodeRuntime('8.4', {
		extensions: ['intl', 'redis', 'memcached', { name: 'xdebug', options: { ideKey: 'PLAYGROUND' } }],
	})
);
```

`@php-wasm/web` सोबत सध्या `intl` येते:

<!--
`@php-wasm/web` currently ships `intl`:
-->

```ts
import { PHP } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

const php = new PHP(
	await loadWebRuntime('8.4', {
		extensions: ['intl'],
	})
);
```

जुने `withIntl`, `withXdebug`, `withRedis` आणि `withMemcached` पर्याय जिथे आधीपासून होते तिथे अजूनही स्वीकारले जातात. नवीन कोडमध्ये `extensions` वापरावे, कारण ते बाह्य एक्स्टेंशन्सनाही सपोर्ट करते.

<!--
The old `withIntl`, `withXdebug`, `withRedis`, and `withMemcached` options are
still accepted where they already existed. New code should use `extensions`
because it also supports external extensions.
-->

प्रत्येक एक्स्टेंशनसोबत त्याची स्वतःची ini फाईल येते, जी PHP `php.ini` नंतर वाचते. एक्स्टेंशन स्वतः सेट करत असलेली सेटिंग बदलण्यासाठी, उदाहरणार्थ `xdebug.mode`, एक्स्टेंशनच्या ini फाईलचा पाथ `setPhpIniEntries()` ला द्या — [Xdebug वापरून ट्रेसिंग आणि प्रोफाइलिंग](/developers/xdebug/trace-and-profile) पाहा.

<!--
Each extension ships its own ini file, which PHP reads after `php.ini`. To
change a setting an extension sets itself, such as `xdebug.mode`, pass the
extension's ini file path to `setPhpIniEntries()` — see
[Tracing and Profiling with Xdebug](/developers/xdebug/trace-and-profile).
-->

## बाह्य एक्स्टेंशन्स {#external-extensions}

<!--
## External extensions
-->

बाह्य एक्स्टेंशनसाठी PHP.wasm JSPI रनटाइमच्याच PHP आवृत्तीसाठी बिल्ड केलेली WebAssembly `.so` आवश्यक असते. आर्टिफॅक्ट मॅनिफेस्टसह प्रकाशित करा:

<!--
An external extension needs a WebAssembly `.so` built for the same PHP version
as the PHP.wasm JSPI runtime. Publish the artifact with a manifest:
-->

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

`sourcePath` एखादी संपूर्ण (absolute) URL किंवा मॅनिफेस्ट URL च्या सापेक्ष पाथ असू शकतो. मॅनिफेस्ट `https://cdn.example.com/extensions/wp_mysql_parser/manifest.json` येथे असल्यास, वरील `sourcePath` चा अर्थ `https://cdn.example.com/extensions/wp_mysql_parser/wp_mysql_parser-php8.4-jspi.so` असा होतो.

<!--
`sourcePath` may be an absolute URL or a path relative to the manifest URL. If
the manifest lives at
`https://cdn.example.com/extensions/wp_mysql_parser/manifest.json`, the
`sourcePath` above resolves to
`https://cdn.example.com/extensions/wp_mysql_parser/wp_mysql_parser-php8.4-jspi.so`.
-->

एक्स्टेंशनसोबत सोबतचे ॲसेट्स (UI फाईल्स, डेटा, रिकाम्या डिरेक्टरीज) येत असल्यास, त्यांची यादी `extraFiles` खाली द्या. प्रत्येक `node` त्याचा अंतिम VFS पाथ `vfsRoot + vfsPath` असा घोषित करतो:

<!--
If the extension ships sidecar assets (UI files, data, empty directories), list
them under `extraFiles`. Each `node` declares its final VFS path as
`vfsRoot + vfsPath`:
-->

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

Node.js मध्ये `manifestUrl` लोकल पाथ, `file:` URL किंवा HTTP(S) URL असू शकते. सापेक्ष लोकल पाथ सध्याच्या वर्किंग डिरेक्टरीपासून शोधले जातात:

<!--
In Node.js, `manifestUrl` may be a local path, a `file:` URL, or an HTTP(S)
URL. Relative local paths are resolved from the current working directory:
-->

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

Node.js थेट आर्टिफॅक्ट URLs आणि इनलाइन मॅनिफेस्टच्या `baseUrl` मूल्यांसाठीही लोकल पाथचा हाच सपोर्ट देते. इनलाइन मॅनिफेस्टसाठी, `baseUrl` म्हणून मॅनिफेस्टचा स्वतःचा फाईल पाथ द्या, उदाहरणार्थ `./dist/wp_mysql_parser/manifest.json`, किंवा `/` ने संपणारी `file:` URL द्या. `./dist/wp_mysql_parser/` सारख्या साध्या डिरेक्टरी पाथचा शेवटचा स्लॅश निघून जातो, त्यामुळे आर्टिफॅक्ट फाईल्स पॅरेंट डिरेक्टरीतून शोधल्या जातील.

<!--
Node.js applies the same local-path support to direct artifact URLs and inline
manifest `baseUrl` values. For an inline manifest, pass `baseUrl` as the
manifest's own file path, such as `./dist/wp_mysql_parser/manifest.json`, or as
a `file:` URL that ends with `/`. A plain directory path such as
`./dist/wp_mysql_parser/` loses its trailing slash, so artifact files would
resolve from the parent directory.
-->

बाह्य एक्स्टेंशन्स फक्त JSPI उपलब्ध असतानाच सपोर्ट केली जातात. JSPI शिवाय फक्त काही सोबत येणारी एक्स्टेंशन्स चालतात: Node.js मध्ये `intl` आणि `xdebug`, आणि ब्राउझरमध्ये `intl`. `redis` आणि `memcached` साठीही JSPI आवश्यक आहे.

<!--
External extensions are only supported when JSPI is available. Without JSPI,
only some bundled extensions work: `intl` and `xdebug` in Node.js, and `intl`
in the browser. `redis` and `memcached` also require JSPI.
-->

ब्राउझरमध्ये, संपूर्ण URL द्या किंवा आपल्याला हव्या असलेल्या बेस URL सह ती तयार करा:

<!--
In the browser, pass an absolute URL or construct one with the base URL you want:
-->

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

मॅनिफेस्ट ऑब्जेक्ट आधीच मेमरीमध्ये असल्यास, सापेक्ष आर्टिफॅक्ट फाईल्स शोधता याव्यात म्हणून `baseUrl` द्या:

<!--
If you already have the manifest object in memory, pass `baseUrl` so relative
artifact files can still be resolved:
-->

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

आपल्याकडे `.so` चे बाइट्स आधीच असल्यास, मॅनिफेस्ट वगळा:

<!--
If you already have the `.so` bytes, skip the manifest:
-->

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

आर्टिफॅक्ट मॅनिफेस्टऐवजी कॉल करणारा निवडत असेल, तेव्हा थेट आर्टिफॅक्ट URL वापरा:

<!--
Use a direct artifact URL when the caller, not a manifest, chooses the artifact:
-->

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

## प्रकाशित PHP.wasm एक्स्टेंशन्स वापरून पाहा {#try-published-phpwasm-extensions}

<!--
## Try published PHP.wasm extensions
-->

दोन प्रोजेक्ट्स वापरण्यास तयार मॅनिफेस्ट्स प्रकाशित करतात, जे आपले स्वतःचे एक्स्टेंशन बिल्ड करण्यापूर्वी आपण तपासू शकता:

- [SQLite Database Integration नेटिव्ह एक्स्टेंशन](https://wordpress.github.io/sqlite-database-integration/native-extension/) `wp_mysql_parser` प्रकाशित करते, जो SQLite Database Integration प्लगईनद्वारे वापरला जाणारा नेटिव्ह लेक्सर/पार्सर आहे.
- [PHP Toolkit Native APIs WASM रिलीझेस](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension) `wp_native_apis` प्रकाशित करते, जे वर्डप्रेस नेटिव्ह APIs साठीचे प्रायोगिक एक्स्टेंशन आहे.

<!--
Two projects publish ready-to-use manifests you can inspect before building
your own:

- [SQLite Database Integration native extension](https://wordpress.github.io/sqlite-database-integration/native-extension/)
  publishes `wp_mysql_parser`, a native lexer/parser used by the SQLite
  Database Integration plugin.
- [PHP Toolkit Native APIs WASM releases](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension)
  publishes `wp_native_apis`, an experimental extension for WordPress native
  APIs.
-->

प्लेग्राउंड वेबमध्ये प्रकाशित एक्स्टेंशन वापरून पाहण्यासाठी, त्याची मॅनिफेस्ट URL `php-extension` Query API पॅरामीटरसह द्या. ह्यामुळे कोणताही JavaScript न लिहिता PHP सुरू होण्यापूर्वी एक्स्टेंशन लोड होते:

<!--
To try a published extension in Playground web, pass its manifest URL with the
`php-extension` Query API parameter. This loads the extension before PHP starts,
without writing any JavaScript:
-->

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

झटपट डेमोसाठी `/latest/manifest.json` वापरा. पुन्हा तसाच निकाल देणाऱ्या डेमोज, टेस्ट्स आणि डॉक्युमेन्टेशन लिंक्ससाठी एक्स्टेंशनच्या रिलीझ पृष्ठावरील निश्चित (pinned) मॅनिफेस्ट URLs पैकी एक वापरा.

<!--
Use `/latest/manifest.json` for a quick demo. Use one of the pinned manifest
URLs from the extension release page for reproducible demos, tests, and
documentation links.
-->

एकापेक्षा जास्त एक्स्टेंशन्स लोड करण्यासाठी पॅरामीटर पुन्हा द्या:

<!--
Repeat the parameter to load more than one extension:
-->

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

Query API संपूर्ण, रूट-सापेक्ष आणि पृष्ठ-सापेक्ष मॅनिफेस्ट URLs स्वीकारते. शोधल्यानंतर मॅनिफेस्ट URL HTTP(S) वापरणारी असली पाहिजे. उदाहरणार्थ, आपले प्लेग्राउंड पृष्ठ `https://example.com/tools/` वरून सर्व्ह होत असल्यास, ह्या URLs वैध आहेत:

<!--
The Query API accepts absolute, root-relative, and page-relative manifest URLs.
After resolution, the manifest URL must use HTTP(S). For example, if your
Playground page is served from `https://example.com/tools/`, these are valid:
-->

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

मॅनिफेस्ट लोड करण्याची हीच पद्धत [Query API संदर्भ](/developers/apis/query-api) मध्ये दिलेली आहे.

<!--
The same manifest-loading path is documented in the
[Query API reference](/developers/apis/query-api).
-->

हाच मॅनिफेस्ट प्लेग्राउंड CLI मध्येही चालतो:

<!--
The same manifest works in Playground CLI:
-->

```bash
npx @wp-playground/cli@latest server \
	--php=8.5 \
	--php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json \
	--blueprint=https://wordpress.github.io/sqlite-database-integration/blueprint.json
```

आपण `@wp-playground/client` वापरून प्लेग्राउंड एम्बेड करता तेव्हा, हाच मॅनिफेस्ट `extensions` पर्यायाद्वारे द्या:

<!--
When you embed Playground with `@wp-playground/client`, pass the same manifest
through the `extensions` option:
-->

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

आपण थेट `@php-wasm/node` किंवा `@php-wasm/web` वर काम करत असाल तेव्हा खालच्या स्तरावरील रनटाइम API वापरा:

<!--
Use the lower-level runtime API when you are building directly on
`@php-wasm/node` or `@php-wasm/web`:
-->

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

## आपले स्वतःचे एक्स्टेंशन बिल्ड करा {#build-your-own-extension}

<!--
## Build your own extension
-->

`@php-wasm/compile-extension` नेहमीच्या `phpize` एक्स्टेंशन डिरेक्टरीचे JSPI `.so` आर्टिफॅक्ट्स आणि लोड करता येणाऱ्या मॅनिफेस्टमध्ये रूपांतर करते:

<!--
`@php-wasm/compile-extension` turns a normal `phpize` extension directory into
JSPI `.so` artifacts and a loadable manifest:
-->

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.0,8.1,8.2,8.3,8.4,8.5 \
	--out ./dist/wp_mysql_parser
```

संपूर्ण आउटपुट डिरेक्टरी एकाच स्टॅटिक ठिकाणावरून होस्ट करा. मॅनिफेस्टमुळे रनटाइमला सक्रिय PHP आवृत्तीशी जुळणारा आर्टिफॅक्ट निवडता येतो आणि PHP सुरू होण्यापूर्वी तो लोड करता येतो.

<!--
Host the whole output directory from one static location. The manifest lets the
runtime select the artifact that matches the active PHP version and load it
before PHP starts.
-->

## स्टार्टअप फाईल्स {#startup-files}

<!--
## Startup files
-->

PHP स्टार्टअपदरम्यान वाचत असलेल्या `.ini` फाईल्समधून एक्स्टेंशन्स लोड करते. रनटाइम सुरू होण्यापूर्वी PHP.wasm एक्स्टेंशनच्या विनंतीवरून ह्या फाईल्स तयार करते:

<!--
PHP loads extensions from `.ini` files it reads during startup. PHP.wasm builds
those files from the extension request before the runtime starts:
-->

```ini
extension=/internal/shared/extensions/my_extension.so
my_extension.option=value
```

`loadWithIniDirective` त्या तयार केलेल्या `.ini` फाईलची पहिली ओळ ठरवतो. नेहमीची PHP एक्स्टेंशन्स `extension` वापरतात. Xdebug सारखी Zend एक्स्टेंशन्स `zend_extension` वापरतात:

<!--
`loadWithIniDirective` chooses the first line of that generated `.ini` file.
Regular PHP extensions use `extension`. Zend extensions such as Xdebug use
`zend_extension`:
-->

```ini
zend_extension=/internal/shared/extensions/xdebug.so
xdebug.mode=debug,develop
```

उरलेले स्टार्टअप पर्याय PHP सुरू होण्यापूर्वी PHP.wasm काय लिहिते ते सांगतात:

- `iniEntries`: तयार केलेल्या एक्स्टेंशन `.ini` फाईलमधील अतिरिक्त ओळी.
- `extraFiles`: PHP व्हर्च्युअल फाईलसिस्टिममध्ये तयार ठेवलेल्या सोबतच्या फाईल्स.
- `env`: PHP सुरू होण्यापूर्वी सेट केलेले एन्व्हायर्नमेंट व्हेरिएबल्स.
- `extensionDir`: `.so` आणि तयार केलेल्या `.ini` फाईल्ससाठीची व्हर्च्युअल डिरेक्टरी.

<!--
The remaining startup options describe what PHP.wasm writes before PHP starts:

- `iniEntries`: extra lines in the generated extension `.ini` file.
- `extraFiles`: sidecar files staged in the PHP virtual filesystem.
- `env`: environment variables set before PHP starts.
- `extensionDir`: the virtual directory for the `.so` and generated `.ini`
  files.
-->

Zend एक्स्टेंशनला `zend_extension` आणि सहसा अनेक `.ini` एंट्रीज लागतात:

<!--
A Zend extension needs `zend_extension` and usually several `.ini` entries:
-->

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

डेटा फाईल्स असलेले एक्स्टेंशन PHP सुरू होण्यापूर्वी त्या तयार ठेवू शकते आणि त्यांच्या व्हर्च्युअल पाथकडे एक्स्टेंशनला निर्देशित करू शकते. `extraFiles` च्या कीज संपूर्ण VFS पाथ असतात:

<!--
An extension with data files can stage them before PHP starts and point the
extension at their virtual path. `extraFiles` keys are absolute VFS paths:
-->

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

## मर्यादा {#limits}

<!--
## Limits
-->

एक्स्टेंशन्स फक्त स्टार्टअपच्या वेळीच लोड होतात. PHP.wasm प्रत्येक एक्स्टेंशनसाठी एक `.ini` फाईल तयार करून लिहिते, `.so` आणि सोबतच्या फाईल्स तयार ठेवते, `PHP_INI_SCAN_DIR` अपडेट करते, आणि मग PHP सुरू करते. आधीच चालू असलेल्या PHP रनटाइममध्ये `dl()` वापरून एक्स्टेंशन लोड करणे ह्या API मध्ये सपोर्ट केलेले नाही.

<!--
Extension loading is startup-only. PHP.wasm writes a generated `.ini` file for
each extension, stages the `.so` and any sidecar files, updates
`PHP_INI_SCAN_DIR`, and then starts PHP. Loading an extension into an already
running PHP runtime with `dl()` is not supported by this API.
-->

जुन्या (legacy) PHP बिल्ड्समध्ये एक्स्टेंशन्स लोड करण्याचा सपोर्ट नाही. त्या PHP आवृत्त्यांसाठी अर्धवट लोड झालेल्या कॉनफिगरेशनसह सुरू होण्याऐवजी रनटाइम एक्स्टेंशनच्या विनंत्या नाकारेल.

<!--
Legacy PHP builds do not support extension loading. The runtime will reject
extension requests for those PHP versions instead of starting with a partially
loaded configuration.
-->

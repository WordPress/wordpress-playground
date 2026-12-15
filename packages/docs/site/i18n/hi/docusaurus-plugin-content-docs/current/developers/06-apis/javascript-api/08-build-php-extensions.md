---
title: PHP एक्सटेंशन बिल्ड करना
slug: /developers/apis/javascript-api/build-php-extensions
description: PHP एक्सटेंशन की सोर्स डायरेक्टरी को PHP.wasm .so आर्टिफ़ैक्ट और मैनिफ़ेस्ट में बिल्ड करें।
---

<!-- # Building PHP extensions -->

# PHP एक्सटेंशन बिल्ड करना

<!--
Use `@php-wasm/compile-extension` when you have a `phpize` extension source
directory and want a distributable PHP.wasm `.so` plus a manifest that
`loadNodeRuntime()` and `loadWebRuntime()` can load before PHP starts.
-->

`@php-wasm/compile-extension` का उपयोग तब करें, जब आपके पास एक `phpize` एक्सटेंशन की सोर्स डायरेक्टरी हो और आपको उससे बाँटने लायक PHP.wasm `.so` फ़ाइल और एक मैनिफ़ेस्ट चाहिए, जिसे `loadNodeRuntime()` और `loadWebRuntime()` PHP शुरू होने से पहले लोड कर सकें।

<!--
The source directory must contain a normal PHP extension build recipe, usually
`config.m4` and the C or C++ files referenced from it.
-->

सोर्स डायरेक्टरी में PHP एक्सटेंशन बिल्ड करने का सामान्य तरीका (recipe) होना चाहिए, आम तौर पर `config.m4` और उसमें बताई गई C या C++ फ़ाइलें।

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.4 \
	--out ./dist/wp_mysql_parser
```

<!--
Docker is required. The helper reuses the PHP.wasm compile image, builds a
matching PHP source tree, and runs `phpize`, `emconfigure`, and `emmake` with
the side-module flags expected by PHP.wasm.
-->

Docker ज़रूरी है। हेल्पर PHP.wasm की कंपाइल इमेज दोबारा इस्तेमाल करता है, मेल खाता PHP सोर्स ट्री बनाता है और PHP.wasm को जिन साइड-मॉड्यूल फ़्लैग की ज़रूरत होती है, उनके साथ `phpize`, `emconfigure` और `emmake` चलाता है।

<!--
Custom extensions are built for JSPI runtimes. The helper does not build
Asyncify side modules.
-->

कस्टम एक्सटेंशन JSPI रनटाइम के लिए बिल्ड होते हैं। हेल्पर Asyncify साइड मॉड्यूल नहीं बनाता।

<!-- ## Output -->

## आउटपुट {#output}

<!--
The output directory contains one JSPI artifact for each PHP version plus
`manifest.json`:
-->

आउटपुट डायरेक्टरी में हर PHP वर्शन के लिए एक JSPI आर्टिफ़ैक्ट और `manifest.json` होता है:

```text
dist/wp_mysql_parser/
|-- manifest.json
`-- wp_mysql_parser-php8.4-jspi.so
```

<!--
The manifest matches the `PHPExtensionManifest` shape from
`@php-wasm/universal`. It records the extension name, a version, the artifact
matrix, and a `sourcePath` for each artifact relative to the manifest URL. The
version comes from a `package.json` in the source directory, or is `0.0.0` if
there is none:
-->

मैनिफ़ेस्ट `@php-wasm/universal` के `PHPExtensionManifest` ढाँचे से मेल खाता है। इसमें एक्सटेंशन का नाम, एक वर्शन, आर्टिफ़ैक्ट की सूची (matrix) और हर आर्टिफ़ैक्ट का मैनिफ़ेस्ट URL के सापेक्ष `sourcePath` दर्ज होता है। वर्शन सोर्स डायरेक्टरी की `package.json` से आता है, और अगर वह फ़ाइल न हो तो `0.0.0` होता है:

```json
{
	"name": "wp_mysql_parser",
	"version": "0.0.0",
	"artifacts": [
		{
			"phpVersion": "8.4",
			"sourcePath": "wp_mysql_parser-php8.4-jspi.so"
		}
	]
}
```

<!--
Host the whole output directory from the same static location. Relative
artifact paths are resolved from the manifest URL.
-->

पूरी आउटपुट डायरेक्टरी को एक ही स्टैटिक जगह से होस्ट करें। सापेक्ष आर्टिफ़ैक्ट पाथ मैनिफ़ेस्ट URL से तय होते हैं।

<!-- ### Sidecar files -->

### साइडकार फ़ाइलें {#sidecar-files}

<!--
Pass `--extra-files <hostDir>:<vfsRoot>` to stage data directories, web UI
assets, ICU data, or anything else the extension needs at runtime. The host
directory is copied into a subdirectory of the output directory with the same
name. Each entry is recorded under the manifest's top-level `extraFiles.nodes`
with a `vfsPath` relative to `vfsRoot` and a `sourcePath` relative to the
manifest URL, such as `web-ui/index.html`:
-->

डेटा डायरेक्टरी, वेब UI एसेट, ICU डेटा या कोई भी ऐसी चीज़ जो एक्सटेंशन को रनटाइम पर चाहिए, उसे रखने के लिए `--extra-files <hostDir>:<vfsRoot>` दें। होस्ट डायरेक्टरी आउटपुट डायरेक्टरी के अंदर उसी नाम की एक सबडायरेक्टरी में कॉपी होती है। हर एंट्री मैनिफ़ेस्ट के सबसे ऊपरी स्तर के `extraFiles.nodes` में दर्ज होती है, जिसमें `vfsRoot` के सापेक्ष `vfsPath` और मैनिफ़ेस्ट URL के सापेक्ष `sourcePath` होता है, जैसे `web-ui/index.html`:

```bash
npx @php-wasm/compile-extension \
	--source ./spx-src \
	--name spx \
	--php-versions 8.2 \
	--extra-files ./web-ui:/internal/shared/spx \
	--out ./dist/spx
```

<!--
Empty directories are recorded as `type: "directory"` nodes so the loader
creates them before PHP starts. Multiple `--extra-files` entries are
allowed, but they must agree on `vfsRoot` — the manifest format stores a
single root per group.
-->

खाली डायरेक्टरी `type: "directory"` नोड के रूप में दर्ज होती हैं, ताकि लोडर उन्हें PHP शुरू होने से पहले बना दे। एक से ज़्यादा `--extra-files` एंट्री दी जा सकती हैं, लेकिन सभी का `vfsRoot` एक ही होना चाहिए, क्योंकि मैनिफ़ेस्ट फ़ॉर्मेट हर समूह के लिए एक ही रूट रखता है।

<!-- ## Loading in Node.js -->

## Node.js में लोड करना {#loading-in-nodejs}

<!-- Pass the manifest to the startup-time `extensions` option: -->

मैनिफ़ेस्ट को स्टार्टअप के समय वाले `extensions` विकल्प में दें:

```ts
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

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
Node.js accepts local paths, `file:` URLs, and HTTP(S) URLs for `manifestUrl`.
The loader selects the artifact whose `phpVersion` matches the runtime,
stages the `.so`, copies any `extraFiles` declared in the manifest, writes a
generated `.ini` file, and starts PHP with the extension scan directory
configured.
-->

Node.js `manifestUrl` के लिए लोकल पाथ, `file:` URL और HTTP(S) URL स्वीकार करता है। लोडर वह आर्टिफ़ैक्ट चुनता है जिसका `phpVersion` रनटाइम से मेल खाता है, `.so` फ़ाइल रखता है, मैनिफ़ेस्ट में बताई गई `extraFiles` कॉपी करता है, एक `.ini` फ़ाइल बनाकर लिखता है और एक्सटेंशन स्कैन डायरेक्टरी सेट करके PHP शुरू करता है।

<!-- ## Loading in the browser -->

## ब्राउज़र में लोड करना {#loading-in-the-browser}

<!-- In the browser, host the output directory and pass an absolute URL: -->

ब्राउज़र में आउटपुट डायरेक्टरी होस्ट करें और एक पूरा (absolute) URL दें:

```ts
import { PHP } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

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
Serve the manifest, the `.so` artifacts, and any sidecar files with a
static-file server that permits cross-origin requests from the page that
creates the runtime.
-->

मैनिफ़ेस्ट, `.so` आर्टिफ़ैक्ट और सभी साइडकार फ़ाइलें ऐसे स्टैटिक-फ़ाइल सर्वर से सर्व करें, जो रनटाइम बनाने वाले पेज से आने वाले क्रॉस-ओरिजिन अनुरोधों की अनुमति देता हो।

<!-- ## Direct artifacts -->

## सीधे आर्टिफ़ैक्ट {#direct-artifacts}

<!--
Use a manifest when you publish a matrix. If the caller already picked the
artifact, use `format: 'url'` instead:
-->

जब आप पूरी सूची (matrix) प्रकाशित करें, तब मैनिफ़ेस्ट का उपयोग करें। अगर कॉल करने वाला कोड आर्टिफ़ैक्ट पहले ही चुन चुका है, तो इसके बजाय `format: 'url'` का उपयोग करें:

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

<!--
`format: 'url'` loads only the `.so` file. It does not read the manifest, so
sidecar files such as `web-ui/index.html` are not installed. If the extension
needs them, load it from the manifest, or pass the files yourself in the
extension's `extraFiles` option.
-->

`format: 'url'` केवल `.so` फ़ाइल लोड करता है। यह मैनिफ़ेस्ट नहीं पढ़ता, इसलिए `web-ui/index.html` जैसी साइडकार फ़ाइलें इंस्टॉल नहीं होतीं। अगर एक्सटेंशन को उनकी ज़रूरत है, तो उसे मैनिफ़ेस्ट से लोड करें, या फ़ाइलें खुद एक्सटेंशन के `extraFiles` विकल्प में दें।

<!-- ## Compatibility -->

## संगतता {#compatibility}

<!--
Build every PHP version you plan to support. A `.so` built for PHP 8.4 cannot
be loaded into PHP 8.3. Custom extension artifacts are JSPI-only and must be
loaded by a JSPI runtime.
-->

जिन-जिन PHP वर्शन को सपोर्ट करना है, हर एक के लिए बिल्ड करें। PHP 8.4 के लिए बिल्ड की गई `.so` फ़ाइल PHP 8.3 में लोड नहीं हो सकती। कस्टम एक्सटेंशन आर्टिफ़ैक्ट केवल JSPI के लिए होते हैं और इन्हें JSPI रनटाइम से ही लोड करना होगा।

<!--
The helper supports PHP `7.4` and `8.0` through `8.5`. Pass the matrix as a
comma-separated list:
-->

हेल्पर PHP `7.4` और `8.0` से `8.5` तक सपोर्ट करता है। वर्शन की सूची कॉमा से अलग करके दें:

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.0,8.1,8.2,8.3,8.4,8.5 \
	--out ./dist/wp_mysql_parser
```

<!--
Extension loading is startup-only. Declare custom extensions in the
`extensions` option before the runtime is created.
-->

एक्सटेंशन केवल स्टार्टअप पर लोड होते हैं। कस्टम एक्सटेंशन की घोषणा रनटाइम बनने से पहले `extensions` विकल्प में करें।

<!-- ## Running the helper in CI -->

## CI में हेल्पर चलाना {#running-the-helper-in-ci}

<!--
The helper is published as `@php-wasm/compile-extension` on npm and only
needs Docker and Node. A typical GitHub Actions job:
-->

हेल्पर npm पर `@php-wasm/compile-extension` के नाम से प्रकाशित है और इसे केवल Docker और Node चाहिए। एक आम GitHub Actions जॉब:

```yaml
- uses: actions/checkout@v4

- uses: actions/setup-node@v4
  with:
      node-version: '24'

- name: Build the extension matrix
  run: |
      npx --yes @php-wasm/compile-extension \
        --source ./my-extension \
        --name my_extension \
        --php-versions 8.0,8.1,8.2,8.3,8.4,8.5 \
        --jobs 1 \
        --out ./dist/my-extension
```

<!--
The helper builds the shared base image once, then runs one Docker build per
PHP version in parallel. By default the limit is the number of CPU cores, and
`--jobs` sets a different limit. Parallel builds on hosted runners frequently
hit apt-mirror flakes, so the example passes `--jobs 1` to run the per-version
builds one at a time. If you split the PHP versions into a GitHub Actions job
matrix, also set `strategy.max-parallel: 1` on that job.
-->

हेल्पर साझा बेस इमेज एक बार बनाता है, फिर हर PHP वर्शन के लिए एक Docker बिल्ड एक साथ चलाता है। डिफ़ॉल्ट रूप से यह सीमा CPU कोर की संख्या होती है, और `--jobs` से आप अलग सीमा तय कर सकते हैं। होस्ट किए गए रनर पर एक साथ चलने वाले बिल्ड अक्सर apt-mirror की गड़बड़ियों में फँस जाते हैं, इसलिए उदाहरण में `--jobs 1` दिया गया है, ताकि हर वर्शन का बिल्ड एक-एक करके चले। अगर आप PHP वर्शन को GitHub Actions के जॉब मैट्रिक्स में बाँटते हैं, तो उस जॉब पर `strategy.max-parallel: 1` भी सेट करें।

<!--
For native dependencies, see
[PHP extension dependencies](/developers/apis/javascript-api/php-extension-dependencies).
-->

नेटिव डिपेंडेंसी के लिए [PHP एक्सटेंशन डिपेंडेंसी](/developers/apis/javascript-api/php-extension-dependencies) देखें।

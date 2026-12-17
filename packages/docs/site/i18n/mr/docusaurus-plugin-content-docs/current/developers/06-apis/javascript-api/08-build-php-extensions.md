---
title: PHP एक्स्टेंशन्स बिल्ड करणे
slug: /developers/apis/javascript-api/build-php-extensions
description: PHP एक्स्टेंशनच्या सोर्स डिरेक्टरीज PHP.wasm .so आर्टिफॅक्ट्स आणि मॅनिफेस्ट्समध्ये बिल्ड करा.
---

# PHP एक्स्टेंशन्स बिल्ड करणे

<!--
# Building PHP extensions
-->

आपल्याकडे `phpize` एक्स्टेंशनची सोर्स डिरेक्टरी असेल आणि आपल्याला वितरित करता येणारी PHP.wasm `.so` फाईल तसेच PHP सुरू होण्यापूर्वी `loadNodeRuntime()` आणि `loadWebRuntime()` लोड करू शकतील असा मॅनिफेस्ट हवा असेल, तर `@php-wasm/compile-extension` वापरा.

<!--
Use `@php-wasm/compile-extension` when you have a `phpize` extension source
directory and want a distributable PHP.wasm `.so` plus a manifest that
`loadNodeRuntime()` and `loadWebRuntime()` can load before PHP starts.
-->

सोर्स डिरेक्टरीमध्ये PHP एक्स्टेंशन बिल्ड करण्याची नेहमीची रेसिपी असणे आवश्यक आहे, सहसा `config.m4` आणि त्यात उल्लेख केलेल्या C किंवा C++ फाईल्स.

<!--
The source directory must contain a normal PHP extension build recipe, usually
`config.m4` and the C or C++ files referenced from it.
-->

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.4 \
	--out ./dist/wp_mysql_parser
```

Docker आवश्यक आहे. हा हेल्पर PHP.wasm ची कंपाईल इमेज पुन्हा वापरतो, जुळणारा PHP सोर्स ट्री बिल्ड करतो, आणि PHP.wasm ला अपेक्षित असलेल्या साइड-मॉड्यूल फ्लॅग्जसह `phpize`, `emconfigure` आणि `emmake` चालवतो.

<!--
Docker is required. The helper reuses the PHP.wasm compile image, builds a
matching PHP source tree, and runs `phpize`, `emconfigure`, and `emmake` with
the side-module flags expected by PHP.wasm.
-->

कस्टम एक्स्टेंशन्स JSPI रनटाइम्ससाठी बिल्ड केली जातात. हा हेल्पर Asyncify साइड मॉड्यूल्स बिल्ड करत नाही.

<!--
Custom extensions are built for JSPI runtimes. The helper does not build
Asyncify side modules.
-->

## आउटपुट {#output}

<!--
## Output
-->

आउटपुट डिरेक्टरीमध्ये प्रत्येक PHP आवृत्तीसाठी एक JSPI आर्टिफॅक्ट आणि `manifest.json` असते:

<!--
The output directory contains one JSPI artifact for each PHP version plus
`manifest.json`:
-->

```text
dist/wp_mysql_parser/
|-- manifest.json
`-- wp_mysql_parser-php8.4-jspi.so
```

मॅनिफेस्टची रचना `@php-wasm/universal` मधील `PHPExtensionManifest` शी जुळते. त्यात एक्स्टेंशनचे नाव, आवृत्ती, आर्टिफॅक्ट मॅट्रिक्स, आणि प्रत्येक आर्टिफॅक्टसाठी मॅनिफेस्ट URL च्या सापेक्ष `sourcePath` नोंदवलेला असतो. आवृत्ती सोर्स डिरेक्टरीमधील `package.json` मधून घेतली जाते, आणि ती फाईल नसल्यास ती `0.0.0` असते:

<!--
The manifest matches the `PHPExtensionManifest` shape from
`@php-wasm/universal`. It records the extension name, a version, the artifact
matrix, and a `sourcePath` for each artifact relative to the manifest URL. The
version comes from a `package.json` in the source directory, or is `0.0.0` if
there is none:
-->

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

संपूर्ण आउटपुट डिरेक्टरी एकाच स्टॅटिक ठिकाणावरून होस्ट करा. आर्टिफॅक्ट्सचे सापेक्ष पाथ मॅनिफेस्ट URL पासून शोधले जातात.

<!--
Host the whole output directory from the same static location. Relative
artifact paths are resolved from the manifest URL.
-->

### सोबतच्या (sidecar) फाईल्स {#sidecar-files}

<!--
### Sidecar files
-->

डेटा डिरेक्टरीज, वेब UI ॲसेट्स, ICU डेटा, किंवा एक्स्टेंशनला रनटाइमला लागणारे इतर काहीही तयार ठेवण्यासाठी `--extra-files <hostDir>:<vfsRoot>` द्या. होस्ट डिरेक्टरी आउटपुट डिरेक्टरीमधील त्याच नावाच्या सबडिरेक्टरीमध्ये कॉपी केली जाते. प्रत्येक एंट्री मॅनिफेस्टच्या टॉप-लेव्हल `extraFiles.nodes` खाली नोंदवली जाते, ज्यात `vfsRoot` च्या सापेक्ष `vfsPath` आणि मॅनिफेस्ट URL च्या सापेक्ष `sourcePath` असतो, उदाहरणार्थ `web-ui/index.html`:

<!--
Pass `--extra-files <hostDir>:<vfsRoot>` to stage data directories, web UI
assets, ICU data, or anything else the extension needs at runtime. The host
directory is copied into a subdirectory of the output directory with the same
name. Each entry is recorded under the manifest's top-level `extraFiles.nodes`
with a `vfsPath` relative to `vfsRoot` and a `sourcePath` relative to the
manifest URL, such as `web-ui/index.html`:
-->

```bash
npx @php-wasm/compile-extension \
	--source ./spx-src \
	--name spx \
	--php-versions 8.2 \
	--extra-files ./web-ui:/internal/shared/spx \
	--out ./dist/spx
```

रिकाम्या डिरेक्टरीज `type: "directory"` नोड्स म्हणून नोंदवल्या जातात, म्हणजे PHP सुरू होण्यापूर्वी लोडर त्या तयार करतो. एकापेक्षा जास्त `--extra-files` एंट्रीज देता येतात, पण त्या सर्वांचा `vfsRoot` एकच असला पाहिजे — मॅनिफेस्टच्या फॉरमॅटमध्ये प्रत्येक गटासाठी एकच रूट साठवला जातो.

<!--
Empty directories are recorded as `type: "directory"` nodes so the loader
creates them before PHP starts. Multiple `--extra-files` entries are
allowed, but they must agree on `vfsRoot` — the manifest format stores a
single root per group.
-->

## Node.js मध्ये लोड करणे {#loading-in-nodejs}

<!--
## Loading in Node.js
-->

मॅनिफेस्ट स्टार्टअपच्या वेळच्या `extensions` पर्यायात द्या:

<!--
Pass the manifest to the startup-time `extensions` option:
-->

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

Node.js मध्ये `manifestUrl` साठी लोकल पाथ, `file:` URLs आणि HTTP(S) URLs चालतात. लोडर रनटाइमशी जुळणारी `phpVersion` असलेला आर्टिफॅक्ट निवडतो, `.so` तयार ठेवतो, मॅनिफेस्टमध्ये घोषित केलेल्या `extraFiles` कॉपी करतो, एक तयार केलेली `.ini` फाईल लिहितो, आणि एक्स्टेंशन स्कॅन डिरेक्टरी कॉनफिगर करून PHP सुरू करतो.

<!--
Node.js accepts local paths, `file:` URLs, and HTTP(S) URLs for `manifestUrl`.
The loader selects the artifact whose `phpVersion` matches the runtime,
stages the `.so`, copies any `extraFiles` declared in the manifest, writes a
generated `.ini` file, and starts PHP with the extension scan directory
configured.
-->

## ब्राउझरमध्ये लोड करणे {#loading-in-the-browser}

<!--
## Loading in the browser
-->

ब्राउझरमध्ये, आउटपुट डिरेक्टरी होस्ट करा आणि संपूर्ण (absolute) URL द्या:

<!--
In the browser, host the output directory and pass an absolute URL:
-->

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

मॅनिफेस्ट, `.so` आर्टिफॅक्ट्स आणि सोबतच्या फाईल्स अशा स्टॅटिक-फाईल सर्व्हरवरून सर्व्ह करा, जो रनटाइम तयार करणाऱ्या पृष्ठाकडून येणाऱ्या क्रॉस-ओरिजिन रिक्वेस्ट्सना परवानगी देतो.

<!--
Serve the manifest, the `.so` artifacts, and any sidecar files with a
static-file server that permits cross-origin requests from the page that
creates the runtime.
-->

## थेट आर्टिफॅक्ट्स {#direct-artifacts}

<!--
## Direct artifacts
-->

आपण मॅट्रिक्स प्रकाशित करत असाल तर मॅनिफेस्ट वापरा. कॉल करणाऱ्याने आर्टिफॅक्ट आधीच निवडला असेल, तर त्याऐवजी `format: 'url'` वापरा:

<!--
Use a manifest when you publish a matrix. If the caller already picked the
artifact, use `format: 'url'` instead:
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

`format: 'url'` फक्त `.so` फाईल लोड करतो. तो मॅनिफेस्ट वाचत नाही, त्यामुळे `web-ui/index.html` सारख्या सोबतच्या फाईल्स इन्स्टॉल होत नाहीत. एक्स्टेंशनला त्या लागत असल्यास, ते मॅनिफेस्टमधून लोड करा, किंवा त्या फाईल्स एक्स्टेंशनच्या `extraFiles` पर्यायात स्वतः द्या.

<!--
`format: 'url'` loads only the `.so` file. It does not read the manifest, so
sidecar files such as `web-ui/index.html` are not installed. If the extension
needs them, load it from the manifest, or pass the files yourself in the
extension's `extraFiles` option.
-->

## सुसंगतता {#compatibility}

<!--
## Compatibility
-->

आपण सपोर्ट करू इच्छित असलेली प्रत्येक PHP आवृत्ती बिल्ड करा. PHP 8.4 साठी बिल्ड केलेली `.so` PHP 8.3 मध्ये लोड करता येत नाही. कस्टम एक्स्टेंशन आर्टिफॅक्ट्स फक्त JSPI साठी असतात आणि ते JSPI रनटाइमनेच लोड केले पाहिजेत.

<!--
Build every PHP version you plan to support. A `.so` built for PHP 8.4 cannot
be loaded into PHP 8.3. Custom extension artifacts are JSPI-only and must be
loaded by a JSPI runtime.
-->

हा हेल्पर PHP `7.4` आणि `8.0` ते `8.5` ला सपोर्ट करतो. मॅट्रिक्स स्वल्पविरामाने वेगळ्या केलेल्या यादीच्या स्वरूपात द्या:

<!--
The helper supports PHP `7.4` and `8.0` through `8.5`. Pass the matrix as a
comma-separated list:
-->

```bash
npx @php-wasm/compile-extension \
	--source ./wp-mysql-parser \
	--name wp_mysql_parser \
	--php-versions 8.0,8.1,8.2,8.3,8.4,8.5 \
	--out ./dist/wp_mysql_parser
```

एक्स्टेंशन्स फक्त स्टार्टअपच्या वेळीच लोड होतात. रनटाइम तयार होण्यापूर्वी कस्टम एक्स्टेंशन्स `extensions` पर्यायात घोषित करा.

<!--
Extension loading is startup-only. Declare custom extensions in the
`extensions` option before the runtime is created.
-->

## CI मध्ये हेल्पर चालवणे {#running-the-helper-in-ci}

<!--
## Running the helper in CI
-->

हा हेल्पर npm वर `@php-wasm/compile-extension` म्हणून प्रकाशित केलेला आहे आणि त्याला फक्त Docker आणि Node लागतात. एक नेहमीचा GitHub Actions जॉब:

<!--
The helper is published as `@php-wasm/compile-extension` on npm and only
needs Docker and Node. A typical GitHub Actions job:
-->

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

हेल्पर सामायिक बेस इमेज एकदाच बिल्ड करतो, आणि मग प्रत्येक PHP आवृत्तीसाठी एक Docker बिल्ड समांतरपणे चालवतो. डीफॉल्टनुसार ही मर्यादा CPU कोर्सच्या संख्येइतकी असते, आणि `--jobs` वेगळी मर्यादा ठरवतो. होस्टेड रनर्सवरील समांतर बिल्ड्सना वारंवार apt-mirror च्या अस्थिरतेचा फटका बसतो, म्हणून हे उदाहरण प्रत्येक आवृत्तीचे बिल्ड एकावेळी एक चालवण्यासाठी `--jobs 1` देते. आपण PHP आवृत्त्या GitHub Actions जॉब मॅट्रिक्समध्ये विभागल्यास, त्या जॉबवर `strategy.max-parallel: 1` सुद्धा सेट करा.

<!--
The helper builds the shared base image once, then runs one Docker build per
PHP version in parallel. By default the limit is the number of CPU cores, and
`--jobs` sets a different limit. Parallel builds on hosted runners frequently
hit apt-mirror flakes, so the example passes `--jobs 1` to run the per-version
builds one at a time. If you split the PHP versions into a GitHub Actions job
matrix, also set `strategy.max-parallel: 1` on that job.
-->

नेटिव्ह डिपेंडन्सीजसाठी, [PHP एक्स्टेंशन डिपेंडन्सीज](/developers/apis/javascript-api/php-extension-dependencies) पाहा.

<!--
For native dependencies, see
[PHP extension dependencies](/developers/apis/javascript-api/php-extension-dependencies).
-->

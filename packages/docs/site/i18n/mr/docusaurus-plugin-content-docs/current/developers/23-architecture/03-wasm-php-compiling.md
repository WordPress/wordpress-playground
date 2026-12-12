---
title: PHP चे WebAssembly मध्ये कंपायलेशन
description: Docker आणि Emscripten वापरून PHP WebAssembly मध्ये कंपाईल करा. PHP आवृत्ती निवडा आणि वेब किंवा Node.js साठी रनटाइम कंपाईल करा.
slug: /developers/architecture/wasm-php-compiling
---

# PHP कंपाईल करणे

<!--
# Compiling PHP
-->

बिल्ड पाइपलाइन एका [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) मध्ये आहे. ती मूळतः [seanmorris/php-wasm](https://github.com/seanmorris/php-wasm) मधून फोर्क केलेली होती.

<!--
The build pipeline lives in a [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile). It was originally forked from [seanmorris/php-wasm](https://github.com/seanmorris/php-wasm).
-->

थोडक्यात, ती `Dockerfile`:

- आवश्यक सर्व Linux पॅकेजेस (उदा. `build-essential`) इन्स्टॉल करते
- PHP आणि आवश्यक लायब्ररीज डाउनलोड करते, उदा. `sqlite3`.
- काही पॅचेस लावते.
- C कंपायलरला थेट पर्याय असलेल्या [Emscripten](https://emscripten.org/) वापरून सर्वकाही कंपाईल करते.
- `php_wasm.c` कंपाईल करते – हा JavaScript साठी एक सोयीस्कर API आहे.
- कॉनफिगरेशननुसार एक `php.wasm` फाईल आणि एक किंवा अधिक JavaScript लोडर्स तयार करते.
- Emscripten च्या डीफॉल्ट `php.js` आउटपुटचे अतिरिक्त वैशिष्ट्यांसह ESM मॉड्यूलमध्ये रूपांतर करते.

<!--
In broad strokes, that `Dockerfile`:

- Installs all the necessary Linux packages (like `build-essential`)
- Downloads PHP and the required libraries, e.g. `sqlite3`.
- Applies a few patches.
- Compiles everything using [Emscripten](https://emscripten.org/), a drop-in replacement for the C compiler.
- Compiles `php_wasm.c` – a convenient API for JavaScript.
- Outputs a `php.wasm` file and one or more JavaScript loaders, depending on the configuration.
- Transforms Emscripten's default `php.js` output into an ESM module with additional features.
-->

प्रत्येक पायरीबद्दल अधिक जाणून घेण्यासाठी थेट [Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) पाहा.

<!--
To find out more about each step, refer directly to the [Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile).
-->

## बिल्ड करणे {#building}

<!--
## Building
-->

Docker चालू असताना आणि रिपॉझिटरीच्या डिपेंडन्सीज इन्स्टॉल केलेल्या असताना, रिपॉझिटरीच्या रूटमधून ह्या कमांड्स चालवा:

<!--
With Docker running and the repository dependencies installed, run these commands from the repository root:
-->

```sh
# Build all supported PHP versions for the web, in both JSPI and Asyncify modes.
npx nx recompile-php:all php-wasm-web

# Build only PHP 8.4 for the web, in JSPI mode.
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4
```

Node.js साठी बिल्ड करण्यासाठी `php-wasm-web` ऐवजी `php-wasm-node` वापरा, किंवा Asyncify व्हेरियंट बिल्ड करण्यासाठी `recompile-php:jspi` ऐवजी `recompile-php:asyncify` वापरा. आउटपुट `packages/php-wasm/web-builds/<major>-<minor>/<mode>/` किंवा `packages/php-wasm/node-builds/<major>-<minor>/<mode>/` मध्ये जाते.

<!--
Replace `php-wasm-web` with `php-wasm-node` to build for Node.js, or `recompile-php:jspi` with `recompile-php:asyncify` to build the Asyncify variant. The output goes to `packages/php-wasm/web-builds/<major>-<minor>/<mode>/` or `packages/php-wasm/node-builds/<major>-<minor>/<mode>/`.
-->

## डीबग बिल्ड्स {#debug-builds}

<!--
## Debug builds
-->

WebAssembly डीबगरमध्ये C कोडमधून टप्प्याटप्प्याने जाण्यासाठी वाचता येणाऱ्या JavaScript आउटपुटसह आणि DWARF डीबग माहितीसह PHP.wasm बिल्ड करायचे असल्यास `--WITH_DEBUG=yes` वापरा:

<!--
Use `--WITH_DEBUG=yes` to build PHP.wasm with readable JavaScript output and DWARF debug information for stepping through C code in a WebAssembly debugger:
-->

```sh
# Build PHP 8.4 for debugging in the browser.
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4 --WITH_DEBUG=yes

# Build PHP 8.4 for debugging in Node.js.
npx nx recompile-php:jspi php-wasm-node -- --PHP_VERSION=8.4 --WITH_DEBUG=yes
```

हाच पर्याय `recompile-php:asyncify` सोबतही चालतो. डीबग बिल्ड्स ऑप्टिमाइझ केलेल्या बिल्ड्सपेक्षा मोठ्या फाईल्स तयार करतात आणि हळू चालतात. त्या वर सांगितलेल्या आउटपुट डिरेक्टरीमधील निवडलेल्या आवृत्तीच्या आर्टिफॅक्ट्सची जागा घेतात. ऑप्टिमाइझ केलेला बिल्ड परत मिळवण्यासाठी `--WITH_DEBUG=no --WITH_SOURCEMAPS=no` सह पुन्हा बिल्ड करा.

<!--
The same option works with `recompile-php:asyncify`. Debug builds produce larger files and run more slowly than optimized builds. They replace the selected version's artifacts in the output directory described above. Rebuild with `--WITH_DEBUG=no --WITH_SOURCEMAPS=no` to restore an optimized build.
-->

WebAssembly सोर्स मॅप्ससाठी `--WITH_SOURCEMAPS=yes` वापरा:

<!--
For WebAssembly source maps, use `--WITH_SOURCEMAPS=yes`:
-->

```sh
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4 --WITH_SOURCEMAPS=yes
```

ह्यामुळे `php.wasm.map` फाईल तयार होते आणि डीबगिंगसाठी लागणाऱ्या सोर्स फाईल्स बिल्ड आउटपुटमध्ये कॉपी होतात. वेब बिल्ड्ससाठी, सोर्स मॅपची URL `http://127.0.0.1:5400` येथील लोकल डेव्हलपमेंट सर्व्हरकडे निर्देश करते; तो सर्व्ह करण्यासाठी `npm run dev` चालवा.

<!--
This generates a `php.wasm.map` file and copies the source files needed for debugging into the build output. For web builds, the source map URL points to the local development server at `http://127.0.0.1:5400`; run `npm run dev` to serve it.
-->

### Emscripten पर्याय {#emscripten-options}

<!--
### Emscripten options
-->

बिल्ड स्क्रिप्ट ह्या पर्यायांचे [PHP Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) मधील कंपायलर फ्लॅग्जमध्ये रूपांतर करते:

<!--
The build script translates these options into compiler flags in the [PHP Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile):
-->

| फ्लॅग          | उद्देश                                                                                     | प्लेग्राउंड तो केव्हा वापरते                                                |
| -------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `-O0`          | अंतिम WebAssembly आणि JavaScript आउटपुटचे ऑप्टिमायझेशन बंद करतो.                           | `WITH_DEBUG=yes` किंवा `WITH_SOURCEMAPS=yes`, डीफॉल्ट `-O3` च्या जागी.     |
| `-g2`          | अंतिम मॉड्यूलमध्ये DWARF माहिती न ठेवता फंक्शन्सची नावे आणि वाचता येणारा JavaScript ठेवतो. | दोन्हीपैकी कोणताही डीबग पर्याय सक्षम नसताना Node.js बिल्ड्समध्ये.           |
| `-g3`          | सोर्स-स्तरावरील डीबगिंगसाठी DWARF माहिती ठेवतो.                                            | `WITH_DEBUG=yes` किंवा `WITH_SOURCEMAPS=yes`.                              |
| `-gsource-map` | कंपायलरच्या डीबग माहितीवरून WebAssembly सोर्स मॅप तयार करतो.                               | `WITH_SOURCEMAPS=yes`.                                                     |

<!--
| Flag           | Purpose                                                                                                | When Playground uses it                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `-O0`          | Disables optimization of the final WebAssembly and JavaScript output.                                  | `WITH_DEBUG=yes` or `WITH_SOURCEMAPS=yes`, replacing the default `-O3`. |
| `-g2`          | Keeps function names and readable JavaScript, without retaining DWARF information in the final module. | Node.js builds when neither debug option is enabled.                    |
| `-g3`          | Retains DWARF information for source-level debugging.                                                  | `WITH_DEBUG=yes` or `WITH_SOURCEMAPS=yes`.                              |
| `-gsource-map` | Generates a WebAssembly source map from compiler debug information.                                    | `WITH_SOURCEMAPS=yes`.                                                  |
-->

ह्या फ्लॅग्जच्या तपशीलांसाठी [Emscripten कंपायलर संदर्भ](https://emscripten.org/docs/tools_reference/emcc.html) पाहा.

<!--
See the [Emscripten compiler reference](https://emscripten.org/docs/tools_reference/emcc.html) for details on these flags.
-->

### रनटाइम असर्शन्स {#runtime-assertions}

<!--
### Runtime assertions
-->

डीबग माहिती आणि रनटाइम असर्शन्स ह्या वेगवेगळ्या सेटिंग्ज आहेत. प्लेग्राउंड डीबग बिल्ड्ससह सर्वत्र स्पष्टपणे `-s ASSERTIONS=0` देते, त्यामुळे `--WITH_DEBUG=yes` अतिरिक्त रनटाइम तपासण्या सक्षम करत नाही.

<!--
Debug information and runtime assertions are separate settings. Playground explicitly passes `-s ASSERTIONS=0`, including in debug builds, so `--WITH_DEBUG=yes` does not enable extra runtime checks.
-->

असर्शन्ससह रनटाइममधील बिघाडाची तपासणी करण्यासाठी, PHP Dockerfile च्या अंतिम `emcc` कमांडमधील ती सेटिंग बदला आणि पुन्हा बिल्ड करा. Emscripten रनटाइम तपासण्यांसाठी `-s ASSERTIONS=1` आणि अतिरिक्त, तुलनेने धीम्या तपासण्यांसाठी `-s ASSERTIONS=2` सांगते. `WITH_ASSERTIONS` असा कोणताही बिल्ड पर्याय नाही. [Emscripten असर्शन्स संदर्भ](https://emscripten.org/docs/tools_reference/settings_reference.html#assertions) पाहा.

<!--
To investigate a runtime failure with assertions, change that setting in the PHP Dockerfile's final `emcc` command and rebuild. Emscripten documents `-s ASSERTIONS=1` for runtime checks and `-s ASSERTIONS=2` for additional, slower checks. There is no `WITH_ASSERTIONS` build option. See the [Emscripten assertions reference](https://emscripten.org/docs/tools_reference/settings_reference.html#assertions).
-->

## PHP next बिल्ड्स {#php-next-builds}

<!--
## PHP next builds
-->

प्लेग्राउंड वेब रनटाइममध्ये php-src डेव्हलपमेंट ब्रँचमधील पुढची PHP आवृत्तीही चालवू शकते. तयार होणाऱ्या WebAssembly फाईल्स मोठ्या असतात आणि वारंवार बदलतात, त्यामुळे हे बिल्ड्स मुख्य रिपॉझिटरीपासून वेगळे प्रकाशित केले जातात.

<!--
Playground can also run the next PHP version from the php-src development branch in the web runtime. These builds are published separately from the main repository because the generated WebAssembly files are large and change often.
-->

रात्रीचे रिफ्रेश वर्कफ्लो php-src डेव्हलपमेंट ब्रँच बिल्ड करते, वेब आर्टिफॅक्ट्स gitignore केलेल्या `packages/playground/website/public/php-next/` डिरेक्टरीमध्ये लिहिते, आणि निकाल `php-next-builds` ब्रँचवर प्रकाशित करते. `?php=next` सर्व्ह करण्यापूर्वी वेबसाईट डिप्लॉयमेंट्स आणि लोकल डेव्ह सर्व्हर ती ब्रँच सिंक करतात.

<!--
The nightly refresh workflow builds the php-src development branch, writes the web artifacts to the gitignored `packages/playground/website/public/php-next/` directory, and publishes the result to the `php-next-builds` branch. Website deploys and the local dev server sync that branch before serving `?php=next`.
-->

लोकल प्रत स्वतः रिफ्रेश करण्यासाठी, हे चालवा:

<!--
To refresh the local copy manually, run:
-->

```sh
npm run sync:php-next
```

php-src डेव्हलपमेंट ब्रँचमधून वेब आर्टिफॅक्ट्स लोकल पातळीवर पुन्हा बिल्ड करण्यासाठी, हे चालवा:

<!--
To rebuild the web artifacts locally from the php-src development branch, run:
-->

```sh
npm run recompile:php:web:next
```

`php=next` सोबत सध्या फक्त वेब मेन मॉड्यूल्स येतात. जुळणारी एक्स्टेंशन साइड मॉड्यूल्स आणि प्लेग्राउंड CLI सपोर्ट हे पुढील स्वतंत्र काम आहे.

<!--
`php=next` currently ships web main modules only. Matching extension side modules and Playground CLI support are separate follow-up work.
-->

## PHP एक्स्टेंशन्स {#php-extensions}

<!--
## PHP extensions
-->

PHP [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) मध्ये सूचीबद्ध केलेल्या अनेक एक्स्टेंशन्ससह बिल्ड केले जाते.

<!--
PHP is built with several extensions listed in the [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile).
-->

`zip` सारखी काही एक्स्टेंशन्स बिल्डदरम्यान चालू किंवा बंद करता येतात. `sqlite3` सारखी इतर एक्स्टेंशन्स कोडमध्येच निश्चित (hardcoded) केलेली आहेत.

<!--
Some extensions, like `zip`, can be turned on or off during the build. Others, like `sqlite3`, are hardcoded.
-->

निश्चित केलेल्यांपैकी एखादे एक्स्टेंशन बंद करायचे असल्यास, ह्या रिपॉझिटरीमध्ये खुशाल इश्यू उघडा. त्याहूनही चांगले म्हणजे, ह्या प्रोजेक्टला योगदानकर्त्यांची गरज आहे. आपल्याला हवा असलेला बदल करून PR उघडण्यासाठी आपले मनापासून स्वागत आहे.

<!--
If you need to turn off one of the hardcoded extensions, feel free to open an issue in this repo. Better yet, this project needs contributors. You are more than welcome to open a PR and author the change you need.
-->

PHP सुरू होण्यापूर्वी PHP.wasm डायनॅमिक `.so` एक्स्टेंशन्सही लोड करू शकते. `intl`, `xdebug`, `redis` आणि `memcached` सारखी अंगभूत डायनॅमिक एक्स्टेंशन्स Node पॅकेजसोबत वितरित केली जातात, आणि बाह्य एक्स्टेंशन्स अशा मॅनिफेस्टसह देता येतात, जो सक्रिय PHP आवृत्ती आणि async मोडशी जुळणारा आर्टिफॅक्ट निवडतो. रनटाइम API साठी [PHP एक्स्टेंशन्स लोड करणे](/developers/apis/javascript-api/php-extensions) पाहा.

<!--
PHP.wasm can also load dynamic `.so` extensions before PHP starts. Built-in
dynamic extensions such as `intl`, `xdebug`, `redis`, and `memcached` are
distributed with the Node package, and external extensions can be supplied with
a manifest that selects the artifact matching the active PHP version and async
mode. See [Loading PHP extensions](/developers/apis/javascript-api/php-extensions)
for the runtime API.
-->

## JavaScript ला उपलब्ध करून दिलेला C API {#c-api-exposed-to-javascript}

<!--
## C API exposed to JavaScript
-->

JavaScript ला उपलब्ध करून दिलेला C API [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) फाईलमध्ये आहे. `@php-wasm/universal` मधील `PHP` क्लास आपल्यासाठी ही फंक्शन्स कॉल करतो. त्यातील सर्वात महत्त्वाची फंक्शन्स अशी आहेत:

- `int php_wasm_init()` – PHP SAPI सुरू करते. ते इतर कोणत्याही फंक्शनपूर्वी कॉल करणे आवश्यक आहे. `PHP` क्लास पहिल्या रिक्वेस्टपूर्वी ते एकदा कॉल करतो.
- `void wasm_set_path_translated(char *path_translated)` – पुढच्या रिक्वेस्टदरम्यान चालवायची PHP स्क्रिप्ट सेट करते. इतर `wasm_set_*` आणि `wasm_add_*` फंक्शन्स रिक्वेस्टचा उरलेला भाग सेट करतात, जसे की मेथड, बॉडी, कुकीज आणि `$_SERVER` एंट्रीज.
- `int wasm_sapi_handle_request()` – `wasm_set_path_translated()` ने सेट केलेली स्क्रिप्ट एक रिक्वेस्ट म्हणून चालवते आणि एक्झिट कोड परत देते. ते रिक्वेस्ट स्वतःच सुरू करते आणि साफ करते, त्यामुळे पुढच्या रिक्वेस्टसाठी ते पुन्हा कॉल करता येते.

<!--
The C API exposed to JavaScript lives in the [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) file. The `PHP` class in `@php-wasm/universal` calls these functions for you. The most important ones are:

- `int php_wasm_init()` – Starts the PHP SAPI. It must be called before any other function. The `PHP` class calls it once, before the first request.
- `void wasm_set_path_translated(char *path_translated)` – Sets the PHP script to run during the next request. Other `wasm_set_*` and `wasm_add_*` functions set the rest of the request, such as the method, body, cookies, and `$_SERVER` entries.
- `int wasm_sapi_handle_request()` – Runs the script set with `wasm_set_path_translated()` as one request and returns the exit code. It starts and cleans up the request itself, so it can be called again for the next request.
-->

अधिक जाणून घेण्यासाठी [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) मधील इनलाइन डॉक्युमेन्टेशन पाहा.

<!--
Refer to the inline documentation in [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) to learn more.
-->

## बिल्ड कॉनफिगरेशन {#build-configuration}

<!--
## Build configuration
-->

बिल्ड [Docker च्या `--build-arg` वैशिष्ट्याद्वारे](https://docs.docker.com/engine/reference/commandline/build/#set-build-time-variables---build-arg) कॉनफिगर करता येतो. आपण ते `build.js` स्क्रिप्टद्वारे सेट करू शकता; वापराची माहिती मिळवण्यासाठी फक्त ही कमांड चालवा:

<!--
The build is configurable via the [Docker `--build-arg` feature](https://docs.docker.com/engine/reference/commandline/build/#set-build-time-variables---build-arg). You can set them up through the `build.js` script, just run this command to get the usage message:
-->

```sh
npx nx recompile-php:jspi php-wasm-web -- --help
```

**निवडक बिल्ड पर्याय:**

<!--
**Selected build options:**
-->

ही यादी डीबग आणि मूलभूत बिल्ड सेटिंग्जवर भर देते. सर्व पर्यायांसाठी वरील हेल्प कमांड चालवा; प्लॅटफॉर्मनिहाय डीफॉल्ट्ससाठी [बिल्ड स्क्रिप्ट](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/build.js) पाहा.

- `WITH_DEBUG` – `yes` किंवा `no`. DWARF डीबग माहितीसह बिल्ड करा आणि अंतिम ऑप्टिमायझेशन बंद करा. [डीबग बिल्ड्स](#debug-builds) पाहा.
- `WITH_SOURCEMAPS` – `yes` किंवा `no`. WebAssembly सोर्स मॅप्स तयार करा आणि अंतिम ऑप्टिमायझेशन बंद करा. [डीबग बिल्ड्स](#debug-builds) पाहा.
- `PHP_VERSION` – बिल्ड करायची PHP आवृत्ती. [सपोर्ट केलेल्या PHP आवृत्त्यां](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/supported-php-versions.mjs) मधील नवीनतम रिलीझ निवडण्यासाठी `8.4` सारखी major/minor आवृत्ती वापरा, किंवा `8.4.25` सारखे नेमके रिलीझ वापरा. बिल्ड php-src मधून संबंधित `php-<version>` टॅग क्लोन करतो.
- `WITH_LIBXML` – `yes` किंवा `no`, डीफॉल्ट: `yes`. `libxml2` आणि `dom`, `xml`, `simplexml` ह्या PHP एक्स्टेंशन्ससह (`DOMDocument`, `SimpleXML`, ..) बिल्ड करायचे की नाही.
- `WITH_LIBZIP` – `yes` किंवा `no`, डीफॉल्ट: `yes`. `zlib`, `libzip` आणि `zip` PHP एक्स्टेंशनसह (`ZipArchive`) बिल्ड करायचे की नाही.

<!--
This list highlights debug and basic build settings. For the full set of options, run the help command above; see [the build script](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/build.js) for platform-specific defaults.

- `WITH_DEBUG` – `yes` or `no`. Build with DWARF debug information and disable final optimization. See [Debug builds](#debug-builds).
- `WITH_SOURCEMAPS` – `yes` or `no`. Generate WebAssembly source maps and disable final optimization. See [Debug builds](#debug-builds).
- `PHP_VERSION` – The PHP version to build. Use a major/minor version such as `8.4` to select its latest release from [the supported PHP versions](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/supported-php-versions.mjs), or an exact release such as `8.4.25`. The build clones the corresponding `php-<version>` tag from php-src.
- `WITH_LIBXML` – `yes` or `no`, default: `yes`. Whether to build with `libxml2` and the `dom`, `xml`, and `simplexml` PHP extensions (`DOMDocument`, `SimpleXML`, ..).
- `WITH_LIBZIP` – `yes` or `no`, default: `yes`. Whether to build with `zlib`, `libzip`, and the `zip` PHP extension (`ZipArchive`).
-->

---
title: PHP कंपाइल करना
slug: /developers/architecture/wasm-php-compiling
---

<!-- # Compiling PHP -->

# PHP कंपाइल करना

<!-- The build pipeline lives in a [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile). It was originally forked from [seanmorris/php-wasm](https://github.com/seanmorris/php-wasm). -->

बिल्ड पाइपलाइन एक [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) में है। इसे शुरू में [seanmorris/php-wasm](https://github.com/seanmorris/php-wasm) से फ़ोर्क किया गया था।

<!-- In broad strokes, that `Dockerfile`: -->

मोटे तौर पर, वह `Dockerfile` ये काम करता है:

<!--
- Installs all the necessary Linux packages (like `build-essential`)
- Downloads PHP and the required libraries, e.g. `sqlite3`.
- Applies a few patches.
- Compiles everything using [Emscripten](https://emscripten.org/), a drop-in replacement for the C compiler.
- Compiles `php_wasm.c` – a convenient API for JavaScript.
- Outputs a `php.wasm` file and one or more JavaScript loaders, depending on the configuration.
- Transforms Emscripten's default `php.js` output into an ESM module with additional features.
-->

- सभी ज़रूरी Linux पैकेज इंस्टॉल करता है (जैसे `build-essential`)
- PHP और ज़रूरी लाइब्रेरी डाउनलोड करता है, जैसे `sqlite3`।
- कुछ पैच लगाता है।
- सब कुछ [Emscripten](https://emscripten.org/) से कंपाइल करता है, जो C कंपाइलर की जगह सीधे इस्तेमाल किया जा सकता है।
- `php_wasm.c` कंपाइल करता है: JavaScript के लिए एक सुविधाजनक API।
- कॉन्फ़िगरेशन के हिसाब से एक `php.wasm` फ़ाइल और एक या ज़्यादा JavaScript लोडर बनाता है।
- Emscripten के डिफ़ॉल्ट `php.js` आउटपुट को अतिरिक्त सुविधाओं वाले एक ESM मॉड्यूल में बदलता है।

<!-- To find out more about each step, refer directly to the [Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile). -->

हर चरण के बारे में और जानने के लिए सीधे [Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) देखें।

<!-- ## Building -->

## बिल्ड करना {#building}

<!-- With Docker running and the repository dependencies installed, run these commands from the repository root: -->

Docker चालू होने और रिपॉज़िटरी की डिपेंडेंसी इंस्टॉल होने के बाद, रिपॉज़िटरी के रूट से ये कमांड चलाएँ:

```sh
# Build all supported PHP versions for the web, in both JSPI and Asyncify modes.
npx nx recompile-php:all php-wasm-web

# Build only PHP 8.4 for the web, in JSPI mode.
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4
```

<!-- Replace `php-wasm-web` with `php-wasm-node` to build for Node.js, or `recompile-php:jspi` with `recompile-php:asyncify` to build the Asyncify variant. The output goes to `packages/php-wasm/web-builds/<major>-<minor>/<mode>/` or `packages/php-wasm/node-builds/<major>-<minor>/<mode>/`. -->

Node.js के लिए बिल्ड करने के लिए `php-wasm-web` की जगह `php-wasm-node` लिखें, या Asyncify वैरिएंट बिल्ड करने के लिए `recompile-php:jspi` की जगह `recompile-php:asyncify` लिखें। आउटपुट `packages/php-wasm/web-builds/<major>-<minor>/<mode>/` या `packages/php-wasm/node-builds/<major>-<minor>/<mode>/` में जाता है।

<!-- ## Debug builds -->

## डीबग बिल्ड {#debug-builds}

<!-- Use `--WITH_DEBUG=yes` to build PHP.wasm with readable JavaScript output and DWARF debug information for stepping through C code in a WebAssembly debugger: -->

WebAssembly डीबगर में C कोड को एक-एक कदम चलाकर देखने के लिए, पढ़ने लायक JavaScript आउटपुट और DWARF डीबग जानकारी के साथ PHP.wasm बिल्ड करने के लिए `--WITH_DEBUG=yes` इस्तेमाल करें:

```sh
# Build PHP 8.4 for debugging in the browser.
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4 --WITH_DEBUG=yes

# Build PHP 8.4 for debugging in Node.js.
npx nx recompile-php:jspi php-wasm-node -- --PHP_VERSION=8.4 --WITH_DEBUG=yes
```

<!-- The same option works with `recompile-php:asyncify`. Debug builds produce larger files and run more slowly than optimized builds. They replace the selected version's artifacts in the output directory described above. Rebuild with `--WITH_DEBUG=no --WITH_SOURCEMAPS=no` to restore an optimized build. -->

यही विकल्प `recompile-php:asyncify` के साथ भी काम करता है। डीबग बिल्ड की फ़ाइलें बड़ी होती हैं और ये ऑप्टिमाइज़ किए गए बिल्ड से धीमे चलते हैं। ये ऊपर बताई गई आउटपुट डायरेक्टरी में चुने गए संस्करण की फ़ाइलों की जगह ले लेते हैं। ऑप्टिमाइज़ किया गया बिल्ड वापस पाने के लिए `--WITH_DEBUG=no --WITH_SOURCEMAPS=no` के साथ फिर से बिल्ड करें।

<!-- For WebAssembly source maps, use `--WITH_SOURCEMAPS=yes`: -->

WebAssembly सोर्स मैप के लिए `--WITH_SOURCEMAPS=yes` इस्तेमाल करें:

```sh
npx nx recompile-php:jspi php-wasm-web -- --PHP_VERSION=8.4 --WITH_SOURCEMAPS=yes
```

<!-- This generates a `php.wasm.map` file and copies the source files needed for debugging into the build output. For web builds, the source map URL points to the local development server at `http://127.0.0.1:5400`; run `npm run dev` to serve it. -->

इससे एक `php.wasm.map` फ़ाइल बनती है और डीबग करने के लिए ज़रूरी सोर्स फ़ाइलें बिल्ड आउटपुट में कॉपी हो जाती हैं। वेब बिल्ड में सोर्स मैप का URL `http://127.0.0.1:5400` पर चलने वाले लोकल डेवलपमेंट सर्वर की ओर इशारा करता है; उसे चलाने के लिए `npm run dev` चलाएँ।

<!-- ### Emscripten options -->

### Emscripten विकल्प {#emscripten-options}

<!-- The build script translates these options into compiler flags in the [PHP Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile): -->

बिल्ड स्क्रिप्ट इन विकल्पों को [PHP Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) में कंपाइलर फ़्लैग में बदलती है:

<!--
| Flag           | Purpose                                                                                                | When Playground uses it                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `-O0`          | Disables optimization of the final WebAssembly and JavaScript output.                                  | `WITH_DEBUG=yes` or `WITH_SOURCEMAPS=yes`, replacing the default `-O3`. |
| `-g2`          | Keeps function names and readable JavaScript, without retaining DWARF information in the final module. | Node.js builds when neither debug option is enabled.                    |
| `-g3`          | Retains DWARF information for source-level debugging.                                                  | `WITH_DEBUG=yes` or `WITH_SOURCEMAPS=yes`.                              |
| `-gsource-map` | Generates a WebAssembly source map from compiler debug information.                                    | `WITH_SOURCEMAPS=yes`.                                                  |
-->

| फ़्लैग         | काम                                                                                        | Playground इसे कब इस्तेमाल करता है                                        |
| -------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `-O0`          | फ़ाइनल WebAssembly और JavaScript आउटपुट का ऑप्टिमाइज़ेशन बंद करता है।                      | `WITH_DEBUG=yes` या `WITH_SOURCEMAPS=yes` होने पर, डिफ़ॉल्ट `-O3` की जगह। |
| `-g2`          | फ़ाइनल मॉड्यूल में DWARF जानकारी रखे बिना फ़ंक्शन के नाम और पढ़ने लायक JavaScript रखता है। | Node.js बिल्ड में, जब कोई भी डीबग विकल्प चालू न हो।                       |
| `-g3`          | सोर्स-लेवल डीबगिंग के लिए DWARF जानकारी रखता है।                                           | `WITH_DEBUG=yes` या `WITH_SOURCEMAPS=yes`।                                |
| `-gsource-map` | कंपाइलर की डीबग जानकारी से WebAssembly सोर्स मैप बनाता है।                                 | `WITH_SOURCEMAPS=yes`।                                                    |

<!-- See the [Emscripten compiler reference](https://emscripten.org/docs/tools_reference/emcc.html) for details on these flags. -->

इन फ़्लैग की पूरी जानकारी के लिए [Emscripten कंपाइलर रेफ़रेंस](https://emscripten.org/docs/tools_reference/emcc.html) देखें।

<!-- ### Runtime assertions -->

### रनटाइम असर्शन {#runtime-assertions}

<!-- Debug information and runtime assertions are separate settings. Playground explicitly passes `-s ASSERTIONS=0`, including in debug builds, so `--WITH_DEBUG=yes` does not enable extra runtime checks. -->

डीबग जानकारी और रनटाइम असर्शन अलग-अलग सेटिंग हैं। Playground डीबग बिल्ड में भी साफ़ तौर पर `-s ASSERTIONS=0` पास करता है, इसलिए `--WITH_DEBUG=yes` से रनटाइम की अतिरिक्त जाँचें चालू नहीं होतीं।

<!-- To investigate a runtime failure with assertions, change that setting in the PHP Dockerfile's final `emcc` command and rebuild. Emscripten documents `-s ASSERTIONS=1` for runtime checks and `-s ASSERTIONS=2` for additional, slower checks. There is no `WITH_ASSERTIONS` build option. See the [Emscripten assertions reference](https://emscripten.org/docs/tools_reference/settings_reference.html#assertions). -->

असर्शन के साथ किसी रनटाइम गड़बड़ी की जाँच करने के लिए, PHP Dockerfile की आखिरी `emcc` कमांड में वह सेटिंग बदलें और फिर से बिल्ड करें। Emscripten के दस्तावेज़ों के अनुसार `-s ASSERTIONS=1` रनटाइम जाँचों के लिए है और `-s ASSERTIONS=2` अतिरिक्त, धीमी जाँचों के लिए। `WITH_ASSERTIONS` नाम का कोई बिल्ड विकल्प नहीं है। [Emscripten असर्शन रेफ़रेंस](https://emscripten.org/docs/tools_reference/settings_reference.html#assertions) देखें।

<!-- ## PHP next builds -->

## PHP next बिल्ड {#php-next-builds}

<!-- Playground can also run the next PHP version from the php-src development branch in the web runtime. These builds are published separately from the main repository because the generated WebAssembly files are large and change often. -->

Playground वेब रनटाइम में php-src की डेवलपमेंट ब्रांच से PHP का अगला संस्करण भी चला सकता है। ये बिल्ड मुख्य रिपॉज़िटरी से अलग प्रकाशित होते हैं, क्योंकि बनने वाली WebAssembly फ़ाइलें बड़ी होती हैं और अक्सर बदलती हैं।

<!-- The nightly refresh workflow builds the php-src development branch, writes the web artifacts to the gitignored `packages/playground/website/public/php-next/` directory, and publishes the result to the `php-next-builds` branch. Website deploys and the local dev server sync that branch before serving `?php=next`. -->

हर रात चलने वाला रिफ़्रेश वर्कफ़्लो php-src की डेवलपमेंट ब्रांच को बिल्ड करता है, वेब फ़ाइलें gitignore की गई `packages/playground/website/public/php-next/` डायरेक्टरी में लिखता है, और नतीजा `php-next-builds` ब्रांच पर प्रकाशित करता है। वेबसाइट डिप्लॉय और लोकल डेव सर्वर `?php=next` सर्व करने से पहले उस ब्रांच को सिंक करते हैं।

<!-- To refresh the local copy manually, run: -->

लोकल कॉपी को खुद रिफ़्रेश करने के लिए यह चलाएँ:

```sh
npm run sync:php-next
```

<!-- To rebuild the web artifacts locally from the php-src development branch, run: -->

php-src की डेवलपमेंट ब्रांच से वेब फ़ाइलें लोकल तौर पर फिर से बिल्ड करने के लिए यह चलाएँ:

```sh
npm run recompile:php:web:next
```

<!-- `php=next` currently ships web main modules only. Matching extension side modules and Playground CLI support are separate follow-up work. -->

`php=next` अभी सिर्फ़ वेब के मुख्य मॉड्यूल देता है। उनसे मेल खाने वाले एक्सटेंशन साइड मॉड्यूल और Playground CLI सपोर्ट बाद में अलग से आएँगे।

<!-- ## PHP extensions -->

## PHP एक्सटेंशन {#php-extensions}

<!-- PHP is built with several extensions listed in the [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile). -->

PHP कई एक्सटेंशन के साथ बिल्ड होता है, जिनकी सूची [`Dockerfile`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/Dockerfile) में है।

<!-- Some extensions, like `zip`, can be turned on or off during the build. Others, like `sqlite3`, are hardcoded. -->

कुछ एक्सटेंशन, जैसे `zip`, बिल्ड के दौरान चालू या बंद किए जा सकते हैं। दूसरे, जैसे `sqlite3`, हमेशा शामिल रहते हैं।

<!-- If you need to turn off one of the hardcoded extensions, feel free to open an issue in this repo. Better yet, this project needs contributors. You are more than welcome to open a PR and author the change you need. -->

अगर आपको हमेशा शामिल रहने वाले किसी एक्सटेंशन को बंद करना है, तो इस रिपॉज़िटरी में बेझिझक एक issue खोलें। इससे भी अच्छा, इस प्रोजेक्ट को योगदानकर्ताओं की ज़रूरत है। आप एक PR खोलकर ज़रूरी बदलाव खुद कर सकते हैं, आपका पूरा स्वागत है।

<!-- PHP.wasm can also load dynamic `.so` extensions before PHP starts. Built-in
dynamic extensions such as `intl`, `xdebug`, `redis`, and `memcached` are
distributed with the Node package, and external extensions can be supplied with
a manifest that selects the artifact matching the active PHP version and async
mode. See [Loading PHP extensions](/developers/apis/javascript-api/php-extensions)
for the runtime API. -->

PHP.wasm, PHP शुरू होने से पहले डायनेमिक `.so` एक्सटेंशन भी लोड कर सकता है। `intl`, `xdebug`, `redis` और `memcached` जैसे बिल्ट-इन डायनेमिक एक्सटेंशन Node पैकेज के साथ आते हैं, और बाहरी एक्सटेंशन एक मैनिफ़ेस्ट के साथ दिए जा सकते हैं, जो चालू PHP संस्करण और async मोड से मेल खाने वाली फ़ाइल चुनता है। रनटाइम API के लिए [PHP एक्सटेंशन लोड करना](/developers/apis/javascript-api/php-extensions) देखें।

<!-- ## C API exposed to JavaScript -->

## JavaScript के लिए उपलब्ध C API {#c-api-exposed-to-javascript}

<!-- The C API exposed to JavaScript lives in the [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) file. The `PHP` class in `@php-wasm/universal` calls these functions for you. The most important ones are: -->

JavaScript के लिए उपलब्ध C API [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) फ़ाइल में है। `@php-wasm/universal` की `PHP` क्लास ये फ़ंक्शन आपके लिए कॉल करती है। सबसे ज़रूरी फ़ंक्शन ये हैं:

<!--
- `int php_wasm_init()` – Starts the PHP SAPI. It must be called before any other function. The `PHP` class calls it once, before the first request.
- `void wasm_set_path_translated(char *path_translated)` – Sets the PHP script to run during the next request. Other `wasm_set_*` and `wasm_add_*` functions set the rest of the request, such as the method, body, cookies, and `$_SERVER` entries.
- `int wasm_sapi_handle_request()` – Runs the script set with `wasm_set_path_translated()` as one request and returns the exit code. It starts and cleans up the request itself, so it can be called again for the next request.
-->

- `int php_wasm_init()`: PHP SAPI शुरू करता है। इसे किसी भी दूसरे फ़ंक्शन से पहले कॉल करना ज़रूरी है। `PHP` क्लास इसे पहली रिक्वेस्ट से पहले एक बार कॉल करती है।
- `void wasm_set_path_translated(char *path_translated)`: अगली रिक्वेस्ट में चलने वाली PHP स्क्रिप्ट सेट करता है। बाकी `wasm_set_*` और `wasm_add_*` फ़ंक्शन रिक्वेस्ट का बाकी हिस्सा सेट करते हैं, जैसे मेथड, बॉडी, कुकी और `$_SERVER` एंट्री।
- `int wasm_sapi_handle_request()`: `wasm_set_path_translated()` से सेट की गई स्क्रिप्ट को एक रिक्वेस्ट के रूप में चलाता है और एग्ज़िट कोड लौटाता है। यह रिक्वेस्ट को खुद शुरू करता है और बाद में साफ़ भी करता है, इसलिए अगली रिक्वेस्ट के लिए इसे फिर से कॉल किया जा सकता है।

<!-- Refer to the inline documentation in [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) to learn more. -->

और जानने के लिए [`php_wasm.c`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/php/php_wasm.c) में लिखा इनलाइन डॉक्यूमेंटेशन देखें।

<!-- ## Build configuration -->

## बिल्ड कॉन्फ़िगरेशन {#build-configuration}

<!-- The build is configurable via the [Docker `--build-arg` feature](https://docs.docker.com/engine/reference/commandline/build/#set-build-time-variables---build-arg). You can set them up through the `build.js` script, just run this command to get the usage message: -->

बिल्ड को [Docker `--build-arg` फ़ीचर](https://docs.docker.com/engine/reference/commandline/build/#set-build-time-variables---build-arg) से कॉन्फ़िगर किया जा सकता है। आप इन्हें `build.js` स्क्रिप्ट से सेट कर सकते हैं; इस्तेमाल का तरीका देखने के लिए बस यह कमांड चलाएँ:

```sh
npx nx recompile-php:jspi php-wasm-web -- --help
```

<!-- **Selected build options:** -->

**चुने हुए बिल्ड विकल्प:**

<!-- This list highlights debug and basic build settings. For the full set of options, run the help command above; see [the build script](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/build.js) for platform-specific defaults. -->

इस सूची में डीबग और बुनियादी बिल्ड सेटिंग दी गई हैं। सभी विकल्पों के लिए ऊपर दी गई help कमांड चलाएँ; प्लेटफ़ॉर्म के हिसाब से डिफ़ॉल्ट मानों के लिए [बिल्ड स्क्रिप्ट](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/compile/build.js) देखें।

<!--
- `WITH_DEBUG` – `yes` or `no`. Build with DWARF debug information and disable final optimization. See [Debug builds](#debug-builds).
- `WITH_SOURCEMAPS` – `yes` or `no`. Generate WebAssembly source maps and disable final optimization. See [Debug builds](#debug-builds).
- `PHP_VERSION` – The PHP version to build. Use a major/minor version such as `8.4` to select its latest release from [the supported PHP versions](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/supported-php-versions.mjs), or an exact release such as `8.4.25`. The build clones the corresponding `php-<version>` tag from php-src.
- `WITH_LIBXML` – `yes` or `no`, default: `yes`. Whether to build with `libxml2` and the `dom`, `xml`, and `simplexml` PHP extensions (`DOMDocument`, `SimpleXML`, ..).
- `WITH_LIBZIP` – `yes` or `no`, default: `yes`. Whether to build with `zlib`, `libzip`, and the `zip` PHP extension (`ZipArchive`).
-->

- `WITH_DEBUG`: `yes` या `no`। DWARF डीबग जानकारी के साथ बिल्ड करता है और फ़ाइनल ऑप्टिमाइज़ेशन बंद करता है। [डीबग बिल्ड](#debug-builds) देखें।
- `WITH_SOURCEMAPS`: `yes` या `no`। WebAssembly सोर्स मैप बनाता है और फ़ाइनल ऑप्टिमाइज़ेशन बंद करता है। [डीबग बिल्ड](#debug-builds) देखें।
- `PHP_VERSION`: बिल्ड किया जाने वाला PHP संस्करण। [समर्थित PHP संस्करणों](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/supported-php-versions.mjs) में से किसी major/minor संस्करण की नवीनतम रिलीज़ चुनने के लिए वह संस्करण लिखें, जैसे `8.4`, या कोई सटीक रिलीज़ लिखें, जैसे `8.4.25`। बिल्ड php-src से उससे जुड़ा `php-<version>` टैग क्लोन करता है।
- `WITH_LIBXML`: `yes` या `no`, डिफ़ॉल्ट: `yes`। क्या `libxml2` और `dom`, `xml` और `simplexml` PHP एक्सटेंशन (`DOMDocument`, `SimpleXML`, ..) के साथ बिल्ड करना है।
- `WITH_LIBZIP`: `yes` या `no`, डिफ़ॉल्ट: `yes`। क्या `zlib`, `libzip` और `zip` PHP एक्सटेंशन (`ZipArchive`) के साथ बिल्ड करना है।

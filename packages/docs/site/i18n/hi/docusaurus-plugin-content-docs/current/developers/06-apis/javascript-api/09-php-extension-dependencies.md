---
title: PHP एक्सटेंशन डिपेंडेंसी
slug: /developers/apis/javascript-api/php-extension-dependencies
description: कस्टम PHP.wasm एक्सटेंशन बिल्ड करते समय WebAssembly डिपेंडेंसी लिंक करें।
---

<!-- # PHP extension dependencies -->

# PHP एक्सटेंशन डिपेंडेंसी

<!--
Custom PHP.wasm extensions can only link WebAssembly code built with the same
Emscripten toolchain and JSPI ABI as the PHP runtime. Native host libraries from
`/usr/lib`, Homebrew, apt, or npm packages cannot be linked into the final
`.so`.
-->

कस्टम PHP.wasm एक्सटेंशन केवल ऐसा WebAssembly कोड लिंक कर सकते हैं, जो PHP रनटाइम वाले Emscripten टूलचेन और JSPI ABI से ही बिल्ड हुआ हो। `/usr/lib`, Homebrew, apt या npm पैकेज की नेटिव होस्ट लाइब्रेरी अंतिम `.so` में लिंक नहीं की जा सकतीं।

<!--
Build dependencies as static WebAssembly archives and pass their headers and
archives to `@php-wasm/compile-extension`.
-->

डिपेंडेंसी को स्टैटिक WebAssembly आर्काइव के रूप में बिल्ड करें और उनके हेडर और आर्काइव `@php-wasm/compile-extension` को दें।

<!-- ## Playground-built dependencies -->

## Playground द्वारा बिल्ड की गई डिपेंडेंसी {#playground-built-dependencies}

<!--
Some libraries already have recipes in `packages/php-wasm/compile`. Run these
commands from the root of a wordpress-playground checkout: the helper mounts
that checkout's `packages/php-wasm/compile` directory at `/php-wasm-compile`.
Build the JSPI target and pass the mounted path inside the helper container.
The example builds the `zlib-probe` test extension from the same checkout:
-->

कुछ लाइब्रेरी की बिल्ड रेसिपी पहले से `packages/php-wasm/compile` में मौजूद हैं। ये कमांड wordpress-playground के चेकआउट की रूट डायरेक्टरी से चलाएँ: हेल्पर उस चेकआउट की `packages/php-wasm/compile` डायरेक्टरी को `/php-wasm-compile` पर माउंट करता है। JSPI टारगेट बिल्ड करें और हेल्पर कंटेनर के अंदर का माउंट किया गया पाथ दें। यह उदाहरण उसी चेकआउट में मौजूद `zlib-probe` टेस्ट एक्सटेंशन बिल्ड करता है:

```bash
make -C packages/php-wasm/compile libz_jspi

npx @php-wasm/compile-extension \
	--source packages/php-wasm/compile-extension/tests/fixtures/zlib-probe \
	--name zlib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/php-wasm-compile/libz/jspi/dist/root/lib/include" \
	--extra-ldflags "/php-wasm-compile/libz/jspi/dist/root/lib/lib/libz.a"
```

<!-- Use the `jspi` archive for custom extension builds. -->

कस्टम एक्सटेंशन बिल्ड के लिए `jspi` आर्काइव का उपयोग करें।

<!--
When you run the helper from npm in another project, Playground-built libraries
are not mounted. Vendor the dependency instead, as described below.
-->

जब आप किसी दूसरे प्रोजेक्ट में npm से हेल्पर चलाते हैं, तो Playground द्वारा बिल्ड की गई लाइब्रेरी माउंट नहीं होतीं। ऐसे में डिपेंडेंसी को अपने प्रोजेक्ट में शामिल (vendor) करें, जैसा नीचे बताया गया है।

<!-- ## Vendored dependencies -->

## प्रोजेक्ट में शामिल डिपेंडेंसी {#vendored-dependencies}

<!--
If the dependency is not built by Playground, vendor the source under your
extension directory and build it with Emscripten before the extension is linked.
Paths from `--source` are available under `/build` inside the helper container:
-->

अगर डिपेंडेंसी Playground बिल्ड नहीं करता, तो उसका सोर्स अपनी एक्सटेंशन डायरेक्टरी में रखें और एक्सटेंशन लिंक होने से पहले उसे Emscripten से बिल्ड करें। `--source` के पाथ हेल्पर कंटेनर के अंदर `/build` में मिलते हैं:

```bash
npx @php-wasm/compile-extension \
	--source ./external-lib-probe \
	--name external_lib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/string-score/install/include" \
	--extra-ldflags "/build/vendor/string-score/install/lib/libstring_score.a"
```

<!--
`--extra-cflags` is visible during `./configure`. `--extra-ldflags` is applied
to the final side-module link so dependency archives do not break Autoconf's
compiler smoke tests.
-->

`--extra-cflags` `./configure` के दौरान दिखता है। `--extra-ldflags` अंतिम साइड-मॉड्यूल लिंक पर लागू होता है, ताकि डिपेंडेंसी आर्काइव Autoconf के कंपाइलर स्मोक टेस्ट न तोड़ें।

<!-- ## Prebuilt static archives -->

## पहले से बिल्ड किए गए स्टैटिक आर्काइव {#prebuilt-static-archives}

<!--
Use `--extra-ldflags` to link prebuilt static archives such as a Rust
`staticlib`. The helper detects `.a` entries in `--extra-ldflags` and
force-links them into the final side module with `--whole-archive`.
-->

पहले से बिल्ड किए गए स्टैटिक आर्काइव, जैसे Rust `staticlib`, लिंक करने के लिए `--extra-ldflags` का उपयोग करें। हेल्पर `--extra-ldflags` में `.a` एंट्री पहचानता है और उन्हें `--whole-archive` के साथ अंतिम साइड मॉड्यूल में ज़बरदस्ती लिंक करता है।

```bash
npx @php-wasm/compile-extension \
	--source ./my-rust-extension \
	--name my_rust_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/include" \
	--extra-ldflags "/build/target/wasm32-unknown-emscripten/release/libmy_rust_extension.a"
```

<!-- The extension still needs a small `phpize` wrapper. A common Rust pattern is: -->

एक्सटेंशन को फिर भी एक छोटा `phpize` रैपर चाहिए। Rust के लिए एक आम तरीका यह है:

<!--
- `config.m4` declares the PHP extension and builds a tiny C shim with
  `PHP_NEW_EXTENSION`.
- `_shim.c` defines the PHP module entry and calls exported Rust functions over
  C ABI.
- `--extra-ldflags` points at the Rust `staticlib` archive under `/build`.
-->

- `config.m4` PHP एक्सटेंशन की घोषणा करता है और `PHP_NEW_EXTENSION` से एक छोटा C शिम बिल्ड करता है।
- `_shim.c` PHP मॉड्यूल एंट्री परिभाषित करता है और C ABI के ज़रिए एक्सपोर्ट किए गए Rust फ़ंक्शन कॉल करता है।
- `--extra-ldflags` `/build` के अंदर Rust `staticlib` आर्काइव की ओर इशारा करता है।

<!--
Do not use `PHP_ADD_LIBRARY_WITH_PATH` for a sibling `.a` archive in
`config.m4`. PHP's libtool setup can look for a matching `.so`, fail to link
the archive into the side module, and still leave a build artifact behind. Pass
static archives through `--extra-ldflags` instead.
-->

`config.m4` में बगल के `.a` आर्काइव के लिए `PHP_ADD_LIBRARY_WITH_PATH` का उपयोग न करें। PHP का libtool सेटअप मेल खाती `.so` फ़ाइल खोज सकता है, आर्काइव को साइड मॉड्यूल में लिंक करने में विफल हो सकता है और फिर भी एक बिल्ड आर्टिफ़ैक्ट छोड़ सकता है। इसके बजाय स्टैटिक आर्काइव `--extra-ldflags` से दें।

<!-- ## CMake dependencies -->

## CMake डिपेंडेंसी {#cmake-dependencies}

<!--
Build CMake dependencies as position-independent static archives with
Emscripten and store the install tree under the extension source directory.
Build the dependency before the helper links the extension: the helper mounts
`--source` read-only and removes its container after each build, so anything
built inside a helper run is lost.
-->

CMake डिपेंडेंसी को Emscripten से पोज़िशन-इंडिपेंडेंट स्टैटिक आर्काइव के रूप में बिल्ड करें और इंस्टॉल ट्री को एक्सटेंशन की सोर्स डायरेक्टरी में रखें। हेल्पर के एक्सटेंशन लिंक करने से पहले डिपेंडेंसी बिल्ड करें: हेल्पर `--source` को केवल पढ़ने (read-only) के लिए माउंट करता है और हर बिल्ड के बाद अपना कंटेनर हटा देता है, इसलिए हेल्पर रन के अंदर बिल्ड की गई कोई भी चीज़ नहीं बचती।

<!--
To build the dependency inside the helper image, run these steps from the
extension directory. Only the helper creates that image, so on a clean Docker
setup, first run the helper once. It builds the image before it compiles the
extension, so this first run is expected to fail on the missing dependency, but
the image remains. Skip this run if the image already exists. The image tag
names the PHP version, here `8.4`:
-->

डिपेंडेंसी को हेल्पर इमेज के अंदर बिल्ड करने के लिए ये चरण एक्सटेंशन डायरेक्टरी से चलाएँ। वह इमेज केवल हेल्पर बनाता है, इसलिए नए Docker सेटअप पर पहले हेल्पर को एक बार चलाएँ। हेल्पर एक्सटेंशन कंपाइल करने से पहले इमेज बनाता है, इसलिए यह पहला रन डिपेंडेंसी न मिलने से विफल होगा, लेकिन इमेज बनी रहेगी। अगर इमेज पहले से मौजूद है, तो यह रन छोड़ दें। इमेज का टैग PHP वर्शन बताता है, यहाँ `8.4`:

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

<!--
Next, build the dependency in that image. Start it with a shell entrypoint,
pass your user and group IDs, and mount the extension directory read-write, so
the install tree stays on the host:
-->

इसके बाद उसी इमेज में डिपेंडेंसी बिल्ड करें। इमेज को shell एंट्रीपॉइंट के साथ शुरू करें, अपने यूज़र और ग्रुप ID दें, और एक्सटेंशन डायरेक्टरी को पढ़ने-लिखने (read-write) के लिए माउंट करें, ताकि इंस्टॉल ट्री होस्ट पर बना रहे:

```bash
docker run --rm \
	--entrypoint bash \
	-e HOST_UID="$(id -u)" \
	-e HOST_GID="$(id -g)" \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		trap "chown -R ${HOST_UID}:${HOST_GID} vendor/libfoo" EXIT
		emcmake cmake \
			-S vendor/libfoo \
			-B vendor/libfoo/build \
			-DCMAKE_BUILD_TYPE=Release \
			-DCMAKE_INSTALL_PREFIX="$PWD/vendor/libfoo/install" \
			-DCMAKE_POSITION_INDEPENDENT_CODE=ON \
			-DBUILD_SHARED_LIBS=OFF
		emmake cmake --build vendor/libfoo/build --target install
	'
```

<!--
The container runs as root, so the `trap` returns ownership of the build output
to your user when the shell exits, even if the build fails. Finally, run the
same helper command again. It now finds the dependency and builds the
extension.
-->

कंटेनर root यूज़र के रूप में चलता है, इसलिए shell बंद होते समय `trap` बिल्ड आउटपुट का स्वामित्व वापस आपके यूज़र को दे देता है, भले ही बिल्ड विफल हो जाए। आख़िर में वही हेल्पर कमांड फिर से चलाएँ। अब उसे डिपेंडेंसी मिल जाती है और वह एक्सटेंशन बिल्ड करता है।

<!--
With a local Emscripten 4.0.19 install, you do not need to build the
dependency inside the helper image: source its `emsdk_env.sh`, run only the
`emcmake` and `emmake` commands from the extension directory, then run the
helper command once.
-->

अगर आपके पास लोकल Emscripten 4.0.19 इंस्टॉल है, तो डिपेंडेंसी को हेल्पर इमेज के अंदर बिल्ड करने की ज़रूरत नहीं है: उसकी `emsdk_env.sh` को source करें, एक्सटेंशन डायरेक्टरी से केवल `emcmake` और `emmake` कमांड चलाएँ, फिर हेल्पर कमांड एक बार चलाएँ।

<!-- ## Makefile dependencies -->

## Makefile डिपेंडेंसी {#makefile-dependencies}

<!--
Force Makefile dependencies to use Emscripten tools and compile with `-fPIC`,
so the objects can be linked into a side module. Follow the same steps as for
CMake. First, if the helper image does not exist yet, run the helper once to
create it. This run is expected to fail on the missing dependency:
-->

Makefile डिपेंडेंसी को Emscripten टूल इस्तेमाल करने और `-fPIC` के साथ कंपाइल करने के लिए बाध्य करें, ताकि ऑब्जेक्ट साइड मॉड्यूल में लिंक हो सकें। CMake वाले चरण ही अपनाएँ। पहले, अगर हेल्पर इमेज अभी मौजूद नहीं है, तो उसे बनाने के लिए हेल्पर को एक बार चलाएँ। यह रन डिपेंडेंसी न मिलने से विफल होगा:

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

<!-- Next, build the dependency in the image: -->

इसके बाद इमेज में डिपेंडेंसी बिल्ड करें:

```bash
docker run --rm \
	--entrypoint bash \
	-e HOST_UID="$(id -u)" \
	-e HOST_GID="$(id -g)" \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		trap "chown -R ${HOST_UID}:${HOST_GID} vendor/libfoo" EXIT
		emmake make -C vendor/libfoo \
			CC=emcc \
			CXX=em++ \
			AR=emar \
			RANLIB=emranlib \
			CFLAGS=-fPIC \
			CXXFLAGS=-fPIC \
			PREFIX="$PWD/vendor/libfoo/install" \
			install
	'
```

<!--
Values passed on the `make` command line replace the ones the Makefile sets.
If the dependency's Makefile puts include paths or defines in `CFLAGS` or
`CXXFLAGS`, add them to these values next to `-fPIC`.
-->

`make` कमांड लाइन पर दी गई वैल्यू Makefile में सेट की गई वैल्यू की जगह ले लेती हैं। अगर डिपेंडेंसी का Makefile `CFLAGS` या `CXXFLAGS` में include पाथ या defines रखता है, तो उन्हें भी `-fPIC` के साथ इन्हीं वैल्यू में जोड़ें।

<!--
Finally, run the same helper command again. With a local Emscripten install,
source its `emsdk_env.sh` instead and run only the `emmake make` command from
the extension directory, then run the helper command once.
-->

आख़िर में वही हेल्पर कमांड फिर से चलाएँ। लोकल Emscripten इंस्टॉल के साथ, इसके बजाय उसकी `emsdk_env.sh` को source करें और एक्सटेंशन डायरेक्टरी से केवल `emmake make` कमांड चलाएँ, फिर हेल्पर कमांड एक बार चलाएँ।

<!--
The final PHP extension still needs a `phpize` build recipe. If the extension
itself is CMake-only or Makefile-only, add a thin `config.m4` wrapper that
builds the PHP extension and treats the CMake or Make output as dependency
code.
-->

अंतिम PHP एक्सटेंशन को फिर भी एक `phpize` बिल्ड रेसिपी चाहिए। अगर एक्सटेंशन खुद केवल CMake या केवल Makefile से बनता है, तो एक पतला `config.m4` रैपर जोड़ें, जो PHP एक्सटेंशन बिल्ड करे और CMake या Make के आउटपुट को डिपेंडेंसी कोड की तरह इस्तेमाल करे।

<!-- ## Rust build systems -->

## Rust बिल्ड सिस्टम {#rust-build-systems}

<!--
The helper image does not include a Rust toolchain. Build Rust static libraries
outside the helper container, then link them with `--extra-ldflags`.
-->

हेल्पर इमेज में Rust टूलचेन शामिल नहीं है। Rust स्टैटिक लाइब्रेरी हेल्पर कंटेनर के बाहर बिल्ड करें और फिर उन्हें `--extra-ldflags` से लिंक करें।

<!--
The helper image includes a host `php` CLI because `ext-php-rs` and similar
build systems often shell out to `php` for version detection. The host CLI is
only for build scripts. The compiled extension must still link against the
PHP.wasm headers and side-module ABI.
-->

हेल्पर इमेज में होस्ट `php` CLI शामिल है, क्योंकि `ext-php-rs` और ऐसे ही बिल्ड सिस्टम वर्शन पहचानने के लिए अक्सर `php` चलाते हैं। होस्ट CLI केवल बिल्ड स्क्रिप्ट के लिए है। कंपाइल किया गया एक्सटेंशन फिर भी PHP.wasm हेडर और साइड-मॉड्यूल ABI से ही लिंक होना चाहिए।

<!--
Rust extensions that use `bindgen` need the same target, sysroot, and Zend
defines as PHP.wasm. The helper exports `BINDGEN_EXTRA_CLANG_ARGS` with:
-->

`bindgen` इस्तेमाल करने वाले Rust एक्सटेंशन को PHP.wasm वाला ही टारगेट, sysroot और Zend defines चाहिए। हेल्पर `BINDGEN_EXTRA_CLANG_ARGS` को इन वैल्यू के साथ एक्सपोर्ट करता है:

```bash
--target=wasm32-unknown-emscripten \
--sysroot=$EMSDK_SYSROOT \
-DZEND_ENABLE_ZVAL_LONG64 \
-D__x86_64__
```

<!--
Set the same value before running `cargo`. `EMSDK_SYSROOT` is defined only
inside the helper container. On the host, source your local Emscripten's
`emsdk_env.sh` and derive it from that install:
-->

`cargo` चलाने से पहले यही वैल्यू सेट करें। `EMSDK_SYSROOT` केवल हेल्पर कंटेनर के अंदर परिभाषित होता है। होस्ट पर अपने लोकल Emscripten की `emsdk_env.sh` को source करें और उसी इंस्टॉल से यह वैल्यू बनाएँ:

```bash
export EMSDK_SYSROOT="$EMSDK/upstream/emscripten/cache/sysroot"
export BINDGEN_EXTRA_CLANG_ARGS="--target=wasm32-unknown-emscripten --sysroot=$EMSDK_SYSROOT -DZEND_ENABLE_ZVAL_LONG64 -D__x86_64__"
```

<!--
Rust `cc-rs` build scripts also need position-independent objects for side
module linking. The helper exports target-specific compiler variables including
`CFLAGS_wasm32_unknown_emscripten=-fPIC` and
`CXXFLAGS_wasm32_unknown_emscripten=-fPIC`. Set the same variables when you
build the Rust archive. Without `-fPIC`, the final link can fail with an error
like:
-->

Rust के `cc-rs` बिल्ड स्क्रिप्ट को भी साइड मॉड्यूल लिंकिंग के लिए पोज़िशन-इंडिपेंडेंट ऑब्जेक्ट चाहिए। हेल्पर टारगेट के हिसाब से कंपाइलर वेरिएबल एक्सपोर्ट करता है, जिनमें `CFLAGS_wasm32_unknown_emscripten=-fPIC` और `CXXFLAGS_wasm32_unknown_emscripten=-fPIC` शामिल हैं। Rust आर्काइव बिल्ड करते समय यही वेरिएबल सेट करें। `-fPIC` के बिना अंतिम लिंक ऐसी त्रुटि के साथ विफल हो सकता है:

```text
R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol ...; recompile with -fPIC
```

<!--
Rust's precompiled `std` for `wasm32-unknown-emscripten` is built with
unwinding support. That imports a `__cpp_exception` WebAssembly tag that
PHP.wasm does not export. Build Rust static libraries with `panic=abort` and a
nightly rebuilt standard library:
-->

`wasm32-unknown-emscripten` के लिए Rust की पहले से कंपाइल की गई `std` unwinding सपोर्ट के साथ बिल्ड होती है। यह एक `__cpp_exception` WebAssembly टैग इम्पोर्ट करती है, जिसे PHP.wasm एक्सपोर्ट नहीं करता। Rust स्टैटिक लाइब्रेरी को `panic=abort` और nightly से दोबारा बिल्ड की गई स्टैंडर्ड लाइब्रेरी के साथ बिल्ड करें:

```bash
RUSTFLAGS="-C panic=abort" cargo +nightly build \
	--release \
	--target wasm32-unknown-emscripten \
	-Zbuild-std=std,panic_abort
```

<!-- Link the resulting `lib*.a` with `--extra-ldflags`. -->

बनी हुई `lib*.a` फ़ाइल को `--extra-ldflags` से लिंक करें।

<!-- ### PHP version support for `ext-php-rs` -->

### `ext-php-rs` के लिए PHP वर्शन सपोर्ट {#php-version-support-for-ext-php-rs}

<!--
`ext-php-rs` `0.15` depends on PHP 8 Zend APIs and does not compile against
PHP `7.4` headers. Rust extensions built on top of `ext-php-rs` `0.15` should
restrict the PHP matrix to `8.0` through `8.5`. The bindings are specific to
one PHP version, so build a separate archive for each version, as described
below, and run the helper once per version with that version's archive. Give
each run its own `--out` directory, because each run writes its own
`manifest.json`:
-->

`ext-php-rs` `0.15` PHP 8 के Zend API पर निर्भर है और PHP `7.4` के हेडर के साथ कंपाइल नहीं होता। `ext-php-rs` `0.15` पर बने Rust एक्सटेंशन को PHP वर्शन की सूची `8.0` से `8.5` तक सीमित रखनी चाहिए। बाइंडिंग एक ही PHP वर्शन के लिए होती हैं, इसलिए हर वर्शन के लिए अलग आर्काइव बिल्ड करें, जैसा नीचे बताया गया है, और हर वर्शन के लिए उसी वर्शन के आर्काइव के साथ हेल्पर अलग से चलाएँ। हर रन को अपनी अलग `--out` डायरेक्टरी दें, क्योंकि हर रन अपनी `manifest.json` लिखता है:

```bash
for php in 8.0 8.1 8.2 8.3 8.4 8.5; do
	npx @php-wasm/compile-extension \
		--source ./my-rust-extension \
		--name my_rust_extension \
		--php-versions "$php" \
		--out "./dist/php$php" \
		--extra-ldflags "/build/target/php$php/wasm32-unknown-emscripten/release/libmy_rust_extension.a"
done
```

<!--
This example assumes each archive was built into `target/php<version>`, for
example with `CARGO_TARGET_DIR`. The target directory only keeps the archives
apart and does not choose the PHP version. On Unix, `ext-php-rs` reads the PHP
API version from the `php` executable named by `PHP` and the header paths from
the `php-config` named by `PHP_CONFIG`, so set both for the matching PHP
version in each build.
-->

यह उदाहरण मानता है कि हर आर्काइव `target/php<version>` में बिल्ड किया गया था, उदाहरण के लिए `CARGO_TARGET_DIR` से। टारगेट डायरेक्टरी केवल आर्काइव को अलग रखती है और PHP वर्शन नहीं चुनती। Unix पर `ext-php-rs` PHP API वर्शन `PHP` में दिए गए `php` एक्ज़ीक्यूटेबल से और हेडर पाथ `PHP_CONFIG` में दिए गए `php-config` से पढ़ता है, इसलिए हर बिल्ड में दोनों को मेल खाते PHP वर्शन पर सेट करें।

<!--
The helper itself still supports PHP `7.4`. The limitation is in the Rust
binding layer, not in the WebAssembly side-module ABI. Hand-written Rust
extensions that bind Zend directly through `bindgen` can target PHP `7.4` if
the C ABI shim does the same.
-->

हेल्पर खुद अब भी PHP `7.4` सपोर्ट करता है। यह सीमा Rust बाइंडिंग लेयर की है, WebAssembly साइड-मॉड्यूल ABI की नहीं। हाथ से लिखे Rust एक्सटेंशन, जो `bindgen` के ज़रिए सीधे Zend से बाइंड होते हैं, PHP `7.4` को टारगेट कर सकते हैं, अगर C ABI शिम भी ऐसा ही करे।

<!--
`ext-php-rs` also generates bindings for one PHP version at a time. When you
build the same Rust crate for several PHP versions, rebuild the staticlib for
each PHP version with that version's Zend API number visible to the build
script, and link the matching archive into each `--php-versions` lane.
-->

`ext-php-rs` एक समय में एक ही PHP वर्शन के लिए बाइंडिंग बनाता है। जब आप एक ही Rust crate को कई PHP वर्शन के लिए बिल्ड करें, तो हर PHP वर्शन के लिए staticlib दोबारा बिल्ड करें, जिसमें बिल्ड स्क्रिप्ट को उस वर्शन का Zend API नंबर दिखे, और हर `--php-versions` लेन में मेल खाता आर्काइव लिंक करें।

<!-- ## Troubleshooting -->

## समस्या निवारण {#troubleshooting}

<!-- `configure: error: ... not found` -->

`configure: error: ... not found`

<!--
The dependency headers or libraries are not visible inside the container. Use
paths under `/build` for files copied from `--source`, or
`/php-wasm-compile/<dependency>/<mode>/dist/root/lib` for Playground-built
dependencies.
-->

डिपेंडेंसी के हेडर या लाइब्रेरी कंटेनर के अंदर दिखाई नहीं दे रहे। `--source` से कॉपी हुई फ़ाइलों के लिए `/build` के अंदर के पाथ इस्तेमाल करें, और Playground द्वारा बिल्ड की गई डिपेंडेंसी के लिए `/php-wasm-compile/<dependency>/<mode>/dist/root/lib`।

<!-- `undefined symbol` when loading the extension -->

एक्सटेंशन लोड करते समय `undefined symbol`

<!--
The extension references a function that is not exported by the PHP main module
or was not linked from a WebAssembly dependency archive. Add the dependency
archive to `--extra-ldflags`, or rebuild the main PHP.wasm runtime if the
symbol must come from PHP core.
-->

एक्सटेंशन किसी ऐसे फ़ंक्शन का उपयोग करता है, जिसे PHP मुख्य मॉड्यूल एक्सपोर्ट नहीं करता या जो किसी WebAssembly डिपेंडेंसी आर्काइव से लिंक नहीं हुआ। डिपेंडेंसी आर्काइव को `--extra-ldflags` में जोड़ें, या अगर सिंबल PHP कोर से आना है, तो मुख्य PHP.wasm रनटाइम दोबारा बिल्ड करें।

<!-- `WebAssembly.LinkError` or startup crashes -->

`WebAssembly.LinkError` या स्टार्टअप पर क्रैश

<!--
Check that the extension loads in a JSPI runtime. The custom extension helper
does not build Asyncify artifacts.
-->

जाँचें कि एक्सटेंशन JSPI रनटाइम में लोड हो रहा है। कस्टम एक्सटेंशन हेल्पर Asyncify आर्टिफ़ैक्ट नहीं बनाता।

<!-- `wasm-ld: unknown file type` or `file not recognized` -->

`wasm-ld: unknown file type` या `file not recognized`

<!--
One of the linked libraries is a native host library. Rebuild that dependency
with Emscripten and link the resulting `.a` file.
-->

लिंक की गई लाइब्रेरी में से कोई एक नेटिव होस्ट लाइब्रेरी है। उस डिपेंडेंसी को Emscripten से दोबारा बिल्ड करें और बनी हुई `.a` फ़ाइल लिंक करें।

<!-- `R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol` -->

`R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol`

<!--
A C or C++ object in a static archive was not compiled as position-independent
code. Rebuild it with `-fPIC`, or make sure Rust `cc-rs` sees
`CFLAGS_wasm32_unknown_emscripten=-fPIC`.
-->

किसी स्टैटिक आर्काइव का C या C++ ऑब्जेक्ट पोज़िशन-इंडिपेंडेंट कोड के रूप में कंपाइल नहीं हुआ। उसे `-fPIC` के साथ दोबारा बिल्ड करें, या पक्का करें कि Rust `cc-rs` को `CFLAGS_wasm32_unknown_emscripten=-fPIC` दिखे।

<!-- `__cpp_exception` is undefined when loading a Rust extension -->

Rust एक्सटेंशन लोड करते समय `__cpp_exception` परिभाषित नहीं है

<!--
The Rust archive was built against an unwinding `std`. Rebuild it with
`RUSTFLAGS="-C panic=abort"` and
`cargo +nightly build -Zbuild-std=std,panic_abort`.
-->

Rust आर्काइव unwinding वाली `std` के साथ बिल्ड हुआ था। उसे `RUSTFLAGS="-C panic=abort"` और `cargo +nightly build -Zbuild-std=std,panic_abort` के साथ दोबारा बिल्ड करें।

<!-- `bad export type for 'stdin'` or another C runtime global -->

`bad export type for 'stdin'` या कोई दूसरा C रनटाइम ग्लोबल

<!--
The side module pulled in a dependency object that expects a mutable C runtime
global the main PHP.wasm module does not export. Rebuild the dependency with
the unused feature disabled, link a smaller archive that excludes that object,
or move the dependency into the main PHP.wasm build so the global is provided
by the runtime.
-->

साइड मॉड्यूल ने ऐसा डिपेंडेंसी ऑब्जेक्ट शामिल कर लिया है, जिसे ऐसा बदला जा सकने वाला (mutable) C रनटाइम ग्लोबल चाहिए, जिसे मुख्य PHP.wasm मॉड्यूल एक्सपोर्ट नहीं करता। डिपेंडेंसी को उस अनुपयोगी फ़ीचर को बंद करके दोबारा बिल्ड करें, उस ऑब्जेक्ट के बिना वाला छोटा आर्काइव लिंक करें, या डिपेंडेंसी को मुख्य PHP.wasm बिल्ड में ले जाएँ, ताकि ग्लोबल रनटाइम से मिले।

<!-- `phpize` cannot find headers -->

`phpize` को हेडर नहीं मिलते

<!--
The helper image builds and installs a minimal matching PHP source tree before
running `phpize`. If an extension includes headers from optional PHP
extensions, copy or generate those headers in the Docker layer or include them
in the extension source.
-->

हेल्पर इमेज `phpize` चलाने से पहले मेल खाता एक न्यूनतम PHP सोर्स ट्री बिल्ड और इंस्टॉल करती है। अगर कोई एक्सटेंशन वैकल्पिक PHP एक्सटेंशन के हेडर इस्तेमाल करता है, तो उन हेडर को Docker लेयर में कॉपी करें या बनाएँ, या उन्हें एक्सटेंशन के सोर्स में शामिल करें।

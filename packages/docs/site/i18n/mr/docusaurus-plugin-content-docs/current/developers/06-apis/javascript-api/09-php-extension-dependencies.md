---
title: PHP एक्स्टेंशन डिपेंडन्सीज
slug: /developers/apis/javascript-api/php-extension-dependencies
description: कस्टम PHP.wasm एक्स्टेंशन्स बिल्ड करताना WebAssembly डिपेंडन्सीज लिंक करा.
---

# PHP एक्स्टेंशन डिपेंडन्सीज

<!--
# PHP extension dependencies
-->

कस्टम PHP.wasm एक्स्टेंशन्स फक्त PHP रनटाइमच्याच Emscripten टूलचेन आणि JSPI ABI वापरून बिल्ड केलेला WebAssembly कोड लिंक करू शकतात. `/usr/lib`, Homebrew, apt किंवा npm पॅकेजेसमधील होस्टच्या नेटिव्ह लायब्ररीज अंतिम `.so` मध्ये लिंक करता येत नाहीत.

<!--
Custom PHP.wasm extensions can only link WebAssembly code built with the same
Emscripten toolchain and JSPI ABI as the PHP runtime. Native host libraries from
`/usr/lib`, Homebrew, apt, or npm packages cannot be linked into the final
`.so`.
-->

डिपेंडन्सीज स्टॅटिक WebAssembly आर्काइव्ह्ज म्हणून बिल्ड करा आणि त्यांचे हेडर्स व आर्काइव्ह्ज `@php-wasm/compile-extension` ला द्या.

<!--
Build dependencies as static WebAssembly archives and pass their headers and
archives to `@php-wasm/compile-extension`.
-->

## प्लेग्राउंडने बिल्ड केलेल्या डिपेंडन्सीज {#playground-built-dependencies}

<!--
## Playground-built dependencies
-->

काही लायब्ररीजच्या रेसिपीज `packages/php-wasm/compile` मध्ये आधीच आहेत. ह्या कमांड्स wordpress-playground चेकआउटच्या रूटमधून चालवा: हेल्पर त्या चेकआउटची `packages/php-wasm/compile` डिरेक्टरी `/php-wasm-compile` येथे माउंट करतो. JSPI टार्गेट बिल्ड करा आणि हेल्पर कंटेनरमधील माउंट केलेला पाथ द्या. हे उदाहरण त्याच चेकआउटमधील `zlib-probe` टेस्ट एक्स्टेंशन बिल्ड करते:

<!--
Some libraries already have recipes in `packages/php-wasm/compile`. Run these
commands from the root of a wordpress-playground checkout: the helper mounts
that checkout's `packages/php-wasm/compile` directory at `/php-wasm-compile`.
Build the JSPI target and pass the mounted path inside the helper container.
The example builds the `zlib-probe` test extension from the same checkout:
-->

```bash
make -C packages/php-wasm/compile libz_jspi

npx @php-wasm/compile-extension \
	--source packages/php-wasm/compile-extension/tests/fixtures/zlib-probe \
	--name zlib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/php-wasm-compile/libz/jspi/dist/root/lib/include" \
	--extra-ldflags "/php-wasm-compile/libz/jspi/dist/root/lib/lib/libz.a"
```

कस्टम एक्स्टेंशन बिल्ड्ससाठी `jspi` आर्काइव्ह वापरा.

<!--
Use the `jspi` archive for custom extension builds.
-->

आपण दुसऱ्या प्रोजेक्टमध्ये npm वरून हेल्पर चालवता तेव्हा, प्लेग्राउंडने बिल्ड केलेल्या लायब्ररीज माउंट होत नाहीत. त्याऐवजी, खाली सांगितल्याप्रमाणे डिपेंडन्सी व्हेंडर करा.

<!--
When you run the helper from npm in another project, Playground-built libraries
are not mounted. Vendor the dependency instead, as described below.
-->

## व्हेंडर केलेल्या डिपेंडन्सीज {#vendored-dependencies}

<!--
## Vendored dependencies
-->

डिपेंडन्सी प्लेग्राउंडने बिल्ड केलेली नसल्यास, तिचा सोर्स आपल्या एक्स्टेंशन डिरेक्टरीखाली व्हेंडर करा आणि एक्स्टेंशन लिंक होण्यापूर्वी तो Emscripten ने बिल्ड करा. `--source` मधील पाथ्स हेल्पर कंटेनरमध्ये `/build` खाली उपलब्ध असतात:

<!--
If the dependency is not built by Playground, vendor the source under your
extension directory and build it with Emscripten before the extension is linked.
Paths from `--source` are available under `/build` inside the helper container:
-->

```bash
npx @php-wasm/compile-extension \
	--source ./external-lib-probe \
	--name external_lib_probe \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/string-score/install/include" \
	--extra-ldflags "/build/vendor/string-score/install/lib/libstring_score.a"
```

`--extra-cflags` हे `./configure` दरम्यान दिसते. `--extra-ldflags` अंतिम साइड-मॉड्यूल लिंकवर लागू होते, म्हणजे डिपेंडन्सी आर्काइव्ह्जमुळे Autoconf च्या कंपायलर स्मोक टेस्ट्स बिघडत नाहीत.

<!--
`--extra-cflags` is visible during `./configure`. `--extra-ldflags` is applied
to the final side-module link so dependency archives do not break Autoconf's
compiler smoke tests.
-->

## आधीच बिल्ड केलेले स्टॅटिक आर्काइव्ह्ज {#prebuilt-static-archives}

<!--
## Prebuilt static archives
-->

Rust `staticlib` सारखे आधीच बिल्ड केलेले स्टॅटिक आर्काइव्ह्ज लिंक करण्यासाठी `--extra-ldflags` वापरा. हेल्पर `--extra-ldflags` मधील `.a` एंट्रीज ओळखतो आणि त्या `--whole-archive` वापरून अंतिम साइड मॉड्यूलमध्ये सक्तीने लिंक करतो.

<!--
Use `--extra-ldflags` to link prebuilt static archives such as a Rust
`staticlib`. The helper detects `.a` entries in `--extra-ldflags` and
force-links them into the final side module with `--whole-archive`.
-->

```bash
npx @php-wasm/compile-extension \
	--source ./my-rust-extension \
	--name my_rust_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/include" \
	--extra-ldflags "/build/target/wasm32-unknown-emscripten/release/libmy_rust_extension.a"
```

एक्स्टेंशनला तरीही एक छोटा `phpize` रॅपर लागतो. Rust मधील एक नेहमीची पद्धत अशी आहे:

- `config.m4` PHP एक्स्टेंशन घोषित करते आणि `PHP_NEW_EXTENSION` वापरून एक छोटा C शिम बिल्ड करते.
- `_shim.c` PHP मॉड्यूल एंट्री परिभाषित करते आणि C ABI द्वारे एक्सपोर्ट केलेली Rust फंक्शन्स कॉल करते.
- `--extra-ldflags` हे `/build` खालील Rust `staticlib` आर्काइव्हकडे निर्देश करते.

<!--
The extension still needs a small `phpize` wrapper. A common Rust pattern is:

- `config.m4` declares the PHP extension and builds a tiny C shim with
  `PHP_NEW_EXTENSION`.
- `_shim.c` defines the PHP module entry and calls exported Rust functions over
  C ABI.
- `--extra-ldflags` points at the Rust `staticlib` archive under `/build`.
-->

`config.m4` मध्ये शेजारच्या `.a` आर्काइव्हसाठी `PHP_ADD_LIBRARY_WITH_PATH` वापरू नका. PHP चा libtool सेटअप जुळणारी `.so` शोधू शकतो, आर्काइव्ह साइड मॉड्यूलमध्ये लिंक करण्यात अयशस्वी होऊ शकतो, आणि तरीही एक बिल्ड आर्टिफॅक्ट मागे ठेवू शकतो. त्याऐवजी स्टॅटिक आर्काइव्ह्ज `--extra-ldflags` द्वारे द्या.

<!--
Do not use `PHP_ADD_LIBRARY_WITH_PATH` for a sibling `.a` archive in
`config.m4`. PHP's libtool setup can look for a matching `.so`, fail to link
the archive into the side module, and still leave a build artifact behind. Pass
static archives through `--extra-ldflags` instead.
-->

## CMake डिपेंडन्सीज {#cmake-dependencies}

<!--
## CMake dependencies
-->

CMake डिपेंडन्सीज Emscripten वापरून पोझिशन-इंडिपेंडंट स्टॅटिक आर्काइव्ह्ज म्हणून बिल्ड करा आणि इन्स्टॉल ट्री एक्स्टेंशनच्या सोर्स डिरेक्टरीखाली ठेवा. हेल्पर एक्स्टेंशन लिंक करण्यापूर्वी डिपेंडन्सी बिल्ड करा: हेल्पर `--source` फक्त-वाचण्यासाठी (read-only) माउंट करतो आणि प्रत्येक बिल्डनंतर त्याचा कंटेनर काढून टाकतो, त्यामुळे हेल्परच्या रनमध्ये बिल्ड केलेले काहीही हरवते.

<!--
Build CMake dependencies as position-independent static archives with
Emscripten and store the install tree under the extension source directory.
Build the dependency before the helper links the extension: the helper mounts
`--source` read-only and removes its container after each build, so anything
built inside a helper run is lost.
-->

हेल्पर इमेजमध्ये डिपेंडन्सी बिल्ड करण्यासाठी, ह्या पायऱ्या एक्स्टेंशन डिरेक्टरीमधून चालवा. ती इमेज फक्त हेल्परच तयार करतो, त्यामुळे स्वच्छ Docker सेटअपवर आधी एकदा हेल्पर चालवा. तो एक्स्टेंशन कंपाईल करण्यापूर्वी इमेज बिल्ड करतो, त्यामुळे हा पहिला रन नसलेल्या डिपेंडन्सीमुळे अयशस्वी होणे अपेक्षित आहे, पण इमेज तशीच राहते. इमेज आधीच अस्तित्वात असल्यास हा रन वगळा. इमेज टॅगमध्ये PHP आवृत्तीचे नाव असते, येथे `8.4`:

<!--
To build the dependency inside the helper image, run these steps from the
extension directory. Only the helper creates that image, so on a clean Docker
setup, first run the helper once. It builds the image before it compiles the
extension, so this first run is expected to fail on the missing dependency, but
the image remains. Skip this run if the image already exists. The image tag
names the PHP version, here `8.4`:
-->

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

त्यानंतर, त्या इमेजमध्ये डिपेंडन्सी बिल्ड करा. ती शेल एंट्रीपॉइंटसह सुरू करा आणि एक्स्टेंशन डिरेक्टरी वाचण्या-लिहिण्यासाठी (read-write) माउंट करा, म्हणजे इन्स्टॉल ट्री होस्टवरच राहतो:

<!--
Next, build the dependency in that image. Start it with a shell entrypoint and
mount the extension directory read-write, so the install tree stays on the
host:
-->

```bash
docker run --rm \
	--entrypoint bash \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		owner=$(stat -c %u:%g /src)
		trap "chown -R -h $owner vendor/libfoo" EXIT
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

कंटेनर root म्हणून चालतो, त्यामुळे शेल बंद होताना, बिल्ड अयशस्वी झाले तरीही, `trap` बिल्ड आउटपुटला माउंट केलेल्या एक्स्टेंशन डिरेक्टरीचाच मालक देतो. शेवटी, तीच हेल्पर कमांड पुन्हा चालवा. आता तिला डिपेंडन्सी सापडते आणि ती एक्स्टेंशन बिल्ड करते.

<!--
The container runs as root, so when the shell exits, even after a failed build,
the `trap` gives the build output the same owner as the mounted extension
directory. Finally, run the same helper command again. It now finds the
dependency and builds the extension.
-->

लोकल Emscripten 4.0.19 इन्स्टॉल असल्यास, डिपेंडन्सी हेल्पर इमेजमध्ये बिल्ड करण्याची गरज नाही: त्याचे `emsdk_env.sh` source करा, एक्स्टेंशन डिरेक्टरीमधून फक्त `emcmake` आणि `emmake` कमांड्स चालवा, आणि मग हेल्पर कमांड एकदा चालवा.

<!--
With a local Emscripten 4.0.19 install, you do not need to build the
dependency inside the helper image: source its `emsdk_env.sh`, run only the
`emcmake` and `emmake` commands from the extension directory, then run the
helper command once.
-->

## Makefile डिपेंडन्सीज {#makefile-dependencies}

<!--
## Makefile dependencies
-->

Makefile डिपेंडन्सीजना Emscripten टूल्स वापरण्यास आणि `-fPIC` सह कंपाईल करण्यास भाग पाडा, म्हणजे ऑब्जेक्ट्स साइड मॉड्यूलमध्ये लिंक करता येतील. CMake प्रमाणेच पायऱ्या पाळा. सर्वप्रथम, हेल्पर इमेज अजून अस्तित्वात नसल्यास, ती तयार करण्यासाठी एकदा हेल्पर चालवा. हा रन नसलेल्या डिपेंडन्सीमुळे अयशस्वी होणे अपेक्षित आहे:

<!--
Force Makefile dependencies to use Emscripten tools and compile with `-fPIC`,
so the objects can be linked into a side module. Follow the same steps as for
CMake. First, if the helper image does not exist yet, run the helper once to
create it. This run is expected to fail on the missing dependency:
-->

```bash
npx @php-wasm/compile-extension \
	--source . \
	--name my_extension \
	--php-versions 8.4 \
	--extra-cflags "-I/build/vendor/libfoo/install/include" \
	--extra-ldflags "/build/vendor/libfoo/install/lib/libfoo.a"
```

त्यानंतर, इमेजमध्ये डिपेंडन्सी बिल्ड करा:

<!--
Next, build the dependency in the image:
-->

```bash
docker run --rm \
	--entrypoint bash \
	-v "$PWD:/src" \
	playground-php-wasm:compile-extension-php8-4-jspi \
	-lc '
		set -euo pipefail
		source /root/emsdk/emsdk_env.sh
		cd /src
		owner=$(stat -c %u:%g /src)
		trap "chown -R -h $owner vendor/libfoo" EXIT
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

`make` कमांड लाइनवर दिलेली मूल्ये Makefile सेट करत असलेल्या मूल्यांची जागा घेतात. डिपेंडन्सीचे Makefile `CFLAGS` किंवा `CXXFLAGS` मध्ये इन्क्लूड पाथ्स किंवा डिफाइन्स ठेवत असल्यास, ते ह्या मूल्यांमध्ये `-fPIC` शेजारी जोडा.

<!--
Values passed on the `make` command line replace the ones the Makefile sets.
If the dependency's Makefile puts include paths or defines in `CFLAGS` or
`CXXFLAGS`, add them to these values next to `-fPIC`.
-->

शेवटी, तीच हेल्पर कमांड पुन्हा चालवा. लोकल Emscripten इन्स्टॉल असल्यास, त्याऐवजी त्याचे `emsdk_env.sh` source करा आणि एक्स्टेंशन डिरेक्टरीमधून फक्त `emmake make` कमांड चालवा, आणि मग हेल्पर कमांड एकदा चालवा.

<!--
Finally, run the same helper command again. With a local Emscripten install,
source its `emsdk_env.sh` instead and run only the `emmake make` command from
the extension directory, then run the helper command once.
-->

अंतिम PHP एक्स्टेंशनला तरीही `phpize` बिल्ड रेसिपी लागते. एक्स्टेंशन स्वतः फक्त CMake किंवा फक्त Makefile वापरत असल्यास, PHP एक्स्टेंशन बिल्ड करणारा आणि CMake किंवा Make च्या आउटपुटला डिपेंडन्सी कोड मानणारा एक पातळ `config.m4` रॅपर जोडा.

<!--
The final PHP extension still needs a `phpize` build recipe. If the extension
itself is CMake-only or Makefile-only, add a thin `config.m4` wrapper that
builds the PHP extension and treats the CMake or Make output as dependency
code.
-->

## Rust बिल्ड सिस्टिम्स {#rust-build-systems}

<!--
## Rust build systems
-->

हेल्पर इमेजमध्ये Rust टूलचेन नाही. Rust स्टॅटिक लायब्ररीज हेल्पर कंटेनरच्या बाहेर बिल्ड करा, आणि मग त्या `--extra-ldflags` वापरून लिंक करा.

<!--
The helper image does not include a Rust toolchain. Build Rust static libraries
outside the helper container, then link them with `--extra-ldflags`.
-->

हेल्पर इमेजमध्ये होस्टसाठी `php` CLI आहे, कारण `ext-php-rs` आणि अशा बिल्ड सिस्टिम्स आवृत्ती ओळखण्यासाठी अनेकदा `php` कॉल करतात. होस्ट CLI फक्त बिल्ड स्क्रिप्ट्ससाठी आहे. कंपाईल केलेले एक्स्टेंशन तरीही PHP.wasm हेडर्स आणि साइड-मॉड्यूल ABI शीच लिंक झाले पाहिजे.

<!--
The helper image includes a host `php` CLI because `ext-php-rs` and similar
build systems often shell out to `php` for version detection. The host CLI is
only for build scripts. The compiled extension must still link against the
PHP.wasm headers and side-module ABI.
-->

`bindgen` वापरणाऱ्या Rust एक्स्टेंशन्सना PHP.wasm प्रमाणेच टार्गेट, sysroot आणि Zend डिफाइन्स लागतात. हेल्पर पुढील मूल्यासह `BINDGEN_EXTRA_CLANG_ARGS` एक्सपोर्ट करतो:

<!--
Rust extensions that use `bindgen` need the same target, sysroot, and Zend
defines as PHP.wasm. The helper exports `BINDGEN_EXTRA_CLANG_ARGS` with:
-->

```bash
--target=wasm32-unknown-emscripten \
--sysroot=$EMSDK_SYSROOT \
-DZEND_ENABLE_ZVAL_LONG64 \
-D__x86_64__
```

`cargo` चालवण्यापूर्वी हेच मूल्य सेट करा. `EMSDK_SYSROOT` फक्त हेल्पर कंटेनरमध्येच परिभाषित असते. होस्टवर, आपल्या लोकल Emscripten चे `emsdk_env.sh` source करा आणि त्या इन्स्टॉलवरून ते मिळवा:

<!--
Set the same value before running `cargo`. `EMSDK_SYSROOT` is defined only
inside the helper container. On the host, source your local Emscripten's
`emsdk_env.sh` and derive it from that install:
-->

```bash
export EMSDK_SYSROOT="$EMSDK/upstream/emscripten/cache/sysroot"
export BINDGEN_EXTRA_CLANG_ARGS="--target=wasm32-unknown-emscripten --sysroot=$EMSDK_SYSROOT -DZEND_ENABLE_ZVAL_LONG64 -D__x86_64__"
```

साइड मॉड्यूल लिंकिंगसाठी Rust `cc-rs` बिल्ड स्क्रिप्ट्सनाही पोझिशन-इंडिपेंडंट ऑब्जेक्ट्स लागतात. हेल्पर `CFLAGS_wasm32_unknown_emscripten=-fPIC` आणि `CXXFLAGS_wasm32_unknown_emscripten=-fPIC` यांसह टार्गेट-विशिष्ट कंपायलर व्हेरिएबल्स एक्सपोर्ट करतो. Rust आर्काइव्ह बिल्ड करताना हेच व्हेरिएबल्स सेट करा. `-fPIC` शिवाय, अंतिम लिंक अशा एररसह अयशस्वी होऊ शकते:

<!--
Rust `cc-rs` build scripts also need position-independent objects for side
module linking. The helper exports target-specific compiler variables including
`CFLAGS_wasm32_unknown_emscripten=-fPIC` and
`CXXFLAGS_wasm32_unknown_emscripten=-fPIC`. Set the same variables when you
build the Rust archive. Without `-fPIC`, the final link can fail with an error
like:
-->

```text
R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol ...; recompile with -fPIC
```

`wasm32-unknown-emscripten` साठी Rust चे आधीच कंपाईल केलेले `std` अनवाइंडिंग सपोर्टसह बिल्ड केलेले असते. त्यामुळे `__cpp_exception` हा WebAssembly टॅग इम्पोर्ट होतो, जो PHP.wasm एक्सपोर्ट करत नाही. Rust स्टॅटिक लायब्ररीज `panic=abort` आणि nightly मध्ये पुन्हा बिल्ड केलेल्या स्टँडर्ड लायब्ररीसह बिल्ड करा:

<!--
Rust's precompiled `std` for `wasm32-unknown-emscripten` is built with
unwinding support. That imports a `__cpp_exception` WebAssembly tag that
PHP.wasm does not export. Build Rust static libraries with `panic=abort` and a
nightly rebuilt standard library:
-->

```bash
RUSTFLAGS="-C panic=abort" cargo +nightly build \
	--release \
	--target wasm32-unknown-emscripten \
	-Zbuild-std=std,panic_abort
```

तयार झालेली `lib*.a` `--extra-ldflags` वापरून लिंक करा.

<!--
Link the resulting `lib*.a` with `--extra-ldflags`.
-->

### `ext-php-rs` साठी PHP आवृत्त्यांचा सपोर्ट {#php-version-support-for-ext-php-rs}

<!--
### PHP version support for `ext-php-rs`
-->

`ext-php-rs` `0.15` हे PHP 8 च्या Zend APIs वर अवलंबून आहे आणि PHP `7.4` च्या हेडर्सवर कंपाईल होत नाही. `ext-php-rs` `0.15` वर आधारित Rust एक्स्टेंशन्सनी PHP मॅट्रिक्स `8.0` ते `8.5` पर्यंत मर्यादित ठेवावे. बाइंडिंग्ज एका PHP आवृत्तीपुरत्या विशिष्ट असतात, त्यामुळे खाली सांगितल्याप्रमाणे प्रत्येक आवृत्तीसाठी वेगळा आर्काइव्ह बिल्ड करा, आणि प्रत्येक आवृत्तीसाठी त्या आवृत्तीच्या आर्काइव्हसह हेल्पर एकदा चालवा. प्रत्येक रनला त्याची स्वतःची `--out` डिरेक्टरी द्या, कारण प्रत्येक रन स्वतःची `manifest.json` लिहितो:

<!--
`ext-php-rs` `0.15` depends on PHP 8 Zend APIs and does not compile against
PHP `7.4` headers. Rust extensions built on top of `ext-php-rs` `0.15` should
restrict the PHP matrix to `8.0` through `8.5`. The bindings are specific to
one PHP version, so build a separate archive for each version, as described
below, and run the helper once per version with that version's archive. Give
each run its own `--out` directory, because each run writes its own
`manifest.json`:
-->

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

हे उदाहरण गृहीत धरते की प्रत्येक आर्काइव्ह `target/php<version>` मध्ये बिल्ड केलेला आहे, उदाहरणार्थ `CARGO_TARGET_DIR` वापरून. टार्गेट डिरेक्टरी फक्त आर्काइव्ह्ज वेगळे ठेवते, ती PHP आवृत्ती निवडत नाही. Unix वर, `ext-php-rs` `0.15` हे PHP API आवृत्ती `PHP` ने निर्देशित केलेल्या `php` एक्झिक्युटेबलमधून आणि हेडर पाथ्स `PHP_CONFIG` ने निर्देशित केलेल्या `php-config` मधून वाचते, त्यामुळे प्रत्येक बिल्डमध्ये जुळणाऱ्या PHP आवृत्तीसाठी दोन्ही सेट करा.

<!--
This example assumes each archive was built into `target/php<version>`, for
example with `CARGO_TARGET_DIR`. The target directory only keeps the archives
apart and does not choose the PHP version. On Unix, `ext-php-rs` `0.15` reads
the PHP API version from the `php` executable named by `PHP` and the header
paths from the `php-config` named by `PHP_CONFIG`, so set both for the matching
PHP version in each build.
-->

हेल्पर स्वतः अजूनही PHP `7.4` ला सपोर्ट करतो. ही मर्यादा Rust बाइंडिंग स्तरात आहे, WebAssembly साइड-मॉड्यूल ABI मध्ये नाही. `bindgen` द्वारे थेट Zend शी बाइंड होणारी, हाताने लिहिलेली Rust एक्स्टेंशन्स, C ABI शिमही तसेच करत असल्यास, PHP `7.4` ला टार्गेट करू शकतात.

<!--
The helper itself still supports PHP `7.4`. The limitation is in the Rust
binding layer, not in the WebAssembly side-module ABI. Hand-written Rust
extensions that bind Zend directly through `bindgen` can target PHP `7.4` if
the C ABI shim does the same.
-->

`ext-php-rs` सुद्धा एकावेळी एकाच PHP आवृत्तीसाठी बाइंडिंग्ज तयार करते. आपण तेच Rust crate अनेक PHP आवृत्त्यांसाठी बिल्ड करता तेव्हा, प्रत्येक PHP आवृत्तीसाठी त्या आवृत्तीचा Zend API क्रमांक बिल्ड स्क्रिप्टला दिसेल अशा प्रकारे staticlib पुन्हा बिल्ड करा, आणि जुळणारा आर्काइव्ह प्रत्येक `--php-versions` लेनमध्ये लिंक करा.

<!--
`ext-php-rs` also generates bindings for one PHP version at a time. When you
build the same Rust crate for several PHP versions, rebuild the staticlib for
each PHP version with that version's Zend API number visible to the build
script, and link the matching archive into each `--php-versions` lane.
-->

## समस्यानिवारण {#troubleshooting}

<!--
## Troubleshooting
-->

`configure: error: ... not found`

<!--
`configure: error: ... not found`
-->

डिपेंडन्सीचे हेडर्स किंवा लायब्ररीज कंटेनरमध्ये दिसत नाहीत. `--source` मधून कॉपी केलेल्या फाईल्ससाठी `/build` खालील पाथ्स वापरा, किंवा प्लेग्राउंडने बिल्ड केलेल्या डिपेंडन्सीजसाठी `/php-wasm-compile/<dependency>/<mode>/dist/root/lib` वापरा.

<!--
The dependency headers or libraries are not visible inside the container. Use
paths under `/build` for files copied from `--source`, or
`/php-wasm-compile/<dependency>/<mode>/dist/root/lib` for Playground-built
dependencies.
-->

एक्स्टेंशन लोड करताना `undefined symbol`

<!--
`undefined symbol` when loading the extension
-->

एक्स्टेंशन असे फंक्शन वापरते जे PHP मेन मॉड्यूल एक्सपोर्ट करत नाही किंवा जे WebAssembly डिपेंडन्सी आर्काइव्हमधून लिंक झालेले नाही. डिपेंडन्सी आर्काइव्ह `--extra-ldflags` मध्ये जोडा, किंवा तो सिम्बॉल PHP कोअरमधूनच यायला हवा असल्यास मुख्य PHP.wasm रनटाइम पुन्हा बिल्ड करा.

<!--
The extension references a function that is not exported by the PHP main module
or was not linked from a WebAssembly dependency archive. Add the dependency
archive to `--extra-ldflags`, or rebuild the main PHP.wasm runtime if the
symbol must come from PHP core.
-->

`WebAssembly.LinkError` किंवा स्टार्टअपच्या वेळी क्रॅश

<!--
`WebAssembly.LinkError` or startup crashes
-->

एक्स्टेंशन JSPI रनटाइममध्ये लोड होते आहे ह्याची खात्री करा. कस्टम एक्स्टेंशन हेल्पर Asyncify आर्टिफॅक्ट्स बिल्ड करत नाही.

<!--
Check that the extension loads in a JSPI runtime. The custom extension helper
does not build Asyncify artifacts.
-->

`wasm-ld: unknown file type` किंवा `file not recognized`

<!--
`wasm-ld: unknown file type` or `file not recognized`
-->

लिंक केलेल्या लायब्ररीजपैकी एक होस्टची नेटिव्ह लायब्ररी आहे. ती डिपेंडन्सी Emscripten ने पुन्हा बिल्ड करा आणि तयार झालेली `.a` फाईल लिंक करा.

<!--
One of the linked libraries is a native host library. Rebuild that dependency
with Emscripten and link the resulting `.a` file.
-->

`R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol`

<!--
`R_WASM_MEMORY_ADDR_SLEB cannot be used against symbol`
-->

स्टॅटिक आर्काइव्हमधील C किंवा C++ ऑब्जेक्ट पोझिशन-इंडिपेंडंट कोड म्हणून कंपाईल झालेला नाही. तो `-fPIC` सह पुन्हा बिल्ड करा, किंवा Rust `cc-rs` ला `CFLAGS_wasm32_unknown_emscripten=-fPIC` दिसत आहे ह्याची खात्री करा.

<!--
A C or C++ object in a static archive was not compiled as position-independent
code. Rebuild it with `-fPIC`, or make sure Rust `cc-rs` sees
`CFLAGS_wasm32_unknown_emscripten=-fPIC`.
-->

Rust एक्स्टेंशन लोड करताना `__cpp_exception` अपरिभाषित (undefined) असणे

<!--
`__cpp_exception` is undefined when loading a Rust extension
-->

Rust आर्काइव्ह अनवाइंडिंग असलेल्या `std` वर बिल्ड झाला आहे. तो `RUSTFLAGS="-C panic=abort"` आणि `cargo +nightly build -Zbuild-std=std,panic_abort` वापरून पुन्हा बिल्ड करा.

<!--
The Rust archive was built against an unwinding `std`. Rebuild it with
`RUSTFLAGS="-C panic=abort"` and
`cargo +nightly build -Zbuild-std=std,panic_abort`.
-->

`bad export type for 'stdin'` किंवा C रनटाइमचा दुसरा ग्लोबल

<!--
`bad export type for 'stdin'` or another C runtime global
-->

साइड मॉड्यूलने अशा डिपेंडन्सी ऑब्जेक्टचा समावेश केला आहे, ज्याला मुख्य PHP.wasm मॉड्यूल एक्सपोर्ट करत नसलेला बदलता येणारा C रनटाइम ग्लोबल अपेक्षित आहे. न वापरलेले फीचर बंद करून डिपेंडन्सी पुन्हा बिल्ड करा, तो ऑब्जेक्ट वगळणारा लहान आर्काइव्ह लिंक करा, किंवा तो ग्लोबल रनटाइमकडून मिळावा म्हणून डिपेंडन्सी मुख्य PHP.wasm बिल्डमध्ये हलवा.

<!--
The side module pulled in a dependency object that expects a mutable C runtime
global the main PHP.wasm module does not export. Rebuild the dependency with
the unused feature disabled, link a smaller archive that excludes that object,
or move the dependency into the main PHP.wasm build so the global is provided
by the runtime.
-->

`phpize` ला हेडर्स सापडत नाहीत

<!--
`phpize` cannot find headers
-->

`phpize` चालवण्यापूर्वी हेल्पर इमेज एक किमान, जुळणारा PHP सोर्स ट्री बिल्ड आणि इन्स्टॉल करते. एक्स्टेंशन ऐच्छिक PHP एक्स्टेंशन्समधील हेडर्स इन्क्लूड करत असल्यास, ते हेडर्स Docker लेयरमध्ये कॉपी किंवा तयार करा, किंवा एक्स्टेंशनच्या सोर्समध्ये समाविष्ट करा.

<!--
The helper image builds and installs a minimal matching PHP source tree before
running `phpize`. If an extension includes headers from optional PHP
extensions, copy or generate those headers in the Docker layer or include them
in the extension source.
-->

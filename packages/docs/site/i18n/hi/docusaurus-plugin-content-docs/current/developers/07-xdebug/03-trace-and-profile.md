---
title: Xdebug से ट्रेसिंग और प्रोफ़ाइलिंग
slug: /developers/xdebug/trace-and-profile
description: WordPress Playground से Xdebug के फ़ंक्शन ट्रेस और cachegrind प्रोफ़ाइल रिकॉर्ड करें, और उन्हें Speedscope, KCachegrind या अपने IDE में पढ़ें।
---

<!-- # Tracing and Profiling with Xdebug -->

# Xdebug से ट्रेसिंग और प्रोफ़ाइलिंग

<!-- Besides the step debugger, Xdebug can record what your code did after the fact: -->

स्टेप डीबगर के अलावा, Xdebug यह भी रिकॉर्ड कर सकता है कि आपके कोड ने क्या किया, ताकि आप बाद में उसे देख सकें:

<!-- - **`trace` mode** writes every function call, argument, and timing to a `trace.*.xt` file.
- **`profile` mode** writes a cachegrind file you can open in [Speedscope](https://www.speedscope.app/), KCachegrind, QCachegrind, or PhpStorm. -->

- **`trace` मोड** हर फ़ंक्शन कॉल, आर्गुमेंट और टाइमिंग को `trace.*.xt` फ़ाइल में लिखता है।
- **`profile` मोड** एक cachegrind फ़ाइल लिखता है, जिसे आप [Speedscope](https://www.speedscope.app/), KCachegrind, QCachegrind या PhpStorm में खोल सकते हैं।

<!-- When started with `--xdebug`, Playground enables the `debug` and `develop`
modes by default. Use `--php-ini` to enable additional modes or change any
[php.ini setting](https://www.php.net/manual/en/ini.list.php), including
[Xdebug settings](https://xdebug.org/docs/all_settings). Values passed this way
override both Playground's and Xdebug's defaults. -->

जब आप `--xdebug` के साथ शुरू करते हैं, तो Playground डिफ़ॉल्ट रूप से `debug` और `develop` मोड चालू करता है। ज़्यादा मोड चालू करने या कोई भी [php.ini सेटिंग](https://www.php.net/manual/en/ini.list.php) बदलने के लिए `--php-ini` का उपयोग करें, जिसमें [Xdebug सेटिंग](https://xdebug.org/docs/all_settings) भी शामिल हैं। इस तरह दी गई वैल्यू, Playground और Xdebug दोनों के डिफ़ॉल्ट की जगह ले लेती हैं।

<!-- ## Recording a trace and a profile -->

## ट्रेस और प्रोफ़ाइल रिकॉर्ड करना {#recording-a-trace-and-a-profile}

<!-- Trace and profile files are written to `xdebug.output_dir`, which is a path in
Playground's virtual filesystem. Mount a directory of your own there so the
files survive after the request ends: -->

ट्रेस और प्रोफ़ाइल फ़ाइलें `xdebug.output_dir` में लिखी जाती हैं, जो Playground के वर्चुअल फ़ाइल सिस्टम का एक पाथ है। वहाँ अपनी कोई डायरेक्टरी माउंट करें, ताकि रिक्वेस्ट खत्म होने के बाद भी फ़ाइलें बनी रहें:

```bash
mkdir -p ./xdebug-output

npx @wp-playground/cli@latest server \
	--xdebug \
	--mount ./xdebug-output:/xdebug-output \
	--php-ini xdebug.mode debug,develop,trace,profile \
	--php-ini xdebug.start_with_request trigger \
	--php-ini xdebug.output_dir /xdebug-output \
	--php-ini xdebug.trace_output_name trace.%u.%p.%r \
	--php-ini xdebug.profiler_output_name cachegrind.out.%u.%p.%r
```

<!-- Then request the page you want to measure with the `XDEBUG_TRIGGER` parameter.
Use the URL the CLI prints at startup. The example below assumes the default
`http://127.0.0.1:9400`: -->

फिर जिस पेज को मापना है, उसे `XDEBUG_TRIGGER` पैरामीटर के साथ रिक्वेस्ट करें। CLI शुरू होते समय जो URL प्रिंट करता है, उसी का उपयोग करें। नीचे का उदाहरण डिफ़ॉल्ट `http://127.0.0.1:9400` मानकर चलता है:

```bash
curl -L "http://127.0.0.1:9400/wp-json/wp/v2/posts?XDEBUG_TRIGGER=1"
```

<!-- `./xdebug-output` now holds one `trace.*.xt` file and one `cachegrind.out.*`
file for that request. Drop the cachegrind file into Speedscope to see where
the time went, and open the trace file in your editor to follow the call path. -->

`./xdebug-output` में अब उस रिक्वेस्ट की एक `trace.*.xt` फ़ाइल और एक `cachegrind.out.*` फ़ाइल है। समय कहाँ लगा, यह देखने के लिए cachegrind फ़ाइल को Speedscope में डालें, और कॉल पाथ समझने के लिए ट्रेस फ़ाइल को अपने एडिटर में खोलें।

<!-- ### Record on demand, not on every request -->

### हर रिक्वेस्ट पर नहीं, ज़रूरत पड़ने पर रिकॉर्ड करें {#record-on-demand-not-on-every-request}

<!-- `xdebug.start_with_request=trigger` is the setting that makes recording opt-in.
Nothing is written until a request carries `XDEBUG_TRIGGER` as a `GET`
parameter, a `POST` parameter, or a cookie. -->

`xdebug.start_with_request=trigger` वह सेटिंग है जिसकी वजह से रिकॉर्डिंग तभी होती है जब आप उसे माँगें। जब तक किसी रिक्वेस्ट में `XDEBUG_TRIGGER`, `GET` पैरामीटर, `POST` पैरामीटर या कुकी के रूप में नहीं आता, तब तक कुछ नहीं लिखा जाता।

<!-- This matters because the files are large. One WordPress front-page request
produces a trace of about 135 MB and a cachegrind file of about 22 MB. With
`xdebug.start_with_request=yes`, every request, including every admin-ajax
and REST call your browser makes, writes both files. -->

यह इसलिए ज़रूरी है, क्योंकि ये फ़ाइलें बड़ी होती हैं। WordPress के फ़्रंट पेज की एक रिक्वेस्ट से करीब 135 MB का ट्रेस और करीब 22 MB की cachegrind फ़ाइल बनती है। `xdebug.start_with_request=yes` होने पर हर रिक्वेस्ट दोनों फ़ाइलें लिखती है, जिसमें आपके ब्राउज़र की हर admin-ajax और REST कॉल भी शामिल है।

<!-- The trigger also starts the step debugger, so a Playground started this way
only connects to your IDE on triggered requests. -->

ट्रिगर स्टेप डीबगर को भी शुरू करता है, इसलिए इस तरह शुरू किया गया Playground सिर्फ़ ट्रिगर वाली रिक्वेस्ट पर ही आपके IDE से कनेक्ट होता है।

<!-- ### Give every recording its own file name -->

### हर रिकॉर्डिंग को उसका अपना फ़ाइल नाम दें {#give-every-recording-its-own-file-name}

<!-- By default, Xdebug can give two recordings the same file name, so a new
request can overwrite an earlier one. See
[`xdebug.trace_output_name`](https://xdebug.org/docs/all_settings#trace_output_name)
and
[`xdebug.profiler_output_name`](https://xdebug.org/docs/all_settings#profiler_output_name)
for the default names. -->

डिफ़ॉल्ट रूप से Xdebug दो रिकॉर्डिंग को एक ही फ़ाइल नाम दे सकता है, जिससे नई रिक्वेस्ट पिछली रिकॉर्डिंग को ओवरराइट कर सकती है। डिफ़ॉल्ट नामों के लिए [`xdebug.trace_output_name`](https://xdebug.org/docs/all_settings#trace_output_name) और [`xdebug.profiler_output_name`](https://xdebug.org/docs/all_settings#profiler_output_name) देखें।

<!-- Add `%r` (a random number) to both output names, as in the example above.
In Playground, `%u` can have the same value for requests made within the same
second. The random suffix reduces the chance of one recording overwriting
another. Running with `--workers=1` also keeps the output predictable. -->

ऊपर के उदाहरण की तरह, दोनों आउटपुट नामों में `%r` (एक रैंडम नंबर) जोड़ें। Playground में एक ही सेकंड के भीतर की गई रिक्वेस्ट के लिए `%u` की वैल्यू समान हो सकती है। रैंडम सफ़िक्स से एक रिकॉर्डिंग के दूसरी को ओवरराइट करने की संभावना कम होती है। `--workers=1` के साथ चलाने से आउटपुट भी अनुमान के मुताबिक रहता है।

<!-- ## Using the library API -->

## लाइब्रेरी API का उपयोग {#using-the-library-api}

<!-- PHP reads `php.ini` before extension-specific ini files, so settings in
`xdebug.ini` take precedence over matching settings in `php.ini`. The
Playground CLI writes each entry to the ini file of the extension it is named
after, when that extension has one (`xdebug.mode` goes to `xdebug.ini`), and
all other entries to `php.ini`. When using `@php-wasm/node` directly, pass the
Xdebug ini path to `setPhpIniEntries()`. The example uses one PHP instance with
`processId: 1`, records a triggered request, and shuts down the runtime. -->

PHP, एक्सटेंशन की अपनी ini फ़ाइलों से पहले `php.ini` पढ़ता है, इसलिए `xdebug.ini` की सेटिंग को `php.ini` में उसी नाम की सेटिंग पर प्राथमिकता मिलती है। Playground CLI हर एंट्री को उस एक्सटेंशन की ini फ़ाइल में लिखता है जिसके नाम पर वह एंट्री है, अगर उस एक्सटेंशन की ini फ़ाइल मौजूद हो (`xdebug.mode`, `xdebug.ini` में जाती है), और बाकी सभी एंट्री `php.ini` में। `@php-wasm/node` का सीधे उपयोग करते समय, Xdebug की ini फ़ाइल का पाथ `setPhpIniEntries()` को दें। उदाहरण में `processId: 1` वाला एक PHP इंस्टेंस एक ट्रिगर की गई रिक्वेस्ट रिकॉर्ड करता है और फिर रनटाइम बंद हो जाता है।

```ts
import { PHP, PHP_EXTENSIONS_DIR, setPhpIniEntries } from '@php-wasm/universal';
import { joinPaths } from '@php-wasm/util';
import { mkdirSync } from 'node:fs';
import { loadNodeRuntime, createNodeFsMountHandler } from '@php-wasm/node';

const php = new PHP(
	await loadNodeRuntime('8.5', {
		extensions: ['xdebug'],
		emscriptenOptions: { processId: 1 },
	})
);

try {
	await setPhpIniEntries(
		php,
		{
			'xdebug.mode': 'debug,develop,trace,profile',
			'xdebug.start_with_request': 'trigger',
			'xdebug.output_dir': '/xdebug-output',
			'xdebug.trace_output_name': 'trace.%u.%p.%r',
			'xdebug.profiler_output_name': 'cachegrind.out.%u.%p.%r',
		},
		joinPaths(PHP_EXTENSIONS_DIR, 'xdebug.ini')
	);

	mkdirSync('./xdebug-output', { recursive: true });
	await php.mount('/xdebug-output', createNodeFsMountHandler('./xdebug-output'));

	const response = await php.runStream({
		code: '<?php echo "Recorded with Xdebug";',
		relativeUri: '/?XDEBUG_TRIGGER=1',
	});
	console.log(await response.stdoutText);
	await response.finished;
} finally {
	php.exit();
}
```

<!-- Call `setPhpIniEntries()` before the first request runs. PHP parses the ini
files once, on the first run, and ignores every later write. -->

पहली रिक्वेस्ट चलने से पहले `setPhpIniEntries()` कॉल करें। PHP ini फ़ाइलों को सिर्फ़ एक बार, पहले रन पर पार्स करता है, और बाद में किए गए हर बदलाव को अनदेखा करता है।

<!-- Without the third argument, `setPhpIniEntries()` writes `php.ini`, and the
entries an extension ships keep winning over it. An entry you do not set
keeps its default value. -->

तीसरे आर्गुमेंट के बिना `setPhpIniEntries()`, `php.ini` में लिखता है, और एक्सटेंशन के साथ आने वाली एंट्री को उस पर प्राथमिकता मिलती रहती है। जो एंट्री आप सेट नहीं करते, उसकी डिफ़ॉल्ट वैल्यू बनी रहती है।

<!-- ## Starting a trace from PHP -->

## PHP से ट्रेस शुरू करना {#starting-a-trace-from-php}

<!-- Xdebug's own functions work too, and they need no trigger: -->

Xdebug के अपने फ़ंक्शन भी काम करते हैं, और इनके लिए किसी ट्रिगर की ज़रूरत नहीं होती:

```php
xdebug_start_trace('/xdebug-output/checkout');
do_the_slow_thing();
xdebug_stop_trace();
```

<!-- This is the narrowest option. It records one block of code instead of a whole
request, which keeps the trace file small enough to read by hand. -->

यह सबसे सीमित विकल्प है। यह पूरी रिक्वेस्ट के बजाय कोड का सिर्फ़ एक हिस्सा रिकॉर्ड करता है, जिससे ट्रेस फ़ाइल इतनी छोटी रहती है कि उसे हाथ से पढ़ा जा सके।

<!-- Xdebug adds `.xt` to the file name, so running this code again overwrites
`checkout.xt`. Change the name for each recording, or call
`xdebug_start_trace()` without a file name to use `xdebug.output_dir` and
`xdebug.trace_output_name`. -->

Xdebug फ़ाइल नाम के आखिर में `.xt` जोड़ता है, इसलिए यह कोड दोबारा चलाने पर `checkout.xt` ओवरराइट हो जाती है। हर रिकॉर्डिंग के लिए नाम बदलें, या `xdebug.output_dir` और `xdebug.trace_output_name` का उपयोग करने के लिए `xdebug_start_trace()` को बिना फ़ाइल नाम के कॉल करें।

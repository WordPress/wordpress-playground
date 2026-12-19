---
title: Xdebug सह ट्रेसिंग आणि प्रोफाइलिंग
slug: /developers/xdebug/trace-and-profile
description: वर्डप्रेस प्लेग्राउंडमधून Xdebug फंक्शन ट्रेस आणि cachegrind प्रोफाइल रेकॉर्ड करा आणि ते Speedscope, KCachegrind किंवा आपल्या IDE मध्ये वाचा.
---

# Xdebug सह ट्रेसिंग आणि प्रोफाइलिंग {#tracing-and-profiling-with-xdebug}

<!--
# Tracing and Profiling with Xdebug
-->

स्टेप डीबगरव्यतिरिक्त, आपल्या कोडने काय केले हे Xdebug नंतर पाहण्यासाठी रेकॉर्डही करू शकते:

- **`trace` मोड** प्रत्येक फंक्शन कॉल, आर्ग्युमेंट आणि वेळ `trace.*.xt` फाईलमध्ये लिहितो.
- **`profile` मोड** एक cachegrind फाईल लिहितो, जी आपण [Speedscope](https://www.speedscope.app/), KCachegrind, QCachegrind किंवा PhpStorm मध्ये उघडू शकता.

<!--
Besides the step debugger, Xdebug can record what your code did after the fact:

- **`trace` mode** writes every function call, argument, and timing to a `trace.*.xt` file.
- **`profile` mode** writes a cachegrind file you can open in [Speedscope](https://www.speedscope.app/), KCachegrind, QCachegrind, or PhpStorm.
-->

`--xdebug` सह सुरू केल्यावर, प्लेग्राउंड डीफाॅल्टनुसार `debug` आणि `develop` मोड्स सक्षम करते. अतिरिक्त मोड्स सक्षम करण्यासाठी किंवा कोणतेही [php.ini सेटिंग](https://www.php.net/manual/en/ini.list.php) बदलण्यासाठी `--php-ini` वापरा, ज्यात [Xdebug सेटिंग्स](https://xdebug.org/docs/all_settings) ही येतात. अशा प्रकारे दिलेली मूल्ये प्लेग्राउंड आणि Xdebug ह्या दोघांच्याही डीफाॅल्ट मूल्यांवर प्राधान्य घेतात.

<!--
When started with `--xdebug`, Playground enables the `debug` and `develop`
modes by default. Use `--php-ini` to enable additional modes or change any
[php.ini setting](https://www.php.net/manual/en/ini.list.php), including
[Xdebug settings](https://xdebug.org/docs/all_settings). Values passed this way
override both Playground's and Xdebug's defaults.
-->

## ट्रेस आणि प्रोफाइल रेकॉर्ड करणे {#recording-a-trace-and-a-profile}

<!--
## Recording a trace and a profile
-->

ट्रेस आणि प्रोफाइल फाईल्स `xdebug.output_dir` मध्ये लिहिल्या जातात, जो प्लेग्राउंडच्या व्हर्च्युअल फाईलसिस्टिममधील एक पाथ आहे. रिक्वेस्ट संपल्यानंतरही फाईल्स टिकून राहाव्यात म्हणून तिथे आपली स्वतःची डिरेक्टरी माउंट करा:

<!--
Trace and profile files are written to `xdebug.output_dir`, which is a path in
Playground's virtual filesystem. Mount a directory of your own there so the
files survive after the request ends:
-->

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

त्यानंतर आपल्याला मोजायचे असलेले पृष्ठ `XDEBUG_TRIGGER` पॅरामीटरसह रिक्वेस्ट करा. सुरुवातीला CLI जी URL दाखवते ती वापरा. खालील उदाहरणात डीफाॅल्ट `http://127.0.0.1:9400` गृहीत धरले आहे:

<!--
Then request the page you want to measure with the `XDEBUG_TRIGGER` parameter.
Use the URL the CLI prints at startup. The example below assumes the default
`http://127.0.0.1:9400`:
-->

```bash
curl -L "http://127.0.0.1:9400/wp-json/wp/v2/posts?XDEBUG_TRIGGER=1"
```

आता `./xdebug-output` मध्ये त्या रिक्वेस्टसाठी एक `trace.*.xt` फाईल आणि एक `cachegrind.out.*` फाईल आहे. वेळ कुठे गेला हे पाहण्यासाठी cachegrind फाईल Speedscope मध्ये टाका, आणि कॉल पाथ पाहण्यासाठी ट्रेस फाईल आपल्या एडीटरमध्ये उघडा.

<!--
`./xdebug-output` now holds one `trace.*.xt` file and one `cachegrind.out.*`
file for that request. Drop the cachegrind file into Speedscope to see where
the time went, and open the trace file in your editor to follow the call path.
-->

### प्रत्येक रिक्वेस्टवर नव्हे, गरजेनुसार रेकॉर्ड करा {#record-on-demand-not-on-every-request}

<!--
### Record on demand, not on every request
-->

`xdebug.start_with_request=trigger` हे सेटिंग रेकॉर्डिंग ऐच्छिक बनवते. रिक्वेस्टमध्ये `XDEBUG_TRIGGER` हे `GET` पॅरामीटर, `POST` पॅरामीटर किंवा कुकी म्हणून असल्याशिवाय काहीही लिहिले जात नाही.

<!--
`xdebug.start_with_request=trigger` is the setting that makes recording opt-in.
Nothing is written until a request carries `XDEBUG_TRIGGER` as a `GET`
parameter, a `POST` parameter, or a cookie.
-->

हे महत्त्वाचे आहे, कारण ह्या फाईल्स मोठ्या असतात. वर्डप्रेसच्या फ्रंट-पेजची एक रिक्वेस्ट सुमारे 135 MB चा ट्रेस आणि सुमारे 22 MB ची cachegrind फाईल तयार करते. `xdebug.start_with_request=yes` असल्यास, आपला ब्राउझर करत असलेल्या प्रत्येक admin-ajax आणि REST कॉलसह प्रत्येक रिक्वेस्ट दोन्ही फाईल्स लिहिते.

<!--
This matters because the files are large. One WordPress front-page request
produces a trace of about 135 MB and a cachegrind file of about 22 MB. With
`xdebug.start_with_request=yes`, every request, including every admin-ajax
and REST call your browser makes, writes both files.
-->

हाच ट्रिगर स्टेप डीबगरही सुरू करतो, त्यामुळे अशा प्रकारे सुरू केलेले प्लेग्राउंड फक्त ट्रिगर असलेल्या रिक्वेस्ट्सवरच आपल्या IDE शी कनेक्ट होते.

<!--
The trigger also starts the step debugger, so a Playground started this way
only connects to your IDE on triggered requests.
-->

### प्रत्येक रेकॉर्डिंगला स्वतःचे फाईल नाव द्या {#give-every-recording-its-own-file-name}

<!--
### Give every recording its own file name
-->

डीफाॅल्टनुसार Xdebug दोन रेकॉर्डिंग्जना एकच फाईल नाव देऊ शकते, त्यामुळे नवी रिक्वेस्ट आधीचे रेकॉर्डिंग ओव्हरराईट करू शकते. डीफाॅल्ट नावांसाठी [`xdebug.trace_output_name`](https://xdebug.org/docs/all_settings#trace_output_name) आणि [`xdebug.profiler_output_name`](https://xdebug.org/docs/all_settings#profiler_output_name) पाहा.

<!--
By default, Xdebug can give two recordings the same file name, so a new
request can overwrite an earlier one. See
[`xdebug.trace_output_name`](https://xdebug.org/docs/all_settings#trace_output_name)
and
[`xdebug.profiler_output_name`](https://xdebug.org/docs/all_settings#profiler_output_name)
for the default names.
-->

वरील उदाहरणाप्रमाणे दोन्ही आउटपुट नावांमध्ये `%r` (एक रँडम क्रमांक) जोडा. प्लेग्राउंडमध्ये, एकाच सेकंदात केलेल्या रिक्वेस्ट्ससाठी `%u` चे मूल्य सारखे असू शकते. रँडम प्रत्ययामुळे एक रेकॉर्डिंग दुसऱ्यावर ओव्हरराईट होण्याची शक्यता कमी होते. `--workers=1` सह चालवल्यानेही आउटपुटचा अंदाज बांधता येतो.

<!--
Add `%r` (a random number) to both output names, as in the example above.
In Playground, `%u` can have the same value for requests made within the same
second. The random suffix reduces the chance of one recording overwriting
another. Running with `--workers=1` also keeps the output predictable.
-->

## लायब्ररी API वापरणे {#using-the-library-api}

<!--
## Using the library API
-->

PHP एक्स्टेंशननिहाय ini फाईल्सच्या आधी `php.ini` वाचते, त्यामुळे `xdebug.ini` मधील सेटिंग्स `php.ini` मधील जुळणाऱ्या सेटिंग्सवर प्राधान्य घेतात. प्लेग्राउंड CLI प्रत्येक एन्ट्री, ज्या एक्स्टेंशनच्या नावावरून ती आहे त्या एक्स्टेंशनच्या ini फाईलमध्ये (ती असल्यास) लिहिते (`xdebug.mode` हे `xdebug.ini` मध्ये जाते), आणि इतर सर्व एन्ट्रीज `php.ini` मध्ये लिहिते. `@php-wasm/node` थेट वापरताना, Xdebug ini पाथ `setPhpIniEntries()` ला द्या. ह्या उदाहरणात `processId: 1` असलेला एक PHP इन्स्टन्स वापरला आहे, ते एक ट्रिगर केलेली रिक्वेस्ट रेकॉर्ड करते आणि रनटाइम बंद करते.

<!--
PHP reads `php.ini` before extension-specific ini files, so settings in
`xdebug.ini` take precedence over matching settings in `php.ini`. The
Playground CLI writes each entry to the ini file of the extension it is named
after, when that extension has one (`xdebug.mode` goes to `xdebug.ini`), and
all other entries to `php.ini`. When using `@php-wasm/node` directly, pass the
Xdebug ini path to `setPhpIniEntries()`. The example uses one PHP instance with
`processId: 1`, records a triggered request, and shuts down the runtime.
-->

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

पहिली रिक्वेस्ट चालण्यापूर्वी `setPhpIniEntries()` कॉल करा. PHP पहिल्या रनच्या वेळी ini फाईल्स एकदाच पार्स करते, आणि नंतरचे सर्व बदल दुर्लक्षित करते.

<!--
Call `setPhpIniEntries()` before the first request runs. PHP parses the ini
files once, on the first run, and ignores every later write.
-->

तिसरे आर्ग्युमेंट न दिल्यास, `setPhpIniEntries()` हे `php.ini` मध्ये लिहिते, आणि एक्स्टेंशनसोबत येणाऱ्या एन्ट्रीज त्यावर प्राधान्य घेत राहतात. आपण सेट न केलेली एन्ट्री तिचे डीफाॅल्ट मूल्य कायम ठेवते.

<!--
Without the third argument, `setPhpIniEntries()` writes `php.ini`, and the
entries an extension ships keep winning over it. An entry you do not set
keeps its default value.
-->

## PHP मधून ट्रेस सुरू करणे {#starting-a-trace-from-php}

<!--
## Starting a trace from PHP
-->

Xdebug ची स्वतःची फंक्शन्सही काम करतात, आणि त्यांना ट्रिगरची गरज नसते:

<!--
Xdebug's own functions work too, and they need no trigger:
-->

```php
xdebug_start_trace('/xdebug-output/checkout');
do_the_slow_thing();
xdebug_stop_trace();
```

हा सर्वात मर्यादित पर्याय आहे. तो संपूर्ण रिक्वेस्टऐवजी कोडचा एकच भाग रेकॉर्ड करतो, त्यामुळे ट्रेस फाईल हाताने वाचता येईल इतकी लहान राहते.

<!--
This is the narrowest option. It records one block of code instead of a whole
request, which keeps the trace file small enough to read by hand.
-->

Xdebug फाईल नावाला `.xt` जोडते, त्यामुळे हा कोड पुन्हा चालवल्यास `checkout.xt` ओव्हरराईट होते. प्रत्येक रेकॉर्डिंगसाठी नाव बदला, किंवा `xdebug.output_dir` आणि `xdebug.trace_output_name` वापरण्यासाठी फाईल नावाशिवाय `xdebug_start_trace()` कॉल करा.

<!--
Xdebug adds `.xt` to the file name, so running this code again overwrites
`checkout.xt`. Change the name for each recording, or call
`xdebug_start_trace()` without a file name to use `xdebug.output_dir` and
`xdebug.trace_output_name`.
-->

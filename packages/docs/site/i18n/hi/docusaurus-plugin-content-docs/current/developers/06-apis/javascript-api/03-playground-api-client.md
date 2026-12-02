---
title: Playground API Client
slug: /developers/apis/javascript-api/playground-api-client
---

<!-- # Playground API Client -->

# Playground API Client

<!-- The `PlaygroundClient` object implements the `UniversalPHP` interface. All the methods from that interface are also available in Node.js and same-process PHP instances (Playground runs PHP in a web worker). -->

`PlaygroundClient` ऑब्जेक्ट `UniversalPHP` इंटरफ़ेस को लागू करता है। उस इंटरफ़ेस के सभी मेथड Node.js में और उसी प्रोसेस में चलने वाले PHP इंस्टेंस में भी उपलब्ध हैं (Playground PHP को एक वेब वर्कर में चलाता है)।

<!-- Broadly speaking, you can use the client to perform three types of operations: -->

मोटे तौर पर, आप क्लाइंट से तीन तरह के काम कर सकते हैं:

<!-- - Running PHP code
- Customizing `php.ini`
- Managing files and directories -->

- PHP कोड चलाना
- `php.ini` को अपनी ज़रूरत के हिसाब से बदलना
- फ़ाइलें और डायरेक्टरी मैनेज करना

<!-- ## SharedWorker runtime -->

## SharedWorker रनटाइम {#sharedworker-runtime}

<!-- `startPlaygroundWeb()` uses a dedicated worker by default. Applications can opt into
sharing one PHP runtime across tabs on the same origin and browser storage partition.
Serve the matching client and remote runtime from the application's own deployment: -->

`startPlaygroundWeb()` डिफ़ॉल्ट रूप से एक डेडिकेटेड वर्कर इस्तेमाल करता है। ऐप्लिकेशन चाहें तो एक ही origin और ब्राउज़र स्टोरेज पार्टिशन वाले टैब के बीच एक ही PHP रनटाइम साझा करना चुन सकते हैं। इसके लिए मेल खाते क्लाइंट और remote रनटाइम को ऐप्लिकेशन के अपने डिप्लॉयमेंट से सर्व करें:

```js
const client = await startPlaygroundWeb({
	iframe: document.getElementById('wp'),
	remoteUrl: new URL('/remote.html', window.location.href).href,
	workerMode: 'shared',
	scope: 'my-site',
});
```

<!-- Shared mode requires browser SharedWorker support and an explicit `scope`. Tabs using
the same scope and build share the initialized site; use different scopes for independent
runtimes. Only the initializing connection runs its startup Blueprint. Closing its tab
once initialization finishes does not interrupt the other tabs. The main Playground
website continues to use dedicated workers. -->

शेयर्ड मोड के लिए ब्राउज़र में SharedWorker का सपोर्ट और एक साफ़ तौर पर दिया गया `scope` ज़रूरी है। एक ही scope और बिल्ड वाले टैब पहले से शुरू हो चुकी साइट को साझा करते हैं। अलग-अलग, स्वतंत्र रनटाइम के लिए अलग scope इस्तेमाल करें। अपना स्टार्टअप ब्लूप्रिंट सिर्फ़ वही कनेक्शन चलाता है, जिसने रनटाइम शुरू किया था। शुरुआत पूरी होने के बाद उसका टैब बंद करने से बाकी टैब का काम नहीं रुकता। मुख्य Playground वेबसाइट अब भी डेडिकेटेड वर्कर ही इस्तेमाल करती है।

<!-- By default, both version options use the remote runtime's build version. Applications
that check deployments themselves can pass `sharedWorkerVersion` for the current deployment
and `sharedWorkerClientVersion` for the build loaded by the connecting application. If they
differ, the tab must reload before connecting. A new deployment discovers the previous
worker through localStorage and waits for its shutdown confirmation before replacement.
If that identity is lost or the worker cannot be reached, a replacement may start while
the previous runtime is still running; there is no ownership lock. -->

डिफ़ॉल्ट रूप से, संस्करण के दोनों विकल्प remote रनटाइम का बिल्ड संस्करण इस्तेमाल करते हैं। जो ऐप्लिकेशन डिप्लॉयमेंट की जाँच खुद करते हैं, वे मौजूदा डिप्लॉयमेंट के लिए `sharedWorkerVersion` और कनेक्ट हो रहे ऐप्लिकेशन के लोड किए गए बिल्ड के लिए `sharedWorkerClientVersion` दे सकते हैं। अगर ये दोनों अलग हों, तो कनेक्ट करने से पहले टैब को रीलोड करना होगा। नया डिप्लॉयमेंट localStorage से पिछले वर्कर का पता लगाता है और उसकी जगह लेने से पहले उसके बंद होने की पुष्टि का इंतज़ार करता है। अगर यह पहचान खो जाए या वर्कर तक पहुँचा न जा सके, तो पिछला रनटाइम चलते रहने पर भी नया रनटाइम शुरू हो सकता है। इसके लिए कोई ownership लॉक नहीं है।

<!-- The embedding application must handle same-origin `playground-reload-required` messages
from its remote iframe and offer a tab reload. The message's `ready` field indicates
whether shutdown is complete; otherwise wait for `playground-runtime-closed` before
allowing reload. A `shared-runtime-retirement-error` message reports a retirement failure.
Validate the message origin and source against the embedded remote iframe. -->

एम्बेड करने वाले ऐप्लिकेशन को अपने remote iframe से आने वाले same-origin `playground-reload-required` मैसेज संभालने होंगे और टैब रीलोड करने का विकल्प देना होगा। मैसेज का `ready` फ़ील्ड बताता है कि शटडाउन पूरा हुआ या नहीं। अगर पूरा नहीं हुआ, तो रीलोड की अनुमति देने से पहले `playground-runtime-closed` का इंतज़ार करें। `shared-runtime-retirement-error` मैसेज बताता है कि रिटायरमेंट विफल हो गया। मैसेज के origin और source को एम्बेड किए गए remote iframe से मिलाकर जाँचें।

<!-- `await client.shutdownSharedRuntime()` explicitly retires the runtime for all connected
tabs: it rejects new work, drains active operations, flushes OPFS, and disposes PHP. It
rejects if retirement fails and is a no-op in dedicated mode. The
`shouldRunStartupBlueprint()` and `finishSharedRuntimeInitialization()` methods are
internal startup coordination hooks; applications should let `startPlaygroundWeb()` call them. -->

`await client.shutdownSharedRuntime()` जुड़े हुए सभी टैब के लिए रनटाइम को साफ़ तौर पर रिटायर करता है: यह नया काम लेना बंद करता है, चल रहे काम पूरे होने देता है, OPFS को फ़्लश करता है और PHP को डिस्पोज़ करता है। रिटायरमेंट विफल होने पर यह reject होता है, और डेडिकेटेड मोड में यह कुछ नहीं करता। `shouldRunStartupBlueprint()` और `finishSharedRuntimeInitialization()` मेथड स्टार्टअप में तालमेल के लिए अंदरूनी हुक हैं। ऐप्लिकेशन को इन्हें खुद कॉल नहीं करना चाहिए, इन्हें `startPlaygroundWeb()` ही कॉल करे।

<!-- ## Running PHP code -->

## PHP कोड चलाना {#running-php-code}

<!-- The two methods you can use to run PHP code are: -->

PHP कोड चलाने के लिए आप ये दो मेथड इस्तेमाल कर सकते हैं:

<!-- - [`run()`](#the-run-method) - runs PHP code and returns the output
- [`request()`](#the-request-method) - makes an HTTP request to the website -->

- [`run()`](#the-run-method) - PHP कोड चलाता है और आउटपुट लौटाता है
- [`request()`](#the-request-method) - वेबसाइट को एक HTTP रिक्वेस्ट भेजता है

<!-- In Node.js, you can also use the [`cli()`](#the-cli-method) method to run PHP in a CLI mode. -->

Node.js में आप PHP को CLI मोड में चलाने के लिए [`cli()`](#the-cli-method) मेथड भी इस्तेमाल कर सकते हैं।

<!-- ### The `run()` method -->

### `run()` मेथड {#the-run-method}

<!-- The handbook imports static/handbook/playground-api-client.md, generated
from this page and TypeDoc by bin/generate-handbook-api-client.js. Keep the
TSDocstring components here so the generated API descriptions stay in sync. -->

import TSDocstring from '@site/src/components/TSDocstring';

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "run" ]} />

<!-- ### The `request()` method -->

### `request()` मेथड {#the-request-method}

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "request" ]} />

<!-- ## Customizing `php.ini` -->

## `php.ini` को अपनी ज़रूरत के हिसाब से बदलना {#customizing-phpini}

<!-- The API client also allows you to change the `php.ini` file: -->

API क्लाइंट से आप `php.ini` फ़ाइल भी बदल सकते हैं:

```ts
await setPhpIniEntries(client, {
	display_errors: 'On',
	error_reporting: 'E_ALL',
});
```

<!-- ## Managing files and directories -->

## फ़ाइलें और डायरेक्टरी मैनेज करना {#managing-files-and-directories}

<!-- The `client` object provides you with a low-level API for managing files and directories in the PHP filesystem: -->

`client` ऑब्जेक्ट PHP फ़ाइल सिस्टम में फ़ाइलें और डायरेक्टरी मैनेज करने के लिए एक लो-लेवल API देता है:

```ts
await client.mkdirTree('/wordpress/test');
// Create a new PHP file
await client.writeFile(
	'/wordpress/test/index.php',
	`<?php
     echo "Hello, world!<br/>";
     // List all the files in current directory
     print_r(glob(__DIR__ . '/*'));
  `
);
// Create files named 1, 2, and 3
await client.writeFile('/wordpress/test/1', '');
await client.writeFile('/wordpress/test/2', '');
await client.writeFile('/wordpress/test/3', '');
// Remove the file named 1
await client.unlink('/wordpress/test/1');
// Navigate to our PHP file
await client.goTo('/test/index.php');
```

<!-- For a complete list of these methods, refer to the `PlaygroundClient` interface. -->

इन मेथड की पूरी सूची के लिए `PlaygroundClient` इंटरफ़ेस देखें।

<!-- ## Sending messages to JavaScript -->

## JavaScript को मैसेज भेजना {#sending-messages-to-javascript}

<!-- You can pass messages from PHP to JavaScript using the `post_message_to_js()` function. It accepts one argument: -->

`post_message_to_js()` फ़ंक्शन से आप PHP से JavaScript को मैसेज भेज सकते हैं। यह एक आर्गुमेंट लेता है:

<!-- - `$data` (string) – Data to pass to JavaScript. -->

- `$data` (string) – JavaScript को भेजा जाने वाला डेटा।

<!-- For example, here's how you would send a message with a JSON-encoded post ID and title: -->

उदाहरण के लिए, JSON-एन्कोड किए गए पोस्ट ID और शीर्षक वाला मैसेज भेजने का तरीका यह है:

```TypeScript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

php.onMessage(
	// The data is always passed as a string
	function (data: string) {
		// Let's decode and log the data:
		console.log(JSON.parse(data));
	}
);

// Now that we have a listener in place, let's
// dispatch a message:
await php.runStream({
	code: `<?php
        post_message_to_js(
            json_encode([
                'post_id' => '15',
                'post_title' => 'This is a blog post!'
            ])
        );
    `,
});

// You will see the following output in the console:
// { post_id: '15', post_title: 'This is a blog post!' }
```

<!-- ## The `cli()` method -->

## `cli()` मेथड {#the-cli-method}

<!-- In Node.js, you also have access to the `cli()` method that runs PHP in a CLI mode: -->

Node.js में आपके पास `cli()` मेथड भी है, जो PHP को CLI मोड में चलाता है:

```ts
// Run PHP in a CLI mode
const response = await client.cli(['-r', 'echo "Hello, world!";']);
console.log(await response.stdoutText);
// Outputs "Hello, world!"
```

<!-- Once the `cli()` method finishes running, the PHP instance is no longer usable and should be discarded. This is because PHP internally cleans up all the resources and calls `exit()`. -->

`cli()` मेथड का चलना पूरा होते ही PHP इंस्टेंस इस्तेमाल के लायक नहीं रहता और उसे छोड़ देना चाहिए। ऐसा इसलिए, क्योंकि PHP अंदर ही अंदर सारे रिसोर्स साफ़ करता है और `exit()` कॉल करता है।

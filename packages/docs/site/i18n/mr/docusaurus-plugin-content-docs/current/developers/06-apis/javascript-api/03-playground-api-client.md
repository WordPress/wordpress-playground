---
title: प्लेग्राउंड API क्लायंट
description: PHP चालवण्यासाठी, HTTP रिक्वेस्ट्स पाठवण्यासाठी, फाईल्स व्यवस्थापित करण्यासाठी आणि अनेक टॅब्समध्ये एकच रनटाइम सामायिक करण्यासाठी वर्डप्रेस प्लेग्राउंड API क्लायंट वापरा.
slug: /developers/apis/javascript-api/playground-api-client
---

# प्लेग्राउंड API क्लायंट

<!--
# Playground API Client
-->

`PlaygroundClient` ऑब्जेक्ट `UniversalPHP` इंटरफेस अंमलात आणतो. त्या इंटरफेसमधील सर्व मेथड्स Node.js आणि त्याच प्रोसेसमधील PHP इन्स्टन्सेसमध्येही उपलब्ध आहेत (प्लेग्राउंड PHP वेब वर्करमध्ये चालवते).

<!--
The `PlaygroundClient` object implements the `UniversalPHP` interface. All the methods from that interface are also available in Node.js and same-process PHP instances (Playground runs PHP in a web worker).
-->

ढोबळमानाने सांगायचे तर, क्लायंट वापरून आपण तीन प्रकारच्या क्रिया करू शकता:

- PHP कोड चालवणे
- `php.ini` कस्टमाइझ करणे
- फाईल्स आणि डिरेक्टरीज व्यवस्थापित करणे

<!--
Broadly speaking, you can use the client to perform three types of operations:

- Running PHP code
- Customizing `php.ini`
- Managing files and directories
-->

## SharedWorker रनटाइम {#sharedworker-runtime}

<!--
## SharedWorker runtime
-->

`startPlaygroundWeb()` डीफॉल्टनुसार डेडिकेटेड वर्कर वापरते. ॲप्लिकेशन्स इच्छेनुसार एकाच ओरिजिन आणि ब्राउझर स्टोरेज पार्टिशनवरील टॅब्समध्ये एकच PHP रनटाइम सामायिक करण्याचा पर्याय निवडू शकतात. जुळणारे क्लायंट आणि रिमोट रनटाइम ॲप्लिकेशनच्या स्वतःच्या डिप्लॉयमेंटवरून सर्व्ह करा:

<!--
`startPlaygroundWeb()` uses a dedicated worker by default. Applications can opt into
sharing one PHP runtime across tabs on the same origin and browser storage partition.
Serve the matching client and remote runtime from the application's own deployment:
-->

```js
const client = await startPlaygroundWeb({
	iframe: document.getElementById('wp'),
	remoteUrl: new URL('/remote.html', window.location.href).href,
	workerMode: 'shared',
	scope: 'my-site',
});
```

शेअर्ड मोडसाठी ब्राउझरमध्ये SharedWorker सपोर्ट आणि स्पष्टपणे दिलेला `scope` आवश्यक आहे. एकच scope आणि बिल्ड वापरणारे टॅब्स इनिशियलाइझ केलेली साईट सामायिक करतात; स्वतंत्र रनटाइम्ससाठी वेगवेगळे scopes वापरा. फक्त इनिशियलाइझ करणारे कनेक्शनच त्याचा स्टार्टअप ब्लूप्रिंट चालवते. इनिशियलायझेशन पूर्ण झाल्यानंतर त्याचा टॅब बंद केला तरी इतर टॅब्समध्ये व्यत्यय येत नाही. मुख्य प्लेग्राउंड वेबसाईट डेडिकेटेड वर्कर्सच वापरत राहते.

<!--
Shared mode requires browser SharedWorker support and an explicit `scope`. Tabs using
the same scope and build share the initialized site; use different scopes for independent
runtimes. Only the initializing connection runs its startup Blueprint. Closing its tab
once initialization finishes does not interrupt the other tabs. The main Playground
website continues to use dedicated workers.
-->

डीफॉल्टनुसार, आवृत्तीचे दोन्ही पर्याय रिमोट रनटाइमची बिल्ड आवृत्ती वापरतात. जी ॲप्लिकेशन्स डिप्लॉयमेंट्स स्वतः तपासतात, ती सध्याच्या डिप्लॉयमेंटसाठी `sharedWorkerVersion` आणि कनेक्ट होणाऱ्या ॲप्लिकेशनने लोड केलेल्या बिल्डसाठी `sharedWorkerClientVersion` देऊ शकतात. त्या वेगवेगळ्या असल्यास, कनेक्ट होण्यापूर्वी टॅब रीलोड करावा लागतो. नवीन डिप्लॉयमेंट localStorage द्वारे आधीचा वर्कर शोधते आणि त्याला बदलण्यापूर्वी तो बंद झाल्याच्या पुष्टीची वाट पाहते. ती ओळख हरवल्यास किंवा वर्करपर्यंत पोहोचता न आल्यास, आधीचा रनटाइम चालू असतानाच नवीन रनटाइम सुरू होऊ शकतो; यासाठी कोणतेही ओनरशिप लॉक नाही.

<!--
By default, both version options use the remote runtime's build version. Applications
that check deployments themselves can pass `sharedWorkerVersion` for the current deployment
and `sharedWorkerClientVersion` for the build loaded by the connecting application. If they
differ, the tab must reload before connecting. A new deployment discovers the previous
worker through localStorage and waits for its shutdown confirmation before replacement.
If that identity is lost or the worker cannot be reached, a replacement may start while
the previous runtime is still running; there is no ownership lock.
-->

एम्बेड करणाऱ्या ॲप्लिकेशनने त्याच्या रिमोट iframe कडून येणारे त्याच ओरिजिनवरील `playground-reload-required` मेसेजेस हाताळले पाहिजेत आणि टॅब रीलोड करण्याचा पर्याय दिला पाहिजे. मेसेजमधील `ready` फील्ड शटडाऊन पूर्ण झाले आहे की नाही हे दर्शवते; पूर्ण झाले नसल्यास रीलोड करू देण्यापूर्वी `playground-runtime-closed` ची वाट पाहा. `shared-runtime-retirement-error` मेसेज रिटायरमेंट अयशस्वी झाल्याचे कळवतो. मेसेजचे ओरिजिन आणि सोर्स एम्बेड केलेल्या रिमोट iframe शी जुळतात का ते तपासा.

<!--
The embedding application must handle same-origin `playground-reload-required` messages
from its remote iframe and offer a tab reload. The message's `ready` field indicates
whether shutdown is complete; otherwise wait for `playground-runtime-closed` before
allowing reload. A `shared-runtime-retirement-error` message reports a retirement failure.
Validate the message origin and source against the embedded remote iframe.
-->

`await client.shutdownSharedRuntime()` कनेक्ट झालेल्या सर्व टॅब्ससाठी रनटाइम स्पष्टपणे रिटायर करते: ते नवीन काम नाकारते, चालू असलेल्या क्रिया पूर्ण होऊ देते, OPFS फ्लश करते आणि PHP डिस्पोज करते. रिटायरमेंट अयशस्वी झाल्यास ते reject होते, आणि डेडिकेटेड मोडमध्ये ते काहीच करत नाही. `shouldRunStartupBlueprint()` आणि `finishSharedRuntimeInitialization()` ह्या मेथड्स स्टार्टअपच्या समन्वयासाठीचे अंतर्गत हुक्स आहेत; ॲप्लिकेशन्सनी त्या `startPlaygroundWeb()` लाच कॉल करू द्याव्यात.

<!--
`await client.shutdownSharedRuntime()` explicitly retires the runtime for all connected
tabs: it rejects new work, drains active operations, flushes OPFS, and disposes PHP. It
rejects if retirement fails and is a no-op in dedicated mode. The
`shouldRunStartupBlueprint()` and `finishSharedRuntimeInitialization()` methods are
internal startup coordination hooks; applications should let `startPlaygroundWeb()` call them.
-->

## PHP कोड चालवणे {#running-php-code}

<!--
## Running PHP code
-->

PHP कोड चालवण्यासाठी आपण पुढील दोन मेथड्स वापरू शकता:

- [`run()`](#the-run-method) - PHP कोड चालवते आणि आउटपुट परत देते
- [`request()`](#the-request-method) - वेबसाईटला HTTP रिक्वेस्ट पाठवते

<!--
The two methods you can use to run PHP code are:

- [`run()`](#the-run-method) - runs PHP code and returns the output
- [`request()`](#the-request-method) - makes an HTTP request to the website
-->

Node.js मध्ये, PHP CLI मोडमध्ये चालवण्यासाठी आपण [`cli()`](#the-cli-method) मेथडही वापरू शकता.

<!--
In Node.js, you can also use the [`cli()`](#the-cli-method) method to run PHP in a CLI mode.
-->

### `run()` मेथड {#the-run-method}

<!--
### The `run()` method
-->

<!-- The handbook imports static/handbook/playground-api-client.md, generated
from this page and TypeDoc by bin/generate-handbook-api-client.js. Keep the
TSDocstring components here so the generated API descriptions stay in sync. -->

import TSDocstring from '@site/src/components/TSDocstring';

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "run" ]} />

### `request()` मेथड {#the-request-method}

<!--
### The `request()` method
-->

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "request" ]} />

## `php.ini` कस्टमाइझ करणे {#customizing-phpini}

<!--
## Customizing `php.ini`
-->

API क्लायंटद्वारे आपण `php.ini` फाईलही बदलू शकता:

<!--
The API client also allows you to change the `php.ini` file:
-->

```ts
await setPhpIniEntries(client, {
	display_errors: 'On',
	error_reporting: 'E_ALL',
});
```

## फाईल्स आणि डिरेक्टरीज व्यवस्थापित करणे {#managing-files-and-directories}

<!--
## Managing files and directories
-->

PHP फाईलसिस्टिममधील फाईल्स आणि डिरेक्टरीज व्यवस्थापित करण्यासाठी `client` ऑब्जेक्ट आपल्याला खालच्या स्तरावरील API पुरवतो:

<!--
The `client` object provides you with a low-level API for managing files and directories in the PHP filesystem:
-->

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

ह्या मेथड्सच्या संपूर्ण यादीसाठी `PlaygroundClient` इंटरफेस पाहा.

<!--
For a complete list of these methods, refer to the `PlaygroundClient` interface.
-->

## JavaScript ला मेसेजेस पाठवणे {#sending-messages-to-javascript}

<!--
## Sending messages to JavaScript
-->

`post_message_to_js()` फंक्शन वापरून आपण PHP मधून JavaScript ला मेसेजेस पाठवू शकता. ते एक आर्ग्युमेंट स्वीकारते:

- `$data` (string) – JavaScript ला पाठवायचा डेटा.

<!--
You can pass messages from PHP to JavaScript using the `post_message_to_js()` function. It accepts one argument:

- `$data` (string) – Data to pass to JavaScript.
-->

उदाहरणार्थ, JSON-एन्कोड केलेला पोस्ट ID आणि शीर्षक असलेला मेसेज असा पाठवता येतो:

<!--
For example, here's how you would send a message with a JSON-encoded post ID and title:
-->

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

## `cli()` मेथड {#the-cli-method}

<!--
## The `cli()` method
-->

Node.js मध्ये, PHP CLI मोडमध्ये चालवणारी `cli()` मेथडही आपल्याला उपलब्ध असते:

<!--
In Node.js, you also have access to the `cli()` method that runs PHP in a CLI mode:
-->

```ts
// Run PHP in a CLI mode
const response = await client.cli(['php', '-r', 'echo "Hello, world!";']);
console.log(await response.stdoutText);
// Outputs "Hello, world!"
```

`cli()` मेथड चालून पूर्ण झाल्यानंतर तो PHP इन्स्टन्स पुन्हा वापरता येत नाही आणि तो टाकून द्यावा. ह्याचे कारण म्हणजे PHP अंतर्गतपणे सर्व रिसोर्सेस साफ करते आणि `exit()` कॉल करते.

<!--
Once the `cli()` method finishes running, the PHP instance is no longer usable and should be discarded. This is because PHP internally cleans up all the resources and calls `exit()`.
-->

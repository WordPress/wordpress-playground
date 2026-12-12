---
title: ब्राउझर टॅब वर्डप्रेस प्लेग्राउंड कसा सुरू करतो
description: ब्राउझर टॅब वर्कर्स सुरू करून iframe मध्ये PHP रिस्पॉन्सेस रेंडर करतो, तेव्हा वर्डप्रेस प्लेग्राउंड सुरू होण्याचा क्रम पाहा.
slug: /developers/architecture/browser-tab-orchestrates-execution
---

# ब्राउझर टॅब एक्झिक्युशनचे संचालन करतो

<!--
# Browser tab orchestrates the execution
-->

मुख्य `index.html` संपूर्ण ॲप्लिकेशन एकत्र बांधून ठेवते. ते सर्व समांतर प्रोसेसेस सुरू करते आणि PHP रिस्पॉन्सेस दाखवते. मुख्य `index.html` जोपर्यंत आहे तोपर्यंतच ॲप अस्तित्वात असते.

<!--
The main `index.html` ties the entire application together. It starts all the concurrent processes and displays the PHP responses. The app only lives as long as the main `index.html`.
-->

उरलेले डॉक्युमेन्टेशन वाचताना हा मुद्दा लक्षात ठेवा. आत्ता हे स्पष्ट वाटू शकते, पण पुढे ह्या सीमा धूसर होऊ शकतात. हे पॅकेज Web Workers, Service Workers आणि Shared Workers वापरून ब्राउझर टॅबच्या बाहेर कोड चालवते (Personal WP आधीच PHP Shared Worker मध्ये चालवते). `index.html` असलेला ब्राउझर टॅब बंद केल्यानंतरही ह्यांपैकी काही वर्कर्स चालू राहू शकतात.

<!--
Keep this point in mind as you read through the rest of the docs. At this point it may seem obvious, but the lines may get blurry later on. This package runs code outside of the browser tab using Web Workers, Service Workers, and Shared Workers (Personal WP already runs PHP in a Shared Worker). Some of these workers may keep running even after the browser tab with `index.html` is closed.
-->

## सुरू होण्याचा क्रम {#boot-sequence}

<!--
## Boot sequence
-->

किमान ॲपसाठी सुरू होण्याचा क्रम असा दिसतो:

<!--
Here's what a boot sequence for a minimal app looks like:
-->

![सुरू होण्याचा क्रम](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)

<!--
![The boot sequence](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)
-->

मुख्य ॲप Iframe, Service Worker आणि Worker Thread सुरू करते. लक्षात घ्या की मुख्य ॲप PHP स्टॅक थेट वापरत नाही: ते सर्व Worker Thread मध्ये हाताळले जाते.

<!--
The main app initiates the Iframe, the Service Worker, and the Worker Thread. Note how the main app doesn't use the PHP stack directly: it's all handled in the Worker Thread.
-->

सुरू होण्याच्या त्या क्रमाचे कोडमधील हे सोपे रूप आहे. ब्राउझर टॅब Service Worker च्या रिक्वेस्ट्स Worker Thread कडे कसा पाठवतो, हे त्यात वगळले आहे. प्लेग्राउंडची संपूर्ण आवृत्ती [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts) मध्ये आहे.

<!--
Here's a simplified sketch of that boot sequence in code. It leaves out how the browser tab passes the Service Worker's requests to the Worker Thread. Playground's full version is in [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts).
-->

**/index.html**:

```html
<script type="module" src="/app.js"></script>
<iframe id="my-app"></iframe>
```

`app.ts` आणि दोन्ही वर्कर स्क्रिप्ट्स `@php-wasm/web` सारखी npm पॅकेजेस इम्पोर्ट करतात, जी ब्राउझर नावाने लोड करू शकत नाही. त्या प्रत्येकाला Vite सारख्या बंडलरद्वारे स्वतंत्र एंट्री म्हणून बिल्ड करा, आणि मग बिल्ड झालेली `/app.js` लोड करा व वर्कर URLs बिल्ड झालेल्या वर्कर फाईल्सकडे निर्देशित करा.

<!--
`app.ts` and both worker scripts import npm packages such as `@php-wasm/web`, which the browser cannot load by name. Build each of them as its own entry with a bundler such as Vite, then load the built `/app.js` and point the worker URLs at the built worker files.
-->

**/app.ts**:

```ts
import { consumeAPI, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';

const workerUrl = '/worker-thread.js';

export async function startApp() {
	// Must point to a valid Service Worker script:
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	await navigator.serviceWorker.ready;

	const phpClient = consumeAPI<PHPWorker>(
		await spawnPHPWorkerThread(
			workerUrl // Valid Worker script URL, see the Scopes page.
		)
	);

	// Await the two-way communication channel
	await phpClient.isReady();

	// Create a few PHP files to browse:
	await phpClient.writeFile('/index.php', '<a href="page.php">Go to page.php</a>');
	await phpClient.writeFile('/page.php', '<?php echo "Hello from PHP!"; ?>');

	// Navigate to index.php:
	const frame = document.getElementById('my-app');
	if (!(frame instanceof HTMLIFrameElement)) {
		throw new Error('Expected an iframe with id="my-app".');
	}
	frame.src = await phpClient.pathToInternalUrl('/index.php');
}
startApp();
```

हे सर्व भाग एकमेकांशी कसे जुळतात हे जाणून घेण्यासाठी पुढे वाचा.

<!--
Keep reading to learn how all these pieces fit together.
-->

### डेटा फ्लो {#data-flow}

<!--
### Data flow
-->

iframe त्याच डोमेनवर रिक्वेस्ट पाठवतो तेव्हा प्रत्येक वेळी असे घडते:

<!--
Here's what happens whenever the iframe issues a same-domain request:
-->

![डेटा फ्लो](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)

<!--
![The data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)
-->

टप्प्याटप्प्याने तपशील:

1.  Service Worker रिक्वेस्ट मध्येच अडवतो
2.  Service Worker ती Worker Thread कडे पाठवतो
3.  त्या रिक्वेस्टचे रिस्पॉन्समध्ये रूपांतर करण्यासाठी Worker Thread `PHP.request` कॉल करते
4.  Worker Thread रिस्पॉन्स Service Worker कडे पाठवते
5.  Service Worker ब्राउझरला रिस्पॉन्स देतो

<!--
A step-by-step breakdown:

1.  The request is intercepted by the Service Worker
2.  The Service Worker passes it to the Worker Thread
3.  The Worker Thread calls `PHP.request` to convert that request to a response
4.  The Worker Thread passes the response to the Service Worker
5.  The Service Worker provides the browser with a response
-->

ह्या टप्प्यावर, रिक्वेस्ट युजरने लिंकवर क्लिक केल्यामुळे झाली असल्यास, ब्राउझर PHPRequestHandler चा रिस्पॉन्स iframe मध्ये रेंडर करेल.

<!--
At this point, if the request was triggered by user clicking on a link, the browser will render PHPRequestHandler's response inside the iframe.
-->

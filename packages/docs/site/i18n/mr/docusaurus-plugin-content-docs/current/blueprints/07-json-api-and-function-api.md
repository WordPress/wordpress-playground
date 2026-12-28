---
title: API सुसंगतता
slug: /blueprints/steps/api-consistency
description: ब्लूप्रिंट JSON फॉरमॅट आणि स्टेप्स चालवण्यासाठी पार्श्वभूमीत वापरला जाणारा JavaScript फंक्शन API यांच्यातील संबंधाविषयी जाणून घ्या.
---

# JSON API आणि फंक्शन API {#json-api-and-function-api}

<!--
# JSON API and Function API
-->

ब्लूप्रिंट्स JSON फॉरमॅटमध्ये निश्चित केले जातात, पण स्टेप्स चालवण्यासाठी त्यांच्या अंमलबजावणीत JavaScript फंक्शन्स वापरली जातात. ब्लूप्रिंट्ससोबत काम करण्याचा सर्वात सोयीस्कर मार्ग JSON असला, तरी आपण पार्श्वभूमीतील फंक्शन्सही थेट वापरू शकता.

<!--
Blueprints are defined in JSON format, but the underlying implementation uses JavaScript functions to execute the steps. While JSON is the most convenient way of interacting with Blueprints, you can also use the underlying functions directly.
-->

JSON हे फक्त फंक्शन्सभोवतीचे एक आवरण आहे. आपण JSON स्टेप्स वापरा किंवा एक्सपोर्ट केलेली फंक्शन्स, आपण त्याच स्टेप पॅरामीटर्स पाठवता (फंक्शन कॉलमध्ये `step` प्रॉपर्टीशिवाय). फरक इतकाच की थेट फंक्शन कॉलमध्ये पहिला आर्ग्युमेंट प्लेग्राउंड क्लायंट आणि दुसरा आर्ग्युमेंट स्टेप ऑप्शन्स ऑब्जेक्ट असतो. उदाहरणार्थ, पुढील JSON स्टेप आणि फंक्शन कॉल समतुल्य आहेत:

<!--
JSON is merely a wrapper around the functions. Whether you use the JSON steps or the exported functions, you pass the same step parameters (without the `step` property in the function call), except that a direct function call takes the Playground client as its first argument and the step options object as its second. For example, the following JSON step and function call are equivalent:
-->

```json
{
	"step": "writeFile",
	"path": "/wordpress/example.txt",
	"data": "hello"
}
```

```ts
await writeFile(playground, {
	path: '/wordpress/example.txt',
	data: 'hello',
});
```

आपण वर्डप्रेस प्लेग्राउंडच्या वेब आणि node.js अशा दोन्ही आवृत्त्यांसोबत ब्लूप्रिंट्स वापरू शकता.

<!--
You can use Blueprints both with the web and the node.js versions of WordPress Playground.
-->

<div class="callout callout-info">

**ब्लूप्रिंट्स आवृत्ती 2**

<!--
**Blueprints version 2**
-->

ब्लूप्रिंट्सला TypeScript लायब्ररीमधून PHP लायब्ररीकडे नेण्याच्या मार्गांचा टीम शोध घेत आहे. यामुळे लोकांना कोणत्याही वर्डप्रेस एन्व्हायर्नमेंटमध्ये ब्लूप्रिंट्स चालवता येतील: प्लेग्राउंड, होस्ट केलेली साईट किंवा लोकल सेटअप.

<!--
The team is exploring ways to transition Blueprints from a TypeScript library to a PHP library. This would allow people to run Blueprints in any WordPress environment: Playground, a hosted site, or a local setup.
-->

प्रस्तावित [नवीन स्पेसिफिकेशनवर](https://github.com/WordPress/blueprints-library/issues/6) एका स्वतंत्र [GitHub रिपॉझिटरीमध्ये](https://github.com/WordPress/blueprints-library/) चर्चा सुरू आहे. तिथे (किंवा [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K) Slack चॅनेलवर) सहभागी होऊन प्लेग्राउंडची पुढची पिढी घडवण्यात मदत करण्यासाठी आपले मनापासून स्वागत आहे.

<!--
The proposed [new specification](https://github.com/WordPress/blueprints-library/issues/6) is discussed on a separate [GitHub repository](https://github.com/WordPress/blueprints-library/), and you’re more than welcome to join (there or on the [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K) Slack channel) and help shape the next generation of Playground.
-->

</div>

## JSON आणि फंक्शन API मधील फरक {#differences-between-json-and-function-apis}

<!--
## Differences between JSON and Function APIs
-->

JSON आणि फंक्शन API मध्ये दोन मुख्य फरक आहेत:

<!--
There are two main differences between the JSON and Function APIs:
-->

1. ब्लूप्रिंट्स आपल्यासाठी प्रोग्रेस बार आणि एरर रिपोर्टिंग हाताळतात. फंक्शन API मध्ये हे आपल्याला स्वतः हाताळावे लागते.
2. फंक्शन API साठी API क्लायंट लायब्ररी इम्पोर्ट करावी लागते, तर ब्लूप्रिंट्स फक्त URL फ्रॅगमेंटमध्ये पेस्ट करता येतात.

<!--
1. Blueprints handle the progress bar and error reporting for you. The function API requires you to handle these yourself.
2. The function API requires importing the API client library while Blueprints may be just pasted into the URL fragment.
-->

<div class="callout callout-info">

ह्या विषयावरील अधिक तपशीलवार माहितीसाठी [wordpress-playground](https://github.com/WordPress/wordpress-playground) रिपॉझिटरीमधील [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) इश्यू पहा.

<!--
Check the [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) issue at [wordpress-playground](https://github.com/WordPress/wordpress-playground) repo for more detailed info about this topic.
-->

</div>

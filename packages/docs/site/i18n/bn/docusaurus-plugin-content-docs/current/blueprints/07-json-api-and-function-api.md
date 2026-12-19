---
title: API সামঞ্জস্য
slug: /blueprints/steps/api-consistency
description: ব্লুপ্রিন্ট JSON ফরম্যাট এবং স্টেপগুলো চালানোর জন্য ব্যবহৃত অন্তর্নিহিত JavaScript ফাংশন API-এর মধ্যকার সম্পর্ক সম্পর্কে জানুন।
---

<!--
# JSON API and Function API
-->

# JSON API এবং Function API {#json-api-and-function-api}

<!--
Blueprints are defined in JSON format, but the underlying implementation uses JavaScript functions to execute the steps. While JSON is the most convenient way of interacting with Blueprints, you can also use the underlying functions directly.

JSON is merely a wrapper around the functions. Whether you use the JSON steps or the exported functions, you pass the same step parameters (without the `step` property in the function call), except that a direct function call takes the Playground client as its first argument and the step options object as its second. For example, the following JSON step and function call are equivalent:
-->

ব্লুপ্রিন্টগুলো JSON ফরম্যাটে সংজ্ঞায়িত করা হয়, তবে এর অন্তর্নিহিত বাস্তবায়ন স্টেপগুলো চালানোর জন্য JavaScript ফাংশন ব্যবহার করে। ব্লুপ্রিন্টের সাথে কাজ করার সবচেয়ে সুবিধাজনক উপায় JSON হলেও, আপনি সরাসরি অন্তর্নিহিত ফাংশনগুলোও ব্যবহার করতে পারেন।

JSON হলো কেবল ফাংশনগুলোর ওপর একটি র‍্যাপার। আপনি JSON স্টেপ বা এক্সপোর্ট করা ফাংশন—যাই ব্যবহার করুন না কেন, উভয় ক্ষেত্রেই একই স্টেপ প্যারামিটার প্রদান করতে হয় (ফাংশন কলে `step` প্রোপার্টিটি বাদে); পার্থক্য কেবল এই যে, সরাসরি ফাংশন কল করার সময় প্রথম আর্গুমেন্ট হিসেবে Playground ক্লায়েন্ট এবং দ্বিতীয় আর্গুমেন্ট হিসেবে স্টেপ অপশন অবজেক্টটি পাস করতে হয়। উদাহরণস্বরূপ, নিচের JSON স্টেপ এবং ফাংশন কল দুটি সমতুল্য:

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

<!--
You can use Blueprints both with the web and the node.js versions of WordPress Playground.
-->

আপনি WordPress Playground-এর ওয়েব এবং node.js উভয় সংস্করণের সাথেই ব্লুপ্রিন্ট ব্যবহার করতে পারেন।

<!--
<div class="callout callout-info">

**Blueprints version 2**

The team is exploring ways to transition Blueprints from a TypeScript library to a PHP library. This would allow people to run Blueprints in any WordPress environment: Playground, a hosted site, or a local setup.

The proposed [new specification](https://github.com/WordPress/blueprints-library/issues/6) is discussed on a separate [GitHub repository](https://github.com/WordPress/blueprints-library/), and you’re more than welcome to join (there or on the [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K) Slack channel) and help shape the next generation of Playground.

</div>
-->

<div class="callout callout-info">

**Blueprints সংস্করণ 2**

দলটি Blueprints-কে একটি TypeScript লাইব্রেরি থেকে PHP লাইব্রেরিতে রূপান্তর করার উপায় নিয়ে কাজ করছে। এর ফলে ব্যবহারকারীরা যেকোনো WordPress এনভায়রনমেন্টে—Playground, কোনো হোস্ট করা সাইট বা স্থানীয় সেটআপে—Blueprints চালাতে পারবেন।

প্রস্তাবিত [নতুন স্পেসিফিকেশন](https://github.com/WordPress/blueprints-library/issues/6) নিয়ে একটি আলাদা [GitHub রিপোজিটরিতে](https://github.com/WordPress/blueprints-library/) আলোচনা চলছে, এবং আপনিও সেখানে (অথবা [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K) Slack চ্যানেলে) যোগ দিয়ে Playground-এর পরবর্তী প্রজন্ম গড়ে তুলতে সাহায্য করার জন্য সাদরে আমন্ত্রিত।

</div>

<!--
## Differences between JSON and Function APIs
-->

## JSON এবং Function API-এর মধ্যে পার্থক্য {#differences-between-json-and-function-apis}

<!--
There are two main differences between the JSON and Function APIs:

1. Blueprints handle the progress bar and error reporting for you. The function API requires you to handle these yourself.
2. The function API requires importing the API client library while Blueprints may be just pasted into the URL fragment.
-->

JSON এবং Function API-এর মধ্যে দুটি প্রধান পার্থক্য রয়েছে:

1. ব্লুপ্রিন্ট আপনার জন্য প্রগ্রেস বার এবং ত্রুটি রিপোর্টিং পরিচালনা করে। ফাংশন API-তে এগুলো আপনাকেই সামলাতে হয়।
2. ফাংশন API ব্যবহারের জন্য API ক্লায়েন্ট লাইব্রেরি ইম্পোর্ট করতে হয়, যেখানে ব্লুপ্রিন্ট কেবল URL ফ্র্যাগমেন্টে পেস্ট করলেই চলে।

<!--
<div class="callout callout-info">

Check the [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) issue at [wordpress-playground](https://github.com/WordPress/wordpress-playground) repo for more detailed info about this topic.

</div>
-->

<div class="callout callout-info">

এই বিষয়ে আরও বিস্তারিত তথ্যের জন্য [wordpress-playground](https://github.com/WordPress/wordpress-playground) রিপোজিটরির [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) ইস্যুটি দেখুন।

</div>

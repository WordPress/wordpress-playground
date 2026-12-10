---
title: ব্লুপ্রিন্ট ব্যবহার করে WordPress-এ কনটেন্ট ইমপোর্ট করা
slug: /guides/import-content-with-blueprints
description: একটি নতুন WordPress Playground ইনস্ট্যান্সে কনটেন্ট ইমপোর্ট করার জন্য WXR, runPHP এবং ZIP স্ন্যাপশট পদ্ধতিগুলোর তুলনা করুন।
---

<!--
# Importing content into WordPress with Blueprints
-->

# ব্লুপ্রিন্ট ব্যবহার করে WordPress-এ কনটেন্ট ইমপোর্ট করা {#importing-content-into-wordpress-with-blueprints}

<!--
A new WordPress Playground site starts with basic content. A Blueprint can help
fill that gap from a WordPress export file, generate content with WordPress APIs,
or restore a Playground ZIP snapshot.

This guide focuses on choosing a Blueprint content import method and presents a
small benchmark comparing three approaches. Importing data can be useful for
theme starter content, test fixtures, educational content, and other
demo-building strategies. For more options, see
[Providing content for your demo with Playground](/guides/providing-content-for-your-demo).

These approaches solve different problems:
-->

একটি নতুন WordPress Playground সাইট প্রাথমিক কনটেন্ট নিয়ে শুরু হয়। একটি ব্লুপ্রিন্ট WordPress এক্সপোর্ট ফাইল থেকে সেই ঘাটতি পূরণ করতে, WordPress API ব্যবহার করে কনটেন্ট তৈরি করতে অথবা কোনো Playground ZIP স্ন্যাপশট রিস্টোর করতে সাহায্য করতে পারে।

এই গাইডটিতে ব্লুপ্রিন্টের মাধ্যমে কনটেন্ট ইমপোর্টের সঠিক পদ্ধতি বেছে নেওয়ার ওপর গুরুত্ব দেওয়া হয়েছে এবং তিনটি পদ্ধতির তুলনামূলক একটি ছোট বেঞ্চমার্ক তুলে ধরা হয়েছে। থিমের স্টার্টার কনটেন্ট, টেস্ট ফিক্সচার, শিক্ষামূলক কনটেন্ট এবং ডেমো তৈরির অন্যান্য কৌশলের জন্য ডেটা ইমপোর্ট করা বেশ কার্যকর হতে পারে। আরও বিকল্প জানতে [Playground-এ আপনার ডেমোর জন্য কনটেন্ট সরবরাহ করা](/guides/providing-content-for-your-demo) দেখুন।

এই পদ্ধতিগুলো ভিন্ন ভিন্ন সমস্যার সমাধান করে:

<!--
| Method                                                                        | Best for                                                                             | What it moves                                                                                 |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [`importWxr`](#import-a-wordpress-xml-export-with-importwxr)                  | Portable content shared between WordPress sites without overwriting existing content | Posts, pages, custom post types, terms, authors, comments, and attachment references          |
| [`runPHP`](#generate-content-with-runphp)                                     | Small, deterministic fixtures and content that needs custom logic                    | Anything the PHP code creates through WordPress APIs                                          |
| [`importWordPressFiles`](#restore-a-playground-zip-with-importwordpressfiles) | Restoring a complete Playground demo                                                 | The database and any WordPress files present in the ZIP, such as plugins, themes, and uploads |
-->

| পদ্ধতি                                                                        | যেটির জন্য সবচেয়ে উপযুক্ত                                                          | যা যা স্থানান্তর করে                                                        |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [`importWxr`](#import-a-wordpress-xml-export-with-importwxr)                  | বিদ্যমান কনটেন্ট ওভাররাইট না করে WordPress সাইটগুলোর মধ্যে আদান-প্রদানযোগ্য কনটেন্ট | পোস্ট, পেজ, কাস্টম পোস্ট টাইপ, টার্ম, লেখক, মন্তব্য এবং এটাচমেন্ট রেফারেন্স |
| [`runPHP`](#generate-content-with-runphp)                                     | ছোট ও সুনির্দিষ্ট ফিক্সচার এবং কাস্টম লজিক প্রয়োজন এমন কনটেন্ট                     | WordPress API-এর মাধ্যমে PHP কোড যা কিছুই তৈরি করে                          |
| [`importWordPressFiles`](#restore-a-playground-zip-with-importwordpressfiles) | একটি সম্পূর্ণ Playground ডেমো রিস্টোর করা                                           | ডেটাবেস এবং ZIP ফাইলে থাকা যেকোনো WordPress ফাইল, যেমন প্লাগইন, থিম ও আপলোড |

<!--
If you only need posts and terms, start with WXR. If the content is generated or
depends on setup logic, use `runPHP`. If the database, media, plugins, themes,
and settings must be restored together, use a ZIP snapshot.
-->

আপনার যদি শুধু পোস্ট এবং টার্ম প্রয়োজন হয়, তবে WXR দিয়ে শুরু করুন। কনটেন্ট যদি জেনারেটেড হয় বা সেটআপ লজিকের ওপর নির্ভর করে, তবে `runPHP` ব্যবহার করুন। আর ডেটাবেস, মিডিয়া, প্লাগইন, থিম এবং সেটিংস একসাথে রিস্টোর করতে হলে একটি ZIP স্ন্যাপশট ব্যবহার করুন।

<!--
## Import a WordPress XML export with `importWxr`
-->

## `importWxr` দিয়ে একটি WordPress XML এক্সপোর্ট ইমপোর্ট করুন {#import-a-wordpress-xml-export-with-importwxr}

<!--
WordPress calls its XML export format WordPress eXtended RSS, or WXR. Create one
from **Tools > Export** in an existing WordPress site, then pass it to the
[`importWxr` step](/blueprints/steps).

This example expects `content.xml` next to `blueprint.json` in a
[Blueprint bundle](/blueprints/bundles):
-->

WordPress তার XML এক্সপোর্ট ফরম্যাটকে WordPress eXtended RSS বা WXR বলে। বিদ্যমান কোনো WordPress সাইটের **Tools > Export** থেকে একটি ফাইল তৈরি করুন, তারপর সেটি [`importWxr` স্টেপে](/blueprints/steps) পাস করুন।

এই উদাহরণে একটি [ব্লুপ্রিন্ট বান্ডলের](/blueprints/bundles) ভেতরে `blueprint.json`-এর পাশে `content.xml` ফাইলটি থাকবে বলে ধরে নেওয়া হয়েছে:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWxr",
			"file": {
				"resource": "bundled",
				"path": "/content.xml"
			},
			"fetchAttachments": false,
			"rewriteUrls": true,
			"importComments": false,
			"authorsMode": "default-author",
			"defaultAuthorUsername": "admin"
		}
	]
}
```

<!--
For a hosted file, replace the `bundled` resource with a
[`url` resource](/blueprints/steps/resources#urlreference). Set
`fetchAttachments` to `true` when the importer must download the media files
referenced by the WXR file. Network transfer can dominate the total setup time,
so the benchmark later in this guide disables attachment fetching.

`importWxr` can also map imported authors to local users, create users, and
apply explicit URL replacements. See the
[`importWxr` options](/blueprints/steps) before importing content from
another domain.
-->

হোস্ট করা ফাইলের ক্ষেত্রে `bundled` রিসোর্সটির বদলে একটি [`url` রিসোর্স](/blueprints/steps/resources#urlreference) ব্যবহার করুন। ইমপোর্টারকে যখন WXR ফাইলে উল্লেখিত মিডিয়া ফাইলগুলো ডাউনলোড করতে হবে, তখন `fetchAttachments`-এর মান `true` সেট করুন। নেটওয়ার্ক ট্রান্সফার মোট সেটআপ সময়ের বড় অংশ নিয়ে নিতে পারে, তাই এই গাইডের পরের বেঞ্চমার্কে এটাচমেন্ট ডাউনলোড বন্ধ রাখা হয়েছে।

`importWxr` ইমপোর্ট করা লেখকদের লোকাল ব্যবহারকারীদের সাথে ম্যাপ করতে, নতুন ব্যবহারকারী তৈরি করতে এবং সুনির্দিষ্ট URL প্রতিস্থাপন প্রয়োগ করতেও পারে। অন্য ডোমেইন থেকে কনটেন্ট ইমপোর্ট করার আগে [`importWxr` অপশনগুলো](/blueprints/steps) দেখে নিন।

<!--
### Pros
-->

### সুবিধাসমূহ {#pros}

<!--
- Uses WordPress's standard, portable content exchange format.
- Preserves post types, taxonomies, post meta, authors, comments, and content
  relationships represented in the export.
- Can fetch attachments and rewrite old content URLs for the new site.
- Keeps content separate from the destination's WordPress core, plugins,
  themes, and most site settings.
- Is easy to inspect, version, and edit manually in any text editor because the
  source is XML.
-->

-   WordPress-এর মানসম্মত ও বহনযোগ্য কনটেন্ট আদান-প্রদান ফরম্যাট ব্যবহার করে।
-   এক্সপোর্টে থাকা পোস্ট টাইপ, ট্যাক্সোনমি, পোস্ট মেটা, লেখক, মন্তব্য এবং কনটেন্টের পারস্পরিক সম্পর্ক বজায় রাখে।
-   নতুন সাইটের জন্য এটাচমেন্ট ডাউনলোড করতে এবং পুরোনো কনটেন্ট URL পুনর্লিখন করতে পারে।
-   গন্তব্য সাইটের WordPress কোর, প্লাগইন, থিম এবং বেশিরভাগ সাইট সেটিংস থেকে কনটেন্টকে আলাদা রাখে।
-   সোর্স ফাইলটি XML হওয়ায় যেকোনো টেক্সট এডিটরে এটি সহজেই দেখা, ভার্সন কন্ট্রোল করা এবং ম্যানুয়ালি সম্পাদনা করা যায়।

<!--
### Cons
-->

### অসুবিধাসমূহ {#cons}

<!--
- Does not clone the whole site. Plugins, themes, plugin tables, options, and
  files that are not represented in WXR need separate Blueprint steps.
- Attachment imports require network access and depend on the old media URLs
  remaining available.
- Large XML files use more parsing time and memory than restoring an existing
  SQLite database.
- Re-importing is additive, not a synchronization. The importer creates terms
  it cannot find and never removes existing content; it only skips a post when
  an existing one matches its title, author, and date.
- The Blueprint installs the WordPress Importer dependency automatically, which
  adds setup work before the WXR import starts.
-->

-   পুরো সাইট ক্লোন করে না। প্লাগইন, থিম, প্লাগইন টেবিল, অপশন এবং যেসব ফাইল WXR-এ অন্তর্ভুক্ত থাকে না সেগুলোর জন্য আলাদা ব্লুপ্রিন্ট স্টেপ প্রয়োজন হয়।
-   এটাচমেন্ট ইমপোর্টের জন্য নেটওয়ার্ক অ্যাক্সেস প্রয়োজন হয় এবং পুরোনো মিডিয়া URL-গুলো সচল থাকার ওপর নির্ভর করতে হয়।
-   বিদ্যমান কোনো SQLite ডেটাবেস রিস্টোর করার তুলনায় বড় XML ফাইল পার্স করতে বেশি সময় ও মেমরি লাগে।
-   পুনরায় ইমপোর্ট করলে নতুন ডেটা যোগ হয়, সিঙ্ক্রোনাইজ হয় না। ইমপোর্টার খুঁজে না পাওয়া টার্মগুলো নতুন করে তৈরি করে এবং বিদ্যমান কোনো কনটেন্ট মুছে ফেলে না; শুধু কোনো পোস্টের শিরোনাম, লেখক এবং তারিখ বিদ্যমান পোস্টের সাথে মিলে গেলে সেটি এড়িয়ে যায়।
-   ব্লুপ্রিন্ট স্বয়ংক্রিয়ভাবে WordPress Importer ডিপেন্ডেন্সি ইনস্টল করে, যা WXR ইমপোর্ট শুরু হওয়ার আগে অতিরিক্ত সেটআপ ধাপ যোগ করে।

<!--
## Generate content with `runPHP`
-->

## `runPHP` দিয়ে কনটেন্ট তৈরি করুন {#generate-content-with-runphp}

<!--
The [`runPHP` step](/blueprints/steps) can call WordPress APIs directly.
Always load `/wordpress/wp-load.php` before calling functions such as
`wp_insert_post()`.

The following example creates the 100 posts used by the benchmark:
-->

[`runPHP` স্টেপ](/blueprints/steps) সরাসরি WordPress API কল করতে পারে। `wp_insert_post()`-এর মতো ফাংশন কল করার আগে সর্বদা `/wordpress/wp-load.php` লোড করে নিন।

নিচের উদাহরণটি বেঞ্চমার্কে ব্যবহৃত ১০০টি পোস্ট তৈরি করে:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire_once '/wordpress/wp-load.php';\n\nfor ( $index = 1; $index <= 100; $index++ ) {\n\t$result = wp_insert_post(\n\t\tarray(\n\t\t\t'post_title'   => 'Benchmark post ' . $index,\n\t\t\t'post_content' => '<!-- wp:paragraph --><p>Blueprint import benchmark content.</p><!-- /wp:paragraph -->',\n\t\t\t'post_status'  => 'publish',\n\t\t\t'post_type'    => 'post',\n\t\t),\n\t\ttrue\n\t);\n\tif ( is_wp_error( $result ) ) {\n\t\tthrow new RuntimeException( $result->get_error_message() );\n\t}\n}"
		}
	]
}
```

<!--
For larger programs, keep the code in a small plugin or split the setup across
focused steps instead of maintaining a very long JSON string. Use WordPress
APIs rather than writing directly to database tables so hooks, caches, and data
validation still run. Keep in mind that the code is not limited to content:
`runPHP` can do anything PHP can, including overwriting options or modifying
the database directly.
-->

বড় প্রোগ্রামের ক্ষেত্রে খুব দীর্ঘ একটি JSON স্ট্রিং রক্ষণাবেক্ষণ করার বদলে কোডটি একটি ছোট প্লাগইনে রাখুন অথবা সেটআপটিকে সুনির্দিষ্ট কয়েকটি স্টেপে ভাগ করে নিন। সরাসরি ডেটাবেস টেবিলে লেখার পরিবর্তে WordPress API ব্যবহার করুন, যাতে হুক, ক্যাশ এবং ডেটা ভ্যালিডেশন সঠিকভাবে কাজ করে। মনে রাখবেন যে এই কোড শুধু কনটেন্ট তৈরির মধ্যেই সীমাবদ্ধ নয়: PHP যা কিছু করতে পারে `runPHP`-ও তা করতে পারে, যার মধ্যে অপশন ওভাররাইট করা বা সরাসরি ডেটাবেস পরিবর্তন করাও অন্তর্ভুক্ত।

<!--
### Pros
-->

### সুবিধাসমূহ {#pros-1}

<!--
- Provides complete control over the generated data and its relationships.
- Requires no content file and no network access.
- Can configure options, post meta, users, taxonomies, and plugin-specific data
  in the same operation.
- Works well for small test fixtures whose source of truth should remain code.
- Can be made idempotent by looking up existing records before creating them.
-->

-   তৈরি হওয়া ডেটা এবং সেগুলোর পারস্পরিক সম্পর্কের ওপর পূর্ণ নিয়ন্ত্রণ দেয়।
-   কোনো কনটেন্ট ফাইল বা নেটওয়ার্ক অ্যাক্সেসের প্রয়োজন হয় না।
-   একই অপারেশনে অপশন, পোস্ট মেটা, ব্যবহারকারী, ট্যাক্সোনমি এবং প্লাগইন-নির্দিষ্ট ডেটা কনফিগার করতে পারে।
-   ছোট টেস্ট ফিক্সচারের জন্য দারুণ কাজ করে যেখানে কোডই মূল উৎস হিসেবে থাকা দরকার।
-   নতুন রেকর্ড তৈরির আগে বিদ্যমান রেকর্ড খুঁজে নেওয়ার মাধ্যমে এটিকে আইডেমপোটেন্ট (idempotent) করা যায়।

<!--
### Cons
-->

### অসুবিধাসমূহ {#cons-1}

<!--
- A Blueprint is trusted input. Only run PHP from a source you trust.
- The script must handle errors, reruns, dependencies, and partial failures.
- Code can become coupled to a plugin's APIs or database model.
- Creating many records one at a time still runs WordPress hooks and database
  writes for every record, so performance degrades as the dataset grows.
- Custom PHP is more verbose than exporting existing editorial content.
-->

-   ব্লুপ্রিন্ট একটি বিশ্বস্ত ইনপুট হিসেবে গণ্য হয়। শুধুমাত্র আপনার বিশ্বস্ত উৎস থেকেই PHP চালান।
-   স্ক্রিপ্টকেই এরর, পুনরায় চালানো, ডিপেন্ডেন্সি এবং আংশিক ব্যর্থতা সামলাতে হয়।
-   কোড নির্দিষ্ট কোনো প্লাগইনের API বা ডেটাবেস মডেলের ওপর নির্ভরশীল হয়ে পড়তে পারে।
-   একটি একটি করে অনেক রেকর্ড তৈরি করলে প্রতিটি রেকর্ডের জন্য WordPress হুক এবং ডেটাবেস রাইট চলে, ফলে ডেটাসেট বড় হওয়ার সাথে সাথে পারফরম্যান্স কমে যায়।
-   বিদ্যমান এডিটোরিয়াল কনটেন্ট এক্সপোর্ট করার তুলনায় কাস্টম PHP লেখা বেশি দীর্ঘ ও বিস্তারিত হয়।

<!--
## Restore a Playground ZIP with `importWordPressFiles`
-->

## `importWordPressFiles` দিয়ে একটি Playground ZIP রিস্টোর করুন {#restore-a-playground-zip-with-importwordpressfiles}

<!--
The [`importWordPressFiles` step](/blueprints/steps) is a
site restore, not a content-only import. It unpacks top-level WordPress files
from a ZIP and replaces the corresponding paths in the new instance. A ZIP
created with Playground's **Download as zip** option includes `wp-content`, its
SQLite database, uploads, and a manifest used to adjust Playground scope URLs.

Place the downloaded file next to `blueprint.json` and reference it as a bundled
resource:
-->

[`importWordPressFiles` স্টেপটি](/blueprints/steps) শুধুমাত্র কনটেন্ট ইমপোর্ট নয়, বরং একটি সম্পূর্ণ সাইট রিস্টোর প্রক্রিয়া। এটি একটি ZIP ফাইল থেকে শীর্ষ-স্তরের WordPress ফাইলগুলো আনপ্যাক করে এবং নতুন ইনস্ট্যান্সে সংশ্লিষ্ট পাথগুলো প্রতিস্থাপন করে। Playground-এর **Download as zip** অপশন দিয়ে তৈরি করা ZIP ফাইলে `wp-content`, এর SQLite ডেটাবেস, আপলোড এবং Playground স্কোপ URL সমন্বয় করার জন্য ব্যবহৃত একটি ম্যানিফেস্ট অন্তর্ভুক্ত থাকে।

ডাউনলোড করা ফাইলটি `blueprint.json`-এর পাশে রাখুন এবং বান্ডল করা রিসোর্স হিসেবে উল্লেখ করুন:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWordPressFiles",
			"wordPressFilesZip": {
				"resource": "bundled",
				"path": "/site.zip"
			}
		}
	]
}
```

<!--
The ZIP may contain `wp-content` only, a complete WordPress directory, or a
WordPress directory nested inside a wrapper folder. Use `pathInZip` when the
archive contains several sites or when automatic root detection is not enough.

Keep the source and destination WordPress, PHP, theme, and plugin versions
compatible. The step upgrades the imported database and adjusts Playground
scope URLs, but it is not a general migration tool for arbitrary production
server configurations.
-->

ZIP ফাইলটিতে শুধুমাত্র `wp-content`, একটি সম্পূর্ণ WordPress ডিরেক্টরি অথবা কোনো র‍্যাপার ফোল্ডারের ভেতরে থাকা WordPress ডিরেক্টরি থাকতে পারে। আর্কাইভে একাধিক সাইট থাকলে বা স্বয়ংক্রিয় রুট শনাক্তকরণ যথেষ্ট না হলে `pathInZip` ব্যবহার করুন।

সোর্স এবং গন্তব্যের WordPress, PHP, থিম ও প্লাগইন ভার্সনগুলো পরস্পর সামঞ্জস্যপূর্ণ রাখুন। এই স্টেপটি ইমপোর্ট করা ডেটাবেস আপগ্রেড করে এবং Playground স্কোপ URL সমন্বয় করে, তবে যেকোনো প্রোডাকশন সার্ভার কনফিগারেশনের জন্য এটি কোনো সাধারণ মাইগ্রেশন টুল নয়।

<!--
### Pros
-->

### সুবিধাসমূহ {#pros-2}

<!--
- Restores the database, uploads, plugins, themes, and settings together.
- Preserves plugin-specific tables and options that WXR cannot represent.
- Avoids recreating every post through WordPress APIs, which can be efficient
  for a prepared, repeatable demo.
- Works offline when the snapshot is bundled with the Blueprint.
- Produces the closest copy of the source Playground instance.
-->

-   ডেটাবেস, আপলোড, প্লাগইন, থিম এবং সেটিংস একসাথে রিস্টোর করে।
-   প্লাগইন-নির্দিষ্ট টেবিল এবং অপশনগুলো অক্ষুণ্ণ রাখে, যা WXR ধারণ করতে পারে না।
-   WordPress API দিয়ে প্রতিটি পোস্ট নতুন করে তৈরির প্রয়োজন এড়ায়, যা আগে থেকে প্রস্তুত করা পুনরাবৃত্তিযোগ্য ডেমোর জন্য বেশ সাশ্রয়ী।
-   স্ন্যাপশটটি ব্লুপ্রিন্টের সাথে বান্ডল করা থাকলে অফলাইনেও কাজ করে।
-   মূল Playground ইনস্ট্যান্সের সবচেয়ে হুবহু অনুলিপি তৈরি করে।

<!--
### Cons
-->

### অসুবিধাসমূহ {#cons-2}

<!--
- Replaces any top-level paths present in the ZIP, so it can overwrite existing
  site state rather than merge content into it.
- Is larger, opaque, and harder to review or resolve in version-control merges.
- Couples the snapshot to its WordPress, PHP, theme, plugin, and database
  versions more tightly than WXR.
- Is unsuitable for importing selected posts into an existing site.
- Must only be restored from a trusted source; it can contain executable PHP
  and an entire database.
-->

-   ZIP ফাইলে থাকা যেকোনো শীর্ষ-স্তরের পাথ প্রতিস্থাপন করে, ফলে এটি বিদ্যমান সাইটের সাথে কনটেন্ট মার্জ করার বদলে আগের স্টেট ওভাররাইট করতে পারে।
-   আকারে বড় ও অস্বচ্ছ হওয়ায় ভার্সন-কন্ট্রোল মার্জে রিভিউ বা কনফ্লিক্ট সমাধান করা কঠিন।
-   WXR-এর তুলনায় স্ন্যাপশটটিকে নির্দিষ্ট WordPress, PHP, থিম, প্লাগইন এবং ডেটাবেস ভার্সনের সাথে বেশি দৃঢ়ভাবে আবদ্ধ করে ফেলে।
-   বিদ্যমান কোনো সাইটে বাছাইকৃত কিছু পোস্ট ইমপোর্ট করার জন্য অনুপযুক্ত।
-   শুধুমাত্র বিশ্বস্ত উৎস থেকেই রিস্টোর করা উচিত; এতে এক্সিকিউটেবল PHP কোড এবং সম্পূর্ণ একটি ডেটাবেস থাকতে পারে।

<!--
### Test results for the different methods
-->

### বিভিন্ন পদ্ধতির পরীক্ষার ফলাফল {#test-results-for-the-different-methods}

<!--
The following test results were measured on July 13, 2026, on an Apple M4 Pro with
24 GB of memory. It used Node.js 22.16, WordPress 7.0, PHP 8.3, 100 posts,
and five fresh-site rounds per method:
-->

নিচের পরীক্ষার ফলাফলগুলো ১৩ জুলাই, ২০২৬ তারিখে ২৪ জিবি মেমরিসহ একটি Apple M4 Pro মেশিনে পরিমাপ করা হয়েছে। এতে Node.js 22.16, WordPress 7.0, PHP 8.3, ১০০টি পোস্ট এবং প্রতিটি পদ্ধতির জন্য পাঁচটি করে নতুন সাইট রাউন্ড ব্যবহার করা হয়েছে:

<!--
| Method                       |     Input size | Median | Minimum | Maximum | Relative to fastest |
| ---------------------------- | -------------: | -----: | ------: | ------: | ------------------: |
| XML / `importWxr`            |      106.0 KiB | 2.21 s |  2.16 s |  2.25 s |               6.90x |
| PHP / `runPHP`               | Generated code | 2.78 s |  2.76 s |  2.80 s |               8.68x |
| ZIP / `importWordPressFiles` |       50.5 KiB | 320 ms |  318 ms |  322 ms |               1.00x |
-->

| পদ্ধতি                       |  ইনপুটের আকার | মিডিয়ান | সর্বনিম্ন | সর্বোচ্চ | দ্রুততমের তুলনায় |
| ---------------------------- | ------------: | -------: | --------: | -------: | ----------------: |
| XML / `importWxr`            |     106.0 KiB |   2.21 s |    2.16 s |   2.25 s |             6.90x |
| PHP / `runPHP`               | জেনারেটেড কোড |   2.78 s |    2.76 s |   2.80 s |             8.68x |
| ZIP / `importWordPressFiles` |      50.5 KiB |   320 ms |    318 ms |   322 ms |             1.00x |

<!--
Treat these values as a reference from one machine, not a universal ranking.
The dataset shape matters: attachments favor a self-contained ZIP, complex
WordPress hooks can slow `runPHP`, and WXR's portability may be more important
than raw speed.
-->

এই মানগুলোকে সর্বজনীন র‍্যাঙ্কিং হিসেবে না দেখে একটি নির্দিষ্ট মেশিনের রেফারেন্স হিসেবে বিবেচনা করুন। ডেটাসেটের ধরন এখানে গুরুত্বপূর্ণ: এটাচমেন্ট থাকলে স্বয়ংসম্পূর্ণ ZIP বেশি সুবিধাজনক, জটিল WordPress হুক `runPHP`-কে ধীর করে দিতে পারে এবং অনেক ক্ষেত্রে নিছক গতির চেয়ে WXR-এর বহনযোগ্যতা বেশি গুরুত্বপূর্ণ হতে পারে।

<!--
## Other content sources
-->

## কনটেন্টের অন্যান্য উৎস {#other-content-sources}

<!--
Blueprints also support [`importThemeStarterContent`](/blueprints/steps)
for a theme's registered starter content and the
[`wp-cli` step](/blueprints/steps) for commands such as
`wp post generate`. They are useful when the theme or WP-CLI command is already
the canonical source of the demo data, but they are outside this content import
benchmark.
-->

থিমের নিবন্ধিত স্টার্টার কনটেন্টের জন্য ব্লুপ্রিন্ট [`importThemeStarterContent`](/blueprints/steps) এবং `wp post generate`-এর মতো কমান্ডের জন্য [`wp-cli` স্টেপও](/blueprints/steps) সমর্থন করে। থিম বা WP-CLI কমান্ড যখন আগে থেকেই ডেমো ডেটার মূল উৎস হিসেবে ব্যবহৃত হয় তখন এগুলো কার্যকর, তবে এগুলো এই কনটেন্ট ইমপোর্ট বেঞ্চমার্কের আওতার বাইরে।

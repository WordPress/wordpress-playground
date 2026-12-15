---
title: সমস্যা সমাধান এবং ডিবাগ করা
slug: /blueprints/troubleshoot-and-debug
description: সাধারণ ব্লুপ্রিন্ট ত্রুটি—যেমন ফেচ ব্যর্থতা, ভ্যালিডেশন ত্রুটি, PHP ব্যর্থতা এবং প্লাগইন সক্রিয়করণ সমস্যার জন্য একটি অনুসন্ধানযোগ্য নির্দেশিকা।
---

<!--
# Troubleshoot and debug Blueprints
-->

# ব্লুপ্রিন্টের সমস্যা সমাধান এবং ডিবাগ করা {#troubleshoot-and-debug-blueprints}

<!--
Blueprint errors usually point to one of three places:

- The Blueprint JSON is invalid.
- Playground could not fetch the Blueprint or one of its resources.
- A Blueprint step ran, but WordPress, PHP, WP-CLI, or a plugin failed.
-->

ব্লুপ্রিন্টের ত্রুটি সাধারণত তিনটি কারণের যেকোনো একটি নির্দেশ করে:

- ব্লুপ্রিন্ট JSON অবৈধ।
- Playground ব্লুপ্রিন্ট বা এর কোনো রিসোর্স ফেচ করতে পারেনি।
- একটি ব্লুপ্রিন্ট স্টেপ চলেছে, কিন্তু WordPress, PHP, WP-CLI, অথবা কোনো প্লাগইন ব্যর্থ হয়েছে।

<!--
Start with the exact error name shown by Playground, then use the matching
section below.
-->

Playground-এ প্রদর্শিত ঠিক সেই ত্রুটির নাম দিয়ে শুরু করুন, এরপর নিচের সংশ্লিষ্ট অংশটি দেখুন।

<!--
## Quick checklist
-->

## দ্রুত চেকলিস্ট {#quick-checklist}

<!--
- Paste the Blueprint into the [Blueprints editor](https://playground.wordpress.net/builder/builder.html) to validate the JSON schema.
- If the Blueprint is loaded from a URL, open that URL directly in a private browser window and confirm it downloads valid JSON or a Blueprint ZIP bundle.
- If a step fails, note the step number in `BlueprintStepExecutionError`. It is the position in the compiled list of steps, after Blueprint shorthands have been expanded and any steps Playground adds itself have been inserted.
- Open browser developer tools and check the Console and Network tabs for download, CORS, PHP, or plugin activation details.
- For plugin/theme activation failures, check the Playground **Logs** panel or the browser console for PHP warnings and fatal errors.
-->

- JSON স্কিমা যাচাই করতে [Blueprints editor](https://playground.wordpress.net/builder/builder.html)-এ ব্লুপ্রিন্টটি পেস্ট করুন।
- যদি ব্লুপ্রিন্টটি কোনো URL থেকে লোড হয়, তবে একটি প্রাইভেট ব্রাউজার উইন্ডোতে সরাসরি সেই URL খুলুন এবং নিশ্চিত করুন যে এটি বৈধ JSON বা একটি ব্লুপ্রিন্ট ZIP বান্ডেল ডাউনলোড করছে।
- কোনো স্টেপ ব্যর্থ হলে `BlueprintStepExecutionError`-এ থাকা স্টেপ নম্বরটি নোট করুন। ব্লুপ্রিন্ট শর্টহ্যান্ডগুলো সম্প্রসারিত হওয়ার এবং Playground নিজে যেসব স্টেপ যোগ করে সেগুলো সন্নিবেশিত হওয়ার পর কম্পাইল করা স্টেপের তালিকায় এটিই সেই স্টেপের অবস্থান।
- ডাউনলোড, CORS, PHP, বা প্লাগইন সক্রিয়করণের বিস্তারিত তথ্যের জন্য ব্রাউজার ডেভেলপার টুলস খুলে Console এবং Network ট্যাব পরীক্ষা করুন।
- প্লাগইন বা থিম সক্রিয়করণে ব্যর্থতার ক্ষেত্রে PHP সতর্কতা এবং ফ্যাটাল ত্রুটির জন্য Playground-এর **Logs** প্যানেল বা ব্রাউজার কনসোল দেখুন।

<!--
## InvalidBlueprintError
-->

## InvalidBlueprintError {#invalidblueprinterror}

<!--
`InvalidBlueprintError` means the Blueprint does not match the
[Blueprint data format](/blueprints/data-format). The error output usually
contains paths such as `/steps/2/pluginData` or `/preferredVersions`.
-->

`InvalidBlueprintError` মানে হলো ব্লুপ্রিন্টটি [Blueprint data format](/blueprints/data-format)-এর সাথে মিলছে না। ত্রুটির আউটপুটে সাধারণত `/steps/2/pluginData` বা `/preferredVersions`-এর মতো পাথ থাকে।

<!--
### Unexpected property `activate`
-->

### অপ্রত্যাশিত প্রোপার্টি `activate` {#unexpected-property-activate}

<!--
`activate` belongs inside `options`, not directly on the step or inside
`pluginData`.
-->

`activate` প্রোপার্টি `options`-এর ভেতরে থাকে; সরাসরি স্টেপের ওপর বা `pluginData`-এর ভেতরে নয়।

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "woocommerce"
	},
	"options": {
		"activate": true
	}
}
```

<!--
### Unexpected property `plugins` in `preferredVersions`
-->

### `preferredVersions`-এ অপ্রত্যাশিত প্রোপার্টি `plugins` {#unexpected-property-plugins-in-preferredversions}

<!--
`preferredVersions` only accepts `php` and `wp`. Install plugins with the
top-level `plugins` shorthand or with an explicit `installPlugin` step.
-->

`preferredVersions` কেবল `php` এবং `wp` গ্রহণ করে। টপ-লেভেল `plugins` শর্টহ্যান্ড অথবা স্পষ্ট `installPlugin` স্টেপের মাধ্যমে প্লাগইন ইনস্টল করুন।

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["sqlite-database-integration"]
}
```

<!--
### Missing `slug`, `url`, `path`, or `files`
-->

### `slug`, `url`, `path`, বা `files` অনুপস্থিত {#missing-slug-url-path-or-files}

<!--
The resource object is incomplete or uses the wrong shape. Common fixes:

- WordPress.org plugin: `{ "resource": "wordpress.org/plugins", "slug": "akismet" }`
- ZIP URL: `{ "resource": "url", "url": "https://example.com/plugin.zip" }`
- Git directory: `{ "resource": "git:directory", "url": "https://github.com/org/repo", "ref": "trunk", "refType": "branch" }`

See [Resources References](/blueprints/steps/resources) for all supported
resource shapes.
-->

রিসোর্স অবজেক্টটি অসম্পূর্ণ অথবা ভুল গঠন ব্যবহার করছে। সাধারণ সমাধানসমূহ:

- WordPress.org প্লাগইন: `{ "resource": "wordpress.org/plugins", "slug": "akismet" }`
- ZIP URL: `{ "resource": "url", "url": "https://example.com/plugin.zip" }`
- Git ডিরেক্টরি: `{ "resource": "git:directory", "url": "https://github.com/org/repo", "ref": "trunk", "refType": "branch" }`

সমর্থিত সব রিসোর্স গঠনের জন্য [Resources References](/blueprints/steps/resources) দেখুন।

<!--
### Mixed plugin install properties
-->

### মিশ্র প্লাগইন ইনস্টল প্রোপার্টি {#mixed-plugin-install-properties}

<!--
Use `pluginData` for `installPlugin`. Do not provide both `pluginData` and
older examples or custom objects such as `pluginZipFile`.

The WordPress.org plugin resource also needs a separate `slug`:
-->

`installPlugin`-এর জন্য `pluginData` ব্যবহার করুন। `pluginData` এবং পুরোনো উদাহরণ বা `pluginZipFile`-এর মতো কাস্টম অবজেক্ট একসাথে দেবেন না।

WordPress.org প্লাগইন রিসোর্সের জন্য একটি আলাদা `slug`-ও প্রয়োজন:

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "woocommerce"
	}
}
```

<!--
Do not write `"resource": "wordpress.org/plugins/woocommerce"`.
-->

`"resource": "wordpress.org/plugins/woocommerce"` লিখবেন না।

<!--
## BlueprintFetchError
-->

## BlueprintFetchError {#blueprintfetcherror}

<!--
`BlueprintFetchError` means Playground could not load the file passed to
`?blueprint-url=`.

Check that the URL:

- Is public and does not require cookies, login, a temporary session, or a VPN.
- Returns HTTP 200 when opened directly.
- Serves valid JSON or a ZIP bundle with `blueprint.json` inside it.
- Sends `Access-Control-Allow-Origin: *` or another header that allows
  `https://playground.wordpress.net`.
- Uses a raw file URL, not a repository HTML page.

For GitHub, use `raw.githubusercontent.com` URLs instead of `github.com/.../blob/...`.
For GitLab, use the raw file URL instead of a `/-/blob/` page.
-->

`BlueprintFetchError` মানে হলো `?blueprint-url=`-এ দেওয়া ফাইলটি Playground লোড করতে পারেনি।

নিশ্চিত করুন যে URL-টি:

- সর্বজনীন এবং কুকি, লগইন, অস্থায়ী সেশন বা VPN-এর প্রয়োজন হয় না।
- সরাসরি খুললে HTTP 200 রিটার্ন করে।
- বৈধ JSON বা ভেতরে `blueprint.json` থাকা একটি ZIP বান্ডেল পরিবেশন করে।
- `Access-Control-Allow-Origin: *` অথবা `https://playground.wordpress.net`-কে অনুমোদন করে এমন অন্য কোনো হেডার পাঠায়।
- রিপোজিটরির HTML পৃষ্ঠার পরিবর্তে একটি র (raw) ফাইল URL ব্যবহার করে।

GitHub-এর জন্য `github.com/.../blob/...`-এর পরিবর্তে `raw.githubusercontent.com` URL ব্যবহার করুন।
GitLab-এর জন্য `/-/blob/` পৃষ্ঠার পরিবর্তে র (raw) ফাইল URL ব্যবহার করুন।

```text
# Good
https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/welcome/blueprint.json

# Not a raw JSON response
https://github.com/WordPress/blueprints/blob/trunk/blueprints/welcome/blueprint.json
```

<!--
Temporary tunnel URLs, local development URLs, and draft release assets often
fail because the browser cannot reach them or because they do not allow
cross-origin requests. Move the Blueprint to a public host with CORS enabled.
-->

অস্থায়ী টানেল URL, স্থানীয় ডেভেলপমেন্ট URL এবং খসড়া রিলিজ অ্যাসেটগুলো প্রায়ই ব্যর্থ হয় কারণ ব্রাউজার সেগুলোতে পৌঁছাতে পারে না বা সেগুলো ক্রস-অরিজিন রিকোয়েস্ট অনুমোদন করে না। CORS সক্রিয় থাকা একটি সর্বজনীন হোস্টে ব্লুপ্রিন্টটি সরিয়ে নিন।

<!--
### Blueprint file is neither a valid JSON nor a ZIP file
-->

### Blueprint file is neither a valid JSON nor a ZIP file {#blueprint-file-is-neither-a-valid-json-nor-a-zip-file}

<!--
This means Playground received a response, but the response was not a Blueprint.
The URL may have returned an HTML page, 404 page, repository file viewer, proxy
warning, login page, or corrupted ZIP.

Open the URL directly and check that:

- JSON URLs return valid Blueprint JSON.
- ZIP bundle URLs download a real ZIP archive.
- Blueprint bundles contain `blueprint.json` at the root of the ZIP.
- The response is not a small HTML or text error page.
-->

এর মানে হলো Playground একটি রেসপন্স পেয়েছে, কিন্তু সেই রেসপন্সটি কোনো ব্লুপ্রিন্ট ছিল না। URL-টি হয়তো একটি HTML পৃষ্ঠা, 404 পৃষ্ঠা, রিপোজিটরি ফাইল ভিউয়ার, প্রক্সি সতর্কতা, লগইন পৃষ্ঠা অথবা ক্ষতিগ্রস্ত ZIP রিটার্ন করেছে।

URL-টি সরাসরি খুলুন এবং পরীক্ষা করুন যে:

- JSON URL-গুলো বৈধ ব্লুপ্রিন্ট JSON রিটার্ন করে।
- ZIP বান্ডেল URL-গুলো একটি প্রকৃত ZIP আর্কাইভ ডাউনলোড করে।
- ব্লুপ্রিন্ট বান্ডেলগুলোর ZIP-এর রুটে `blueprint.json` রয়েছে।
- রেসপন্সটি কোনো ছোট HTML বা টেক্সট ত্রুটির পৃষ্ঠা নয়।

<!--
### URIError: URI malformed
-->

### URIError: URI malformed {#urierror-uri-malformed}

<!--
`URIError: URI malformed` usually points to a broken encoded Blueprint fragment
in the URL, not to a failed Blueprint step. Check for invalid `%` escapes,
double-encoded fragments, or raw JSON pasted after `#`. Rebuild the link from
the original Blueprint and encode it once, or use Base64. See
[Encoded Blueprint fragments](/blueprints/using-blueprints).
-->

`URIError: URI malformed` সাধারণত কোনো ব্যর্থ ব্লুপ্রিন্ট স্টেপের পরিবর্তে URL-এ থাকা ভাঙা এনকোডেড ব্লুপ্রিন্ট ফ্র্যাগমেন্টকে নির্দেশ করে। অবৈধ `%` এস্কেপ, ডাবল-এনকোডেড ফ্র্যাগমেন্ট বা `#`-এর পরে সরাসরি পেস্ট করা র JSON আছে কিনা পরীক্ষা করুন। মূল ব্লুপ্রিন্ট থেকে লিংকটি পুনরায় তৈরি করে একবার এনকোড করুন, অথবা Base64 ব্যবহার করুন। [Encoded Blueprint fragments](/blueprints/using-blueprints) দেখুন।

<!--
## ResourceDownloadError
-->

## ResourceDownloadError {#resourcedownloaderror}

<!--
`ResourceDownloadError` means the Blueprint loaded, but a step could not download
a resource such as a plugin ZIP, theme ZIP, WXR file, or imported site archive.

Confirm the resource URL:

- Downloads the actual file, not an HTML page, redirect warning, or expired artifact.
- Is public and does not require authentication.
- Allows cross-origin requests.
- Is the direct file URL. Some release pages and CI artifact pages are human pages, not direct downloads.
- Still exists. Temporary links and CI artifacts can expire.

For source code in a Git repository, prefer a
[`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference).
Use a `url` resource for built ZIP artifacts that are already publicly
downloadable.
-->

`ResourceDownloadError` মানে হলো ব্লুপ্রিন্টটি লোড হয়েছে, কিন্তু কোনো একটি স্টেপ প্লাগইন ZIP, থিম ZIP, WXR ফাইল বা ইমপোর্ট করা সাইট আর্কাইভের মতো কোনো রিসোর্স ডাউনলোড করতে পারেনি।

নিশ্চিত করুন যে রিসোর্স URL-টি:

- HTML পৃষ্ঠা, রিডাইরেক্ট সতর্কতা বা মেয়াদোত্তীর্ণ আর্টিফ্যাক্টের পরিবর্তে প্রকৃত ফাইলটি ডাউনলোড করে।
- সর্বজনীন এবং এর জন্য প্রমাণীকরণের প্রয়োজন হয় না।
- ক্রস-অরিজিন রিকোয়েস্ট অনুমোদন করে।
- সরাসরি ফাইল URL। কিছু রিলিজ পৃষ্ঠা এবং CI আর্টিফ্যাক্ট পৃষ্ঠা মানুষের দেখার জন্য, সরাসরি ডাউনলোডের জন্য নয়।
- এখনো বিদ্যমান। অস্থায়ী লিংক এবং CI আর্টিফ্যাক্টের মেয়াদ শেষ হয়ে যেতে পারে।

কোনো Git রিপোজিটরির সোর্স কোডের জন্য [`git:directory` রিসোর্স](/blueprints/steps/resources#gitdirectoryreference) ব্যবহার করা উত্তম। ইতিমধ্যে সর্বজনীনভাবে ডাউনলোডযোগ্য বিল্ট ZIP আর্টিফ্যাক্টের জন্য `url` রিসোর্স ব্যবহার করুন।

<!--
## BlueprintStepExecutionError
-->

## BlueprintStepExecutionError {#blueprintstepexecutionerror}

<!--
`BlueprintStepExecutionError` means a specific step failed after the Blueprint
started running. The message includes a step number:
-->

`BlueprintStepExecutionError` মানে হলো ব্লুপ্রিন্ট চালু হওয়ার পর একটি নির্দিষ্ট স্টেপ ব্যর্থ হয়েছে। বার্তায় একটি স্টেপ নম্বর থাকে:

```text
BlueprintStepExecutionError: Error when executing the blueprint step #4
```

<!--
Use that number to inspect the matching step. If your Blueprint uses shorthands
such as `plugins`, `login`, `siteOptions`, or `constants`, Playground expands
them into steps before running the Blueprint. Use explicit `steps` when the
order matters.

The step number is the position in the compiled list of steps, which can include
steps that Playground adds itself. For example, if the only declared step is
`wp-cli`, Playground first inserts a `writeFile` step that installs WP-CLI, so a
failure in the command is reported as step 2. This can happen even in a
Blueprint without shorthands.

URL query parameters such as `?plugin=...`, `?theme=...`, `?php=...`,
`?wp=...`, and `?networking=yes` also create an implicit Blueprint. Errors from
those URLs are still Blueprint execution errors, and the generated steps affect
the reported step number.
-->

সংশ্লিষ্ট স্টেপটি পরীক্ষা করতে ওই নম্বরটি ব্যবহার করুন। আপনার ব্লুপ্রিন্টে যদি `plugins`, `login`, `siteOptions`, বা `constants`-এর মতো শর্টহ্যান্ড থাকে, তবে Playground ব্লুপ্রিন্ট চালানোর আগে সেগুলোকে স্টেপে সম্প্রসারিত করে। ক্রম গুরুত্বপূর্ণ হলে স্পষ্ট `steps` ব্যবহার করুন।

স্টেপ নম্বরটি হলো কম্পাইল করা স্টেপের তালিকায় অবস্থান, যেখানে Playground নিজে থেকে যোগ করা স্টেপও থাকতে পারে। উদাহরণস্বরূপ, যদি কেবল একটি `wp-cli` স্টেপ ঘোষণা করা থাকে, তবে Playground প্রথমে WP-CLI ইনস্টল করার জন্য একটি `writeFile` স্টেপ যুক্ত করে; ফলে কমান্ডে কোনো ব্যর্থতা ঘটলে তা স্টেপ 2 হিসেবে দেখায়। শর্টহ্যান্ড ছাড়া ব্লুপ্রিন্টেও এটি ঘটতে পারে।

`?plugin=...`, `?theme=...`, `?php=...`, `?wp=...`, এবং `?networking=yes`-এর মতো URL কুয়েরি প্যারামিটারগুলোও একটি পরোক্ষ ব্লুপ্রিন্ট তৈরি করে। ওই URL-গুলোর ত্রুটিও ব্লুপ্রিন্ট চালনার ত্রুটি হিসেবে গণ্য হয়, এবং তৈরি হওয়া স্টেপগুলো প্রদর্শিত স্টেপ নম্বরে প্রভাব ফেলে।

<!--
## PHP.run() failed with exit code 255
-->

## PHP.run() failed with exit code 255 {#phprun-failed-with-exit-code-255}

<!--
Exit code `255` usually means PHP hit a fatal error. Look for the first
`Fatal error`, `Uncaught`, or `TypeError` line in the output. The large HTML
error page around it is usually WordPress's generic critical error screen.

To make the output more useful while debugging, enable WordPress debug constants
near the beginning of the Blueprint:
-->

এক্সিট কোড `255` সাধারণত বোঝায় যে PHP একটি ফ্যাটাল ত্রুটির সম্মুখীন হয়েছে। আউটপুটে প্রথম `Fatal error`, `Uncaught`, অথবা `TypeError` লাইনটি খুঁজুন। এর চারপাশের বড় HTML ত্রুটি পৃষ্ঠাটি সাধারণত WordPress-এর সাধারণ ক্রিটিক্যাল ত্রুটি স্ক্রিন।

ডিবাগ করার সময় আউটপুটটিকে আরও কার্যকর করতে ব্লুপ্রিন্টের শুরুর দিকে WordPress ডিবাগ কনস্ট্যান্টগুলো সক্রিয় করুন:

```json
{
	"step": "defineWpConfigConsts",
	"consts": {
		"WP_DEBUG": true,
		"WP_DEBUG_LOG": true,
		"WP_DEBUG_DISPLAY": true,
		"WP_DISABLE_FATAL_ERROR_HANDLER": true
	}
}
```

<!--
Then rerun the Blueprint and check the Playground **Logs** panel or browser
console.
-->

এরপর ব্লুপ্রিন্টটি পুনরায় চালান এবং Playground **Logs** প্যানেল বা ব্রাউজার কনসোল পরীক্ষা করুন।

<!--
## PHP.run() failed with exit code 1
-->

## PHP.run() failed with exit code 1 {#phprun-failed-with-exit-code-1}

<!--
Exit code `1` often appears when WP-CLI or WordPress returns an application
error. Read the `Stderr` section first. It usually names the unsupported
argument, missing resource, or command-specific failure.

Some WP-CLI commands behave differently in Playground because WordPress runs in
WebAssembly with SQLite. Keep commands small and test them individually before
adding a long chain to a Blueprint.
-->

WP-CLI বা WordPress কোনো অ্যাপ্লিকেশন ত্রুটি রিটার্ন করলে প্রায়ই এক্সিট কোড `1` দেখা যায়। প্রথমে `Stderr` অংশটি পড়ুন। সেখানে সাধারণত অসমর্থিত আর্গুমেন্ট, অনুপস্থিত রিসোর্স বা কমান্ড-নির্দিষ্ট ব্যর্থতার নাম উল্লেখ থাকে।

WordPress WebAssembly-তে SQLite-সহ চলার কারণে কিছু WP-CLI কমান্ড Playground-এ ভিন্নভাবে আচরণ করে। ব্লুপ্রিন্টে দীর্ঘ চেইন যোগ করার আগে কমান্ডগুলো ছোট রাখুন এবং আলাদাভাবে পরীক্ষা করে নিন।

<!--
## Undefined constant `ABSPATH`
-->

## অনির্ধারিত কনস্ট্যান্ট `ABSPATH` {#undefined-constant-abspath}

<!--
This usually happens in a `runPHP` step that calls WordPress APIs without first
loading WordPress.

Add `wp-load.php` before any WordPress function, constant, option, or plugin API:
-->

এটি সাধারণত এমন কোনো `runPHP` স্টেপে ঘটে যেখানে প্রথমে WordPress লোড না করেই WordPress API কল করা হয়।

যেকোনো WordPress ফাংশন, কনস্ট্যান্ট, অপশন বা প্লাগইন API-এর আগে `wp-load.php` যোগ করুন:

```json
{
	"step": "runPHP",
	"code": "<?php require '/wordpress/wp-load.php'; update_option('blogname', 'Demo site');"
}
```

<!--
## Plugin could not be activated
-->

## প্লাগইন সক্রিয় করা যায়নি {#plugin-could-not-be-activated}

<!--
Plugin activation errors usually come from the plugin itself, not from the
Blueprint runner. Common causes:

- The plugin requires a newer PHP version or WordPress version.
- The plugin has a fatal error on activation.
- The plugin depends on another plugin that is not installed or activated.
- The plugin performs a redirect or prints unexpected output during activation.
- The plugin ZIP extracts to a folder or main file name different from the path the step is activating.

If the error says the current PHP or WordPress version does not meet minimum
requirements, set `preferredVersions`:
-->

প্লাগইন সক্রিয়করণের ত্রুটি সাধারণত ব্লুপ্রিন্ট রানার থেকে নয়, বরং প্লাগইনটি থেকেই আসে। সাধারণ কারণসমূহ:

- প্লাগইনটির জন্য আরও নতুন PHP সংস্করণ বা WordPress সংস্করণ প্রয়োজন।
- সক্রিয় করার সময় প্লাগইনটিতে একটি ফ্যাটাল ত্রুটি ঘটে।
- প্লাগইনটি এমন আরেকটি প্লাগইনের ওপর নির্ভরশীল যা ইনস্টল বা সক্রিয় করা নেই।
- সক্রিয়করণের সময় প্লাগইনটি রিডাইরেক্ট করে বা অপ্রত্যাশিত আউটপুট প্রিন্ট করে।
- প্লাগইন ZIP-টি যে ফোল্ডার বা মূল ফাইলের নামে এক্সট্র্যাক্ট হয়, তা স্টেপ যে পাথটি সক্রিয় করছে তার থেকে ভিন্ন।

ত্রুটি বার্তায় যদি বলা হয় যে বর্তমান PHP বা WordPress সংস্করণ ন্যূনতম প্রয়োজনীয়তা পূরণ করে না, তবে `preferredVersions` সেট করুন:

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	}
}
```

<!--
### WordPress exited with exit code 0
-->

### WordPress exited with exit code 0 {#wordpress-exited-with-exit-code-0}

<!--
Activation can fail even when WordPress exits with code `0`. This usually means
WordPress returned an activation error response rather than a PHP process crash.
When the message says `Inspect the "debug" logs`, check the Playground **Logs**
panel, browser console, or CLI output.

Look for PHP warnings, redirects or output printed during activation, missing
dependency plugins, or plugin minimum PHP/WordPress requirements.
-->

WordPress কোড `0` নিয়ে এক্সিট করলেও সক্রিয়করণ ব্যর্থ হতে পারে। এর অর্থ সাধারণত PHP প্রসেস ক্র্যাশ হওয়ার পরিবর্তে WordPress একটি সক্রিয়করণ ত্রুটি রেসপন্স দিয়েছে। বার্তায় যখন `Inspect the "debug" logs` বলে, তখন Playground **Logs** প্যানেল, ব্রাউজার কনসোল বা CLI আউটপুট পরীক্ষা করুন।

সক্রিয়করণের সময় PHP সতর্কতা, রিডাইরেক্ট বা প্রিন্ট হওয়া আউটপুট, অনুপস্থিত নির্ভরশীল প্লাগইন অথবা প্লাগইনের ন্যূনতম PHP/WordPress প্রয়োজনীয়তাগুলো দেখুন।

<!--
### Current PHP or WordPress version does not meet minimum requirements
-->

### বর্তমান PHP বা WordPress সংস্করণ ন্যূনতম প্রয়োজনীয়তা পূরণ করে না {#current-php-or-wordpress-version-does-not-meet-minimum-requirements}

<!--
Version mismatch errors often include text like:
-->

সংস্করণ অমিলের ত্রুটিগুলোতে প্রায়ই নিচের মতো বার্তা থাকে:

```text
Current PHP version (7.4.33) does not meet minimum requirements. The plugin requires PHP 8.0.
```

<!--
or:
-->

অথবা:

```text
Current WordPress version (6.9.4) does not meet minimum requirements. The plugin requires WordPress 7.0.
```

<!--
Set `preferredVersions` to a compatible PHP and WordPress version, or use a
plugin/theme release that supports the versions available in Playground.

If the error is:
-->

`preferredVersions`-কে একটি সামঞ্জস্যপূর্ণ PHP এবং WordPress সংস্করণে সেট করুন, অথবা Playground-এ উপলব্ধ সংস্করণগুলো সমর্থন করে এমন প্লাগইন বা থিম রিলিজ ব্যবহার করুন।

ত্রুটিটি যদি হয়:

```text
Failed to download WordPress 6.9.0 (HTTP 404)
```

<!--
the requested WordPress build is not available. Use `latest`, a supported
released version, or a supported beta/nightly value.

If the error says `Plugin file does not exist`, inspect the installed folder
name. For ZIP URLs with unusual folder names, set `targetFolderName`:
-->

তবে অনুরোধ করা WordPress বিল্ডটি উপলব্ধ নয়। `latest`, একটি সমর্থিত প্রকাশিত সংস্করণ, অথবা একটি সমর্থিত beta/nightly মান ব্যবহার করুন।

ত্রুটি বার্তায় যদি `Plugin file does not exist` লেখা থাকে, তবে ইনস্টল হওয়া ফোল্ডারের নাম পরীক্ষা করুন। অস্বাভাবিক ফোল্ডারের নামযুক্ত ZIP URL-এর জন্য `targetFolderName` সেট করুন:

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "url",
		"url": "https://example.com/my-plugin.zip"
	},
	"options": {
		"activate": true,
		"targetFolderName": "my-plugin"
	}
}
```

<!--
If the plugin has dependencies, install and activate those dependencies first
with explicit steps.
-->

প্লাগইনটির যদি কোনো নির্ভরতা থাকে, তবে প্রথমে স্পষ্ট স্টেপ দিয়ে সেই নির্ভরতাগুলো ইনস্টল ও সক্রিয় করুন।

<!--
## Theme could not be activated
-->

## থিম সক্রিয় করা যায়নি {#theme-could-not-be-activated}

<!--
Theme activation failures usually mean the theme folder name is wrong, the
theme ZIP extracted to an unexpected directory, or the theme code caused a
WordPress/PHP error.

Use `installTheme` with `options.activate` when installing a theme:
-->

থিম সক্রিয়করণের ব্যর্থতা সাধারণত বোঝায় যে থিমের ফোল্ডারের নাম ভুল, থিম ZIP-টি অপ্রত্যাশিত ডিরেক্টরিতে এক্সট্র্যাক্ট হয়েছে, অথবা থিমের কোডে WordPress/PHP ত্রুটি ঘটেছে।

কোনো থিম ইনস্টল করার সময় `options.activate`-সহ `installTheme` ব্যবহার করুন:

```json
{
	"step": "installTheme",
	"themeData": {
		"resource": "wordpress.org/themes",
		"slug": "twentytwentyfour"
	},
	"options": {
		"activate": true
	}
}
```

<!--
If you use a standalone `activateTheme` step, pass the folder name inside
`wp-content/themes`, not a full URL or ZIP filename.
-->

আপনি যদি এককভাবে `activateTheme` স্টেপ ব্যবহার করেন, তবে পূর্ণ URL বা ZIP ফাইলের নাম নয়, বরং `wp-content/themes`-এর ভেতরের ফোল্ডারের নামটি পাস করুন।

<!--
## Could not write to a file
-->

## ফাইলে লেখা যায়নি {#could-not-write-to-a-file}

<!--
Errors like this mean the parent directory does not exist:
-->

এ ধরনের ত্রুটির অর্থ হলো প্যারেন্ট ডিরেক্টরিটি বিদ্যমান নেই:

```text
Could not write to "/wordpress/wp-content/plugins/example/index.php":
There is no such file or directory OR the parent directory does not exist.
```

<!--
Create the directory first with `mkdir`, or use `writeFiles` with a
`literal:directory` resource.
-->

প্রথমে `mkdir` দিয়ে ডিরেক্টরিটি তৈরি করুন, অথবা `literal:directory` রিসোর্সসহ `writeFiles` ব্যবহার করুন।

```json
[
	{
		"step": "mkdir",
		"path": "/wordpress/wp-content/plugins/example"
	},
	{
		"step": "writeFile",
		"path": "/wordpress/wp-content/plugins/example/index.php",
		"data": "<?php /* Plugin Name: Example */"
	}
]
```

<!--
## Could not unzip file
-->

## ফাইল আনজিপ করা যায়নি {#could-not-unzip-file}

<!--
This usually means the file is not a valid ZIP archive. The URL may have
returned an HTML page, an error response, a login page, or a truncated file.

If the output says `Could not unzip file. Error code: 19`, verify the download
is a ZIP archive. A small file size often means the server returned an HTML
error page instead of the archive.

Open the URL directly and confirm the browser downloads a ZIP. If you are using
a GitHub or CI artifact, use a direct-download URL and make sure the release or
artifact is public.
-->

এর মানে সাধারণত ফাইলটি কোনো বৈধ ZIP আর্কাইভ নয়। URL-টি হয়তো একটি HTML পৃষ্ঠা, ত্রুটির রেসপন্স, লগইন পৃষ্ঠা অথবা অসম্পূর্ণ ফাইল রিটার্ন করেছে।

আউটপুটে যদি `Could not unzip file. Error code: 19` দেখায়, তবে নিশ্চিত করুন ডাউনলোডটি একটি ZIP আর্কাইভ। ফাইলের আকার ছোট হওয়ার অর্থ প্রায়ই সার্ভার আর্কাইভের পরিবর্তে একটি HTML ত্রুটি পৃষ্ঠা রিটার্ন করেছে।

URL-টি সরাসরি খুলুন এবং নিশ্চিত করুন ব্রাউজার একটি ZIP ডাউনলোড করছে। আপনি যদি GitHub বা CI আর্টিফ্যাক্ট ব্যবহার করেন, তবে সরাসরি-ডাউনলোডের URL ব্যবহার করুন এবং নিশ্চিত করুন রিলিজ বা আর্টিফ্যাক্টটি সর্বজনীন।

<!--
## WP-CLI command pitfalls
-->

## WP-CLI কমান্ডের সাধারণ সমস্যা {#wp-cli-command-pitfalls}

<!--
The `wp-cli` step runs WP-CLI inside Playground. It is useful for setup tasks,
but not every command or shell feature behaves like a local terminal.

Common fixes:

- Use the step name `"wp-cli"`, not `"wpcli"` or `"cli"`.
- Keep commands focused. Prefer multiple `wp-cli` steps over one complex shell command.
- Avoid shell substitutions such as `$(...)` in shared Blueprints. Use `runPHP` for logic that needs WordPress APIs.
- Check parameter names against the WP-CLI command you are using. For example, command-specific parameters may differ between `wp post list`, `wp post delete`, and plugin-provided commands.
- If a plugin-provided WP-CLI command fails with a plugin stack trace, the fix usually belongs in that plugin or in the input data passed to the command.
- If a command fails with `unknown --post_type parameter` or `unknown --format parameter`, check whether the flags belong to a different command in the pipeline.
- If a plugin command fails with `Unsupported argument type passed to WP_CLI::error_to_string(): 'NULL'`, confirm the plugin is active, the imported data exists, and the command input points to a valid resource.
-->

`wp-cli` স্টেপ Playground-এর ভেতরে WP-CLI চালায়। এটি সেটআপের কাজের জন্য বেশ উপযোগী, তবে প্রতিটি কমান্ড বা শেল বৈশিষ্ট্য স্থানীয় টার্মিনালের মতো আচরণ করে না।

সাধারণ সমাধানসমূহ:

- স্টেপের নাম হিসেবে `"wpcli"` বা `"cli"` নয়, `"wp-cli"` ব্যবহার করুন।
- কমান্ডগুলো সুনির্দিষ্ট রাখুন। একটি জটিল শেল কমান্ডের চেয়ে একাধিক `wp-cli` স্টেপ ব্যবহার করা ভালো।
- শেয়ার করা ব্লুপ্রিন্টগুলোতে `$(...)`-এর মতো শেল সাবস্টিটিউশন এড়িয়ে চলুন। যেসব লজিকে WordPress API প্রয়োজন, সেগুলোর জন্য `runPHP` ব্যবহার করুন।
- আপনি যে WP-CLI কমান্ডটি ব্যবহার করছেন তার বিপরীতে প্যারামিটারের নামগুলো যাচাই করুন। উদাহরণস্বরূপ, `wp post list`, `wp post delete` এবং প্লাগইন-প্রদত্ত কমান্ডগুলোর মধ্যে কমান্ড-নির্দিষ্ট প্যারামিটার ভিন্ন হতে পারে।
- কোনো প্লাগইন-প্রদত্ত WP-CLI কমান্ড প্লাগইনের স্ট্যাক ট্রেসসহ ব্যর্থ হলে, সমাধানটি সাধারণত সেই প্লাগইনে বা কমান্ডে পাঠানো ইনপুট ডেটাতে করতে হয়।
- কোনো কমান্ড যদি `unknown --post_type parameter` বা `unknown --format parameter` ত্রুটি নিয়ে ব্যর্থ হয়, তবে ফ্ল্যাগগুলো পাইপলাইনের অন্য কোনো কমান্ডের অংশ কিনা তা পরীক্ষা করুন।
- কোনো প্লাগইন কমান্ড যদি `Unsupported argument type passed to WP_CLI::error_to_string(): 'NULL'` ত্রুটি নিয়ে ব্যর্থ হয়, তবে নিশ্চিত করুন প্লাগইনটি সক্রিয় আছে, ইমপোর্ট করা ডেটা বিদ্যমান এবং কমান্ডের ইনপুটটি একটি বৈধ রিসোর্সকে নির্দেশ করছে।

<!--
## WP-CLI: Error establishing a database connection on mounted sites
-->

## WP-CLI: মাউন্ট করা সাইটে Error establishing a database connection {#wp-cli-error-establishing-a-database-connection-on-mounted-sites}

<!--
When using `wp-cli` with a mounted Playground site, for example via
`--mount-before-install`, you might encounter an "Error establishing a database
connection." This happens because WordPress Playground loads the SQLite database
integration plugin from its internal files by default, not from the mounted
directory.

If the mounted directory already contains `wp-content/db.php`, Playground skips
its SQLite preload and uses that drop-in instead. A broken drop-in stops
WordPress from loading, so the plugin activation below never runs. Before you
try the Blueprint, check that the existing drop-in can connect to its database.

Add the SQLite integration plugin to the mounted WordPress site explicitly:
-->

মাউন্ট করা Playground সাইটের সাথে (যেমন `--mount-before-install`-এর মাধ্যমে) `wp-cli` ব্যবহার করার সময় আপনি "Error establishing a database connection." ত্রুটির মুখোমুখি হতে পারেন। এটি ঘটে কারণ WordPress Playground ডিফল্টভাবে মাউন্ট করা ডিরেক্টরি থেকে নয়, বরং তার অভ্যন্তরীণ ফাইল থেকে SQLite ডাটাবেস ইন্টিগ্রেশন প্লাগইন লোড করে।

মাউন্ট করা ডিরেক্টরিতে যদি ইতিমধ্যে `wp-content/db.php` থাকে, তবে Playground তার SQLite প্রিলোড এড়িয়ে যায় এবং এর পরিবর্তে ওই ড্রপ-ইনটি ব্যবহার করে। কোনো ত্রুটিপূর্ণ ড্রপ-ইন WordPress-কে লোড হতে বাধা দেয়, ফলে নিচের প্লাগইন সক্রিয়করণটি আর চলে না। ব্লুপ্রিন্টটি চেষ্টা করার আগে পরীক্ষা করুন যে বিদ্যমান ড্রপ-ইনটি তার ডাটাবেসের সাথে সংযোগ স্থাপন করতে পারে কিনা।

মাউন্ট করা WordPress সাইটে স্পষ্টভাবে SQLite ইন্টিগ্রেশন প্লাগইন যোগ করুন:

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["sqlite-database-integration"],
	"steps": [
		{
			"step": "login",
			"username": "admin"
		}
	]
}
```

<!--
Then run the Blueprint with the mounted site:
-->

এরপর মাউন্ট করা সাইটসহ ব্লুপ্রিন্টটি চালান:

```bash
mkdir wordpress
npx @wp-playground/cli server --mount-before-install=wordpress:/wordpress --blueprint=./blueprint.json
```

<!--
## Debugging tools
-->

## ডিবাগিং টুল {#debugging-tools}

<!--
### Blueprints editor
-->

### Blueprints editor {#blueprints-editor}

<!--
Use the in-browser [Blueprints editor](https://playground.wordpress.net/builder/builder.html)
to build, validate, and preview Blueprints.
-->

ব্লুপ্রিন্ট তৈরি, যাচাই এবং প্রিভিউ দেখতে ব্রাউজার-ভিত্তিক [Blueprints editor](https://playground.wordpress.net/builder/builder.html) ব্যবহার করুন।

<!--
<div class="callout callout-warning">

**Caution**

The editor is under development and the embedded Playground sometimes fails to
load. To get around it, refresh the page.

</div>
-->

<div class="callout callout-warning">

**সতর্কতা**

এডিটরটি বর্তমানে ডেভেলপমেন্টের অধীনে রয়েছে এবং এমবেডেড Playground কখনো কখনো লোড হতে ব্যর্থ হয়। এটি কাটিয়ে উঠতে পৃষ্ঠাটি রিফ্রেশ করুন।

</div>

<!--
### Filesystem and database inspection
-->

### ফাইলসিস্টেম এবং ডাটাবেস পরিদর্শন {#filesystem-and-database-inspection}

<!--
Some Blueprint steps, such as [`writeFile`](/blueprints/steps),
alter the internal filesystem. Others, such as
[`runSql`](/blueprints/steps), alter the database.

To inspect the final state, use **Files**, **Database**, and **Logs** from the Dock.

Use **Files** to confirm the Blueprint created, moved, or edited the expected files.
-->

[`writeFile`](/blueprints/steps)-এর মতো কিছু ব্লুপ্রিন্ট স্টেপ অভ্যন্তরীণ ফাইলসিস্টেম পরিবর্তন করে। [`runSql`](/blueprints/steps)-এর মতো অন্যান্য স্টেপ ডাটাবেস পরিবর্তন করে।

চূড়ান্ত অবস্থা পরিদর্শন করতে Dock থেকে **Files**, **Database**, এবং **Logs** ব্যবহার করুন।

ব্লুপ্রিন্টটি প্রত্যাশিত ফাইলগুলো তৈরি করেছে, সরিয়েছে বা সম্পাদনা করেছে তা নিশ্চিত করতে **Files** ব্যবহার করুন।

<!--
![The Files pane showing a selected WordPress file and its contents](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)
-->

![নির্বাচিত একটি WordPress ফাইল এবং এর বিষয়বস্তু প্রদর্শনকারী Files পেন](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)

<!--
Use **Database** to inspect tables and records changed by SQL or WordPress steps.
-->

SQL বা WordPress স্টেপ দ্বারা পরিবর্তিত টেবিল এবং রেকর্ডগুলো পরিদর্শন করতে **Database** ব্যবহার করুন।

<!--
![The Database pane showing database inspection tools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)
-->

![ডাটাবেস পরিদর্শন টুল প্রদর্শনকারী Database পেন](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)

<!--
You can also inspect a Playground instance from the browser console through
`window.playground`:
-->

আপনি ব্রাউজার কনসোল থেকে `window.playground`-এর মাধ্যমেও একটি Playground ইনস্ট্যান্স পরিদর্শন করতে পারেন:

```js
await playground.isDir('/wordpress/wp-content/plugins');
await playground.listFiles('/wordpress/wp-content/plugins');
```

<!--
See the full [PlaygroundClient API](/api/client/interface/PlaygroundClient).
-->

সম্পূর্ণ [PlaygroundClient API](/api/client/interface/PlaygroundClient) দেখুন।

<!--
### Browser console and network requests
-->

### ব্রাউজার কনসোল এবং নেটওয়ার্ক রিকোয়েস্ট {#browser-console-and-network-requests}

<!--
Open browser developer tools to check JavaScript errors, PHP debug logs, and
failed network requests. In Chrome, Firefox, and Edge, press
`Ctrl + Shift + I` on Windows/Linux or `Cmd + Option + I` on macOS.
-->

JavaScript ত্রুটি, PHP ডিবাগ লগ এবং ব্যর্থ নেটওয়ার্ক রিকোয়েস্ট পরীক্ষা করতে ব্রাউজার ডেভেলপার টুলস খুলুন। Chrome, Firefox, এবং Edge-এ Windows/Linux-এ `Ctrl + Shift + I` অথবা macOS-এ `Cmd + Option + I` চাপুন।

<!--
<div class="callout callout-warning">

**Safari**

If you have not enabled the Develop menu, go to **Safari > Settings... >
Advanced** and check **Show features for web developers**.

</div>
-->

<div class="callout callout-warning">

**Safari**

আপনি যদি Develop মেনু সক্রিয় না করে থাকেন, তবে **Safari > Settings... > Advanced**-এ যান এবং **Show features for web developers** চেক করুন।

</div>

<!--
### Custom error logging
-->

### কাস্টম ত্রুটি লগিং {#custom-error-logging}

<!--
You can write your own messages with `error_log()` in a
[`runPHP` step](/blueprints/steps), then check the Playground
**Logs** panel or the browser console.
-->

আপনি একটি [`runPHP` স্টেপে](/blueprints/steps) `error_log()` ব্যবহার করে নিজের বার্তা লিখতে পারেন, এরপর Playground **Logs** প্যানেল বা ব্রাউজার কনসোল পরীক্ষা করুন।

<!--
![The PHP error log pane showing PHP log output](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)
-->

![PHP লগ আউটপুট প্রদর্শনকারী PHP error log পেন](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)

<!--
<div class="callout callout-info">

When you download your Playground as a ZIP through **Export → Download as .zip**, the archive also includes `debug.log`.

</div>
-->

<div class="callout callout-info">

আপনি যখন **Export → Download as .zip**-এর মাধ্যমে আপনার Playground-কে একটি ZIP হিসেবে ডাউনলোড করেন, তখন সেই আর্কাইভে `debug.log`-ও অন্তর্ভুক্ত থাকে।

</div>

<!--
## Ask for help
-->

## সহায়তা চান {#ask-for-help}

<!--
If you need help, [open an issue](https://github.com/WordPress/wordpress-playground/issues)
and include:

- The Blueprint JSON or the public Blueprint URL.
- The exact error message.
- The failing step number, if shown.
- Browser, operating system, and whether you used the website, JavaScript API, or CLI.
- Relevant console, network, or CLI output.
-->

আপনার যদি সহায়তার প্রয়োজন হয়, তবে [একটি ইস্যু খুলুন](https://github.com/WordPress/wordpress-playground/issues) এবং এগুলো অন্তর্ভুক্ত করুন:

- ব্লুপ্রিন্ট JSON অথবা সর্বজনীন ব্লুপ্রিন্ট URL।
- সঠিক ত্রুটি বার্তা।
- যদি দেখানো হয়, তবে ব্যর্থ স্টেপ নম্বর।
- ব্রাউজার, অপারেটিং সিস্টেম এবং আপনি ওয়েবসাইট, JavaScript API, নাকি CLI ব্যবহার করেছেন।
- প্রাসঙ্গিক কনসোল, নেটওয়ার্ক, অথবা CLI আউটপুট।

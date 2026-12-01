---
title: শর্টহ্যান্ডস
slug: /blueprints/steps/shorthands
description: আরও সংক্ষিপ্ত কোডের জন্য login, plugins এবং siteOptions-এর মতো সাধারণ ব্লুপ্রিন্ট স্টেপগুলোর শর্টহ্যান্ড সিনট্যাক্সের একটি গাইড।
---

<!--
# Shorthands
-->

# শর্টহ্যান্ডস {#shorthands}

<!--
You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported:
-->

আপনি `shorthand` সিনট্যাক্স ব্যবহার করে কিছু `steps` নির্দিষ্ট করতে পারেন। বর্তমানে নিচের `steps`-গুলো সমর্থিত:

<!--
### `login`
-->

### `login` {#login}

<!--
Use
-->

ব্যবহার করুন

```json
{
	"login": true
}
```

<!--
Or
-->

অথবা

```json
{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}
```

<!--
### `plugins`
-->

### `plugins` {#plugins}

<!--
(replaces the `installPlugin` step)
-->

(`installPlugin` স্টেপের পরিবর্তে ব্যবহৃত হয়)

<!--
Use
-->

ব্যবহার করুন

```json
{
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"]
}
```

<!--
Or
-->

অথবা

```json
{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
			}
		}
	]
}
```

<!--
### `siteOptions`
-->

### `siteOptions` {#siteoptions}

<!--
Use
-->

ব্যবহার করুন

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

<!--
Or
-->

অথবা

```json
{
	"steps": [
		{
			"step": "setSiteOptions",
			"options": {
				"blogname": "My first Blueprint"
			}
		}
	]
}
```

<!--
### `defineWpConfigConsts`
-->

### `defineWpConfigConsts` {#definewpconfigconsts}

<!--
(`constants` only)
-->

(শুধুমাত্র `constants`)

<!--
Use
-->

ব্যবহার করুন

```json
{
	"constants": {
		"WP_DISABLE_FATAL_ERROR_HANDLER": true,
		"WP_DEBUG": true,
		"WP_DEBUG_DISPLAY": true
	}
}
```

<!--
Or
-->

অথবা

```json
{
	"steps": [
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DISABLE_FATAL_ERROR_HANDLER": true
			}
		},
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DEBUG": true
			}
		},
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DEBUG_DISPLAY": true
			}
		}
	]
}
```

---

<!--
The `shorthand` syntax and the `step` syntax correspond to each other. Every `step` specified with the `shorthand` syntax is added to the top of the `steps` array in arbitrary order.
-->

`shorthand` সিনট্যাক্স এবং `step` সিনট্যাক্স পরস্পরের অনুরূপ। `shorthand` সিনট্যাক্স ব্যবহার করে নির্দিষ্ট করা প্রতিটি `step` যেকোনো ক্রমে `steps` অ্যারের শুরুতে যুক্ত হয়।

<!--
<div class="callout callout-info">

**Which should you choose?**

- Use `shorthands` when **brevity** is your main concern.
- Use explicit `steps` when you need more control over the **execution order**.

</div>
-->

<div class="callout callout-info">

**আপনার কোনটি বেছে নেওয়া উচিত?**

- যখন **সংক্ষিপ্ততা** আপনার প্রধান লক্ষ্য, তখন `shorthands` ব্যবহার করুন।
- যখন আপনার **চালানোর ক্রমের** ওপর আরও বেশি নিয়ন্ত্রণ প্রয়োজন, তখন সুস্পষ্ট `steps` ব্যবহার করুন।

</div>

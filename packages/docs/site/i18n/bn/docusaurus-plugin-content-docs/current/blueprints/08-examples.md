---
sidebar_position: 8
title: উদাহরণসমূহ
slug: /blueprints/examples
description: থিম ইনস্টল করা, PHP চালানো এবং ফিচার সক্রিয় করার মতো বিভিন্ন কাজের জন্য ব্যবহারিক ব্লুপ্রিন্ট উদাহরণের একটি গ্যালারি।
---

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<!--
# Blueprints Examples
-->

# ব্লুপ্রিন্ট উদাহরণসমূহ {#blueprints-examples}

<!--
<div class="callout callout-tip">

Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups.

</div>
-->

<div class="callout callout-tip">

বিভিন্ন ধরনের সেটআপে WordPress সাইট চালু করতে WordPress Playground ব্যবহারের বাস্তব কোড উদাহরণ দেখতে [Blueprints Gallery](https://wordpress.github.io/blueprints/) ঘুরে দেখুন।

</div>

<!--
Let's see some cool things you can do with Blueprints.
-->

চলুন ব্লুপ্রিন্ট ব্যবহার করে আপনি কী কী চমৎকার কাজ করতে পারেন তা দেখে নেওয়া যাক।

<!--
## Install a Theme and a Plugin
-->

## একটি থিম এবং একটি প্লাগইন ইনস্টল করা {#install-a-theme-and-a-plugin}

<BlueprintExample blueprint={{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "coblocks"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "pendant"
			}
		}
	]
}} />

<!--
## The `meta` object

The optional `meta` object provides descriptive information about your Blueprint. While it doesn't affect how the Blueprint executes, this information is crucial for display purposes in galleries, Blueprint selectors, and integrated tools like [WordPress Studio](https://wordpress.studio/) and [Blueprints Gallery](https://wordpress.github.io/blueprints/).
-->

## `meta` অবজেক্ট {#the-meta-object}

ঐচ্ছিক `meta` অবজেক্ট আপনার ব্লুপ্রিন্ট সম্পর্কে বর্ণনামূলক তথ্য প্রদান করে। এটি ব্লুপ্রিন্ট কীভাবে চলবে তার ওপর কোনো প্রভাব না ফেললেও গ্যালারি, ব্লুপ্রিন্ট সিলেক্টর এবং [WordPress Studio](https://wordpress.studio/) ও [Blueprints Gallery](https://wordpress.github.io/blueprints/)-এর মতো সমন্বিত টুলগুলোতে প্রদর্শনের জন্য এই তথ্য অত্যন্ত গুরুত্বপূর্ণ।

<!--
### Properties

| Field             | Type            | Description                                      |
| :---------------- | :-------------- | :----------------------------------------------- |
| **`title`**       | `string`        | A short, human-readable name for the Blueprint.  |
| **`description`** | `string`        | A brief summary explaining the setup.            |
| **`author`**      | `string`        | The name or handle of the creator.               |
| **`categories`**  | `array<string>` | Tags used for filtering and grouping Blueprints. |
-->

### প্রোপার্টিসমূহ {#properties}

| ফিল্ড             | ধরন             | বিবরণ                                                        |
| :---------------- | :-------------- | :----------------------------------------------------------- |
| **`title`**       | `string`        | ব্লুপ্রিন্টের জন্য একটি সংক্ষিপ্ত, মানুষের পড়ার উপযোগী নাম। |
| **`description`** | `string`        | সেটআপটি ব্যাখ্যা করা একটি সংক্ষিপ্ত সারাংশ।                  |
| **`author`**      | `string`        | নির্মাতার নাম বা হ্যান্ডেল।                                  |
| **`categories`**  | `array<string>` | ব্লুপ্রিন্ট ফিল্টার এবং গ্রুপ করার জন্য ব্যবহৃত ট্যাগসমূহ।   |

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"meta": {
		"title": "Default Playground Setup",
		"description": "A basic setup for a new WordPress site with the latest versions.",
		"author": "Playground Team",
		"categories": ["starter", "default"]
	},
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	}
}
```

<!--
## Run custom PHP code
-->

## কাস্টম PHP কোড চালানো {#run-custom-php-code}

<BlueprintExample
display={`{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php require_once '/wordpress/wp-load.php'; wp_insert_post(array( 'post_title' => 'Post title', 'post_content' => 'Post content', 'post_status' => 'publish', 'post_author' => 1 )); "
		}
	]
}` }
blueprint={{
		"steps": [
			{
				"step": "runPHP",
				"code": `<?php
require_once '/wordpress/wp-load.php';
wp_insert_post(array(
'post_title' => 'Post title',
'post_content' => 'Post content',
'post_status' => 'publish',
'post_author' => 1
));
`
}
]
}} />

<!--
## Run Symfony without WordPress

Blueprints can also skip the WordPress download and boot a standalone PHP app.
This example loads a bundled Symfony app with Composer dependencies already
installed, so it starts without cloning a Git repository or running a Node/Sass
build in the browser.

The app demonstrates Symfony attribute routes, autowired services, Twig, and
HttpClient. Its landing page also explains where to open the Playground file
browser and Blueprint viewer.
-->

## WordPress ছাড়াই Symfony চালানো {#run-symfony-without-wordpress}

ব্লুপ্রিন্ট WordPress ডাউনলোড বাদ দিয়েও একটি স্বতন্ত্র PHP অ্যাপ বুট করতে পারে। এই উদাহরণটি আগে থেকেই Composer ডিপেন্ডেন্সি ইনস্টল করা একটি বান্ডেলড Symfony অ্যাপ লোড করে, তাই এটি কোনো Git রিপোজিটরি ক্লোন না করে বা ব্রাউজারে Node/Sass বিল্ড না চালিয়েই শুরু হয়।

অ্যাপটি Symfony অ্যাট্রিবিউট রুট, অটোওয়্যার্ড সার্ভিস, Twig এবং HttpClient প্রদর্শন করে। এর ল্যান্ডিং পেজটি Playground ফাইল ব্রাউজার এবং ব্লুপ্রিন্ট ভিউয়ার কোথায় খুলতে হবে তাও ব্যাখ্যা করে।

<BlueprintExample
	title="Blueprint URL"
	blueprintUrl="https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/symfony-package-radar/blueprint.json"
/>

<!--
## Enable an option on the Gutenberg Experiments page

Here: Switch on the "new admin views" feature.
-->

## Gutenberg Experiments পেজে একটি অপশন সক্রিয় করা {#enable-an-option-on-the-gutenberg-experiments-page}

এখানে: "new admin views" ফিচারটি চালু করুন।

<BlueprintExample
display={`{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php require '/wordpress/wp-load.php'; update_option( 'gutenberg-experiments', array( 'gutenberg-dataviews' => true ) );"
		}
	]
}`}
blueprint={{
		"steps": [
			{
				"step": "runPHP",
				"code": "<?php require '/wordpress/wp-load.php'; update_option( 'gutenberg-experiments', array( 'gutenberg-dataviews' => true ) );"
			}
		]
}} />

<!--
## How to work with WP-CLI from the terminal and Playground

You can run WP-CLI commands on a Playground instance either from your terminal or directly within a Blueprint.

To use your terminal, you must first mount the `/wordpress/` directory and ensure the SQLite database integration is configured. This is because Playground's internal database doesn't persist on a mounted site, so you must explicitly install the database plugin via a Blueprint. This allows WP-CLI to recognize the WordPress installation and connect to its database.
-->

## টার্মিনাল এবং Playground থেকে WP-CLI নিয়ে কাজ করার উপায় {#how-to-work-with-wp-cli-from-the-terminal-and-playground}

আপনি আপনার টার্মিনাল থেকে অথবা সরাসরি কোনো ব্লুপ্রিন্টের ভেতর থেকে Playground ইনস্ট্যান্সে WP-CLI কমান্ড চালাতে পারেন।

টার্মিনাল ব্যবহার করতে হলে আপনাকে প্রথমে `/wordpress/` ডিরেক্টরিটি মাউন্ট করতে হবে এবং নিশ্চিত করতে হবে যে SQLite ডেটাবেস ইন্টিগ্রেশন কনফিগার করা আছে। এর কারণ হলো মাউন্ট করা সাইটে Playground-এর অভ্যন্তরীণ ডেটাবেস স্থায়ীভাবে সংরক্ষিত থাকে না, তাই আপনাকে অবশ্যই একটি ব্লুপ্রিন্টের মাধ্যমে স্পষ্টভাবে ডেটাবেস প্লাগইনটি ইনস্টল করতে হবে। এটি WP-CLI-কে WordPress ইনস্টলেশনটি চিনতে এবং এর ডেটাবেসের সাথে সংযুক্ত হতে সাহায্য করে।

<!--
<div class="callout callout-info">

If you run WP-CLI commands as steps within your Blueprint file, this manual setup is not needed.

</div>
-->

<div class="callout callout-info">

আপনি যদি আপনার ব্লুপ্রিন্ট ফাইলের ভেতরেই স্টেপ হিসেবে WP-CLI কমান্ড চালান, তবে এই ম্যানুয়াল সেটআপের প্রয়োজন হয় না।

</div>

<!--
The following Blueprint snippet handles this setup:
-->

নিচের ব্লুপ্রিন্ট স্নিপেটটি এই সেটআপ সম্পন্ন করে:

<BlueprintExample blueprint={{
    "plugins": [ "sqlite-database-integration" ]
}} />

<!--
For a detailed explanation of why this is needed, refer to the [Troubleshoot and Debug Blueprints](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) section.
-->

এটি কেন প্রয়োজন তার বিস্তারিত ব্যাখ্যার জন্য [ব্লুপ্রিন্ট সমস্যা সমাধান ও ডিবাগিং](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) সেকশনটি দেখুন।

<!--
## Showcase a product demo
-->

## একটি প্রোডাক্ট ডেমো প্রদর্শন করা {#showcase-a-product-demo}

<BlueprintExample noButton blueprint={{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://your-site.com/your-plugin.zip"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "url",
				"url": "https://your-site.com/your-theme.zip"
			}
		},
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://your-site.com/starter-content.wxr"
			}
		},
		{
			"step": "setSiteOptions",
			"options": {
				"some_required_option_1": "your_favorite_values",
				"some_required_option_2": "your_favorite_values"
			}
		}
	]
}} />

<!--
## Enable networking
-->

## নেটওয়ার্কিং সক্রিয় করা {#enable-networking}

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/plugin-install.php",
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "login"
		}
	]
}} />

<!--
## Load PHP code on every request (mu-plugin)

Use the `writeFile` step to add code to `mu-plugins`, where it runs on every request.
-->

## প্রতিটি রিকোয়েস্টে PHP কোড লোড করা (mu-plugin) {#load-php-code-on-every-request-mu-plugin}

`mu-plugins`-এ কোড যোগ করতে `writeFile` স্টেপ ব্যবহার করুন, যেখানে এটি প্রতিটি রিকোয়েস্টে চলে।

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"steps": [
		{
			"step": "login"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/mu-plugins/demo-footer.php",
			"data": "<?php add_filter( 'admin_footer_text', function () { return 'Added by mu-plugin code.'; } );"
		}
	]
}} />

<!--
## Code editor (as a Gutenberg block)
-->

## কোড এডিটর (Gutenberg ব্লক হিসেবে) {#code-editor-as-a-gutenberg-block}

<BlueprintExample blueprint={{
  "landingPage": "/wp-admin/post.php?post=4&action=edit",
  "steps": [
    {
      "step": "login",
      "username": "admin",
      "password": "password"
    },
    {
      "step": "installPlugin",
      "pluginData": {
        "resource": "wordpress.org/plugins",
        "slug": "interactive-code-block"
      }
    },
    {
      "step": "runPHP",
      "code": "<?php require '/wordpress/wp-load.php'; wp_insert_post(['post_title' => 'WordPress Playground block demo!','post_content' => '<!-- wp:wordpress-playground/playground /-->', 'post_status' => 'publish', 'post_type' => 'post',]);"
    }
  ]
}} />

<!--
You can share your own Blueprint examples in [this dedicated wiki](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples).
-->

আপনি [এই নির্ধারিত উইকিতে](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples) আপনার নিজস্ব ব্লুপ্রিন্ট উদাহরণ শেয়ার করতে পারেন।

<!--
## Load an older WordPress version

Playground only ships with a few recent WordPress releases. If you need to use an older version, this Blueprint can help you: change the version number in `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"` from `6.2.1` to the release you want to load.

**Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin.
-->

## WordPress-এর একটি পুরোনো সংস্করণ লোড করা {#load-an-older-wordpress-version}

Playground-এর সাথে কেবল সাম্প্রতিক কয়েকটি WordPress রিলিজ যুক্ত থাকে। আপনার যদি কোনো পুরোনো সংস্করণ ব্যবহার করার প্রয়োজন হয়, তবে এই ব্লুপ্রিন্টটি আপনাকে সাহায্য করতে পারে: `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"`-এ সংস্করণ নম্বরটি `6.2.1` থেকে পরিবর্তন করে আপনি যে রিলিজটি লোড করতে চান সেটি দিন।

**দ্রষ্টব্য:** SQLite ইন্টিগ্রেশন প্লাগইনের নিয়ম অনুযায়ী সমর্থিত সবচেয়ে পুরোনো WordPress সংস্করণ হলো `6.2.1`।

<BlueprintExample blueprint={{
  "landingPage": "/wp-admin",
  "preferredVersions": {
    "wp": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip",
    "php": "8.3"
  },
  "features": {
    "networking": true
  },
  "steps": [
    {
      "step": "login",
      "username": "admin",
      "password": "password"
    }
  ]
}} />

<!--
## Run WordPress from trunk or a specific commit.

WordPress Playground can run `trunk` (the latest commit), the HEAD of a specific branch or a specific commit from the [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub repository.

You can specify the reference in `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"`.

To specify the latest commit of a particular branch, you can change the reference to the branch version number, eg `6.6`. To run a specific commit, you can use the commit hash from [WordPress/WordPress](https://github.com/WordPress/WordPress), eg `7d7a52367dee9925337e7d901886c2e9b21f70b6`.

**Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin.
-->

## trunk বা নির্দিষ্ট কোনো কমিট থেকে WordPress চালানো {#run-wordpress-from-trunk-or-a-specific-commit}

WordPress Playground [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub রিপোজিটরি থেকে `trunk` (সর্বশেষ কমিট), কোনো নির্দিষ্ট ব্রাঞ্চের HEAD অথবা একটি নির্দিষ্ট কমিট চালাতে পারে।

আপনি `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"`-এ রেফারেন্সটি নির্দিষ্ট করতে পারেন।

কোনো নির্দিষ্ট ব্রাঞ্চের সর্বশেষ কমিট নির্দিষ্ট করতে আপনি রেফারেন্সটি পরিবর্তন করে ব্রাঞ্চের সংস্করণ নম্বর, যেমন `6.6` দিতে পারেন। একটি নির্দিষ্ট কমিট চালাতে আপনি [WordPress/WordPress](https://github.com/WordPress/WordPress) থেকে কমিট হ্যাশ ব্যবহার করতে পারেন, যেমন `7d7a52367dee9925337e7d901886c2e9b21f70b6`।

**দ্রষ্টব্য:** SQLite ইন্টিগ্রেশন প্লাগইনের নিয়ম অনুযায়ী সমর্থিত সবচেয়ে পুরোনো WordPress সংস্করণ হলো `6.2.1`।

<BlueprintExample blueprint={{
    "landingPage": "/wp-admin",
	"login" : true,
	"preferredVersions" : {
		"php": "8.3",
		"wp": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"
	}
}} />

<!--
## Using Blueprint Bundles

Here's an example of a Blueprint that uses bundled resources from a Blueprint bundle:
-->

## ব্লুপ্রিন্ট বান্ডেল ব্যবহার করা {#using-blueprint-bundles}

এখানে একটি ব্লুপ্রিন্টের উদাহরণ দেওয়া হলো যা একটি ব্লুপ্রিন্ট বান্ডেল থেকে বান্ডেল করা রিসোর্স ব্যবহার করে:

```json
{
	"landingPage": "/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "bundled",
				"path": "/my-theme.zip"
			},
			"options": {
				"activate": true
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "bundled",
				"path": "/my-plugin.zip"
			},
			"options": {
				"activate": true
			}
		},
		{
			"step": "writeFile",
			"path": "/wordpress/custom-page.html",
			"data": {
				"resource": "bundled",
				"path": "/assets/custom-page.html"
			}
		}
	]
}
```

<!--
This Blueprint bundle would be zip file containing the following files:

- `/blueprint.json` - The blueprint declaration outlined above
- `/my-theme.zip` - A theme package
- `/my-plugin.zip` - A plugin package
- `/assets/custom-page.html` - A custom HTML file

You can use this Blueprint bundle by:

1. Creating a ZIP file with these files and the blueprint.json
2. Hosting the ZIP file on a server
3. Loading it with `?blueprint-url=https://example.com/my-blueprint-bundle.zip`

For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation.
-->

এই ব্লুপ্রিন্ট বান্ডেলটি একটি zip ফাইল হবে যাতে নিচের ফাইলগুলো থাকবে:

- `/blueprint.json` - ওপরে বর্ণিত ব্লুপ্রিন্ট ডিক্লারেশন
- `/my-theme.zip` - একটি থিম প্যাকেজ
- `/my-plugin.zip` - একটি প্লাগইন প্যাকেজ
- `/assets/custom-page.html` - একটি কাস্টম HTML ফাইল

আপনি এই ব্লুপ্রিন্ট বান্ডেলটি নিচের ধাপগুলো অনুসরণ করে ব্যবহার করতে পারেন:

1. এই ফাইলগুলো এবং blueprint.json সহ একটি ZIP ফাইল তৈরি করে
2. ZIP ফাইলটি কোনো সার্ভারে হোস্ট করে
3. `?blueprint-url=https://example.com/my-blueprint-bundle.zip` দিয়ে এটি লোড করে

ব্লুপ্রিন্ট বান্ডেল সম্পর্কে আরও তথ্যের জন্য [ব্লুপ্রিন্ট বান্ডেল](/blueprints/bundles) ডকুমেন্টেশন দেখুন।

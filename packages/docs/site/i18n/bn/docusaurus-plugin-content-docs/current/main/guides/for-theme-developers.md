---
title: থিম ডেভেলপারদের জন্য WordPress Playground
slug: /guides/for-theme-developers
description: ব্লুপ্রিন্ট ব্যবহার করে Playground-এ থিম তৈরি, পরীক্ষা এবং লাইভ ডেমো বানানোর জন্য থিম ডেভেলপারদের একটি গাইড।
---

<!--
The WordPress Playground is an innovative tool that allows theme developers to build, test, and showcase their themes directly in a browser environment.

This guide will show you how to use WordPress Playground to improve your theme development workflow, create live demos to showcase your theme, and simplify the theme review process.
-->

WordPress Playground একটি উদ্ভাবনী টুল যা থিম ডেভেলপারদের সরাসরি ব্রাউজার এনভায়রনমেন্টে তাঁদের থিম তৈরি, পরীক্ষা এবং প্রদর্শন করার সুযোগ দেয়।

এই গাইডটি আপনাকে দেখাবে কীভাবে আপনার থিম ডেভেলপমেন্ট ওয়ার্কফ্লো উন্নত করতে, থিম প্রদর্শনের জন্য লাইভ ডেমো তৈরি করতে এবং থিম রিভিউ প্রক্রিয়া সহজ করতে WordPress Playground ব্যবহার করবেন।

<!--
<div class="callout callout-info">

Discover how to [Build](/about/build), [Test](/about/test), and [Launch](/about/launch) your products with WordPress Playground in the [About Playground](/about) section

</div>
-->

<div class="callout callout-info">

[Playground সম্পর্কে](/about) সেকশনে WordPress Playground ব্যবহার করে কীভাবে আপনার প্রোডাক্ট [তৈরি](/about/build), [পরীক্ষা](/about/test) এবং [লঞ্চ](/about/launch) করবেন তা জানুন

</div>

<!--
## Launching a Playground instance with a theme
-->

## একটি থিমসহ Playground ইনস্ট্যান্স লঞ্চ করা {#launching-a-playground-instance-with-a-theme}

<!--
### Themes in the WordPress themes directory
-->

### WordPress থিম ডিরেক্টরির থিমসমূহ {#themes-in-the-wordpress-themes-directory}

<!--
With WordPress Playground, you can quickly launch a WordPress installation using any theme available in the [WordPress Themes Directory](https://wordpress.org/themes/). Simply pass the `theme` [query parameter](/developers/apis/query-api) to the [Playground URL](https://playground.wordpress.net) like this: https://playground.wordpress.net/?theme=disco.

You can also load any theme from the WordPress themes directory by setting the [`installTheme` step](/blueprints/steps#InstallThemeStep) of a [Blueprint](/blueprints/getting-started) passed to the Playground instance.
-->

WordPress Playground-এর মাধ্যমে আপনি [WordPress থিম ডিরেক্টরিতে](https://wordpress.org/themes/) থাকা যেকোনো থিম ব্যবহার করে দ্রুত একটি WordPress ইনস্টলেশন লঞ্চ করতে পারেন। এর জন্য শুধু [Playground URL](https://playground.wordpress.net)-এ `theme` [কোয়েরি প্যারামিটার](/developers/apis/query-api) পাস করুন (যেমন: https://playground.wordpress.net/?theme=disco)।

এছাড়াও Playground ইনস্ট্যান্সে পাঠানো একটি [ব্লুপ্রিন্টের](/blueprints/getting-started) [`installTheme` ধাপটি](/blueprints/steps#InstallThemeStep) সেট করে আপনি WordPress থিম ডিরেক্টরি থেকে যেকোনো থিম লোড করতে পারেন।

```json
{
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "twentytwenty"
			},
			"options": {
				"activate": true,
				"importStarterContent": true
			}
		}
	]
}
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwenty%22},%22options%22:{%22activate%22:true,%22importStarterContent%22:true}}]})
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwenty%22},%22options%22:{%22activate%22:true,%22importStarterContent%22:true}}]})

<!--
### Themes in a GitHub repository
-->

### GitHub রিপোজিটরির থিমসমূহ {#themes-in-a-github-repository}

<!--
A theme stored in a GitHub repository can also be loaded in a Playground instance with Blueprints.

With the `themeData` property of the [`installTheme` blueprint step](/blueprints/steps#InstallThemeStep), you can define a [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) that will build a theme from the files from a repository in the Playground instance.
-->

GitHub রিপোজিটরিতে সংরক্ষিত একটি থিমও ব্লুপ্রিন্টের মাধ্যমে Playground ইনস্ট্যান্সে লোড করা যায়।

[`installTheme` ব্লুপ্রিন্ট ধাপের](/blueprints/steps#InstallThemeStep) `themeData` প্রপার্টির সাহায্যে আপনি একটি [`git:directory` রিসোর্স](/blueprints/steps/resources#gitdirectoryreference) নির্ধারণ করতে পারেন, যা Playground ইনস্ট্যান্সে কোনো রিপোজিটরির ফাইলগুলো থেকে একটি থিম তৈরি করবে।

<!--
<div class="callout callout-info">

Use the [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) to load theme source code from a Git repository. It supports branches, tags, commits, and subdirectories without requiring you to create a ZIP archive first. If your theme needs a build step, publish a built ZIP artifact and install that artifact with a `url` resource instead.

</div>
-->

<div class="callout callout-info">

Git রিপোজিটরি থেকে থিমের সোর্স কোড লোড করতে [`git:directory` রিসোর্স](/blueprints/steps/resources#gitdirectoryreference) ব্যবহার করুন। আগে থেকে ZIP আর্কাইভ তৈরি করা ছাড়াই এটি ব্রাঞ্চ, ট্যাগ, কমিট এবং সাবডিরেক্টরি সমর্থন করে। আপনার থিমের যদি বিল্ড ধাপের প্রয়োজন হয়, তবে একটি বিল্ট ZIP আর্টিফ্যাক্ট প্রকাশ করুন এবং এর পরিবর্তে `url` রিসোর্স দিয়ে সেই আর্টিফ্যাক্টটি ইনস্টল করুন।

</div>

<!--
For example the following `blueprint.json` installs a theme from a GitHub repository:
-->

উদাহরণস্বরূপ, নিচের `blueprint.json` একটি GitHub রিপোজিটরি থেকে একটি থিম ইনস্টল করে:

```json
{
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "git:directory",
				"url": "https://github.com/Automattic/themes",
				"ref": "trunk",
				"path": "assembler"
			},
			"options": {
				"activate": true
			}
		}
	]
}
```

<!--
<div class="callout callout-tip">

If your theme is hosted on GitHub, you can automatically add preview buttons to your pull requests using the Playground PR Preview GitHub Action. This lets reviewers test your changes instantly without any setup. See [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) for details.

</div>
-->

<div class="callout callout-tip">

আপনার থিম যদি GitHub-এ হোস্ট করা থাকে, তবে আপনি Playground PR Preview GitHub Action ব্যবহার করে আপনার পুল রিকোয়েস্টগুলোতে স্বয়ংক্রিয়ভাবে প্রিভিউ বাটন যোগ করতে পারেন। এর ফলে রিভিউয়াররা কোনো সেটআপ ছাড়াই তাৎক্ষণিকভাবে আপনার পরিবর্তনগুলো পরীক্ষা করতে পারবেন। বিস্তারিত জানতে [GitHub Actions-এর মাধ্যমে PR প্রিভিউ বাটন যোগ করা](/guides/github-action-pr-preview) দেখুন।

</div>

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22git:directory%22,%22url%22:%22https://github.com/Automattic/themes%22,%22ref%22:%22trunk%22,%22path%22:%22assembler%22},%22options%22:{%22activate%22:true}}],%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22meta%22:{%22title%22:%22Empty%20Blueprint%22,%22author%22:%22https://github.com/akirk/playground-step-library%22}})
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22git:directory%22,%22url%22:%22https://github.com/Automattic/themes%22,%22ref%22:%22trunk%22,%22path%22:%22assembler%22},%22options%22:{%22activate%22:true}}],%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22meta%22:{%22title%22:%22Empty%20Blueprint%22,%22author%22:%22https://github.com/akirk/playground-step-library%22}})

<!--
A blueprint can be passed to a Playground instance [in several ways](/blueprints/using-blueprints).
-->

[বিভিন্ন উপায়ে](/blueprints/using-blueprints) একটি ব্লুপ্রিন্ট Playground ইনস্ট্যান্সে পাঠানো যেতে পারে।

<!--
## Setting up a demo theme with Blueprints
-->

## ব্লুপ্রিন্ট ব্যবহার করে একটি ডেমো থিম সেটআপ করা {#setting-up-a-demo-theme-with-blueprints}

<!--
When providing a link to a WordPress Playground instance with a specific theme activated, you may also want to customize the initial setup for that theme. With Playground's [Blueprints](/blueprints/getting-started) you can load, activate, and configure a theme.
-->

কোনো নির্দিষ্ট থিম সক্রিয় থাকা অবস্থায় WordPress Playground ইনস্ট্যান্সের লিংক দেওয়ার সময়, আপনি সেই থিমের প্রাথমিক সেটআপও কাস্টমাইজ করতে চাইতে পারেন। Playground-এর [ব্লুপ্রিন্টের](/blueprints/getting-started) মাধ্যমে আপনি একটি থিম লোড, সক্রিয় এবং কনফিগার করতে পারেন।

<!--
<div class="callout callout-tip">

Some useful tools and resources provided by the Playground project to work with blueprints are:

- Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups.
- The [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) tool provides a visual interface to drag or click the steps to create a blueprint for WordPress Playground. You can also create your own steps!
- The [Blueprints builder](https://playground.wordpress.net/builder/builder.html) tool allows you edit your blueprint online and run it directly in a Playground instance.

</div>
-->

<div class="callout callout-tip">

ব্লুপ্রিন্ট নিয়ে কাজ করার জন্য Playground প্রজেক্টের পক্ষ থেকে প্রদত্ত কিছু কার্যকর টুল ও রিসোর্স হলো:

- বিভিন্ন সেটআপে WordPress সাইট লঞ্চ করতে WordPress Playground ব্যবহারের বাস্তব কোড উদাহরণ দেখতে [Blueprints Gallery](https://wordpress.github.io/blueprints/) ঘুরে দেখুন।
- [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) টুলটি WordPress Playground-এর জন্য ব্লুপ্রিন্ট তৈরি করতে ধাপগুলো ড্র্যাগ বা ক্লিক করার একটি ভিজ্যুয়াল ইন্টারফেস দেয়। আপনি নিজের ধাপও তৈরি করতে পারেন!
- [Blueprints builder](https://playground.wordpress.net/builder/builder.html) টুলটি আপনাকে অনলাইনে আপনার ব্লুপ্রিন্ট সম্পাদনা করতে এবং সরাসরি একটি Playground ইনস্ট্যান্সে চালাতে দেয়।

</div>

<!--
Through properties and [`steps`](/blueprints/steps) in the blueprint, you can configure the initial setup of your theme in the Playground instance.
-->

ব্লুপ্রিন্টের প্রপার্টি এবং [`steps`](/blueprints/steps)-এর মাধ্যমে আপনি Playground ইনস্ট্যান্সে আপনার থিমের প্রাথমিক সেটআপ কনফিগার করতে পারেন।

<!--
<div class="callout callout-info">

To provide a good demo of your theme via Playground, you may want to load it with default content that highlights the features of your theme. Check out the [Providing content for your demo](/guides/providing-content-for-your-demo) guide to learn more about this.

</div>
-->

<div class="callout callout-info">

Playground-এর মাধ্যমে আপনার থিমের একটি ভালো ডেমো প্রদানের জন্য, আপনি হয়তো এমন ডিফল্ট কনটেন্ট লোড করতে চাইবেন যা আপনার থিমের বৈশিষ্ট্যগুলো তুলে ধরে। এ বিষয়ে আরও জানতে [আপনার ডেমোর জন্য কনটেন্ট সরবরাহ করা](/guides/providing-content-for-your-demo) গাইডটি দেখুন।

</div>

<!--
### `resetData`
-->

### `resetData` {#resetdata}

<!--
With the [`resetData`](/blueprints/steps#resetData) step, you can remove the default content of a WordPress installation in order to import your own content.
-->

[`resetData`](/blueprints/steps#resetData) ধাপের মাধ্যমে আপনার নিজের কনটেন্ট ইমপোর্ট করার জন্য আপনি একটি WordPress ইনস্টলেশনের ডিফল্ট কনটেন্ট মুছে ফেলতে পারেন।

```json
"steps": [
	...,
	{
		"step": "resetData"
	},
	...
]
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)

<!--
### `writeFile`
-->

### `writeFile` {#writefile}

<!--
With the [`writeFile`](/blueprints/steps#WriteFileStep) step, you can write data to a file at a specified path. You may want to use this step to write custom PHP code in a PHP file inside the `mu-plugins` folder of the Playground WordPress instance, so the code is executed automatically when the WordPress instance is loaded.
For example, you can add a demo-specific body class that your theme can use for Playground-only styling:
-->

[`writeFile`](/blueprints/steps#WriteFileStep) ধাপের মাধ্যমে আপনি একটি নির্দিষ্ট পাথে থাকা ফাইলে ডেটা লিখতে পারেন। Playground WordPress ইনস্ট্যান্সের `mu-plugins` ফোল্ডারের ভেতরে একটি PHP ফাইলে কাস্টম PHP কোড লেখার জন্য আপনি এই ধাপটি ব্যবহার করতে পারেন, যাতে WordPress ইনস্ট্যান্স লোড হওয়ার সাথে সাথে কোডটি স্বয়ংক্রিয়ভাবে চালু হয়।
উদাহরণস্বরূপ, আপনি একটি ডেমো-নির্দিষ্ট body ক্লাস যোগ করতে পারেন যা আপনার থিম কেবল Playground-ভিত্তিক স্টাইলিংয়ের জন্য ব্যবহার করতে পারবে:

```json
"steps": [
	...,
	{
		"step": "writeFile",
		"path": "/wordpress/wp-content/mu-plugins/demo-body-class.php",
		"data": "<?php add_filter( 'body_class', function ( $classes ) { $classes[] = 'playground-demo'; return $classes; } );"
	},
	...
]
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)

<!--
### `updateUserMeta`
-->

### `updateUserMeta` {#updateusermeta}

<!--
With the [`updateUserMeta`](/blueprints/steps#updateUserMeta) step, you can update any user metadata. For example, you could update the metadata of the default `admin` user of any WordPress installation:
-->

[`updateUserMeta`](/blueprints/steps#updateUserMeta) ধাপের মাধ্যমে আপনি যেকোনো ব্যবহারকারীর মেটাডেটা আপডেট করতে পারেন। উদাহরণস্বরূপ, আপনি যেকোনো WordPress ইনস্টলেশনের ডিফল্ট `admin` ব্যবহারকারীর মেটাডেটা আপডেট করতে পারেন:

```json
"steps": [
	...,
	{
		"step": "updateUserMeta",
		"meta": {
			"first_name": "John",
			"last_name": "Doe",
			"admin_color": "modern"
		},
		"userId": 1
	},
	...
]
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L24)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L24)

<!--
### `setSiteOptions`
-->

### `setSiteOptions` {#setsiteoptions}

<!--
With the [`setSiteOptions`](/blueprints/steps#setSiteOptions) step, you can set [site options](https://developer.wordpress.org/apis/options/#available-options-by-category) such as the site name, description, or page to use for posts.
-->

[`setSiteOptions`](/blueprints/steps#setSiteOptions) ধাপের মাধ্যমে আপনি [সাইট অপশনগুলো](https://developer.wordpress.org/apis/options/#available-options-by-category) যেমন সাইটের নাম, বিবরণ বা পোস্টের জন্য কোন পেজ ব্যবহার করা হবে তা সেট করতে পারেন।

```json
"steps": [
	...,
	{
		"step": "setSiteOptions",
		"options": {
			"blogname": "Rich Tabor",
			"blogdescription": "Multidisciplinary maker specializing in the intersection of product, design and engineering. Making WordPress.",
			"show_on_front": "page",
			"page_on_front": 6,
			"page_for_posts": 2
		}
	},
	...
]
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L50)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L50)

<!--
There's also a [`siteOptions`](/blueprints/steps/shorthands#siteoptions) shorthand that can be used instead of the `setSiteOptions` step.
-->

`setSiteOptions` ধাপের পরিবর্তে ব্যবহার করার জন্য একটি [`siteOptions`](/blueprints/steps/shorthands#siteoptions) শর্টহ্যান্ডও রয়েছে।

<!--
### `plugins`
-->

### `plugins` {#plugins}

<!--
With the [`plugins`](/blueprints/steps/shorthands#plugins) shorthand you can set a list of plugins you want to be installed and activated with your theme in the Playground instance.
-->

[`plugins`](/blueprints/steps/shorthands#plugins) শর্টহ্যান্ডের মাধ্যমে আপনি Playground ইনস্ট্যান্সে আপনার থিমের সাথে যে প্লাগইনগুলো ইনস্টল ও সক্রিয় করতে চান তার একটি তালিকা সেট করতে পারেন।

```json
"plugins": ["todo-list-block", "markdown-comment-block"]
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L60)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L60)

<!--
You can also use the [`installPlugin`](/blueprints/steps#installPlugin) step to install and activate plugins for your Playground instance but the shorthand way is recommended.
-->

আপনার Playground ইনস্ট্যান্সের জন্য প্লাগইন ইনস্টল ও সক্রিয় করতে আপনি [`installPlugin`](/blueprints/steps#installPlugin) ধাপও ব্যবহার করতে পারেন, তবে শর্টহ্যান্ড পদ্ধতিটি ব্যবহার করাই ভালো।

<!--
### `login`
-->

### `login` {#login}

<!--
With the [`login`](/blueprints/steps/shorthands#login) shorthand you can launch your Playground instance with the admin user logged in.
-->

[`login`](/blueprints/steps/shorthands#login) শর্টহ্যান্ডের মাধ্যমে আপনি অ্যাডমিন ব্যবহারকারী লগ ইন করা অবস্থায় আপনার Playground ইনস্ট্যান্স লঞ্চ করতে পারেন।

```json
 "login": true,
```

<!--
[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L10)
-->

[<kbd> &nbsp; ব্লুপ্রিন্ট চালান &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> দেখুন &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L10)

<!--
You can also use the [`login`](/blueprints/steps#login) step to launch your Playground instance logged in with any specific user.
-->

যেকোনো নির্দিষ্ট ব্যবহারকারী হিসেবে লগ ইন করা অবস্থায় Playground ইনস্ট্যান্স লঞ্চ করতে আপনি [`login`](/blueprints/steps#login) ধাপও ব্যবহার করতে পারেন।

<!--
<div class="callout callout-tip">

The ["Stylish Press"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/stylish-press) and ["Loading, activating, and configuring a theme from a GitHub repository"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/install-activate-setup-theme-from-gh-repo) examples from the [Blueprints Gallery](https://wordpress.github.io/blueprints/) are great references for loading, activating, importing content, and configuring a block theme on a Playground instance.

</div>
-->

<div class="callout callout-tip">

[Blueprints Gallery](https://wordpress.github.io/blueprints/) থেকে ["Stylish Press"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/stylish-press) এবং ["Loading, activating, and configuring a theme from a GitHub repository"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/install-activate-setup-theme-from-gh-repo) উদাহরণ দুটি Playground ইনস্ট্যান্সে একটি ব্লক থিম লোড, সক্রিয়, কনটেন্ট ইমপোর্ট এবং কনফিগার করার জন্য চমৎকার রেফারেন্স।

</div>

<!--
## Theme development
-->

## থিম ডেভেলপমেন্ট {#theme-development}

<!--
### Local theme development and testing with Playground
-->

### Playground-এর সাথে স্থানীয় থিম ডেভেলপমেন্ট এবং টেস্টিং {#local-theme-development-and-testing-with-playground}

<!--
From the root folder of a block theme's code, you can quickly load locally a Playground instance with that theme loaded and activated. You can do that by launching, in a theme directory, the [`@wp-playground/cli` command](/developers/local-development/wp-playground-cli) from your preferred command line program or the [Visual Code Studio extension](/developers/local-development/vscode-extension) from the [Visual Studio Code](https://code.visualstudio.com/) IDE.

For example:
-->

একটি ব্লক থিমের কোডের রুট ফোল্ডার থেকে আপনি দ্রুত সেই থিমটি লোড ও সক্রিয় থাকা অবস্থায় স্থানীয়ভাবে একটি Playground ইনস্ট্যান্স চালু করতে পারেন। এর জন্য থিম ডিরেক্টরির ভেতর থেকে আপনার পছন্দের কমান্ড লাইন প্রোগ্রামে [`@wp-playground/cli` কমান্ড](/developers/local-development/wp-playground-cli) অথবা [Visual Studio Code](https://code.visualstudio.com/) IDE থেকে [Visual Studio Code এক্সটেনশনটি](/developers/local-development/vscode-extension) চালু করতে পারেন।

উদাহরণস্বরূপ:

```
git clone git@github.com:WordPress/community-themes.git
cd community-themes/blue-note
npx @wp-playground/cli server --auto-mount
```

<!--
### Design your theme using the WordPress UI and save your changes as Pull Requests
-->

### WordPress UI ব্যবহার করে আপনার থিম ডিজাইন করুন এবং পরিবর্তনগুলো Pull Request হিসেবে সংরক্ষণ করুন {#design-your-theme-using-the-wordpress-ui-and-save-your-changes-as-pull-requests}

<!--
You can connect your Playground instance to a GitHub repository and create a Pull Request with the changes you’ve done through the WordPress UI in the Playground instance, leveraging the [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) plugin. You can also make changes to that theme and export a zip.

Note that you'll need the [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) plugin installed and activated in the Playground instance in order to use this workflow.
-->

[Create Block Theme](https://wordpress.org/plugins/create-block-theme/) প্লাগইন ব্যবহার করে আপনি আপনার Playground ইনস্ট্যান্সকে একটি GitHub রিপোজিটরির সাথে সংযুক্ত করতে পারেন এবং Playground ইনস্ট্যান্সে WordPress UI-এর মাধ্যমে করা পরিবর্তনগুলো দিয়ে একটি পুল রিকোয়েস্ট তৈরি করতে পারেন। আপনি সেই থিমে পরিবর্তন করে একটি ZIP ফাইল হিসেবেও এক্সপোর্ট করতে পারেন।

মনে রাখবেন, এই ওয়ার্কফ্লোটি ব্যবহার করার জন্য Playground ইনস্ট্যান্সে [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) প্লাগইনটি ইনস্টল ও সক্রিয় থাকা প্রয়োজন।

<iframe width="800" src="https://www.youtube.com/embed/94KnoFhQg1g" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<p></p>

<!--
<div class="callout callout-tip">

Check [About Playground &gt; Build &gt; Save changes done on a Block Theme and create GitHub Pull Requests](/about/build#save-changes-done-on-a-block-theme-and-create-github-pull-requests) for more info.

</div>
-->

<div class="callout callout-tip">

আরও তথ্যের জন্য [Playground সম্পর্কে &gt; তৈরি করুন &gt; ব্লক থিমে করা পরিবর্তনগুলো সংরক্ষণ করুন এবং GitHub পুল রিকোয়েস্ট তৈরি করুন](/about/build#save-changes-done-on-a-block-theme-and-create-github-pull-requests) দেখুন।

</div>

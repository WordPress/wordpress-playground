---
sidebar_position: 8
title: उदाहरणे
slug: /blueprints/examples
description: थिम्स इन्स्टॉल करणे, PHP चालवणे आणि फीचर्स सक्षम करणे यांसारख्या विविध कामांसाठी व्यावहारिक ब्लूप्रिंट उदाहरणांची गॅलरी.
---

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

# ब्लूप्रिंट्स उदाहरणे {#blueprints-examples}

<!--
# Blueprints Examples
-->

<div class="callout callout-tip">

विविध सेटअप्ससह वर्डप्रेस साईट सुरू करण्यासाठी वर्डप्रेस प्लेग्राउंडच्या वापराची प्रत्यक्ष कोड उदाहरणे पाहण्यासाठी [ब्लूप्रिंट्स गॅलरी](https://wordpress.github.io/blueprints/) पहा.

<!--
Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups.
-->

</div>

ब्लूप्रिंट्स वापरून आपण करू शकता अशा काही भन्नाट गोष्टी पाहूया.

<!--
Let's see some cool things you can do with Blueprints.
-->

## थिम आणि प्लगईन इन्स्टॉल करा {#install-a-theme-and-a-plugin}

<!--
## Install a Theme and a Plugin
-->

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

## `meta` ऑब्जेक्ट {#the-meta-object}

<!--
## The `meta` object
-->

ऐच्छिक `meta` ऑब्जेक्ट आपल्या ब्लूप्रिंटविषयी वर्णनात्मक माहिती पुरवतो. ब्लूप्रिंट कसा चालतो यावर त्याचा परिणाम होत नसला, तरी गॅलरीज, ब्लूप्रिंट सिलेक्टर्स आणि [वर्डप्रेस स्टुडिओ](https://developer.wordpress.com/studio/) व [ब्लूप्रिंट्स गॅलरी](https://wordpress.github.io/blueprints/) यांसारख्या एकात्मिक साधनांमध्ये दाखवण्यासाठी ही माहिती अत्यंत महत्त्वाची आहे.

<!--
The optional `meta` object provides descriptive information about your Blueprint. While it doesn't affect how the Blueprint executes, this information is crucial for display purposes in galleries, Blueprint selectors, and integrated tools like [WordPress Studio](https://developer.wordpress.com/studio/) and [Blueprints Gallery](https://wordpress.github.io/blueprints/).
-->

### प्रॉपर्टीज {#properties}

<!--
### Properties
-->

| फील्ड             | प्रकार          | वर्णन                                                          |
| :---------------- | :-------------- | :------------------------------------------------------------- |
| **`title`**       | `string`        | ब्लूप्रिंटचे छोटे, सहज वाचता येणारे नाव.                       |
| **`description`** | `string`        | सेटअप स्पष्ट करणारा थोडक्यात सारांश.                           |
| **`author`**      | `string`        | निर्मात्याचे नाव किंवा हँडल.                                   |
| **`categories`**  | `array<string>` | ब्लूप्रिंट्स फिल्टर आणि गटबद्ध करण्यासाठी वापरले जाणारे टॅग्स. |

<!--
| Field             | Type            | Description                                      |
| :---------------- | :-------------- | :----------------------------------------------- |
| **`title`**       | `string`        | A short, human-readable name for the Blueprint.  |
| **`description`** | `string`        | A brief summary explaining the setup.            |
| **`author`**      | `string`        | The name or handle of the creator.               |
| **`categories`**  | `array<string>` | Tags used for filtering and grouping Blueprints. |
-->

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

## कस्टम PHP कोड चालवा {#run-custom-php-code}

<!--
## Run custom PHP code
-->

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

## वर्डप्रेसशिवाय Symfony चालवा {#run-symfony-without-wordpress}

<!--
## Run Symfony without WordPress
-->

ब्लूप्रिंट्स वर्डप्रेस डाउनलोड वगळून स्वतंत्र PHP ॲप बूट करू शकतात. हे उदाहरण Composer डिपेंडन्सीज आधीच इन्स्टॉल केलेले बंडल केलेले Symfony ॲप लोड करते, त्यामुळे ते Git रिपॉझिटरी क्लोन न करता किंवा ब्राउझरमध्ये Node/Sass बिल्ड न चालवता सुरू होते.

<!--
Blueprints can also skip the WordPress download and boot a standalone PHP app.
This example loads a bundled Symfony app with Composer dependencies already
installed, so it starts without cloning a Git repository or running a Node/Sass
build in the browser.
-->

हे ॲप Symfony ॲट्रिब्यूट रूट्स, ऑटोवायर्ड सर्व्हिसेस, Twig आणि HttpClient यांचे प्रात्यक्षिक दाखवते. त्याचे लँडिंग पेज प्लेग्राउंड फाईल ब्राउझर आणि ब्लूप्रिंट व्ह्यूअर कुठे उघडायचे हेही स्पष्ट करते.

<!--
The app demonstrates Symfony attribute routes, autowired services, Twig, and
HttpClient. Its landing page also explains where to open the Playground file
browser and Blueprint viewer.
-->

<BlueprintExample
	title="Blueprint URL"
	blueprintUrl="https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/symfony-package-radar/blueprint.json"
/>

## गुटेनबर्ग एक्सपेरिमेंट्स पेजवरील पर्याय सक्षम करा {#enable-an-option-on-the-gutenberg-experiments-page}

<!--
## Enable an option on the Gutenberg Experiments page
-->

येथे: "new admin views" फीचर चालू करा.

<!--
Here: Switch on the "new admin views" feature.
-->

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

## टर्मिनल आणि प्लेग्राउंडमधून WP-CLI सोबत कसे काम करावे {#how-to-work-with-wp-cli-from-the-terminal-and-playground}

<!--
## How to work with WP-CLI from the terminal and Playground
-->

आपण प्लेग्राउंड इन्स्टन्सवर WP-CLI कमांड्स आपल्या टर्मिनलमधून किंवा थेट ब्लूप्रिंटमधून चालवू शकता.

<!--
You can run WP-CLI commands on a Playground instance either from your terminal or directly within a Blueprint.
-->

आपले टर्मिनल वापरण्यासाठी, आधी आपल्याला `/wordpress/` डिरेक्टरी माउंट करावी लागेल आणि SQLite डेटाबेस इंटिग्रेशन कॉन्फिगर केलेले असल्याची खात्री करावी लागेल. याचे कारण, माउंट केलेल्या साईटवर प्लेग्राउंडचा अंतर्गत डेटाबेस टिकून राहत नाही, त्यामुळे आपल्याला ब्लूप्रिंटद्वारे डेटाबेस प्लगईन स्पष्टपणे इन्स्टॉल करावे लागते. यामुळे WP-CLI ला वर्डप्रेस इन्स्टॉलेशन ओळखता येते आणि त्याच्या डेटाबेसशी कनेक्ट होता येते.

<!--
To use your terminal, you must first mount the `/wordpress/` directory and ensure the SQLite database integration is configured. This is because Playground's internal database doesn't persist on a mounted site, so you must explicitly install the database plugin via a Blueprint. This allows WP-CLI to recognize the WordPress installation and connect to its database.
-->

<div class="callout callout-info">

आपण ब्लूप्रिंट फाईलमध्ये स्टेप्स म्हणून WP-CLI कमांड्स चालवत असल्यास, हा मॅन्युअल सेटअप आवश्यक नाही.

<!--
If you run WP-CLI commands as steps within your Blueprint file, this manual setup is not needed.
-->

</div>

पुढील ब्लूप्रिंट स्निपेट हा सेटअप हाताळतो:

<!--
The following Blueprint snippet handles this setup:
-->

<BlueprintExample blueprint={{
    "plugins": [ "sqlite-database-integration" ]
}} />

हे का आवश्यक आहे याच्या तपशीलवार स्पष्टीकरणासाठी, [ब्लूप्रिंट्सचे ट्रबलशूटिंग आणि डीबगिंग](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) विभाग पहा.

<!--
For a detailed explanation of why this is needed, refer to the [Troubleshoot and Debug Blueprints](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) section.
-->

## उत्पादनाचा डेमो दाखवा {#showcase-a-product-demo}

<!--
## Showcase a product demo
-->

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

## नेटवर्किंग सक्षम करा {#enable-networking}

<!--
## Enable networking
-->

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

## प्रत्येक रिक्वेस्टवर PHP कोड लोड करा (mu-plugin) {#load-php-code-on-every-request-mu-plugin}

<!--
## Load PHP code on every request (mu-plugin)
-->

`mu-plugins` मध्ये कोड जोडण्यासाठी `writeFile` स्टेप वापरा, जिथे तो प्रत्येक रिक्वेस्टवर चालतो.

<!--
Use the `writeFile` step to add code to `mu-plugins`, where it runs on every request.
-->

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

## कोड एडिटर (गुटेनबर्ग ब्लॉक म्हणून) {#code-editor-as-a-gutenberg-block}

<!--
## Code editor (as a Gutenberg block)
-->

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

आपण आपली स्वतःची ब्लूप्रिंट उदाहरणे [ह्या खास विकीमध्ये](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples) शेअर करू शकता.

<!--
You can share your own Blueprint examples in [this dedicated wiki](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples).
-->

## वर्डप्रेसची जुनी आवृत्ती लोड करा {#load-an-older-wordpress-version}

<!--
## Load an older WordPress version
-->

प्लेग्राउंडसोबत वर्डप्रेसच्या फक्त काही अलीकडच्या रिलीझेस येतात. आपल्याला जुनी आवृत्ती वापरायची असल्यास, हा ब्लूप्रिंट आपल्याला मदत करू शकतो: `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"` मधील आवृत्ती क्रमांक `6.2.1` वरून आपल्याला लोड करायच्या असलेल्या रिलीझमध्ये बदला.

<!--
Playground only ships with a few recent WordPress releases. If you need to use an older version, this Blueprint can help you: change the version number in `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"` from `6.2.1` to the release you want to load.
-->

**टीप:** SQLite इंटिग्रेशन प्लगईनमुळे, समर्थित असलेली सर्वात जुनी वर्डप्रेस आवृत्ती `6.2.1` आहे.

<!--
**Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin.
-->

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

## trunk किंवा विशिष्ट कमिटमधून वर्डप्रेस चालवा. {#run-wordpress-from-trunk-or-a-specific-commit}

<!--
## Run WordPress from trunk or a specific commit.
-->

वर्डप्रेस प्लेग्राउंड [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub रिपॉझिटरीमधील `trunk` (सर्वात नवीन कमिट), विशिष्ट ब्रँचचा HEAD किंवा विशिष्ट कमिट चालवू शकते.

<!--
WordPress Playground can run `trunk` (the latest commit), the HEAD of a specific branch or a specific commit from the [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub repository.
-->

आपण `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"` मध्ये रेफरन्स निर्दिष्ट करू शकता.

<!--
You can specify the reference in `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"`.
-->

एखाद्या विशिष्ट ब्रँचचा सर्वात नवीन कमिट निर्दिष्ट करण्यासाठी, आपण रेफरन्स ब्रँचच्या आवृत्ती क्रमांकात बदलू शकता, उदा. `6.6`. विशिष्ट कमिट चालवण्यासाठी, आपण [WordPress/WordPress](https://github.com/WordPress/WordPress) मधील कमिट हॅश वापरू शकता, उदा. `7d7a52367dee9925337e7d901886c2e9b21f70b6`.

<!--
To specify the latest commit of a particular branch, you can change the reference to the branch version number, eg `6.6`. To run a specific commit, you can use the commit hash from [WordPress/WordPress](https://github.com/WordPress/WordPress), eg `7d7a52367dee9925337e7d901886c2e9b21f70b6`.
-->

**टीप:** SQLite इंटिग्रेशन प्लगईनमुळे, समर्थित असलेली सर्वात जुनी वर्डप्रेस आवृत्ती `6.2.1` आहे.

<!--
**Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin.
-->

<BlueprintExample blueprint={{
    "landingPage": "/wp-admin",
	"login" : true,
	"preferredVersions" : {
		"php": "8.3",
		"wp": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"
	}
}} />

## ब्लूप्रिंट बंडल्स वापरणे {#using-blueprint-bundles}

<!--
## Using Blueprint Bundles
-->

ब्लूप्रिंट बंडलमधील बंडल केलेली संसाधने वापरणाऱ्या ब्लूप्रिंटचे उदाहरण हे आहे:

<!--
Here's an example of a Blueprint that uses bundled resources from a Blueprint bundle:
-->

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

हा ब्लूप्रिंट बंडल पुढील फाईल्स असलेली ZIP फाईल असेल:

<!--
This Blueprint bundle would be zip file containing the following files:
-->

- `/blueprint.json` - वर दिलेले ब्लूप्रिंट डिक्लरेशन
- `/my-theme.zip` - थिम पॅकेज
- `/my-plugin.zip` - प्लगईन पॅकेज
- `/assets/custom-page.html` - कस्टम HTML फाईल

<!--
- `/blueprint.json` - The blueprint declaration outlined above
- `/my-theme.zip` - A theme package
- `/my-plugin.zip` - A plugin package
- `/assets/custom-page.html` - A custom HTML file
-->

आपण हा ब्लूप्रिंट बंडल पुढीलप्रमाणे वापरू शकता:

<!--
You can use this Blueprint bundle by:
-->

1. ह्या फाईल्स आणि blueprint.json सह ZIP फाईल तयार करा
2. ZIP फाईल सर्व्हरवर होस्ट करा
3. ती `?blueprint-url=https://example.com/my-blueprint-bundle.zip` सह लोड करा

<!--
1. Creating a ZIP file with these files and the blueprint.json
2. Hosting the ZIP file on a server
3. Loading it with `?blueprint-url=https://example.com/my-blueprint-bundle.zip`
-->

ब्लूप्रिंट बंडल्सविषयी अधिक माहितीसाठी, [ब्लूप्रिंट बंडल्स](/blueprints/bundles) डॉक्युमेन्टेशन पहा.

<!--
For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation.
-->

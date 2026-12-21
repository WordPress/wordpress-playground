---
title: डेव्हलपर्ससाठी झटपट सुरुवात मार्गदर्शक
slug: /developers/build-your-first-app
description: वर्डप्रेस एम्बेड करणे, प्लगईन्स इन्स्टॉल करणे, पीआर चे प्रिव्ह्यू पाहणे आणि प्लेग्राउंड API वापरून ॲप्स तयार करणे यासाठीचे व्यावहारिक मार्गदर्शक.
---

# डेव्हलपर्ससाठी झटपट सुरुवात मार्गदर्शक

<!--
# Quick Start Guide for Developers
-->

वर्डप्रेस प्लेग्राउंड प्रोग्राम करता येणारे साधन म्हणून तयार केले आहे. त्याच्यासोबत आपण काय करू शकता याची काही उदाहरणे खाली दिली आहेत. चर्चा केलेल्या प्रत्येक API चे सविस्तर वर्णन [API विभागात](/developers/apis/) दिले आहे:

<!--
WordPress Playground was created as a programmable tool. Below you'll find a few examples of what you can do with it. Each discussed API is described in detail in the [APIs section](/developers/apis/):
-->

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

## आपल्या वेबसाईटवर वर्डप्रेस एम्बेड करा {#embed-wordpress-on-your-website}

<!--
## Embed WordPress on your website
-->

प्लेग्राउंड आपल्या वेबसाईटवर HTML `<iframe>` टॅग वापरून पुढीलप्रमाणे एम्बेड करता येते:

<!--
Playground can be embedded on your website using the HTML `<iframe>` tag as follows:
-->

```html
<iframe src="https://playground.wordpress.net/"></iframe>
```

प्रत्येक अभ्यागताला मोफत स्वतःचा खाजगी वर्डप्रेस इन्स्टन्स मिळेल. त्यानंतर आपण [प्लेग्राउंड API](/developers/apis/) पैकी एक वापरून तो सानुकूल करू शकता.

<!--
Every visitor will get their own private WordPress instance for free. You can then customize it using one of the [Playground APIs](/developers/apis/).
-->

<div class="callout callout-warning">

**डेमो साईटबाबत काळजी घ्या**

<!--
**Careful with the demo site**
-->

https://playground.wordpress.net ही साईट समुदायाला पाठबळ देण्यासाठी आहे, पण रहदारी लक्षणीयरीत्या वाढल्यास ती चालू राहील याची कोणतीही हमी नाही.

<!--
The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.
-->

आपल्याला विशिष्ट उपलब्धता हवी असल्यास, आपण [स्वतःचे वर्डप्रेस प्लेग्राउंड होस्ट](/developers/architecture/host-your-own-playground) करावे.

<!--
If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).
-->

</div>

## एम्बेड केलेली वेबसाईट नियंत्रित करा {#control-the-embedded-website}

<!--
## Control the embedded website
-->

iframe मधील वेबसाईट नियंत्रित करण्यासाठी वर्डप्रेस प्लेग्राउंड तीन API पुरवते. ह्या विभागातील सर्व उदाहरणे यांपैकी एकाने तयार केली आहेत:

<!--
WordPress Playground provides three APIs you can use to control the iframed website. All the examples in this section are built using one of these:
-->

- [Query API](/developers/apis/query-api) फक्त क्वेरी पॅरामीटर्स वापरून मूलभूत क्रिया करण्यास सक्षम करते
- [ब्लूप्रिंट्स API](/blueprints) साध्या JSON फाईलद्वारे आपल्याला उत्तम प्रमाणात नियंत्रण देते
- [JavaScript API](/developers/apis/javascript-api) `playground.wordpress.net` वरून लोड केलेल्या किंवा npm मधून इन्स्टॉल केलेल्या JavaScript क्लायंटद्वारे आपल्याला संपूर्ण नियंत्रण देते

<!--
- [Query API](/developers/apis/query-api) enables basic operations using only query parameters
- [Blueprints API](/blueprints) gives you a great degree of control with a simple JSON file
- [JavaScript API](/developers/apis/javascript-api) gives you full control via a JavaScript client loaded from `playground.wordpress.net` or installed from npm
-->

ह्यांपैकी प्रत्येक API विषयी अधिक माहिती [API आढावा विभागात](/developers/apis/) वाचा.

<!--
Learn more about each of these APIs in the [APIs overview section](/developers/apis/).
-->

## वर्डप्रेस डिरेक्टरीमधील प्लगईन किंवा थिम दाखवा {#showcase-a-plugin-or-theme-from-wordpress-directory}

<!--
## Showcase a plugin or theme from WordPress directory
-->

आपण फक्त URL पॅरामीटर्स वापरून वर्डप्रेस डिरेक्टरीमधून प्लगईन्स आणि थिम्स इन्स्टॉल करू शकता. हा iframe `coblocks` आणि `friends` प्लगईन्स आणि `pendant` थिम आधीच इन्स्टॉल करतो.
ह्याला [Query API](/developers/apis/query-api/) म्हणतात आणि त्याविषयी अधिक माहिती आपण [इथे](/developers/apis/query-api/) जाणून घेऊ शकता.

<!--
You can install plugins and themes from the WordPress directory with only URL parameters. This iframe preinstalls the `coblocks` and `friends` plugins and the `pendant` theme.
This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/).
-->

```html
<iframe src="https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant"></iframe>
```

## कोणताही प्लगईन किंवा थिम दाखवा {#showcase-any-plugin-or-theme}

<!--
## Showcase any plugin or theme
-->

आपला प्लगईन वर्डप्रेस डिरेक्टरीमध्ये नसेल तर?

<!--
What if your plugin is not in the WordPress directory?
-->

तरीही आपण [JSON ब्लूप्रिंट्स](/blueprints) वापरून तो प्लेग्राउंडवर दाखवू शकता. उदाहरणार्थ, ही ब्लूप्रिंट आपल्या वेबसाईटवरून एक प्लगईन आणि एक थिम डाउनलोड करून इन्स्टॉल करेल आणि काही सुरुवातीचा मजकूरही इम्पोर्ट करेल:

<!--
You can still showcase it on Playground by using [JSON Blueprints](/blueprints). For example, this Blueprint would download and install a plugin and a theme from your website and also import some starter content:
-->

```json
{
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
		}
	]
}
```

अधिक जाणून घेण्यासाठी [ब्लूप्रिंट्ससह सुरुवात](/blueprints/getting-started) पाहा.

<!--
See [getting started with Blueprints](/blueprints/getting-started) to learn more.
-->

## आपल्या रिपॉझिटरीमधील पुल रिक्वेस्ट्सचे प्रिव्ह्यू पाहा {#preview-pull-requests-from-your-repository}

<!--
## Preview pull requests from your repository
-->

आपण रिपॉझिटरी कोडचे प्रिव्ह्यू दोन प्रकारे पाहू शकता: `git:directory` वापरून थेट, किंवा आपल्या CI पाइपलाइनमधील `.zip` कडे निर्देश करून. [ब्लूप्रिंट्स](/blueprints) वापरून `git:directory` पद्धत अशी आहे:

<!--
You can preview repository code two ways: directly with `git:directory`, or by pointing to a `.zip` from your CI pipeline. Here's the `git:directory` approach using [Blueprints](/blueprints):
-->

```json
{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "git:directory",
				"url": "https://github.com/my-user/my-repo",
				"ref": "refs/pull/1/head",
				"refType": "refname"
			},
			"options": {
				"activate": true
			},
			"progress": {
				"caption": "Installing plugin from my-user/my-repo PR #1"
			}
		}
	]
}
```

वरील कोडमध्ये, तो `url` वर असलेल्या रिपॉझिटरीमधून प्लगईन इन्स्टॉल करेल, आणि ब्रँच शोधण्यासाठीचा संदर्भ `refType` आहे; ह्या उदाहरणात तो `refname` वापरेल, पण तो `branch`, `tag` आणि `commit` देखील वापरू शकतो.

<!--
In the code above, it will install a plugin from a repository located at the `url`, and the reference to find the branch is `refType`; in this case, it will use `refname`, but it can also use `branch`, `tag`, and `commit`.
-->

<div class="callout callout-tip">

आपण [प्रिव्ह्यू लिंक्स तयार करण्यासाठी गिटहब ॲक्शन](/guides/github-action-pr-preview) वापरून ही प्रक्रिया स्वयंचलित करू शकता, ज्यामुळे प्रक्रिया अधिक सोपी होईल.

<!--
You can automate this process using the [GitHub Action to generate preview links](/guides/github-action-pr-preview), which will help streamline the process.
-->

</div>

`.zip` फाईल लोड करणे हा आपल्या प्रोजेक्टचे प्रिव्ह्यू पाहण्याचा दुसरा पर्याय आहे. [गटेनबर्ग पीआर प्रिव्ह्यूअरचे लाइव्ह उदाहरण](https://playground.wordpress.net/gutenberg.html) पाहा.

<!--
Loading a `.zip` file is another alternative for previewing your project. See the [live example of Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html).
-->

प्लेग्राउंडचा पीआर प्रिव्ह्यूअर म्हणून वापर करण्यासाठी आपल्याला हे लागेल:

<!--
To use Playground as a PR previewer, you need:
-->

- आपला प्लगईन किंवा थिम बंडल करणारी CI पाइपलाइन
- तयार झालेल्या `.zip` फाईलला सार्वजनिक प्रवेश

<!--
- A CI pipeline that bundles your plugin or theme
- Public access to the generated `.zip` file
-->

ह्या zip बंडल्समध्ये आणि सामान्य वर्डप्रेस प्लगईन्समध्ये काहीही फरक नाही, म्हणजेच आपण [JSON ब्लूप्रिंट्स](/blueprints) API वापरून त्यांना प्लेग्राउंडमध्ये इन्स्टॉल करू शकता. आपण https://your-site.com/pull-request-1234.zip सारखा एंडपॉइंट उपलब्ध करून दिला की, पुढील ब्लूप्रिंट बाकीचे काम करेल:

<!--
Those zip bundles aren't any different from regular WordPress Plugins, which means you can install them in Playground using the [JSON Blueprints](/blueprints) API. Once you expose an endpoint like https://your-site.com/pull-request-1234.zip, the following Blueprint will do the rest:
-->

```json
{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://your-site.com/pull-request-1234.zip"
			}
		}
	]
}
```

अधिकृत प्लेग्राउंड डेमो गटेनबर्ग रिपॉझिटरीमधील पुल रिक्वेस्ट्सचे प्रिव्ह्यू पाहण्यासाठी हीच पद्धत वापरतो:

<!--
The official Playground demo uses this technique to preview pull requests from the Gutenberg repository:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample
blueprint={{
	"landingPage": "/wp-admin/plugins.php?test=42test",
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		},
		{
			"step": "writeFile",
			"path": "/tmp/gutenberg.zip",
			"data": {
				"resource": "url",
				"url": "/plugin-proxy.php?org=WordPress&repo=gutenberg&workflow=Build%20Gutenberg%20Plugin%20Zip&artifact=gutenberg.zip&pr=60819",
				"caption": "Downloading Gutenberg PR 60819"
			},
			"progress": {
				"weight": 2,
				"caption": "Applying Gutenberg PR 60819"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "vfs",
				"path": "/tmp/gutenberg.zip"
			}
		}
	]
	}} />

### वर्डप्रेस कोअर आणि गटेनबर्ग ब्रँचेस किंवा पीआर चे प्रिव्ह्यू पाहा {#preview-wordpress-core-and-gutenberg-branches-or-prs}

<!--
### Preview WordPress Core and Gutenberg Branches or PRs
-->

आपण Query API पॅरामीटर्स वापरून वर्डप्रेस कोअर आणि गटेनबर्ग रिपॉझिटरीजमधील विशिष्ट पुल रिक्वेस्ट्सचे प्रिव्ह्यू पाहू शकता. गटेनबर्ग ब्रँचेसचे प्रिव्ह्यू पाहण्यासाठी `gutenberg-branch` पॅरामीटरचाही पर्याय आहे. पीआर तयार न करता नवीनतम trunk बदल किंवा विशिष्ट फीचर ब्रँचेस तपासण्यासाठी हे उपयुक्त आहे.

<!--
You can preview specific pull requests from WordPress Core and Gutenberg repositories using Query API parameters. Gutenberg branches also have an alternative to preview them with the parameter `gutenberg-branch`. This is useful for testing the latest trunk changes or specific feature branches without creating a PR.
-->

- विशिष्ट वर्डप्रेस कोअर पीआर चे प्रिव्ह्यू: `https://playground.wordpress.net/?core-pr=9500`
- विशिष्ट गटेनबर्ग पीआर चे प्रिव्ह्यू: `https://playground.wordpress.net/?gutenberg-pr=73010`
- गटेनबर्ग trunk ब्रँचचे प्रिव्ह्यू: `https://playground.wordpress.net/?gutenberg-branch=trunk`

<!--
- Preview a specific WordPress Core PR: `https://playground.wordpress.net/?core-pr=9500`
- Preview a specific Gutenberg PR: `https://playground.wordpress.net/?gutenberg-pr=73010`
- Preview the Gutenberg trunk branch: `https://playground.wordpress.net/?gutenberg-branch=trunk`
-->

## कंपॅटिबिलिटी टेस्टिंग एन्व्हायर्नमेंट तयार करा {#build-a-compatibility-testing-environment}

<!--
## Build a compatibility testing environment
-->

प्लेग्राउंडमध्ये PHP आणि वर्डप्रेसच्या आवृत्त्या कॉन्फिगर करून आपला प्लगईन त्या सर्व आवृत्त्यांमध्ये तपासा. प्रकाशनापूर्वी सुसंगतता पडताळण्यास हे मदत करते.

<!--
Test your plugin across PHP and WordPress versions by configuring them in Playground. This helps you verify compatibility before release.
-->

Query API सह आपण URL मध्ये फक्त `php` आणि `wp` क्वेरी पॅरामीटर्स जोडाल:

<!--
With the Query API, you'd simply add the `php` and `wp` query parameters to the URL:
-->

```html
<iframe src="https://playground.wordpress.net/?php=8.3&wp=6.1"></iframe>
```

JSON ब्लूप्रिंट्ससह आपण `preferredVersions` प्रॉपर्टी वापराल:

<!--
With JSON Blueprints, you'd use the `preferredVersions` property:
-->

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.1"
	}
}
```

## ब्राउझरमध्ये PHP कोड चालवा {#run-php-code-in-the-browser}

<!--
## Run PHP code in the browser
-->

JavaScript API `run()` मेथड पुरवते, जिचा वापर करून आपण ब्राउझरमध्ये PHP कोड चालवू शकता. हे उदाहरण क्लायंट थेट `playground.wordpress.net` वरून लोड करते, त्यामुळे npm इन्स्टॉलेशन किंवा बिल्ड स्टेपची गरज नाही. सेटअप सूचना आणि npm पर्यायासाठी [JavaScript API झटपट सुरुवात](/developers/apis/javascript-api#quick-start) पाहा.

<!--
The JavaScript API provides the `run()` method which you can use to run PHP code in the browser. This example loads the client directly from `playground.wordpress.net`, so no npm installation or build step is required. See the [JavaScript API quick start](/developers/apis/javascript-api#quick-start) for setup instructions and the npm alternative.
-->

```html
<iframe id="wp"></iframe>
<script type="module">
	const { startPlaygroundWeb } = await import('https://playground.wordpress.net/client/index.js');

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: 'https://playground.wordpress.net/remote.html',
	});
	await client.isReady();
	await client.run({
		code: `<?php
		require("/wordpress/wp-load.php");

		update_option("blogname", "Playground is really cool!");
		echo "Site title updated!";
		`,
	});
	await client.goTo('/');
</script>
```

Monaco किंवा CodeMirror सारख्या कोड एडीटरसह ते एकत्र केल्यास आपल्याला [ह्या लेखातील](https://adamadam.blog/2023/02/16/how-to-modify-html-in-a-php-wordpress-plugin-using-the-new-tag-processor-api/) सारखे लाइव्ह कोड स्निपेट्स मिळतील!

<!--
Combine that with a code editor like Monaco or CodeMirror, and you'll get live code snippets like in [this article](https://adamadam.blog/2023/02/16/how-to-modify-html-in-a-php-wordpress-plugin-using-the-new-tag-processor-api/)!
-->

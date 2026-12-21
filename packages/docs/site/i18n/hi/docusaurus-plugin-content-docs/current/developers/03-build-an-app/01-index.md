---
title: डेवलपर्स के लिए क्विक स्टार्ट गाइड
slug: /developers/build-your-first-app
description: Playground API से WordPress एम्बेड करने, प्लगइन इंस्टॉल करने, PR का प्रीव्यू देखने और ऐप बनाने की प्रैक्टिकल गाइड।
---

<!-- # Quick Start Guide for Developers -->

# डेवलपर्स के लिए क्विक स्टार्ट गाइड

<!-- WordPress Playground was created as a programmable tool. Below you'll find a few examples of what you can do with it. Each discussed API is described in detail in the [APIs section](/developers/apis/): -->

WordPress Playground को एक प्रोग्राम किए जा सकने वाले टूल के रूप में बनाया गया है। नीचे कुछ उदाहरण हैं कि आप इससे क्या-क्या कर सकते हैं। यहाँ बताए गए हर API की पूरी जानकारी [API सेक्शन](/developers/apis/) में है:

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

<!-- ## Embed WordPress on your website -->

## अपनी वेबसाइट पर WordPress एम्बेड करें {#embed-wordpress-on-your-website}

<!-- Playground can be embedded on your website using the HTML `<iframe>` tag as follows: -->

Playground को HTML `<iframe>` टैग से अपनी वेबसाइट पर इस तरह एम्बेड किया जा सकता है:

```html
<iframe src="https://playground.wordpress.net/"></iframe>
```

<!-- Every visitor will get their own private WordPress instance for free. You can then customize it using one of the [Playground APIs](/developers/apis/). -->

हर विज़िटर को मुफ़्त में अपना निजी WordPress इंस्टेंस मिलेगा। इसके बाद आप किसी एक [Playground API](/developers/apis/) से उसे अपनी ज़रूरत के हिसाब से बदल सकते हैं।

<div class="callout callout-warning">

<!-- **Careful with the demo site** -->

**डेमो साइट को लेकर सावधान रहें**

<!-- The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly. -->

https://playground.wordpress.net पर मौजूद साइट समुदाय की मदद के लिए है, लेकिन ट्रैफ़िक बहुत ज़्यादा बढ़ने पर इसके चलते रहने की कोई गारंटी नहीं है।

<!-- If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground). -->

अगर आपको भरोसेमंद उपलब्धता चाहिए, तो आपको [अपना खुद का WordPress Playground होस्ट करना](/developers/architecture/host-your-own-playground) चाहिए।

</div>

<!-- ## Control the embedded website -->

## एम्बेड की गई वेबसाइट को नियंत्रित करें {#control-the-embedded-website}

<!-- WordPress Playground provides three APIs you can use to control the iframed website. All the examples in this section are built using one of these: -->

iframe में चल रही वेबसाइट को नियंत्रित करने के लिए WordPress Playground तीन API देता है। इस सेक्शन के सभी उदाहरण इन्हीं में से किसी एक से बने हैं:

<!-- - [Query API](/developers/apis/query-api) enables basic operations using only query parameters
- [Blueprints API](/blueprints) gives you a great degree of control with a simple JSON file
- [JavaScript API](/developers/apis/javascript-api) gives you full control via a JavaScript client loaded from `playground.wordpress.net` or installed from npm -->

- [Query API](/developers/apis/query-api) से सिर्फ़ क्वेरी पैरामीटर के ज़रिए बुनियादी काम किए जा सकते हैं
- [Blueprints API](/blueprints) एक आसान JSON फ़ाइल से आपको काफ़ी नियंत्रण देता है
- [JavaScript API](/developers/apis/javascript-api) एक JavaScript क्लाइंट के ज़रिए आपको पूरा नियंत्रण देता है, जिसे `playground.wordpress.net` से लोड किया जाता है या npm से इंस्टॉल किया जाता है

<!-- Learn more about each of these APIs in the [APIs overview section](/developers/apis/). -->

इनमें से हर API के बारे में [API ओवरव्यू सेक्शन](/developers/apis/) में और जानें।

<!-- ## Showcase a plugin or theme from WordPress directory -->

## WordPress डायरेक्टरी का प्लगइन या थीम दिखाएँ {#showcase-a-plugin-or-theme-from-wordpress-directory}

<!-- You can install plugins and themes from the WordPress directory with only URL parameters. This iframe preinstalls the `coblocks` and `friends` plugins and the `pendant` theme.
This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/). -->

आप सिर्फ़ URL पैरामीटर से WordPress डायरेक्टरी के प्लगइन और थीम इंस्टॉल कर सकते हैं। इस iframe में `coblocks` और `friends` प्लगइन और `pendant` थीम पहले से इंस्टॉल होकर आते हैं।
इसे [Query API](/developers/apis/query-api/) कहते हैं, और इसके बारे में आप [यहाँ](/developers/apis/query-api/) और जान सकते हैं।

```html
<iframe src="https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant"></iframe>
```

<!-- ## Showcase any plugin or theme -->

## कोई भी प्लगइन या थीम दिखाएँ {#showcase-any-plugin-or-theme}

<!-- What if your plugin is not in the WordPress directory? -->

अगर आपका प्लगइन WordPress डायरेक्टरी में नहीं है, तो?

<!-- You can still showcase it on Playground by using [JSON Blueprints](/blueprints). For example, this Blueprint would download and install a plugin and a theme from your website and also import some starter content: -->

तब भी आप [JSON ब्लूप्रिंट](/blueprints) की मदद से उसे Playground पर दिखा सकते हैं। उदाहरण के लिए, यह ब्लूप्रिंट आपकी वेबसाइट से एक प्लगइन और एक थीम डाउनलोड करके इंस्टॉल करेगा, और कुछ शुरुआती कंटेंट भी इंपोर्ट करेगा:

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

<!-- See [getting started with Blueprints](/blueprints/getting-started) to learn more. -->

और जानने के लिए [ब्लूप्रिंट के साथ शुरुआत](/blueprints/getting-started) देखें।

<!-- ## Preview pull requests from your repository -->

## अपनी रिपॉज़िटरी के पुल रिक्वेस्ट का प्रीव्यू देखें {#preview-pull-requests-from-your-repository}

<!-- You can preview repository code two ways: directly with `git:directory`, or by pointing to a `.zip` from your CI pipeline. Here's the `git:directory` approach using [Blueprints](/blueprints): -->

रिपॉज़िटरी के कोड का प्रीव्यू आप दो तरह से देख सकते हैं: सीधे `git:directory` से, या अपनी CI पाइपलाइन से बनी `.zip` फ़ाइल का पता देकर। [ब्लूप्रिंट](/blueprints) से `git:directory` वाला तरीका यह है:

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

<!-- In the code above, it will install a plugin from a repository located at the `url`, and the reference to find the branch is `refType`; in this case, it will use `refname`, but it can also use `branch`, `tag`, and `commit`. -->

ऊपर दिया गया कोड `url` पर मौजूद रिपॉज़िटरी से एक प्लगइन इंस्टॉल करेगा। ब्रांच ढूँढने के लिए रेफ़रेंस का प्रकार `refType` बताता है। इस उदाहरण में यह `refname` है, लेकिन `branch`, `tag` और `commit` भी इस्तेमाल किए जा सकते हैं।

<div class="callout callout-tip">

<!-- You can automate this process using the [GitHub Action to generate preview links](/guides/github-action-pr-preview), which will help streamline the process. -->

प्रीव्यू लिंक बनाने वाले [GitHub Action](/guides/github-action-pr-preview) से आप इस काम को ऑटोमेट कर सकते हैं, जिससे पूरी प्रक्रिया आसान हो जाती है।

</div>

<!-- Loading a `.zip` file is another alternative for previewing your project. See the [live example of Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html). -->

अपने प्रोजेक्ट का प्रीव्यू देखने का दूसरा तरीका `.zip` फ़ाइल लोड करना है। [Gutenberg PR प्रीव्यूअर का लाइव उदाहरण](https://playground.wordpress.net/gutenberg.html) देखें।

<!-- To use Playground as a PR previewer, you need: -->

Playground को PR प्रीव्यूअर के रूप में इस्तेमाल करने के लिए आपको चाहिए:

<!-- - A CI pipeline that bundles your plugin or theme
- Public access to the generated `.zip` file -->

- एक CI पाइपलाइन, जो आपके प्लगइन या थीम का बंडल बनाए
- बनी हुई `.zip` फ़ाइल तक सार्वजनिक पहुँच

<!-- Those zip bundles aren't any different from regular WordPress Plugins, which means you can install them in Playground using the [JSON Blueprints](/blueprints) API. Once you expose an endpoint like https://your-site.com/pull-request-1234.zip, the following Blueprint will do the rest: -->

ये zip बंडल आम WordPress प्लगइन से अलग नहीं होते, इसलिए आप इन्हें [JSON ब्लूप्रिंट](/blueprints) API से Playground में इंस्टॉल कर सकते हैं। जब आप https://your-site.com/pull-request-1234.zip जैसा एंडपॉइंट उपलब्ध करा देते हैं, तो बाकी काम यह ब्लूप्रिंट कर देगा:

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

<!-- The official Playground demo uses this technique to preview pull requests from the Gutenberg repository: -->

Playground का आधिकारिक डेमो Gutenberg रिपॉज़िटरी के पुल रिक्वेस्ट का प्रीव्यू दिखाने के लिए यही तरीका इस्तेमाल करता है:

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

<!-- ### Preview WordPress Core and Gutenberg Branches or PRs -->

### WordPress Core और Gutenberg की ब्रांच या PR का प्रीव्यू {#preview-wordpress-core-and-gutenberg-branches-or-prs}

<!-- You can preview specific pull requests from WordPress Core and Gutenberg repositories using Query API parameters. Gutenberg branches also have an alternative to preview them with the parameter `gutenberg-branch`. This is useful for testing the latest trunk changes or specific feature branches without creating a PR. -->

Query API पैरामीटर से आप WordPress Core और Gutenberg रिपॉज़िटरी के किसी खास पुल रिक्वेस्ट का प्रीव्यू देख सकते हैं। Gutenberg की ब्रांच का प्रीव्यू `gutenberg-branch` पैरामीटर से भी देखा जा सकता है। यह trunk के नए बदलावों या किसी फ़ीचर ब्रांच को PR बनाए बिना टेस्ट करने में काम आता है।

<!-- - Preview a specific WordPress Core PR: `https://playground.wordpress.net/?core-pr=9500`
- Preview a specific Gutenberg PR: `https://playground.wordpress.net/?gutenberg-pr=73010`
- Preview the Gutenberg trunk branch: `https://playground.wordpress.net/?gutenberg-branch=trunk` -->

- WordPress Core के किसी खास PR का प्रीव्यू: `https://playground.wordpress.net/?core-pr=9500`
- Gutenberg के किसी खास PR का प्रीव्यू: `https://playground.wordpress.net/?gutenberg-pr=73010`
- Gutenberg की trunk ब्रांच का प्रीव्यू: `https://playground.wordpress.net/?gutenberg-branch=trunk`

<!-- ## Build a compatibility testing environment -->

## संगतता टेस्ट करने का एनवायरनमेंट बनाएँ {#build-a-compatibility-testing-environment}

<!-- Test your plugin across PHP and WordPress versions by configuring them in Playground. This helps you verify compatibility before release. -->

Playground में PHP और WordPress के संस्करण सेट करके अपने प्लगइन को अलग-अलग संस्करणों पर टेस्ट करें। इससे रिलीज़ से पहले संगतता जाँचने में मदद मिलती है।

<!-- With the Query API, you'd simply add the `php` and `wp` query parameters to the URL: -->

Query API के साथ आपको बस URL में `php` और `wp` क्वेरी पैरामीटर जोड़ने होंगे:

```html
<iframe src="https://playground.wordpress.net/?php=8.3&wp=6.1"></iframe>
```

<!-- With JSON Blueprints, you'd use the `preferredVersions` property: -->

JSON ब्लूप्रिंट के साथ आप `preferredVersions` प्रॉपर्टी इस्तेमाल करेंगे:

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.1"
	}
}
```

<!-- ## Run PHP code in the browser -->

## ब्राउज़र में PHP कोड चलाएँ {#run-php-code-in-the-browser}

<!-- The JavaScript API provides the `run()` method which you can use to run PHP code in the browser. This example loads the client directly from `playground.wordpress.net`, so no npm installation or build step is required. See the [JavaScript API quick start](/developers/apis/javascript-api#quick-start) for setup instructions and the npm alternative. -->

JavaScript API में `run()` मेथड है, जिससे आप ब्राउज़र में PHP कोड चला सकते हैं। यह उदाहरण क्लाइंट को सीधे `playground.wordpress.net` से लोड करता है, इसलिए न npm इंस्टॉल की ज़रूरत है, न बिल्ड स्टेप की। सेटअप के निर्देशों और npm वाले विकल्प के लिए [JavaScript API क्विक स्टार्ट](/developers/apis/javascript-api#quick-start) देखें।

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

<!-- Combine that with a code editor like Monaco or CodeMirror, and you'll get live code snippets like in [this article](https://adamadam.blog/2023/02/16/how-to-modify-html-in-a-php-wordpress-plugin-using-the-new-tag-processor-api/)! -->

इसे Monaco या CodeMirror जैसे कोड एडिटर के साथ जोड़ें, और आपको [इस लेख](https://adamadam.blog/2023/02/16/how-to-modify-html-in-a-php-wordpress-plugin-using-the-new-tag-processor-api/) जैसे लाइव कोड स्निपेट मिल जाएँगे!

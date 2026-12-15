---
title: सुरुवात करणे
slug: /blueprints/getting-started
description: ब्लूप्रिंट्ससाठी झटपट सुरुवात मार्गदर्शक. ते कोणत्या समस्या सोडवतात आणि ते वापरायला सुरुवात करण्याचे वेगवेगळे मार्ग समजून घ्या.
---

# ब्लूप्रिंट्ससह सुरुवात करणे {#getting-started-with-blueprints}

<!--
# Getting started with Blueprints
-->

ब्लूप्रिंट्स ह्या JSON फाइल्स आहेत, ज्यांद्वारे आपण आपला स्वतःचा वर्डप्रेस प्लेग्राउंड इंस्टन्स सेट अप करू शकता. उदाहरणार्थ:

<!--
Blueprints are JSON files for setting up your very own WordPress Playground instance. For example:
-->

```json
{
  "$schema": "https://playground.wordpress.net/blueprint-schema.json",
  "landingPage": "/wp-admin/",
  "preferredVersions": {
    "php": "8.3",
    "wp": "latest"
  },
  "steps": [
    {
      "step": "login",
      "username": "admin",
      "password": "password"
    }
  ]
}
```

ब्लूप्रिंट्स वापरण्याचे तीन मार्ग आहेत:

-   [वर्डप्रेस प्लेग्राउंड वेबसाइटवरील URL "fragment" मध्ये ब्लूप्रिंट पेस्ट करा](/blueprints/using-blueprints#url-fragment).
-   [JavaScript API सोबत त्यांचा वापर करा](/blueprints/using-blueprints#javascript-api).
-   [blueprint-url ह्या QueryParam द्वारे ब्लूप्रिंट JSON फाइलचा संदर्भ द्या](/developers/apis/query-api/)

<!--
There are three ways to use Blueprints:

-   [Paste a Blueprint into the URL "fragment" on WordPress Playground website](/blueprints/using-blueprints#url-fragment).
-   [Use them with the JavaScript API](/blueprints/using-blueprints#javascript-api).
-   [Reference a blueprint JSON file via QueryParam blueprint-url](/developers/apis/query-api/)
-->

## ब्लूप्रिंट्स कोणत्या समस्या सोडवतात? {#what-problems-are-solved-by-blueprints}

<!--
## What problems are solved by Blueprints?
-->

### कोडिंग कौशल्याची आवश्यकता नाही {#no-coding-skills-required}

<!--
### No coding skills required
-->

ब्लूप्रिंट्स म्हणजे फक्त JSON. आपल्याला डेव्हलपमेंट एन्व्हायर्नमेंट, कोणत्याही लायब्ररीज किंवा JavaScript चे ज्ञानसुद्धा लागत नाही. आपण ते कोणत्याही टेक्स्ट एडिटरमध्ये लिहू शकता.

<!--
Blueprints are just JSON. You don't need a development environment, any libraries, or even JavaScript knowledge. You can write them in any text editor.
-->

तरीही, आपल्याकडे डेव्हलपमेंट एन्व्हायर्नमेंट असेल, तर उत्तमच! ऑटोकम्प्लीशन आणि व्हॅलिडेशन मिळवण्यासाठी आपण [ब्लूप्रिंट JSON schema](https://playground.wordpress.net/blueprint-schema.json) वापरू शकता.

<!--
However, if you do have a development environment, that's great! You can use the [Blueprint JSON schema](https://playground.wordpress.net/blueprint-schema.json) to get autocompletion and validation.
-->

### HTTP रिक्वेस्ट्स आपल्यासाठी व्यवस्थापित केल्या जातात {#http-requests-are-managed-for-you}

<!--
### HTTP Requests are managed for you
-->

आपण घोषित केलेले कोणतेही रिसोर्सेस ब्लूप्रिंट्स स्वतः फेच करतात. अनेक `fetch()` कॉल्स व्यवस्थापित करण्याची किंवा ते पूर्ण होण्याची वाट पाहण्याची काळजी आपल्याला करावी लागत नाही. आपण फक्त काही लिंक्स घोषित करा आणि डाउनलोडिंग पाइपलाइन हाताळण्याचे व ऑप्टिमाइझ करण्याचे काम ब्लूप्रिंट्सवर सोपवा.

<!--
Blueprints fetch any resources you declare for you. You don't have to worry about managing multiple `fetch()` calls or waiting for them to finish. You can just declare a few links and let Blueprints handle and optimize the downloading pipeline.
-->

### आपण ब्लूप्रिंटने आधीच कॉन्फिगर केलेल्या प्लेग्राउंडची लिंक देऊ शकता {#you-can-link-to-a-blueprint-preconfigured-playground}

<!--
### You can link to a Blueprint-preconfigured Playground
-->

ब्लूप्रिंट्स URL मध्ये पेस्ट करता येत असल्यामुळे, विशिष्ट कॉन्फिगरेशन असलेले प्लेग्राउंड आपण एम्बेड करू शकता किंवा त्याची लिंक देऊ शकता. उदाहरणार्थ, हे बटण क्लिक केल्यावर PHP 8.3 आणि pendant थीम इन्स्टॉल केलेले प्लेग्राउंड उघडेल:

<!--
Because Blueprints can be pasted in the URL, you can embed or link to a Playground with a specific configuration. For example, clicking this button will open a Playground with PHP 8.3 and a pendant theme installed:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample justButton={true} blueprint={{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "pendant"
			},
			"options": {
				"activate": true
			}
		}
	]
}} />

### डीफॉल्टनुसार विश्वासार्ह {#trusted-by-default}

<!--
### Trusted by default
-->

ब्लूप्रिंट्स म्हणजे फक्त JSON. इतरांचे ब्लूप्रिंट्स चालवण्यासाठी त्यांच्यावर विश्वास ठेवण्याची गरज नसते. ब्लूप्रिंट्स अनियंत्रित (arbitrary) JavaScript चालवू शकत नसल्यामुळे, ते काय करू शकतात ह्याला मर्यादा असतात.

<!--
Blueprints are just JSON. Running other people's Blueprints doesn't require the element of trust. Since Blueprints cannot execute arbitrary JavaScript, they are limited in what they can do.
-->

ब्लूप्रिंट्समुळे, WordPress.org प्लगइन डिरेक्टरी प्लगइन्सचे लाइव्ह प्रिव्ह्यू देऊ शकेल. प्लगइन लेखकांना फक्त एक कस्टम ब्लूप्रिंट लिहावा लागेल, ज्याद्वारे त्यांना आवश्यक असलेले साइट पर्याय किंवा स्टार्टर कंटेंटसह प्लेग्राउंड इंस्टन्स आधीच कॉन्फिगर करता येईल.

<!--
With Blueprints, WordPress.org plugin directory may be able to offer live previews of plugins. Plugin authors will just write a custom Blueprint to preconfigure the Playground instance with any site options or starter content they may need.
-->

### एकदा लिहा, कुठेही वापरा {#write-it-once-use-it-anywhere}

<!--
### Write it once, use it anywhere
-->

ब्लूप्रिंट्स वेबवर आणि node.js मध्ये, दोन्हीकडे काम करतात. आपण ते एकाच JavaScript प्रोसेसमध्ये तसेच रिमोट प्लेग्राउंड क्लायंटद्वारेही चालवू शकता. ते कॉन्फिगरेशनची सार्वत्रिक भाषा आहेत. जिथे आपण प्लेग्राउंड चालवू शकता, तिथे आपण ब्लूप्रिंट्स वापरू शकता.

<!--
Blueprints work both on the web and in node.js. You can run them both in the same JavaScript process, and through a remote Playground Client. They are the universal language of configuration. Where you can run Playground, you can use Blueprints.
-->

---
sidebar_position: 1
title: ब्लूप्रिंट डेटा फॉरमॅट
slug: /blueprints/data-format
description: ब्लूप्रिंट डेटा फॉरमॅटचा आढावा. landingPage, preferredVersions आणि steps यांसारख्या मुख्य प्रॉपर्टीजविषयी जाणून घ्या.
---

# ब्लूप्रिंट डेटा फॉरमॅट {#blueprint-data-format}

<!--
# Blueprint data format
-->

ब्लूप्रिंट JSON फाईलमध्ये अनेक वेगवेगळ्या प्रॉपर्टीज असू शकतात, ज्यांच्याद्वारे आपला प्लेग्राउंड इन्स्टन्स निश्चित केला जातो. सर्वात महत्त्वाच्या प्रॉपर्टीजची माहिती खाली दिली आहे.

<!--
A Blueprint JSON file can have many different properties that will be used to define your Playground instance. The most important properties are detailed below.
-->

त्यापैकी अनेक प्रॉपर्टीज वापरणारे एक उदाहरण हे आहे:

<!--
Here's an example that uses many of them:
-->

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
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

## JSON स्कीमा {#json-schema}

<!--
## JSON schema
-->

JSON फाईल्स लिहिणे कंटाळवाणे असू शकते आणि त्यात चुका होणे सोपे असते. त्यासाठी मदत म्हणून, प्लेग्राउंड एक [JSON स्कीमा](https://playground.wordpress.net/blueprint-schema.json) फाईल पुरवते, जिच्या मदतीने आपल्या एडिटरमध्ये आपल्याला ऑटो-कम्प्लिशन आणि व्हॅलिडेशन मिळू शकते. फक्त `$schema` प्रॉपर्टी पुढीलप्रमाणे सेट करा:

<!--
JSON files can be tedious to write and easy to get wrong. To help with that, Playground provides a [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file that you can use to get auto-completion and validation in your editor. Just set the `$schema` property to the following:
-->

```js
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
}
```

## लँडिंग पेज {#landing-page}

<!--
## Landing page
-->

ब्लूप्रिंट चालल्यानंतर कोणत्या URL वर जायचे हे `landingPage` प्रॉपर्टी प्लेग्राउंडला सांगते. हे एक उत्तम साधन आहे, विशेषतः थिम किंवा प्लगईनचे डेमो तयार करताना. बऱ्याचदा आपल्याला प्लेग्राउंड साईट एडिटरमध्ये सुरू करायचे असेल किंवा पोस्ट एडिटरमध्ये विशिष्ट पोस्ट उघडून ठेवायची असेल. रिलेटिव्ह पाथ वापरल्याची खात्री करा.

<!--
The `landingPage` property tells Playground which URL to navigate to after the Blueprint has been run. This is a great tool, especially when creating theme or plugin demos. Often, you will want to start Playground in the Site Editor or have a specific post open in the Post Editor. Make sure you use a relative path.
-->

```js
{
	"landingPage": "/wp-admin/site-editor.php",
}
```

## पसंतीच्या आवृत्त्या {#preferred-versions}

<!--
## Preferred versions
-->

`preferredVersions` प्रॉपर्टी आपल्या पसंतीच्या PHP आणि वर्डप्रेस आवृत्त्या घोषित करते. तिच्यात पुढील प्रॉपर्टीज असू शकतात:

<!--
The `preferredVersions` property declares your preferred PHP and WordPress versions. It can contain the following properties:
-->

- `php` (string): निर्दिष्ट PHP आवृत्ती लोड करते. `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest` किंवा `next` स्वीकारते. `7.4.1` सारख्या मायनर आवृत्त्या समर्थित नाहीत. php-src डेव्हलपमेंट ब्रँचमधील पुढील PHP आवृत्तीचे पूर्वावलोकन करण्यासाठी `next` वापरा; सध्या ते फक्त वेब रनटाइममध्ये समर्थित आहे.
- `wp` (string): निर्दिष्ट वर्डप्रेस आवृत्ती लोड करते. वर्डप्रेसच्या शेवटच्या सात मेजर आवृत्त्या स्वीकारते. 28 एप्रिल 2026 पर्यंत, त्या `6.3`, `6.4`, `6.5`, `6.6`, `6.7`, `6.8` किंवा `6.9` आहेत. आपण `latest`, `beta` किंवा `nightly` (उपनाव `trunk`) ही सामान्य मूल्येही वापरू शकता. `beta` सक्रिय रिलीझ सायकलमधील सर्वात अलीकडच्या बीटा किंवा रिलीझ कॅन्डिडेटकडे निर्देश करते; `nightly`/`trunk` थेट वर्डप्रेस डेव्हलपमेंट ब्रँचमधून बिल्ड होते.

<!--
- `php` (string): Loads the specified PHP version. Accepts `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest`, or `next`. Minor versions like `7.4.1` are not supported. Use `next` to preview the next PHP version from the php-src development branch; it is currently supported by the web runtime only.
- `wp` (string): Loads the specified WordPress version. Accepts the last seven major WordPress versions. As of April 28, 2026, that's `6.3`, `6.4`, `6.5`, `6.6`, `6.7`, `6.8`, or `6.9`. You can also use the generic values `latest`, `beta`, or `nightly` (alias `trunk`). `beta` resolves to the most recent Beta or Release Candidate of an active release cycle; `nightly`/`trunk` builds straight from the WordPress development branch.
-->

```js
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.7"
	},
}
```

## फीचर्स {#features}

<!--
## Features
-->

प्लेग्राउंड इन्स्टन्सची काही विशिष्ट फीचर्स चालू किंवा बंद करण्यासाठी आपण `features` प्रॉपर्टी वापरू शकता. तिच्यात पुढील प्रॉपर्टीज असू शकतात:

<!--
You can use the `features` property to turn on or off certain features of the Playground instance. It can contain the following properties:
-->

- `networking`: डीफॉल्ट मूल्य `true`. प्लेग्राउंडसाठी नेटवर्किंग समर्थन सक्षम किंवा अक्षम करते. सक्षम केल्यास, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) आणि तत्सम वर्डप्रेस फंक्शन्स HTTP रिक्वेस्ट्स करण्यासाठी प्रत्यक्षात `fetch()` वापरतील. अक्षम केल्यास, ती त्याऐवजी लगेच अयशस्वी होतील. युझरला प्लगईन्स किंवा थिम्स इन्स्टॉल करता याव्यात असे आपल्याला वाटत असल्यास, ही प्रॉपर्टी सक्षम असणे आवश्यक आहे.

<!--
- `networking`: Defaults to `true`. Enables or disables the networking support for Playground. If enabled, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) and similar WordPress functions will actually use `fetch()` to make HTTP requests. If disabled, they will immediately fail instead. You will need this property enabled if you want the user to be able to install plugins or themes.
-->

```js
{
	"features": {
		"networking": false
	},
}
```

## अतिरिक्त लायब्ररीज {#extra-libraries}

<!--
## Extra libraries
-->

आपण प्लेग्राउंड इन्स्टन्समध्ये अतिरिक्त लायब्ररीज आधीच लोड करू शकता. पुढील लायब्ररीज समर्थित आहेत:

<!--
You can preload extra libraries into the Playground instance. The following libraries are supported:
-->

- `wp-cli`: प्लेग्राउंडसाठी WP-CLI समर्थन सक्षम करते. समाविष्ट केल्यास, बूट होताना WP-CLI इन्स्टॉल केले जाईल. समाविष्ट न केल्यास, JS API वापरून WP-CLI कमांड्स चालवण्याचा प्रयत्न करताना आपल्याला एरर मेसेज मिळेल. ब्लूप्रिंटमध्ये कोणत्याही `wp-cli` स्टेप्स असल्यास, WP-CLI डीफॉल्टनुसार इन्स्टॉल केले जाईल.

<!--
- `wp-cli`: Enables WP-CLI support for Playground. If included, WP-CLI will be installed during boot. If not included, you will get an error message when trying to run WP-CLI commands using the JS API. WP-CLI will be installed by default if the blueprint contains any `wp-cli` steps.
-->

```js
{
	"extraLibraries": [ "wp-cli" ],
}
```

## स्टेप्स {#steps}

<!--
## Steps
-->

कदाचित सर्वात प्रभावी प्रॉपर्टी असलेली `steps`, आधीच इन्स्टॉल केलेल्या थिम्स, प्लगईन्स, डेमो कंटेंट आणि इतर गोष्टींसह प्लेग्राउंड इन्स्टन्स कॉन्फिगर करू देते. पुढील उदाहरण युझरला एका ठराविक युझरनेम आणि पासवर्डसह लॉग इन करते. त्यानंतर ते गुटेनबर्ग प्लगईन इन्स्टॉल आणि कार्यान्वित करते. [स्टेप्सविषयी अधिक जाणून घ्या](/blueprints/steps).

<!--
Arguably the most powerful property, `steps` allows you to configure the Playground instance with preinstalled themes, plugins, demo content, and more. The following example logs the user in with a dedicated username and password. It then installs and activates the Gutenberg plugin. [Learn more about steps](/blueprints/steps).
-->

```js
{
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
				"slug": "gutenberg"
			}
		},
	]
}
```

## प्रॉपर्टी चुकीच्या ठिकाणी ठेवण्याच्या सामान्य चुका {#common-property-placement-mistakes}

<!--
## Common property placement mistakes
-->

ब्लूप्रिंट व्हॅलिडेशन एरर्स बऱ्याचदा वैध प्रॉपर्टी चुकीच्या ऑब्जेक्टमध्ये ठेवल्यामुळे येतात.

<!--
Blueprint validation errors often come from putting a valid property in the
wrong object.
-->

### प्लगईन किंवा थिम कार्यान्वित करणे {#activate-a-plugin-or-theme}

<!--
### Activate a plugin or theme
-->

`activate` हे `options` च्या आत असायला हवे, `pluginData`, `themeData` च्या आत किंवा थेट स्टेपवर नव्हे.

<!--
`activate` belongs inside `options`, not inside `pluginData`, `themeData`, or
directly on the step.
-->

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "gutenberg"
	},
	"options": {
		"activate": true
	}
}
```

### शॉर्टहँड वापरून प्लगईन्स इन्स्टॉल करणे {#install-plugins-with-the-shorthand}

<!--
### Install plugins with the shorthand
-->

`plugins` शॉर्टहँड ही ब्लूप्रिंटची टॉप-लेव्हल प्रॉपर्टी आहे. ती `preferredVersions` च्या आत ठेवू नका.

<!--
The `plugins` shorthand is a top-level Blueprint property. Do not put it inside
`preferredVersions`.
-->

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["gutenberg"]
}
```

### प्लगईन इन्स्टॉल करण्यासाठी एकच रचना वापरा {#use-one-plugin-install-shape}

<!--
### Use one plugin install shape
-->

`installPlugin` स्टेपसाठी `pluginData` वापरा. `pluginData` ला जुन्या उदाहरणांसोबत किंवा `pluginZipFile` सारख्या कस्टम ऑब्जेक्ट्ससोबत मिसळू नका.

<!--
For an `installPlugin` step, use `pluginData`. Do not mix `pluginData` with
older examples or custom objects such as `pluginZipFile`.
-->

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

`wordpress.org/plugins` संसाधनाला स्वतंत्र `slug` लागतो. `"wordpress.org/plugins/woocommerce"` प्रमाणे स्लग `resource` मूल्यात लिहू नका.

<!--
The `wordpress.org/plugins` resource needs a separate `slug`. Do not write the
slug into the `resource` value, such as `"wordpress.org/plugins/woocommerce"`.
-->

### `preferredVersions` फक्त आवृत्त्यांपुरते मर्यादित ठेवा {#keep-preferredversions-limited-to-versions}

<!--
### Keep `preferredVersions` limited to versions
-->

`preferredVersions` फक्त `php` आणि `wp` स्वीकारते. नेटवर्किंगसाठी `features`, प्लगईन्ससाठी `plugins` किंवा `installPlugin` आणि क्रमाने करायच्या सेटअप कामांसाठी `steps` वापरा.

<!--
`preferredVersions` only accepts `php` and `wp`. Use `features` for networking,
`plugins` or `installPlugin` for plugins, and `steps` for ordered setup tasks.
-->

### क्रम महत्त्वाचा असल्यास स्पष्ट स्टेप्स वापरा {#use-explicit-steps-when-order-matters}

<!--
### Use explicit steps when order matters
-->

`plugins`, `login`, `siteOptions` आणि `constants` यांसारखे शॉर्टहँड्स `steps` ॲरेच्या आधी विस्तारित केले जातात. एखादी क्रिया दुसऱ्या क्रियेच्या आधी व्हायलाच हवी असल्यास, दोन्ही क्रिया आपल्याला हव्या असलेल्या क्रमाने स्पष्ट स्टेप्स म्हणून लिहा.

<!--
Shorthands such as `plugins`, `login`, `siteOptions`, and `constants` are
expanded before the `steps` array. If one action must happen before another,
write both actions as explicit steps in the order you need.
-->

## वर्डप्रेस दुसऱ्या भाषेत इन्स्टॉल करणे {#installing-wordpress-in-another-language}

<!--
## Installing WordPress in another language
-->

ब्लूप्रिंट v1 मध्ये, भाषांतरित स्टार्टर कंटेंटसह नवीन साईट तयार करण्यासाठी `setSiteLanguage` इतर सर्व चालणाऱ्या (executable) स्टेप्सच्या आधी ठेवा:

<!--
In Blueprint v1, put `setSiteLanguage` before every other executable step to create a new
site with translated starter content:
-->

```json
{
	"steps": [{ "step": "setSiteLanguage", "language": "de_DE" }]
}
```

वर्डप्रेस बूट करण्यापूर्वी प्लेग्राउंड ही सुरुवातीची स्टेप वाचते आणि इन्स्टॉलेशनसाठी कोअर भाषांतरे आधीच लोड करते. नवीन साईट वर्डप्रेसचे भाषांतरित डीफॉल्ट शीर्षक, “My Site,” वापरते आणि वर्डप्रेस त्याची नमुना पोस्ट, पेज, कमेंट आणि कॅटेगरी त्याच भाषेत तयार करते. इन्स्टॉल केलेल्या प्लगईन्स आणि थिम्ससाठी भाषांतरे डाउनलोड करण्यासाठी ही स्टेप नंतरही चालते.
`es` सारखा छोटा कोड उपलब्ध वर्डप्रेस लोकेल निवडतो. विनंती केलेले कोअर भाषांतर उपलब्ध नसल्यास, ब्लूप्रिंट पुढे चालू राहतो. नवीन साईट US इंग्रजीमध्ये सुरू होते आणि आधीपासूनची साईट तिची सध्याची भाषा कायम ठेवते.
`setSiteLanguage` च्या आधीच्या कमेंट्स आणि अक्षम केलेल्या स्टेप्सकडे दुर्लक्ष केले जाते.

<!--
Playground reads this initial step before booting WordPress and preloads core translations
for installation. The new site uses the translated WordPress default title, “My Site,”
and WordPress creates its sample post, page, comment, and category in that language.
The step still runs afterward to download translations for installed plugins and themes.
A short code such as `es` selects an available WordPress locale. If the requested core translation is unavailable, the Blueprint continues. A new site starts in US English and an existing site keeps its current language.
Comments and disabled steps before `setSiteLanguage` are ignored.
-->

दुसऱ्या चालणाऱ्या स्टेपनंतर असलेली भाषा स्टेप, आधीपासूनच्या कंटेंटचे भाषांतर न करता, तिच्या नेहमीच्या जागी साईटची भाषा बदलते. आधीपासूनच्या साईट्स आणि कस्टम साईट आर्काइव्ह्ज, स्टेपची जागा कोणतीही असली तरी, त्यांची जतन केलेली शीर्षके आणि कंटेंट कायम ठेवतात.

<!--
A language step after another executable step changes the site language at its normal
position without translating existing content. Existing sites and custom site archives
keep their stored titles and content regardless of the step's position.
-->

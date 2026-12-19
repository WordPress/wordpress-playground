---
sidebar_position: 1
title: ब्लूप्रिंट डेटा प्रारूप
slug: /blueprints/data-format
description: ब्लूप्रिंट डेटा प्रारूप का परिचय। landingPage, preferredVersions और steps जैसी मुख्य प्रॉपर्टी के बारे में जानें।
---

<!-- # Blueprint data format -->

# ब्लूप्रिंट डेटा प्रारूप

<!-- A Blueprint JSON file can have many different properties that will be used to define your Playground instance. The most important properties are detailed below. -->

एक ब्लूप्रिंट JSON फ़ाइल में कई अलग अलग प्रॉपर्टी हो सकती हैं, जिनसे आपका Playground इंस्टेंस तय होता है। सबसे ज़रूरी प्रॉपर्टी नीचे विस्तार से बताई गई हैं।

<!-- Here's an example that uses many of them: -->

यहाँ एक उदाहरण है, जिसमें इनमें से कई प्रॉपर्टी इस्तेमाल हुई हैं:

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

<!-- ## JSON schema -->

## JSON स्कीमा {#json-schema}

<!-- JSON files can be tedious to write and easy to get wrong. To help with that, Playground provides a [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file that you can use to get auto-completion and validation in your editor. Just set the `$schema` property to the following: -->

JSON फ़ाइलें लिखना थकाऊ हो सकता है और इनमें गलती होना आसान है। इसमें मदद के लिए Playground एक [JSON स्कीमा](https://playground.wordpress.net/blueprint-schema.json) फ़ाइल देता है, जिससे आपको अपने संपादक में ऑटो कंप्लीशन और वैलिडेशन मिलता है। बस `$schema` प्रॉपर्टी में यह वैल्यू दें:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

<!-- ## Landing page -->

## लैंडिंग पृष्ठ {#landing-page}

<!-- The `landingPage` property tells Playground which URL to navigate to after the Blueprint has been run. This is a great tool, especially when creating theme or plugin demos. Often, you will want to start Playground in the Site Editor or have a specific post open in the Post Editor. Make sure you use a relative path. -->

`landingPage` प्रॉपर्टी Playground को बताती है कि ब्लूप्रिंट चलने के बाद किस यूआरएल पर जाना है। यह बहुत काम का टूल है, खासकर थीम या प्लगइन डेमो बनाते समय। अक्सर आप Playground को साइट संपादक में शुरू करना चाहेंगे, या पोस्ट संपादक में कोई खास पोस्ट खोलना चाहेंगे। ध्यान रखें कि आप रिलेटिव पाथ इस्तेमाल करें।

```json
{
	"landingPage": "/wp-admin/site-editor.php"
}
```

<!-- ## Preferred versions -->

## पसंदीदा संस्करण {#preferred-versions}

<!-- If you set `preferredVersions`, include both `php` and `wp`. -->

अगर आप `preferredVersions` सेट करते हैं, तो `php` और `wp` दोनों शामिल करें।

<!--
- Set `php` to a version string without a patch number, such as `7.4` or `8.3`. Use `latest` for the latest supported version or, in the browser, `next` to preview the PHP development build.
- Set `wp` to a WordPress version such as `6.7`, `latest` for the latest stable release, `beta` for the latest beta or release candidate, or `trunk` (also called `nightly`) for the development build.
    - If WordPress offers no beta or release candidate, the CLI can’t start with `beta`. Use `latest` or `trunk` instead.
    - In the browser, set `wp` to `false` in an inline Blueprint v1 to run PHP without WordPress. The browser ignores this setting in v1 bundles.
    - In PHP-only mode, remove steps and properties that require WordPress, such as `installPlugin` and `siteOptions`. The example above won’t compile until you remove the `login` step.
-->

- `php` के लिए पैच नंबर के बिना `8.3` जैसा PHP संस्करण दें या सबसे नए समर्थित संस्करण के लिए `latest` इस्तेमाल करें। ब्राउज़र में PHP का डेवलपमेंट बिल्ड आज़माने के लिए `next` इस्तेमाल करें।
- `wp` के लिए `6.7` जैसा वर्डप्रेस संस्करण दें। सबसे नए स्थिर संस्करण के लिए `latest`, सबसे नए बीटा या रिलीज़ कैंडिडेट के लिए `beta` और डेवलपमेंट बिल्ड के लिए `trunk` (या `nightly`) इस्तेमाल करें।
    - अगर वर्डप्रेस का कोई बीटा या रिलीज़ कैंडिडेट उपलब्ध नहीं है, तो `beta` के साथ CLI शुरू नहीं होती। इसकी जगह `latest` या `trunk` इस्तेमाल करें।
    - ब्राउज़र में वर्डप्रेस के बिना PHP चलाने के लिए इनलाइन ब्लूप्रिंट v1 में `wp` को `false` पर सेट करें। ब्राउज़र v1 बंडल में इस सेटिंग को अनदेखा करता है।
    - सिर्फ़ PHP चलाने के लिए `installPlugin` और `siteOptions` जैसे स्टेप और प्रॉपर्टी हटा दें जिनके लिए वर्डप्रेस ज़रूरी है। ऊपर दिए गए उदाहरण से `login` स्टेप हटाए बिना ब्लूप्रिंट कंपाइल नहीं होगा।

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.7"
	}
}
```

<!-- ## Features -->

## सुविधाएँ {#features}

<!-- You can use the `features` property to turn on or off certain features of the Playground instance. It can contain the following properties: -->

आप `features` प्रॉपर्टी से Playground इंस्टेंस की कुछ सुविधाएँ चालू या बंद कर सकते हैं। इसमें ये प्रॉपर्टी हो सकती हैं:

<!--
- `networking`: Defaults to `true`. Enables or disables the networking support for Playground. If enabled, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) and similar WordPress functions will actually use `fetch()` to make HTTP requests. If disabled, they will immediately fail instead. You will need this property enabled if you want the user to be able to install plugins or themes.
- In the browser, set `intl` to `true` to load PHP’s internationalization extension. It defaults to `false`. PHP `next` and legacy PHP versions such as `5.2` can’t start with `intl` enabled.
    - The CLI enables `intl` by default, even if a v1 Blueprint sets it to `false`. If the Blueprint specifies PHP `5.2`, also pass `--php 5.2`. Otherwise, the CLI selects extensions for its default PHP version and PHP `5.2` fails to start.
-->

- `networking`: डिफ़ॉल्ट रूप से `true`। Playground में नेटवर्किंग सपोर्ट को चालू या बंद करती है। चालू होने पर [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) और ऐसे ही दूसरे वर्डप्रेस फ़ंक्शन HTTP रिक्वेस्ट भेजने के लिए सच में `fetch()` इस्तेमाल करते हैं। बंद होने पर वे तुरंत फ़ेल हो जाते हैं। अगर आप चाहते हैं कि उपयोगकर्ता प्लगइन या थीम स्थापित कर सके, तो यह प्रॉपर्टी चालू होनी चाहिए।
- ब्राउज़र में PHP का अंतर्राष्ट्रीयकरण एक्सटेंशन लोड करने के लिए `intl` को `true` पर सेट करें। इसका डिफ़ॉल्ट मान `false` है। `intl` चालू होने पर PHP `next` और `5.2` जैसे PHP के लेगेसी संस्करण शुरू नहीं होते।
    - CLI डिफ़ॉल्ट रूप से `intl` चालू करती है, भले ही ब्लूप्रिंट v1 में इसे `false` पर सेट किया गया हो। अगर ब्लूप्रिंट में PHP `5.2` चुना है, तो CLI में भी `--php 5.2` दें। इसके बिना CLI अपने डिफ़ॉल्ट PHP संस्करण के लिए एक्सटेंशन चुनती है और PHP `5.2` शुरू नहीं होता।

```json
{
	"features": {
		"networking": false,
		"intl": true
	}
}
```

<!-- ## Extra libraries -->

## अतिरिक्त लाइब्रेरी {#extra-libraries}

<!-- You can preload extra libraries into the Playground instance. The following libraries are supported: -->

आप Playground इंस्टेंस में अतिरिक्त लाइब्रेरी पहले से लोड कर सकते हैं। ये लाइब्रेरी सपोर्ट होती हैं:

<!--
- `wp-cli`: Enables WP-CLI support for Playground. If included, WP-CLI will be installed during boot. If not included, you will get an error message when trying to run WP-CLI commands using the JS API. WP-CLI will be installed by default if the blueprint contains any `wp-cli` steps.
-->

- `wp-cli`: Playground में WP-CLI सपोर्ट चालू करती है। इसे शामिल करने पर बूट के दौरान WP-CLI स्थापित हो जाता है। शामिल न करने पर JS API से WP-CLI आदेश चलाते समय आपको एक त्रुटि संदेश मिलेगा। अगर ब्लूप्रिंट में कोई भी `wp-cli` स्टेप है, तो WP-CLI डिफ़ॉल्ट रूप से स्थापित हो जाता है।

```json
{
	"extraLibraries": ["wp-cli"]
}
```

<!-- ## Steps -->

## स्टेप {#steps}

<!-- Arguably the most powerful property, `steps` allows you to configure the Playground instance with preinstalled themes, plugins, demo content, and more. The following example logs the user in with a dedicated username and password. It then installs and activates the Gutenberg plugin. [Learn more about steps](/blueprints/steps). -->

शायद सबसे ताकतवर प्रॉपर्टी `steps` है। इससे आप Playground इंस्टेंस को पहले से स्थापित की गई थीम, प्लगइन, डेमो कंटेंट और बहुत कुछ के साथ कॉन्फ़िगर कर सकते हैं। नीचे दिया गया उदाहरण उपयोगकर्ता को एक तय उपयोगकर्तानेम और पासवर्ड से लॉग इन करता है। फिर यह Gutenberg प्लगइन स्थापित और एक्टिवेट करता है। [स्टेप के बारे में और जानें](/blueprints/steps)।

```json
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
		}
	]
}
```

<!-- ## Common property placement mistakes -->

## प्रॉपर्टी गलत जगह रखने की आम गलतियाँ {#common-property-placement-mistakes}

<!--
Blueprint validation errors often come from putting a valid property in the
wrong object.
-->

ब्लूप्रिंट वैलिडेशन त्रुटियाँ अक्सर तब आती हैं, जब कोई सही प्रॉपर्टी गलत ऑब्जेक्ट में रख दी जाती है।

<!-- ### Activate a plugin or theme -->

### प्लगइन या थीम एक्टिवेट करना {#activate-a-plugin-or-theme}

<!--
`activate` belongs inside `options`, not inside `pluginData`, `themeData`, or
directly on the step.
-->

`activate` को `options` के अंदर रखें, `pluginData` या `themeData` के अंदर या सीधे स्टेप पर नहीं।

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

<!-- ### Install plugins with the shorthand -->

### शॉर्टहैंड से प्लगइन स्थापित करना {#install-plugins-with-the-shorthand}

<!--
The `plugins` shorthand is a top-level Blueprint property. Do not put it inside
`preferredVersions`.
-->

`plugins` शॉर्टहैंड ब्लूप्रिंट की सबसे ऊपरी लेवल की प्रॉपर्टी है। इसे `preferredVersions` के अंदर न रखें।

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["gutenberg"]
}
```

<!-- ### Use one plugin install shape -->

### प्लगइन स्थापित करने का एक ही तरीका इस्तेमाल करें {#use-one-plugin-install-shape}

<!--
For an `installPlugin` step, use `pluginData`. Do not mix `pluginData` with
older examples or custom objects such as `pluginZipFile`.
-->

`installPlugin` स्टेप के लिए `pluginData` इस्तेमाल करें। `pluginData` को पुराने उदाहरणों या `pluginZipFile` जैसे कस्टम ऑब्जेक्ट के साथ न मिलाएँ।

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
The `wordpress.org/plugins` resource needs a separate `slug`. Do not write the
slug into the `resource` value, such as `"wordpress.org/plugins/woocommerce"`.
-->

`wordpress.org/plugins` रिसोर्स के लिए अलग से `slug` देना ज़रूरी है। स्लग को `resource` वैल्यू के अंदर न लिखें, जैसे `"wordpress.org/plugins/woocommerce"`।

<!-- ### Keep `preferredVersions` limited to versions -->

### `preferredVersions` में सिर्फ़ संस्करण रखें {#keep-preferredversions-limited-to-versions}

<!--
`preferredVersions` only accepts `php` and `wp`. Use `features` for networking,
`plugins` or `installPlugin` for plugins, and `steps` for ordered setup tasks.
-->

`preferredVersions` सिर्फ़ `php` और `wp` स्वीकार करती है। नेटवर्किंग के लिए `features`, प्लगइन के लिए `plugins` या `installPlugin`, और क्रम से होने वाले सेटअप कामों के लिए `steps` इस्तेमाल करें।

<!-- ### Use explicit steps when order matters -->

### जब क्रम ज़रूरी हो, तो स्टेप साफ़ तौर पर लिखें {#use-explicit-steps-when-order-matters}

<!--
Shorthands such as `plugins`, `login`, `siteOptions`, and `constants` are
expanded before the `steps` array. If one action must happen before another,
write both actions as explicit steps in the order you need.
-->

`plugins`, `login`, `siteOptions` और `constants` जैसे शॉर्टहैंड `steps` ऐरे से पहले स्टेप में बदल दिए जाते हैं। अगर किसी एक काम का दूसरे से पहले होना ज़रूरी है, तो दोनों कामों को साफ़ तौर पर स्टेप के रूप में उसी क्रम में लिखें, जिसमें आपको उनकी ज़रूरत है।

<!-- ## Installing WordPress in another language -->

## वर्डप्रेस को दूसरी भाषा में स्थापित करना {#installing-wordpress-in-another-language}

<!--
In Blueprint v1, put `setSiteLanguage` before every other executable step to create a new
site with translated starter content:
-->

ब्लूप्रिंट v1 में, अनुवादित शुरुआती सामग्री के साथ नई साइट बनाने के लिए `setSiteLanguage` को बाकी हर चलने वाले स्टेप से पहले रखें:

```json
{
	"steps": [{ "step": "setSiteLanguage", "language": "de_DE" }]
}
```

<!--

Playground reads this initial step before booting WordPress and preloads core translations
for installation. The new site uses the translated WordPress default title, “My Site,”
and WordPress creates its sample post, page, comment, and category in that language.
The step still runs afterward to download translations for installed plugins and themes.
With PHP `5.2`, Playground skips this preload, so WordPress installs in US English with the title “My WordPress Website.”
A short code such as `es` selects an available WordPress locale. If the requested core translation is unavailable, the Blueprint continues. A new site starts in US English and an existing site keeps its current language.
Comments and disabled steps before `setSiteLanguage` are ignored.
-->

Playground वर्डप्रेस को बूट करने से पहले यह शुरुआती स्टेप पढ़ता है और स्थापना के लिए कोर अनुवाद पहले से लोड कर लेता है। नई साइट को वर्डप्रेस के डिफ़ॉल्ट शीर्षक “My Site” का अनुवाद मिलता है, और वर्डप्रेस अपनी नमूना पोस्ट, पृष्ठ, टिप्पणी और श्रेणी उसी भाषा में बनाता है।
इसके बाद भी यह स्टेप चलता है, ताकि स्थापित प्लगइन और थीम के अनुवाद डाउनलोड हो सकें।
PHP `5.2` पर Playground कोर अनुवाद पहले से लोड नहीं करता, इसलिए वर्डप्रेस अमेरिकी अंग्रेज़ी में “My WordPress Website” शीर्षक के साथ स्थापित होता है।
छोटा कोड, जैसे `es`, कोई उपलब्ध वर्डप्रेस लोकेल चुनता है। अगर माँगा गया कोर अनुवाद उपलब्ध नहीं है, तो ब्लूप्रिंट चलता रहता है। नई साइट अमेरिकी अंग्रेज़ी में शुरू होती है और मौजूदा साइट अपनी मौजूदा भाषा में रहती है।
टिप्पणियाँ और बंद किए गए स्टेप, अगर `setSiteLanguage` से पहले हों, तो अनदेखे किए जाते हैं।

<!--
A language step after another executable step changes the site language at its normal
position without translating existing content. Existing sites and custom site archives
keep their stored titles and content regardless of the step's position.
-->

किसी दूसरे चलने वाले स्टेप के बाद रखा गया भाषा स्टेप, मौजूदा सामग्री का अनुवाद किए बिना, अपनी सामान्य जगह पर साइट की भाषा बदलता है। स्टेप कहीं भी हो, मौजूदा साइटें और कस्टम साइट संग्रह अपने सहेजे गए शीर्षक और सामग्री बनाए रखते हैं।

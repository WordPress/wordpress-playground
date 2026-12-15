---
title: ब्लूप्रिंट्स म्हणजे काय?
slug: /blueprints/tutorial/what-are-blueprints-what-you-can-do-with-them
description: ब्लूप्रिंट्स म्हणजे काय आणि ते वर्डप्रेस प्लेग्राउंड कसे कॉन्फिगर करतात ते जाणून घ्या. साईट झटपट सेट अप करण्यासाठी JSON वापरण्याचे फायदे जाणून घ्या.
---

# ब्लूप्रिंट्स म्हणजे काय आणि त्यांच्याद्वारे आपण काय करू शकता? {#what-are-blueprints-and-what-can-you-do-with-them}

<!--
# What are Blueprints, and what can you do with them?
-->

वर्डप्रेस प्लेग्राउंडद्वारे आपण संपूर्ण वेबसाईट तयार करू शकता, ज्यात प्लगईन्स, थिम्स, कंटेंट (पोस्ट्स, पेजेस, टॅक्सॉनॉमी आणि कमेंट्स), सेटिंग्ज (साईटचे नाव, युझर्स, परमालिंक्स आणि बरेच काही) इत्यादींचा समावेश असतो. उत्पादनांनी परिपूर्ण वूकॉमर्स स्टोअर, लेखांनी भरलेले मासिक, अनेक युझर्स असलेला कॉर्पोरेट ब्लॉग आणि बरेच काही आपण ह्याद्वारे तयार करू शकता.

<!--
With WordPress Playground you can create a whole website, including plugins, themes, content (posts, pages, taxonomy, and comments), settings (site name, users, permalinks, and more), etc. They allow you to generate a WooCommerce store complete with products, a magazine populated with articles, a corporate blog with multiple users, and more.
-->

ब्लूप्रिंट्स ह्या `JSON` फाईल्स आहेत, ज्यांचा वापर करून आपण प्लेग्राउंड इन्स्टन्सेस कॉन्फिगर करू शकता.

<!--
Blueprints are `JSON` files that you can use to configure Playground instances.
-->

ब्लूप्रिंट्स फाईल सिस्टम आणि डेटाबेसमध्ये बदल करण्यासारख्या प्रगत वापरांना समर्थन देतात आणि आपण तयार करत असलेल्या इन्स्टन्सवर आपल्याला बारकाईने नियंत्रण देतात. वर्डप्रेस टेस्ट टीमने [6.5 बीटा रिलीझ सायकलमध्ये](https://wordpress.org/news/2024/03/wordpress-6-5-release-candidate-2/) प्लेग्राउंडचा वापर केला आहे. त्यांनी सर्वात नवीन आवृत्ती, अनेक टेस्टिंग प्लगईन्स आणि नमुना डेटा लोड करणारा ब्लूप्रिंट तयार केला.

<!--
Blueprints support advanced use cases, like file system and database manipulation, and give you fine-grained control over the instance you create. The WordPress Test Team has been using Playground in [the 6.5 beta release cycle](https://wordpress.org/news/2024/03/wordpress-6-5-release-candidate-2/), creating a Blueprint that loads the latest version, several testing plugins, and dummy data.
-->

## एक सोपे उदाहरण {#a-simple-example}

<!--
## A simple example
-->

ब्लूप्रिंट साधारण असा दिसू शकतो:

<!--
A Blueprint might look something like this:
-->

```json
{
	"plugins": ["akismet", "gutenberg"],
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "twentynineteen"
			}
		}
	],
	"siteOptions": {
		"blogname": "My Blog",
		"blogdescription": "Just another WordPress site"
	},
	"constants": {
		"WP_DEBUG": true
	}
}
```

वरील ब्लूप्रिंट _Akismet_ आणि _गुटेनबर्ग_ प्लगईन्स आणि _Twenty Nineteen_ थिम इन्स्टॉल करतो, साईटचे नाव आणि वर्णन सेट करतो आणि वर्डप्रेस डीबगिंग मोड सक्षम करतो.

<!--
The Blueprint above installs the _Akismet_ and _Gutenberg_ plugins and the _Twenty Nineteen_ theme, sets the site name and description, and enables the WordPress debugging mode.
-->

## ब्लूप्रिंट्सचे फायदे {#the-benefits-of-blueprints}

<!--
## The benefits of Blueprints
-->

प्लेग्राउंडद्वारे वर्डप्रेस साईट्स तयार करण्यासाठी ब्लूप्रिंट्स हे एक अमूल्य साधन आहे

<!--
Blueprints are an invaluable tool for building WordPress sites via Playground
-->

- **लवचिकता**: डेव्हलपर्स बिल्ड प्रक्रियेत बारीकसारीक बदल करू शकतात.
- **सातत्य**: प्रत्येक नवीन साईट त्याच कॉन्फिगरेशनसह सुरू होईल याची खात्री करा.
- **हलके**: साठवण्यास आणि हस्तांतरित करण्यास सोप्या असलेल्या छोट्या टेक्स्ट फाईल्स.
- **पारदर्शकता**: वर्डप्रेस साईटचा स्नॅपशॉट तयार करण्यासाठी लागणाऱ्या सर्व कमांड्स ब्लूप्रिंटमध्ये असतात. तो वाचून साईट कशी तयार होते हे आपण समजून घेऊ शकता.
- **उत्पादकता**: नवीन वर्डप्रेस साईट मॅन्युअली सेट अप करण्याची वेळखाऊ प्रक्रिया कमी होते. प्रत्येक नवीन प्रोजेक्टसाठी थिम्स आणि प्लगईन्स इन्स्टॉल व कॉन्फिगर करण्याऐवजी, ब्लूप्रिंट लागू करा आणि एकाच प्रक्रियेत सर्व काही सेट करा.
- **अद्ययावत डिपेंडन्सीज**: वर्डप्रेस, एखादे विशिष्ट प्लगईन किंवा थिम यांची सर्वात नवीन आवृत्ती फेच करा. आपला स्नॅपशॉट नेहमी नवीन फीचर्स आणि सुरक्षा सुधारणांसह अद्ययावत राहतो.
- **सहकार्य**: GitHub सारख्या साधनांमध्ये `JSON` फाईल्सचे पुनरावलोकन करणे सोपे असते. आपल्या टीमसोबत किंवा वर्डप्रेस कम्युनिटीसोबत ब्लूप्रिंट्स शेअर करा, जेणेकरून इतरांनाही आपला चांगल्या प्रकारे कॉन्फिगर केलेला सेटअप वापरता येईल.
- **प्रयोग आणि शिक्षण**: वर्डप्रेसमध्ये नवीन असलेल्यांसाठी किंवा वेगवेगळ्या कॉन्फिगरेशन्ससह प्रयोग करू इच्छिणाऱ्यांसाठी, लाईव्ह साईट "बिघडवल्याशिवाय" नवीन सेटअप्स वापरून पाहण्याचा सुरक्षित आणि सोपा मार्ग ब्लूप्रिंट्स पुरवतात.
- **WordPress.org सोबत एकात्मता**: वर्डप्रेस प्लगईन डिरेक्टरीमध्ये [आपल्या प्लगईनचा डेमो](https://developer.wordpress.org/plugins/wordpress-org/previews-and-blueprints/) द्या, किंवा [थिम Trac तिकिटामध्ये](https://meta.trac.wordpress.org/ticket/7382) पूर्वावलोकन द्या.
- **डेव्हलपमेंट एन्व्हायर्नमेंट तयार करणे**: टीममधील नवीन डेव्हलपर ब्लूप्रिंट डाउनलोड करू शकतो, `wp up` सारखी एखादी काल्पनिक कमांड चालवू शकतो आणि त्याला लागणाऱ्या सर्व गोष्टींसह नवीन डेव्हलपर एन्व्हायर्नमेंट मिळवू शकतो. संपूर्ण CI/CD प्रक्रिया तोच ब्लूप्रिंट पुन्हा वापरू शकते.

<!--
- **Flexibility**: developers can make granular adjustments to the build process.
- **Consistency**: ensure that every new site starts with the same configuration.
- **Lightweight**: small text files that are easy to store and transfer.
- **Transparency**: A Blueprint includes all the commands needed to build a snapshot of a WordPress site. You can read through it and understand how the site is built.
- **Productivity**: reduces the time-consuming process of manually setting up a new WordPress site. Instead of installing and configuring themes and plugins for each new project, apply a Blueprint and set everything in one process.
- **Up-to-date dependencies**: fetch the latest version of WordPress, a particular plugin, or a theme. Your snapshot is always up to date with the latest features and security fixes.
- **Collaboration**: the `JSON` files are easy to review in tools like GitHub. Share Blueprints with your team or the WordPress community. Allowing others to use your well-configured setup.
- **Experimentation and Learning**: For those new to WordPress or looking to experiment with different configurations, Blueprints provide a safe and easy way to try new setups without "breaking" a live site.
- **WordPress.org integration**: offer a [demo of your plugin](https://developer.wordpress.org/plugins/wordpress-org/previews-and-blueprints/) in the WordPress plugin directory, or a preview in a [Theme Trac ticket](https://meta.trac.wordpress.org/ticket/7382).
- **Spinning a development environment**: A new developer in the team could download the Blueprint, run a hypothetical `wp up` command, and get a fresh developer environments—loaded with everything they need. The entire CI/CD process can reuse the same Blueprint.
-->

<div class="callout callout-info">

**अधिक संसाधने**

<!--
**More Resources**
-->

ब्लूप्रिंट्सच्या (अमर्याद) शक्यतांविषयी अधिक जाणून घेण्यासाठी ह्या लिंक्सना भेट द्या:

<!--
Visit these links to learn more about the (endless) possibilities of Blueprints:
-->

- [वर्डप्रेस प्लेग्राउंडचा परिचय](https://developer.wordpress.org/news/2024/04/05/introduction-to-playground-running-wordpress-in-the-browser/)
- [वर्डप्रेस प्लेग्राउंड ब्लॉक](https://wordpress.org/plugins/interactive-code-block/) वापरून आधीच कॉन्फिगर केलेली वर्डप्रेस साईट आपल्या वेबसाईटमध्ये एम्बेड करा.
- [ब्लूप्रिंट्स उदाहरणे](/blueprints/examples)
- [ब्लूप्रिंट्ससह तयार केलेले डेमो आणि ॲप्स](/links-and-resources#apps-built-with-wordpress-playground)

<!--
- [Introduction to WordPress Playground](https://developer.wordpress.org/news/2024/04/05/introduction-to-playground-running-wordpress-in-the-browser/)
- Embed a pre-configured WordPress site in your website using the [WordPress Playground Block](https://wordpress.org/plugins/interactive-code-block/).
- [Blueprints examples](/blueprints/examples)
- [Demos and apps built with Blueprints](/links-and-resources#apps-built-with-wordpress-playground)
-->

</div>

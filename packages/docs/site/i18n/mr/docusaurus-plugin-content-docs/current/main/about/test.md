---
title: तपासा
slug: /about/test
description: थिम्स, प्लगईन्स, पुल रिक्वेस्ट्स आणि वर्डप्रेस व PHP च्या विविध आवृत्त्या तपासण्यासाठी प्लेग्राउंडचा वापर कसा करावा ते जाणून घ्या.
---

# तपासा

<!--
# Test
-->

आपल्या ब्राउझरमध्येच एका क्लिकमध्ये प्रगती तपासण्याच्या क्षमतेमुळे आपली QA प्रक्रिया अधिक सुधारा. तयार झाल्यावर अपडेटस् त्वरित पुश करा.

<!--
Upgrade your QA process with the ability to review progress in your browser in a single click. When you’re ready, push updates instantly.
-->

## कोणतीही थिम किंवा प्लगईन तपासा {#test-any-theme-or-plugin}

<!--
## Test any theme or plugin
-->

प्लेग्राउंडमध्ये आपण कोणताही प्लगईन किंवा थिम तपासू शकता. wordpress.org च्या [प्लगईन्स](https://wordpress.org/plugins) आणि [थिम्स](https://wordpress.org/themes/) डिरेक्टरीजमध्ये प्रकाशित झालेला कोणताही प्लगईन किंवा थिम झटपट लोड करण्यासाठी [Query API](/developers/apis/query-api) वापरा.

<!--
With Playground, you can test any plugin or theme. Use the [Query API](/developers/apis/query-api) to quickly load any plugin or theme published in wordpress.org [plugins](https://wordpress.org/plugins) and [themes](https://wordpress.org/themes/) directories.
-->

उदाहरणार्थ, खालील लिंक प्लेग्राउंड इन्स्टन्सवर [“pendant” थिम](https://wordpress.org/themes/pendant/) आणि [“gutenberg” प्लगईन](https://wordpress.org/plugins/gutenberg/) लोड करेल:

<!--
For example, the following link will load the [“pendant” theme](https://wordpress.org/themes/pendant/) and the[ “gutenberg” plugin](https://wordpress.org/plugins/gutenberg/) on a Playground instance:
-->

[https://playground.wordpress.net/?theme=pendant&plugin=gutenberg](https://playground.wordpress.net/?theme=pendant&plugin=gutenberg)

पण आपण [ब्लूप्रिंट्स वापरून अधिक गुंतागुंतीच्या कॉनफिग्युरेशन्स](https://developer.wordpress.org/playground/blueprints/examples/) देखील तपासू शकता. उदाहरणार्थ, [गिटहब Gist मध्ये साठवलेल्या कोडमधून प्लगईन कसा लोड करावा](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github) ते शिका, त्यानंतर [ब्लूप्रिंटचा स्रोत](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) पाहा किंवा [लाइव्ह डेमो](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json) सुरू करा.

<!--
But you can also test [more elaborate configurations using blueprints](https://developer.wordpress.org/playground/blueprints/examples/). For example, learn how to [load a plugin from code stored in a GitHub Gist](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github), then inspect the [Blueprint source](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) or launch the [live demo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json).
-->

## पुल रिक्वेस्ट्सचे लाइव्ह प्रिव्ह्यू {#live-preview-pull-requests}

<!--
## Live preview pull requests
-->

पुल रिक्वेस्ट्स तपासणे हा प्लेग्राउंड प्रकल्पाचा सर्वात रोमांचक वापर आहे. प्लेग्राउंडच्या मदतीने आपण गिटहबमधील वर्डप्रेसशी संबंधित प्रकल्पाच्या प्रत्येक पुल रिक्वेस्टवर लाइव्ह प्रिव्ह्यू लिंक सक्षम करू शकता, जेणेकरून डेव्हलपर्सना त्या पुल रिक्वेस्टमधील कोडचे परिणाम प्रत्यक्ष कार्यरत स्वरूपात पाहता येतात. ह्याविषयी अधिक माहिती [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.) येथे वाचा.

<!--
Testing pull requests is one of the most exciting use cases for the Playground project. With Playground, you can enable a Live preview link on each Pull Request of a WordPress-related project in GitHub so that developers can see in action the effects of code in that Pull Request. Read more about this at [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.).
-->

ह्या वापर-प्रकरणाच्या काही सार्वजनिक अंमलबजावण्या उपलब्ध आहेत, जसे की [वर्डप्रेस कोअर पीआर प्रिव्ह्यूअर](https://playground.wordpress.net/wordpress.html) आणि [गुटेनबर्ग पीआर प्रिव्ह्यूअर](https://playground.wordpress.net/gutenberg.html). वापरकर्ते पीआर क्रमांक किंवा URL टाकून प्लेग्राउंडवर चालणाऱ्या वर्डप्रेस इन्स्टन्सवर जाऊ शकतात, जिथे त्या पीआर मधील बदल लागू केलेले असतात.

<!--
There are some public implementations of this use case such as [WordPress Core PR previewer](https://playground.wordpress.net/wordpress.html) and [Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html). Users can input the PR number or URL to be redirected to a WordPress instance, powered by Playground, where the changes from the PR are applied.
-->

आपण वर्डप्रेस प्लेग्राउंड पीआर प्रिव्ह्यू गिटहब ॲक्शन वापरून आपल्या स्वतःच्या प्लगईन किंवा थिम रिपॉझिटरीमध्ये स्वयंचलित पीआर प्रिव्ह्यू बटणे जोडू शकता. कोणी पुल रिक्वेस्ट उघडली की, हे ॲक्शन आपोआप एक बटण जोडते, जे बदल तपासण्यासाठी तयार असलेला कॉनफिग्युर केलेला वर्डप्रेस इन्स्टन्स सुरू करते. सविस्तर सेटअप सूचना आणि प्रगत कॉनफिग्युरेशन्ससाठी [गिटहब ॲक्शन्ससह पीआर प्रिव्ह्यू बटणे जोडणे](/guides/github-action-pr-preview) हे मार्गदर्शक पाहा.

<!--
You can add automated PR preview buttons to your own plugin or theme repository using the WordPress Playground PR Preview GitHub Action. When someone opens a pull request, the action automatically adds a button that launches a configured WordPress instance with the changes ready to test. For detailed setup instructions and advanced configurations, see the [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) guide.
-->

## आपली साईट क्लोन करा आणि खाजगी सँडबॉक्समध्ये प्रयोग करा. {#clone-your-site-and-experiment-in-a-private-sandbox}

<!--
## Clone your site and experiment in a private sandbox.
-->

[Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) प्लगईनच्या मदतीने आपण आपल्या साईटची खाजगी वर्डप्रेस प्लेग्राउंड प्रत तयार करू शकता. त्यामुळे कोणताही डेटा क्लाउडवर अपलोड न करता आणि मूळ साईटवर परिणाम न होता, प्लगईन्स सुरक्षितपणे तपासता येतात किंवा आपल्या साईटच्या प्रतिकृतीवर इतर कोणतेही प्रयोग करता येतात.

<!--
With the [Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) plugin you can create a private WordPress Playground copy of your site to test plugins safely or do any other experiments on your site’s replica without uploading any data to the cloud and without affecting the original site.
-->

## वर्डप्रेस आणि PHP च्या वेगवेगळ्या आवृत्त्या तपासा. {#test-different-wordpress-and-php-versions}

<!--
## Test different WordPress and PHP versions.
-->

प्लेग्राउंडमध्ये आपण त्याच्या _सेटिंग्स सानुकूल करून_ किंवा `preferredVersions` प्रॉपर्टी असलेली कस्टम ब्लूप्रिंट वापरून वर्डप्रेस किंवा PHP ची कोणतीही मुख्य आवृत्ती झटपट तपासू शकता.

<!--
With Playground, you can quickly test any major WordPress or PHP version by _customizing its settings_ or using a custom blueprint with the `preferredVersions` property.
-->

उदाहरणार्थ, वर्डप्रेसची नवीनतम डेव्हलपमेंट आवृत्ती, जिला [Beta Nightly](https://wordpress.org/download/beta-nightly/) म्हणतात, आपण ह्या लिंकवरून नेहमी तपासू शकता: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)

<!--
For example, you can always test the latest development version of WordPress, also called [Beta Nightly](https://wordpress.org/download/beta-nightly/), from this link: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)
-->

कोणत्याही वर्डप्रेस रिलीझच्या बीटा कालावधीत, आपण थिम टेस्ट डेटा आणि डीबगिंग प्लगईन्ससह वर्डप्रेसची नवीनतम बीटा किंवा RC आवृत्ती देखील तपासू शकता (पाहा [ब्लूप्रिंट](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) आणि [लाइव्ह डेमो](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json)).

<!--
During the Beta period of any WordPress release, you can also test the latest WordPress Beta or RC release with theme test data and debugging plugins (see [blueprint](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) and [live demo). ](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json)
-->

आपण कोणतीही [थिम, प्लगईन](/developers/apis/query-api) किंवा [कॉनफिग्युरेशन](/blueprints) वर्डप्रेस आणि PHP च्या कोणत्याही उपलब्ध आवृत्तीमध्ये लोड करूनही ते त्या वातावरणात कसे कार्य करतात ते तपासू शकता.

<!--
You can also load any [theme, plugin](/developers/apis/query-api), or [configuration](/blueprints) in any of the available WordPress and PHP versions to check how they work in that environment.
-->

[WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) हा व्हिडीओ प्लेग्राउंडसह उपलब्ध असलेल्या चाचणी-शक्यतांचा उत्तम आढावा देतो.

<!--
The [WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) provides a great overview of the testing possibilities with Playground.
-->

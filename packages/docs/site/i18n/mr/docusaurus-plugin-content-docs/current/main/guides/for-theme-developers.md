---
title: थीम डेव्हलपर्ससाठी WordPress Playground
slug: /guides/for-theme-developers
description: 'थीम डेव्हलपर्ससाठी मार्गदर्शक: Blueprints सह त्यांच्या थीम्ससाठी लाइव्ह डेमो तयार करण्यासाठी, बिल्ड आणि टेस्ट करण्यासाठी Playground कसे वापरावे.'
---

<!-- The WordPress Playground is an innovative tool that allows theme developers to build, test, and showcase their themes directly in a browser environment. -->

WordPress Playground हे एक नाविन्यपूर्ण टूल आहे जे थीम डेव्हलपर्सना त्यांच्या थीम्स थेट ब्राउझर वातावरणात बिल्ड, टेस्ट आणि प्रदर्शित करण्याची सुविधा देते.

<!-- This guide will show you how to use WordPress Playground to improve your theme development workflow, create live demos to showcase your theme, and simplify the theme review process. -->

हे मार्गदर्शक तुम्हाला तुमचा थीम डेव्हलपमेंट वर्कफ्लो सुधारण्यासाठी, तुमची थीम दाखवण्यासाठी लाइव्ह डेमो तयार करण्यासाठी आणि थीम रिव्ह्यू प्रक्रिया सोपी करण्यासाठी WordPress Playground कसे वापरायचे हे दाखवेल.

<div class="callout callout-info">

<!-- Discover how to [Build](/about/build), [Test](/about/test), and [Launch](/about/launch) your products with WordPress Playground in the [About Playground](/about) section -->

[Playground विषयी](/about) विभागात WordPress Playground सह तुमची उत्पादने कशी [बिल्ड](/about/build), [टेस्ट](/about/test) आणि [लाँच](/about/launch) करायची ते जाणून घ्या

</div>

<!-- ## Launching a Playground instance with a theme -->

## थीमसह Playground इन्स्टन्स लाँच करणे {#launching-a-playground-instance-with-a-theme}

<!-- ### Themes in the WordPress themes directory -->

### WordPress थीम्स डायरेक्टरीमधील थीम्स {#themes-in-the-wordpress-themes-directory}

<!-- With WordPress Playground, you can quickly launch a WordPress installation using any theme available in the [WordPress Themes Directory](https://wordpress.org/themes/). Simply pass the `theme` [query parameter](/developers/apis/query-api) to the [Playground URL](https://playground.wordpress.net) like this: https://playground.wordpress.net/?theme=disco. -->

WordPress Playground सह, तुम्ही [WordPress थीम्स डायरेक्टरी](https://wordpress.org/themes/) मधील कोणतीही थीम वापरून WordPress इन्स्टॉलेशन झटकन लाँच करू शकता. फक्त [Playground URL](https://playground.wordpress.net) ला `theme` [क्वेरी पॅरामीटर](/developers/apis/query-api) असे द्या: https://playground.wordpress.net/?theme=disco.

<!-- You can also load any theme from the WordPress themes directory by setting the [`installTheme` step](/blueprints/steps#InstallThemeStep) of a [Blueprint](/blueprints/getting-started) passed to the Playground instance. -->

Playground इन्स्टन्सला दिलेल्या [Blueprint](/blueprints/getting-started) ची [`installTheme` स्टेप](/blueprints/steps#InstallThemeStep) सेट करूनही तुम्ही WordPress थीम्स डायरेक्टरीतील कोणतीही थीम लोड करू शकता.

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

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwenty%22},%22options%22:{%22activate%22:true,%22importStarterContent%22:true}}]})

<!-- ### Themes in a GitHub repository -->

### GitHub रिपॉझिटरीमधील थीम्स {#themes-in-a-github-repository}

<!-- A theme stored in a GitHub repository can also be loaded in a Playground instance with Blueprints. -->

GitHub रिपॉझिटरीमध्ये साठवलेली थीम देखील Blueprints सह Playground इन्स्टन्समध्ये लोड करता येते.

<!-- With the `themeData` property of the [`installTheme` blueprint step](/blueprints/steps#InstallThemeStep), you can define a [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) that will build a theme from the files from a repository in the Playground instance. -->

[`installTheme` Blueprint स्टेप](/blueprints/steps#InstallThemeStep) च्या `themeData` प्रॉपर्टीसह, तुम्ही [`git:directory` रिसोर्स](/blueprints/steps/resources#gitdirectoryreference) परिभाषित करू शकता, जो Playground इन्स्टन्समध्ये रिपॉझिटरीमधील फाइल्सवरून थीम तयार करेल.

<div class="callout callout-info">

<!-- Use the [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) to load theme source code from a Git repository. It supports branches, tags, commits, and subdirectories without requiring you to create a ZIP archive first. If your theme needs a build step, publish a built ZIP artifact and install that artifact with a `url` resource instead. -->

Git रिपॉझिटरीमधून थीम सोर्स कोड लोड करण्यासाठी [`git:directory` रिसोर्स](/blueprints/steps/resources#gitdirectoryreference) वापरा. आधी ZIP आर्काइव्ह तयार न करता तो ब्रांचेस, टॅग्ज, कमिट्स आणि सबडायरेक्टरीजना सपोर्ट करतो. तुमच्या थीमला बिल्ड स्टेप लागत असेल, तर त्याऐवजी बिल्ड केलेला ZIP आर्टिफॅक्ट प्रकाशित करा आणि तो `url` रिसोर्सने इन्स्टॉल करा.

</div>

<!-- For example the following `blueprint.json` installs a theme from a GitHub repository: -->

उदाहरणार्थ, खालील `blueprint.json` GitHub रिपॉझिटरीमधून थीम इन्स्टॉल करते:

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

<div class="callout callout-tip">

<!-- If your theme is hosted on GitHub, you can automatically add preview buttons to your pull requests using the Playground PR Preview GitHub Action. This lets reviewers test your changes instantly without any setup. See [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) for details. -->

तुमची थीम GitHub वर होस्ट केलेली असेल, तर Playground PR Preview GitHub Action वापरून तुम्ही तुमच्या पुल रिक्वेस्ट्समध्ये प्रीव्ह्यू बटणे आपोआप जोडू शकता. यामुळे रिव्ह्यूअर्स कोणत्याही सेटअपशिवाय तुमचे बदल लगेच टेस्ट करू शकतात. तपशीलांसाठी [GitHub Actions सह PR प्रीव्ह्यू बटणे जोडणे](/guides/github-action-pr-preview) पहा.

</div>

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22git:directory%22,%22url%22:%22https://github.com/Automattic/themes%22,%22ref%22:%22trunk%22,%22path%22:%22assembler%22},%22options%22:{%22activate%22:true}}],%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22meta%22:{%22title%22:%22Empty%20Blueprint%22,%22author%22:%22https://github.com/akirk/playground-step-library%22}})

<!-- A blueprint can be passed to a Playground instance [in several ways](/blueprints/using-blueprints). -->

Blueprint Playground इन्स्टन्सला [अनेक मार्गांनी](/blueprints/using-blueprints) देता येतो.

<!-- ## Setting up a demo theme with Blueprints -->

## Blueprints सह डेमो थीम सेट अप करणे {#setting-up-a-demo-theme-with-blueprints}

<!-- When providing a link to a WordPress Playground instance with a specific theme activated, you may also want to customize the initial setup for that theme. With Playground's [Blueprints](/blueprints/getting-started) you can load, activate, and configure a theme. -->

विशिष्ट थीम अॅक्टिव्हेट केलेल्या WordPress Playground इन्स्टन्सची लिंक देताना, त्या थीमचा सुरुवातीचा सेटअप सानुकूल करणेही तुम्हाला आवडेल. Playground च्या [Blueprints](/blueprints/getting-started) सह तुम्ही थीम लोड, अॅक्टिव्हेट आणि कॉन्फिगर करू शकता.

<div class="callout callout-tip">

<!--
Some useful tools and resources provided by the Playground project to work with blueprints are:

- Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups.
- The [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) tool provides a visual interface to drag or click the steps to create a blueprint for WordPress Playground. You can also create your own steps!
- The [Blueprints builder](https://playground.wordpress.net/builder/builder.html) tool allows you edit your blueprint online and run it directly in a Playground instance.
-->

Blueprints सह काम करण्यासाठी Playground प्रोजेक्टने दिलेली काही उपयुक्त टूल्स आणि संसाधने:

- विविध सेटअपसह WordPress साइट लाँच करण्यासाठी WordPress Playground वापरण्याची प्रत्यक्ष कोड उदाहरणे पाहण्यासाठी [Blueprints गॅलरी](https://wordpress.github.io/blueprints/) तपासा.
- [WordPress Playground Step Library](https://akirk.github.io/playground-step-library/#) टूल WordPress Playground साठी Blueprint तयार करण्यासाठी स्टेप्स ड्रॅग किंवा क्लिक करण्याचा दृश्य इंटरफेस देते. तुम्ही स्वतःच्या स्टेप्स देखील तयार करू शकता!
- [Blueprints बिल्डर](https://playground.wordpress.net/builder/builder.html) टूल तुम्हाला तुमचा Blueprint ऑनलाइन संपादित करू देते आणि थेट Playground इन्स्टन्समध्ये चालवू देते.

</div>

<!-- Through properties and [`steps`](/blueprints/steps) in the blueprint, you can configure the initial setup of your theme in the Playground instance. -->

Blueprint मधील प्रॉपर्टीज आणि [`steps`](/blueprints/steps) द्वारे, तुम्ही Playground इन्स्टन्समध्ये तुमच्या थीमचा सुरुवातीचा सेटअप कॉन्फिगर करू शकता.

<div class="callout callout-info">

<!-- To provide a good demo of your theme via Playground, you may want to load it with default content that highlights the features of your theme. Check out the [Providing content for your demo](/guides/providing-content-for-your-demo) guide to learn more about this. -->

Playground द्वारे तुमच्या थीमचा चांगला डेमो देण्यासाठी, तुमच्या थीमची वैशिष्ट्ये अधोरेखित करणारा डिफॉल्ट कंटेंट तुम्हाला लोड करावासा वाटेल. याबद्दल अधिक जाणून घेण्यासाठी [तुमच्या डेमोसाठी कंटेंट पुरवणे](/guides/providing-content-for-your-demo) मार्गदर्शक पहा.

</div>

### `resetData`

<!-- With the [`resetData`](/blueprints/steps#resetData) step, you can remove the default content of a WordPress installation in order to import your own content. -->

[`resetData`](/blueprints/steps#resetData) स्टेपसह, तुम्ही स्वतःचा कंटेंट इंपोर्ट करण्यासाठी WordPress इन्स्टॉलेशनचा डिफॉल्ट कंटेंट काढून टाकू शकता.

```json
"steps": [
	...,
	{
		"step": "resetData"
	},
	...
]
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)

### `writeFile`

<!--
With the [`writeFile`](/blueprints/steps#WriteFileStep) step, you can write data to a file at a specified path. You may want to use this step to write custom PHP code in a PHP file inside the `mu-plugins` folder of the Playground WordPress instance, so the code is executed automatically when the WordPress instance is loaded.
For example, you can add a demo-specific body class that your theme can use for Playground-only styling:
-->

[`writeFile`](/blueprints/steps#WriteFileStep) स्टेपसह, तुम्ही निर्दिष्ट पाथवरील फाइलमध्ये डेटा लिहू शकता. Playground WordPress इन्स्टन्सच्या `mu-plugins` फोल्डरमधील PHP फाइलमध्ये कस्टम PHP कोड लिहिण्यासाठी तुम्ही ही स्टेप वापरू शकता, जेणेकरून WordPress इन्स्टन्स लोड होताच तो कोड आपोआप चालेल.
उदाहरणार्थ, तुम्ही डेमो-विशिष्ट बॉडी क्लास जोडू शकता जो तुमची थीम फक्त Playground साठीच्या स्टाइलिंगसाठी वापरू शकते:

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

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L16)

### `updateUserMeta`

<!-- With the [`updateUserMeta`](/blueprints/steps#updateUserMeta) step, you can update any user metadata. For example, you could update the metadata of the default `admin` user of any WordPress installation: -->

[`updateUserMeta`](/blueprints/steps#updateUserMeta) स्टेपसह, तुम्ही कोणताही युजर मेटाडेटा अपडेट करू शकता. उदाहरणार्थ, तुम्ही कोणत्याही WordPress इन्स्टॉलेशनच्या डिफॉल्ट `admin` युजरचा मेटाडेटा अपडेट करू शकता:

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

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L24)

### `setSiteOptions`

<!-- With the [`setSiteOptions`](/blueprints/steps#setSiteOptions) step, you can set [site options](https://developer.wordpress.org/apis/options/#available-options-by-category) such as the site name, description, or page to use for posts. -->

[`setSiteOptions`](/blueprints/steps#setSiteOptions) स्टेपसह, तुम्ही साइटचे नाव, वर्णन किंवा पोस्ट्ससाठी वापरायचे पेज यासारखे [साइट पर्याय](https://developer.wordpress.org/apis/options/#available-options-by-category) सेट करू शकता.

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

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L50)

<!-- There's also a [`siteOptions`](/blueprints/steps/shorthands#siteoptions) shorthand that can be used instead of the `setSiteOptions` step. -->

`setSiteOptions` स्टेपऐवजी वापरता येणारा [`siteOptions`](/blueprints/steps/shorthands#siteoptions) शॉर्टहँड देखील आहे.

### `plugins`

<!-- With the [`plugins`](/blueprints/steps/shorthands#plugins) shorthand you can set a list of plugins you want to be installed and activated with your theme in the Playground instance. -->

[`plugins`](/blueprints/steps/shorthands#plugins) शॉर्टहँडसह तुम्ही Playground इन्स्टन्समध्ये तुमच्या थीमसोबत इन्स्टॉल आणि अॅक्टिव्हेट करायच्या प्लगइन्सची यादी सेट करू शकता.

```json
"plugins": ["todo-list-block", "markdown-comment-block"]
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L60)

<!-- You can also use the [`installPlugin`](/blueprints/steps#installPlugin) step to install and activate plugins for your Playground instance but the shorthand way is recommended. -->

तुमच्या Playground इन्स्टन्ससाठी प्लगइन्स इन्स्टॉल आणि अॅक्टिव्हेट करण्यासाठी तुम्ही [`installPlugin`](/blueprints/steps#installPlugin) स्टेप देखील वापरू शकता, पण शॉर्टहँड पद्धत शिफारसीय आहे.

### `login`

<!-- With the [`login`](/blueprints/steps/shorthands#login) shorthand you can launch your Playground instance with the admin user logged in. -->

[`login`](/blueprints/steps/shorthands#login) शॉर्टहँडसह तुम्ही अॅडमिन युजर लॉग-इन केलेला तुमचा Playground इन्स्टन्स लाँच करू शकता.

```json
 "login": true,
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; <code>blueprint.json</code> पहा &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L10)

<!-- You can also use the [`login`](/blueprints/steps#login) step to launch your Playground instance logged in with any specific user. -->

तुम्ही कोणत्याही विशिष्ट युजरसह लॉग-इन केलेला Playground इन्स्टन्स लाँच करण्यासाठी [`login`](/blueprints/steps#login) स्टेप देखील वापरू शकता.

<div class="callout callout-tip">

<!-- The ["Stylish Press"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/stylish-press) and ["Loading, activating, and configuring a theme from a GitHub repository"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/install-activate-setup-theme-from-gh-repo) examples from the [Blueprints Gallery](https://wordpress.github.io/blueprints/) are great references for loading, activating, importing content, and configuring a block theme on a Playground instance. -->

[Blueprints गॅलरी](https://wordpress.github.io/blueprints/) मधील ["Stylish Press"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/stylish-press) आणि ["Loading, activating, and configuring a theme from a GitHub repository"](https://github.com/WordPress/blueprints/tree/trunk/blueprints/install-activate-setup-theme-from-gh-repo) ही उदाहरणे Playground इन्स्टन्सवर ब्लॉक थीम लोड करणे, अॅक्टिव्हेट करणे, कंटेंट इंपोर्ट करणे आणि कॉन्फिगर करणे यासाठी उत्कृष्ट संदर्भ आहेत.

</div>

<!-- ## Theme development -->

## थीम डेव्हलपमेंट {#theme-development}

<!-- ### Local theme development and testing with Playground -->

### Playground सह स्थानिक थीम डेव्हलपमेंट आणि टेस्टिंग {#local-theme-development-and-testing-with-playground}

<!-- From the root folder of a block theme's code, you can quickly load locally a Playground instance with that theme loaded and activated. You can do that by launching, in a theme directory, the [`@wp-playground/cli` command](/developers/local-development/wp-playground-cli) from your preferred command line program or the [Visual Code Studio extension](/developers/local-development/vscode-extension) from the [Visual Studio Code](https://code.visualstudio.com/) IDE. -->

ब्लॉक थीमच्या कोडच्या रूट फोल्डरमधून, तुम्ही ती थीम लोड आणि अॅक्टिव्हेट केलेला Playground इन्स्टन्स स्थानिक पातळीवर झटकन लोड करू शकता. यासाठी, थीम डायरेक्टरीमध्ये तुमच्या आवडत्या कमांड लाइन प्रोग्राममधून [`@wp-playground/cli` कमांड](/developers/local-development/wp-playground-cli) किंवा [Visual Studio Code](https://code.visualstudio.com/) IDE मधून [Visual Code Studio एक्स्टेंशन](/developers/local-development/vscode-extension) लाँच करा.

<!-- For example: -->

उदाहरणार्थ:

```
git clone git@github.com:WordPress/community-themes.git
cd community-themes/blue-note
npx @wp-playground/cli server --auto-mount
```

<!-- ### Design your theme using the WordPress UI and save your changes as Pull Requests -->

### WordPress UI वापरून तुमची थीम डिझाइन करा आणि तुमचे बदल पुल रिक्वेस्ट्स म्हणून सेव्ह करा {#design-your-theme-using-the-wordpress-ui-and-save-your-changes-as-pull-requests}

<!-- You can connect your Playground instance to a GitHub repository and create a Pull Request with the changes you’ve done through the WordPress UI in the Playground instance, leveraging the [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) plugin. You can also make changes to that theme and export a zip. -->

तुम्ही तुमचा Playground इन्स्टन्स GitHub रिपॉझिटरीशी कनेक्ट करू शकता आणि [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) प्लगइनचा वापर करून Playground इन्स्टन्समधील WordPress UI द्वारे केलेल्या बदलांसह पुल रिक्वेस्ट तयार करू शकता. तुम्ही त्या थीममध्ये बदल करून zip एक्सपोर्टही करू शकता.

<!-- Note that you'll need the [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) plugin installed and activated in the Playground instance in order to use this workflow. -->

लक्षात ठेवा, हा वर्कफ्लो वापरण्यासाठी Playground इन्स्टन्समध्ये [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) प्लगइन इन्स्टॉल आणि अॅक्टिव्हेट केलेला असणे आवश्यक आहे.

<iframe width="800" src="https://www.youtube.com/embed/94KnoFhQg1g" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<p></p>

<div class="callout callout-tip">

<!-- Check [About Playground &gt; Build &gt; Save changes done on a Block Theme and create GitHub Pull Requests](/about/build#save-changes-done-on-a-block-theme-and-create-github-pull-requests) for more info. -->

अधिक माहितीसाठी [Playground विषयी &gt; बिल्ड &gt; ब्लॉक थीमवर केलेले बदल सेव्ह करा आणि GitHub पुल रिक्वेस्ट्स तयार करा](/about/build#save-changes-done-on-a-block-theme-and-create-github-pull-requests) पहा.

</div>

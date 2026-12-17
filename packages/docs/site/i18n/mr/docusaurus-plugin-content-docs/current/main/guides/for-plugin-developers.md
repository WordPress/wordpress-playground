---
title: प्लगइन डेव्हलपर्ससाठी WordPress Playground
slug: /guides/for-plugin-developers
description: ' प्लगइन डेव्हलपर्ससाठी मार्गदर्शक: त्यांच्या प्लगइन्ससाठी आकर्षक लाइव्ह डेमो तयार करण्यासाठी, बिल्ड आणि टेस्ट करण्यासाठी Playground कसे वापरावे. '
---

<!-- The WordPress Playground is an innovative tool that allows plugin developers to build, test and showcase their plugins directly in a browser environment. -->

WordPress Playground हे एक नाविन्यपूर्ण टूल आहे जे प्लगइन डेव्हलपर्सना त्यांचे प्लगइन्स थेट ब्राउझर वातावरणात बिल्ड, टेस्ट आणि प्रदर्शित करण्याची सुविधा देते.

<!-- This guide will show you how to use WordPress Playground to improve your plugin development workflow, create live demos to showcase your plugin, and simplify your plugin testing and review. -->

हे मार्गदर्शक तुम्हाला तुमचा प्लगइन डेव्हलपमेंट वर्कफ्लो सुधारण्यासाठी, तुमचा प्लगइन दाखवण्यासाठी लाइव्ह डेमो तयार करण्यासाठी आणि प्लगइन टेस्टिंग व रिव्ह्यू सोपे करण्यासाठी WordPress Playground कसे वापरायचे हे दाखवेल.

<div class="callout callout-info">

<!-- Discover how to [Build](/about/build), [Test](/about/test), and [Launch](/about/launch) your products with WordPress Playground in the [About Playground](/about) section. -->

[Playground विषयी](/about) विभागात WordPress Playground सह तुमची उत्पादने कशी [बिल्ड](/about/build), [टेस्ट](/about/test) आणि [लाँच](/about/launch) करायची ते जाणून घ्या.

</div>

<!-- ## Launching a Playground instance with a plugin -->

## प्लगइनसह Playground इन्स्टन्स लाँच करणे {#launching-a-playground-instance-with-a-plugin}

<!-- ### Plugin in the WordPress plugins directory -->

### WordPress प्लगइन्स डायरेक्टरीमधील प्लगइन {#plugin-in-the-wordpress-plugins-directory}

<!-- With WordPress Playground, you can quickly launch a WordPress installation with almost any plugin available in the [WordPress Plugins Directory](https://wordpress.org/plugins/) installed and activated. All you need to do is to add the `plugin` [query parameter](/developers/apis/query-api) to the [Playground URL](https://playground.wordpress.net) and use the slug of the plugin from the WordPress directory as a value. For example: https://playground.wordpress.net/?plugin=create-block-theme -->

WordPress Playground सह, तुम्ही [WordPress प्लगइन्स डायरेक्टरी](https://wordpress.org/plugins/) मधील जवळजवळ कोणताही प्लगइन इन्स्टॉल आणि अॅक्टिव्हेट केलेले WordPress इन्स्टॉलेशन झटकन लाँच करू शकता. तुम्हाला फक्त [Playground URL](https://playground.wordpress.net) ला `plugin` [क्वेरी पॅरामीटर](/developers/apis/query-api) जोडायचे आहे आणि WordPress डायरेक्टरीतील प्लगइनचा स्लग मूल्य म्हणून वापरायचा आहे. उदाहरणार्थ: https://playground.wordpress.net/?plugin=create-block-theme

<div class="callout callout-tip">

<!-- You can install and activate several plugins via query parameters by repeating the `plugin` parameter for every plugin you want to be installed and activated in the Playground instance. For example: https://playground.wordpress.net/?plugin=gutenberg&plugin=akismet&plugin=wordpress-seo. -->

Playground इन्स्टन्समध्ये इन्स्टॉल आणि अॅक्टिव्हेट करायच्या प्रत्येक प्लगइनसाठी `plugin` पॅरामीटर पुन्हा देऊन तुम्ही क्वेरी पॅरामीटर्सद्वारे अनेक प्लगइन्स इन्स्टॉल आणि अॅक्टिव्हेट करू शकता. उदाहरणार्थ: https://playground.wordpress.net/?plugin=gutenberg&plugin=akismet&plugin=wordpress-seo.

</div>

<!-- You can also load any plugin from the WordPress plugins directory by setting the [`installPlugin` step](/blueprints/steps#InstallPluginStep) of a [Blueprint](/blueprints/getting-started) passed to the Playground instance. -->

Playground इन्स्टन्सला दिलेल्या [Blueprint](/blueprints/getting-started) ची [`installPlugin` स्टेप](/blueprints/steps#InstallPluginStep) सेट करूनही तुम्ही WordPress प्लगइन्स डायरेक्टरीतील कोणताही प्लगइन लोड करू शकता.

```json
{
	"landingPage": "/wp-admin/plugins.php",
	"login": true,
	"steps": [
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

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22landingPage%22:%22/wp-admin/plugins.php%22,%22login%22:true,%22steps%22:[{%22step%22:%22installPlugin%22,%22pluginData%22:{%22resource%22:%22wordpress.org/plugins%22,%22slug%22:%22gutenberg%22}}]})

<!-- Blueprints can be passed to a Playground instance [in several ways](/blueprints/using-blueprints). -->

Blueprints Playground इन्स्टन्सला [अनेक मार्गांनी](/blueprints/using-blueprints) देता येतात.

<!-- ### Plugin in a GitHub repository -->

### GitHub रिपॉझिटरीमधील प्लगइन {#plugin-in-a-github-repository}

<!-- A plugin stored in a GitHub repository can also be loaded in a Playground instance via Blueprints. -->

GitHub रिपॉझिटरीमध्ये साठवलेला प्लगइन देखील Blueprints द्वारे Playground इन्स्टन्समध्ये लोड करता येतो.

<!-- With the `pluginData` property of the [`installPlugin` blueprint step](/blueprints/steps#installPlugin), you can define a [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) that will build a plugin from the files from a repository in the Playground instance. -->

[`installPlugin` Blueprint स्टेप](/blueprints/steps#installPlugin) च्या `pluginData` प्रॉपर्टीसह, तुम्ही [`git:directory` रिसोर्स](/blueprints/steps/resources#gitdirectoryreference) परिभाषित करू शकता, जो Playground इन्स्टन्समध्ये रिपॉझिटरीमधील फाइल्सवरून प्लगइन तयार करेल.

<div class="callout callout-info">

<!-- Use the [`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference) to load plugin source code from a Git repository. It supports branches, tags, commits, and subdirectories without requiring you to create a ZIP archive first. If your plugin needs a Composer, npm, or other build step, publish a built ZIP artifact and install that artifact with a `url` resource instead. -->

Git रिपॉझिटरीमधून प्लगइन सोर्स कोड लोड करण्यासाठी [`git:directory` रिसोर्स](/blueprints/steps/resources#gitdirectoryreference) वापरा. आधी ZIP आर्काइव्ह तयार न करता तो ब्रांचेस, टॅग्ज, कमिट्स आणि सबडायरेक्टरीजना सपोर्ट करतो. तुमच्या प्लगइनला Composer, npm किंवा इतर बिल्ड स्टेप लागत असेल, तर त्याऐवजी बिल्ड केलेला ZIP आर्टिफॅक्ट प्रकाशित करा आणि तो `url` रिसोर्सने इन्स्टॉल करा.

</div>

<!-- For example, the following `blueprint.json` installs a plugin from a GitHub repository: -->

उदाहरणार्थ, खालील `blueprint.json` GitHub रिपॉझिटरीमधून प्लगइन इन्स्टॉल करते:

```json
{
	"landingPage": "/wp-admin/admin.php?page=add-media-from-third-party-service",
	"login": true,
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "git:directory",
				"url": "https://github.com/wptrainingteam/devblog-dataviews-plugin",
				"ref": "HEAD",
				"refType": "refname"
			}
		}
	]
}
```

<div class="callout callout-tip">

<!-- If your plugin is hosted on GitHub, you can automatically add preview buttons to your pull requests using the Playground PR Preview GitHub Action. This lets reviewers test your changes instantly without any setup. See [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) for details. -->

तुमचा प्लगइन GitHub वर होस्ट केलेला असेल, तर Playground PR Preview GitHub Action वापरून तुम्ही तुमच्या पुल रिक्वेस्ट्समध्ये प्रीव्ह्यू बटणे आपोआप जोडू शकता. यामुळे रिव्ह्यूअर्स कोणत्याही सेटअपशिवाय तुमचे बदल लगेच टेस्ट करू शकतात. तपशीलांसाठी [GitHub Actions सह PR प्रीव्ह्यू बटणे जोडणे](/guides/github-action-pr-preview) पहा.

</div>

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/#{%22landingPage%22:%22/wp-admin/admin.php?page=add-media-from-third-party-service%22,%22login%22:true,%22steps%22:[{%22step%22:%22installPlugin%22,%22pluginData%22:{%22resource%22:%22git:directory%22,%22url%22:%22https://github.com/wptrainingteam/devblog-dataviews-plugin%22,%22ref%22:%22HEAD%22,%22refType%22:%22refname%22}}],%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22meta%22:{%22title%22:%22Empty%20Blueprint%22,%22author%22:%22https://github.com/akirk/playground-step-library%22}})

<!-- ### Plugin from code in a file or gist in GitHub -->

### GitHub मधील फाइल किंवा gist मधील कोडवरून प्लगइन {#plugin-from-code-in-a-file-or-gist-in-github}

<!-- By combining the [`writeFile`](/blueprints/steps#WriteFileStep) and [`activatePlugin`](/blueprints/steps#activatePlugin) steps you can also launch a WP Playground instance with a plugin built on the fly from code stored on a gist or [a file in GitHub](https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/custom-post/books.php): -->

[`writeFile`](/blueprints/steps#WriteFileStep) आणि [`activatePlugin`](/blueprints/steps#activatePlugin) स्टेप्स एकत्र करून तुम्ही gist मध्ये किंवा [GitHub मधील फाइल](https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/custom-post/books.php) मध्ये साठवलेल्या कोडवरून तत्काळ तयार केलेल्या प्लगइनसह WP Playground इन्स्टन्स देखील लाँच करू शकता:

```json
{
	"landingPage": "/wp-admin/plugins.php",
	"login": true,
	"steps": [
		{
			"step": "login"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/plugins/cpt-books.php",
			"data": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/custom-post/books.php"
			}
		},
		{
			"step": "activatePlugin",
			"pluginPath": "cpt-books.php"
		}
	]
}
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22landingPage%22:%22/wp-admin/plugins.php%22,%22login%22:true,%22steps%22:[{%22step%22:%22login%22},{%22step%22:%22writeFile%22,%22path%22:%22/wordpress/wp-content/plugins/cpt-books.php%22,%22data%22:{%22resource%22:%22url%22,%22url%22:%22https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/custom-post/books.php%22}},{%22step%22:%22activatePlugin%22,%22pluginPath%22:%22cpt-books.php%22}]})

<div class="callout callout-info">

<!-- The [Install plugin from a gist](https://playground.wordpress.net/builder/builder.html?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json#{%22meta%22:{%22title%22:%22Install%20plugin%20from%20a%20gist%22,%22author%22:%22zieladam%22,%22description%22:%22Install%20and%20activate%20a%20WordPress%20plugin%20from%20a%20.php%20file%20stored%20in%20a%20gist.%22,%22categories%22:[%22plugins%22]},%22landingPage%22:%22/wp-admin/plugins.php%22,%22preferredVersions%22:{%22wp%22:%22beta%22,%22php%22:%228.0%22},%22steps%22:[{%22step%22:%22login%22},{%22step%22:%22writeFile%22,%22path%22:%22/wordpress/wp-content/plugins/0-plugin.php%22,%22data%22:{%22resource%22:%22url%22,%22url%22:%22https://gist.githubusercontent.com/ndiego/456b74b243d86c97cda89264c68cbdee/raw/ff00cf25e6eebe4f5a4eaecff10286f71e65340b/block-hooks-demo.php%22}},{%22step%22:%22activatePlugin%22,%22pluginName%22:%22Block%20Hooks%20Demo%22,%22pluginPath%22:%220-plugin.php%22}]}) example in the [Blueprints Gallery](https://wordpress.github.io/blueprints/) shows how to load a plugin from code in a gist -->

[Blueprints गॅलरी](https://wordpress.github.io/blueprints/) मधील [Install plugin from a gist](https://playground.wordpress.net/builder/builder.html?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json#{%22meta%22:{%22title%22:%22Install%20plugin%20from%20a%20gist%22,%22author%22:%22zieladam%22,%22description%22:%22Install%20and%20activate%20a%20WordPress%20plugin%20from%20a%20.php%20file%20stored%20in%20a%20gist.%22,%22categories%22:[%22plugins%22]},%22landingPage%22:%22/wp-admin/plugins.php%22,%22preferredVersions%22:{%22wp%22:%22beta%22,%22php%22:%228.0%22},%22steps%22:[{%22step%22:%22login%22},{%22step%22:%22writeFile%22,%22path%22:%22/wordpress/wp-content/plugins/0-plugin.php%22,%22data%22:{%22resource%22:%22url%22,%22url%22:%22https://gist.githubusercontent.com/ndiego/456b74b243d86c97cda89264c68cbdee/raw/ff00cf25e6eebe4f5a4eaecff10286f71e65340b/block-hooks-demo.php%22}},{%22step%22:%22activatePlugin%22,%22pluginName%22:%22Block%20Hooks%20Demo%22,%22pluginPath%22:%220-plugin.php%22}]}) हे उदाहरण gist मधील कोडवरून प्लगइन कसा लोड करायचा ते दाखवते

</div>

<!-- ## Setting up a demo for your plugin with Blueprints -->

## Blueprints सह तुमच्या प्लगइनसाठी डेमो सेट अप करणे {#setting-up-a-demo-for-your-plugin-with-blueprints}

<!-- When providing a link to a WordPress Playground instance with some plugins activated, you may also want to customize the initial setup for that Playground instance using those plugins. With Playground's [Blueprints](/blueprints/getting-started) you can load/activate plugins and configure the Playground instance. -->

काही प्लगइन्स अॅक्टिव्हेट केलेल्या WordPress Playground इन्स्टन्सची लिंक देताना, त्या प्लगइन्सचा वापर करून त्या Playground इन्स्टन्सचा सुरुवातीचा सेटअप सानुकूल करणेही तुम्हाला आवडेल. Playground च्या [Blueprints](/blueprints/getting-started) सह तुम्ही प्लगइन्स लोड/अॅक्टिव्हेट करू शकता आणि Playground इन्स्टन्स कॉन्फिगर करू शकता.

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

<!-- Through properties and [`steps`](/blueprints/steps) in the Blueprint, you can configure the Playground instance's initial setup, providing your plugins with the content and configuration needed for showcasing your plugin's compelling features and functionality. -->

Blueprint मधील प्रॉपर्टीज आणि [`steps`](/blueprints/steps) द्वारे, तुम्ही Playground इन्स्टन्सचा सुरुवातीचा सेटअप कॉन्फिगर करू शकता, आणि तुमच्या प्लगइनची आकर्षक वैशिष्ट्ये व कार्यक्षमता दाखवण्यासाठी आवश्यक कंटेंट आणि कॉन्फिगरेशन तुमच्या प्लगइन्सना देऊ शकता.

<div class="callout callout-info">

<!-- A great demo with WordPress Playground might require that you load default content for your plugin and theme, including images and other assets. Check out the [Providing content for your demo](/guides/providing-content-for-your-demo) guide to learn more about this. -->

WordPress Playground सह उत्कृष्ट डेमोसाठी तुम्हाला तुमच्या प्लगइन आणि थीमसाठी इमेजेस व इतर अॅसेट्ससह डिफॉल्ट कंटेंट लोड करावा लागू शकतो. याबद्दल अधिक जाणून घेण्यासाठी [तुमच्या डेमोसाठी कंटेंट पुरवणे](/guides/providing-content-for-your-demo) मार्गदर्शक पहा.

</div>

### `plugins`

<!-- If your plugin has dependencies on other plugins you can use the `plugins` shorthand to install yours along with any other needed plugins. -->

तुमचा प्लगइन इतर प्लगइन्सवर अवलंबून असेल, तर तुमच्या प्लगइनसोबत इतर आवश्यक प्लगइन्स इन्स्टॉल करण्यासाठी तुम्ही `plugins` शॉर्टहँड वापरू शकता.

```json
{
	"landingPage": "/wp-admin/plugins.php",
	"plugins": ["gutenberg", "sql-buddy", "create-block-theme"],
	"login": true
}
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22landingPage%22:%22/wp-admin/plugins.php%22,%22plugins%22:[%22gutenberg%22,%22sql-buddy%22,%22create-block-theme%22],%22login%22:true})

### `landingPage`

<!-- If your plugin has a settings view or onboarding wizard, you can use the `landingPage` shorthand to automatically redirect to any page in the Playground instance upon loading. -->

तुमच्या प्लगइनमध्ये सेटिंग्ज व्ह्यू किंवा ऑनबोर्डिंग विझार्ड असेल, तर लोड होताच Playground इन्स्टन्समधील कोणत्याही पेजवर आपोआप रीडायरेक्ट करण्यासाठी तुम्ही `landingPage` शॉर्टहँड वापरू शकता.

```json
{
	"landingPage": "/wp-admin/admin.php?page=my-custom-gutenberg-app",
	"login": true,
	"plugins": ["https://raw.githubusercontent.com/WordPress/block-development-examples/deploy/zips/data-basics-59c8f8.zip"]
}
```

[<kbd> &nbsp; Blueprint चालवा &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22landingPage%22:%22/wp-admin/admin.php?page=my-custom-gutenberg-app%22,%22login%22:true,%22plugins%22:[%22https://raw.githubusercontent.com/WordPress/block-development-examples/deploy/zips/data-basics-59c8f8.zip%22]})

### `writeFile`

<!-- With the [`writeFile` step](/blueprints/steps#writeFile) you can create any plugin file on the fly, referencing code from a \*.php file stored on a GitHub or Gist. -->

[`writeFile` स्टेप](/blueprints/steps#writeFile) सह तुम्ही GitHub किंवा Gist वर साठवलेल्या \*.php फाइलमधील कोडचा संदर्भ देऊन कोणतीही प्लगइन फाइल तत्काळ तयार करू शकता.

<!-- Here’s an example of a **[plugin that generates Custom Post Types](https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/custom-post/books.php)**, placed in the `mu-plugins` folder to ensure the code runs automatically on load: -->

हे **[Custom Post Types तयार करणाऱ्या प्लगइन](https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/custom-post/books.php)** चे उदाहरण आहे, जो कोड लोडवर आपोआप चालेल याची खात्री करण्यासाठी `mu-plugins` फोल्डरमध्ये ठेवला आहे:

```json
{
	"landingPage": "/wp-admin/",
	"login": true,
	"steps": [
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/mu-plugins/books.php",
			"data": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/custom-post/books.php"
			}
		}
	]
}
```

<!-- ## Plugin Development -->

## प्लगइन डेव्हलपमेंट {#plugin-development}

<!-- ### Local plugin development and testing with Playground -->

### Playground सह स्थानिक प्लगइन डेव्हलपमेंट आणि टेस्टिंग {#local-plugin-development-and-testing-with-playground}

<!-- From a plugins' folder in your local development environment, you can quickly load locally a Playground instance with that plugin loaded and activated. -->

तुमच्या स्थानिक डेव्हलपमेंट वातावरणातील प्लगइनच्या फोल्डरमधून, तुम्ही तो प्लगइन लोड आणि अॅक्टिव्हेट केलेला Playground इन्स्टन्स स्थानिक पातळीवर झटकन लोड करू शकता.

<!-- Use the [`@wp-playground/cli` command](/developers/local-development/wp-playground-cli) from your plugin's root directory using your preferred command line program. -->

तुमच्या आवडत्या कमांड लाइन प्रोग्रामद्वारे तुमच्या प्लगइनच्या रूट डायरेक्टरीमधून [`@wp-playground/cli` कमांड](/developers/local-development/wp-playground-cli) वापरा.

<!-- With [Visual Studio Code](https://code.visualstudio.com/) IDE, you can also use the [Visual Studio Code extension](/developers/local-development/vscode-extension) while working in the root directory of your plugin. -->

[Visual Studio Code](https://code.visualstudio.com/) IDE सह, तुमच्या प्लगइनच्या रूट डायरेक्टरीमध्ये काम करताना तुम्ही [Visual Studio Code एक्स्टेंशन](/developers/local-development/vscode-extension) देखील वापरू शकता.

<!-- For example: -->

उदाहरणार्थ:

```bash
git clone git@github.com:wptrainingteam/devblog-dataviews-plugin.git
cd devblog-dataviews-plugin
npx @wp-playground/cli server --auto-mount
```

<!-- ### See your local changes in a Playground instance and directly create PRs in a GitHub repo with your changes -->

### तुमचे स्थानिक बदल Playground इन्स्टन्समध्ये पहा आणि तुमच्या बदलांसह GitHub रेपोमध्ये थेट PRs तयार करा {#see-your-local-changes-in-a-playground-instance-and-directly-create-prs-in-a-github-repo-with-your-changes}

<!-- With Google Chrome you can synchronize a Playground instance with your local plugin's code and your plugin's GitHub repo. With this connection you can: -->

Google Chrome सह तुम्ही Playground इन्स्टन्स तुमच्या स्थानिक प्लगइनच्या कोडशी आणि तुमच्या प्लगइनच्या GitHub रेपोशी सिंक्रोनाइझ करू शकता. या कनेक्शनसह तुम्ही हे करू शकता:

<!--
- See live (in the Playground instance) your local changes
- Create PRs in the GitHub repo with your changes
-->

- तुमचे स्थानिक बदल (Playground इन्स्टन्समध्ये) लाइव्ह पाहणे
- तुमच्या बदलांसह GitHub रेपोमध्ये PRs तयार करणे

<!-- Here's a little demo of this workflow in action: -->

या वर्कफ्लोचा प्रत्यक्ष वापर दाखवणारा हा एक छोटा डेमो:

<iframe width="800" src="https://www.youtube.com/embed/UYK88eZqrjo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
<p></p>

<div class="callout callout-info">

<!-- Check [About Playground &gt; Build &gt; Synchronize your playground instance with a local folder and create GitHub Pull Requests](/about/build#synchronize-your-playground-with-a-local-folder-and-create-github-pull-requests) for more info. -->

अधिक माहितीसाठी [Playground विषयी &gt; बिल्ड &gt; तुमचा Playground इन्स्टन्स स्थानिक फोल्डरशी सिंक्रोनाइझ करा आणि GitHub पुल रिक्वेस्ट्स तयार करा](/about/build#synchronize-your-playground-with-a-local-folder-and-create-github-pull-requests) पहा.

</div>

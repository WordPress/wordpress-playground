---
title: आपला पहिला ब्लूप्रिंट तयार करा
slug: /blueprints/tutorial/build-your-first-blueprint
description: आपला पहिला ब्लूप्रिंट तयार करण्यासाठी टप्प्याटप्प्याने ट्युटोरियल. थिम्स, प्लगईन्स इन्स्टॉल करणे आणि साईट कंटेंट इम्पोर्ट करणे शिका.
---

चला, एक प्राथमिक ब्लूप्रिंट तयार करूया, जो

<!--
Let's build an elementary Blueprint that
-->

1. नवीन वर्डप्रेस साईट तयार करतो
2. साईटचे शीर्षक "My first Blueprint" असे सेट करतो
3. _Adventurer_ थिम इन्स्टॉल करतो
4. वर्डप्रेस प्लगईन डिरेक्टरीमधून _Hello Dolly_ प्लगईन इन्स्टॉल करतो
5. एक कस्टम प्लगईन इन्स्टॉल करतो
6. साईटचा कंटेंट बदलतो

<!--
1. Creates a new WordPress site
2. Sets the site title to "My first Blueprint"
3. Installs the _Adventurer_ theme
4. Installs the _Hello Dolly_ plugin from the WordPress plugin directory
5. Installs a custom plugin
6. Changes the site content
-->

## 1. नवीन वर्डप्रेस साईट तयार करा {#1-create-a-new-wordpress-site}

<!--
## 1. Create a new WordPress site
-->

पुढील मजकुरासह `blueprint.json` फाईल तयार करून सुरुवात करूया:

<!--
Let's start by creating a `blueprint.json` file with the following contents:
-->

```json
{}
```

काहीच घडत नाहीये असे वाटू शकते, पण हा ब्लूप्रिंट आधीच सर्वात नवीन मेजर आवृत्तीसह वर्डप्रेस साईट सुरू करतो.

<!--
It may seem like nothing is happening, but this Blueprint already spins up a WordPress site with the latest major version.
-->

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#{})

<div class="callout callout-tip">

**ऑटोकम्प्लिट**

<!--
**Autocomplete**
-->

आपण VS Code किंवा PHPStorm सारखा IDE वापरत असल्यास, ऑटोकम्प्लिशनसह ब्लूप्रिंट डेव्हलपमेंटचा अनुभव घेण्यासाठी आपण [ब्लूप्रिंट JSON स्कीमा](https://playground.wordpress.net/blueprint-schema.json) वापरू शकता. आपल्या `blueprint.json` फाईलच्या सुरुवातीला पुढील ओळ जोडा:

<!--
If you use an IDE, like VS Code or PHPStorm, you can use the [Blueprint JSON Schema](https://playground.wordpress.net/blueprint-schema.json) for an autocompleted Blueprint development experience. Add the following line at the top of your `blueprint.json` file:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

</div>

VS Code मध्ये ते असे दिसते:

<!--
Here's what it looks like in VS Code:
-->

![ऑटोकम्प्लिशनचे दृश्य स्वरूप](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/schema-autocompletion.webp)

<!--
![Autocompletion visualized](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/schema-autocompletion.webp)
-->

## 2. साईटचे शीर्षक "My first Blueprint" असे सेट करा {#2-set-the-site-title-to-my-first-blueprint}

<!--
## 2. Set the site title to "My first Blueprint"
-->

वर्डप्रेस साईट कशी तयार करायची हे निश्चित करणाऱ्या [स्टेप्सच्या](/blueprints/steps) मालिकेने ब्लूप्रिंट्स बनलेले असतात. पहिली स्टेप लिहिण्यापूर्वी, स्टेप्सची रिकामी सूची घोषित करा:

<!--
Blueprints consist of a series of [steps](/blueprints/steps) that define how to build a WordPress site. Before you write the first step, declare an empty list of steps:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"steps": []
}
```

हा ब्लूप्रिंट फारसा रोमांचक नाही—तो वरील रिकाम्या ब्लूप्रिंटप्रमाणेच तीच डीफॉल्ट साईट तयार करतो. चला, यावर काहीतरी करूया!

<!--
This Blueprint isn't very exciting—it creates the same default site as the empty Blueprint above. Let's do something about it!
-->

वर्डप्रेस साईटचे शीर्षक `blogname` ऑप्शनमध्ये साठवते. आपली पहिली स्टेप जोडा आणि तो ऑप्शन "My first Blueprint" असा सेट करा:

<!--
WordPress stores the site title in the `blogname` option. Add your first step and set that option to "My first Blueprint":
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"steps": [
		{
			"step": "setSiteOptions",
			"options": {
				"blogname": "My first Blueprint"
			}
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwic3RlcHMiOlt7InN0ZXAiOiJzZXRTaXRlT3B0aW9ucyIsIm9wdGlvbnMiOnsiYmxvZ25hbWUiOiJNeSBmaXJzdCBCbHVlcHJpbnQifX1dfQ==)

[`setSiteOptions` स्टेप](/blueprints/steps#SetSiteOptionsStep) वर्डप्रेस डेटाबेसमधील साईट ऑप्शन्स निर्दिष्ट करते. `options` ऑब्जेक्टमध्ये सेट करायच्या की-व्हॅल्यू जोड्या असतात. ह्या उदाहरणात, आपण `blogname` की चे मूल्य "My first Blueprint" असे बदलले. सर्व उपलब्ध स्टेप्सविषयी आपण [ब्लूप्रिंट स्टेप्स API संदर्भात](/blueprints/steps) अधिक वाचू शकता.

<!--
The [`setSiteOptions` step](/blueprints/steps#SetSiteOptionsStep) specifies the site options in the WordPress database. The `options` object contains the key-value pairs to set. In this case, you changed the value of the `blogname` key to "My first Blueprint". You can read more about all available steps in the [Blueprint Steps API Reference](/blueprints/steps).
-->

### शॉर्टहँड्स {#shorthands}

<!--
### Shorthands
-->

आपण काही स्टेप्स शॉर्टहँड सिंटॅक्स वापरून निर्दिष्ट करू शकता. उदाहरणार्थ, आपण `setSiteOptions` स्टेप अशी लिहू शकता:

<!--
You can specify some steps using a shorthand syntax. For example, you could write the `setSiteOptions` step like this:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

शॉर्टहँड सिंटॅक्स आणि स्टेप सिंटॅक्स एकमेकांशी जुळतात. शॉर्टहँड सिंटॅक्सने निर्दिष्ट केलेली प्रत्येक स्टेप कोणत्याही क्रमाने `steps` ॲरेच्या सुरुवातीला आपोआप जोडली जाते. कोणते निवडावे? संक्षिप्तता हा आपला मुख्य उद्देश असेल तेव्हा शॉर्टहँड्स वापरा, आणि एक्झिक्युशनच्या क्रमावर अधिक नियंत्रण हवे असेल तेव्हा स्टेप्स वापरा.

<!--
The shorthand syntax and the step syntax correspond with each other. Every step specified with the shorthand syntax is automatically added at the beginning of the `steps` array in an arbitrary order. Which should you choose? Use shorthands when brevity is your main concern, use steps when you need more control over the order of execution.
-->

## 3. _Adventurer_ थिम इन्स्टॉल करा {#3-install-the-_adventurer_-theme}

<!--
## 3. Install the _Adventurer_ theme
-->

Adventurer ही [वर्डप्रेस थिम डिरेक्टरीमध्ये उपलब्ध](https://wordpress.org/themes/adventurer/) असलेली ओपन-सोर्स थिम आहे. चला, ती [`installTheme` स्टेप](/blueprints/steps#InstallThemeStep) वापरून इन्स्टॉल करूया:

<!--
Adventurer is an open-source theme [available in the WordPress theme directory](https://wordpress.org/themes/adventurer/). Let's install it using the [`installTheme` step](/blueprints/steps#InstallThemeStep):
-->

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyJzaXRlT3B0aW9ucyI6eyJibG9nbmFtZSI6Ik15IGZpcnN0IEJsdWVwcmludCJ9LCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX1dfQ==)

आता साईट खालील स्क्रीनशॉटसारखी दिसायला हवी:

<!--
The site should now look like the screenshot below:
-->

![adventurer थिम असलेली साईट](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-adventurer-theme.webp)

<!--
![Site with the adventurer theme](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-adventurer-theme.webp)
-->

### संसाधने {#resources}

<!--
### Resources
-->

`themeData` एक [संसाधन](/blueprints/steps/resources) निश्चित करतो आणि स्टेप पूर्ण करण्यासाठी आवश्यक असलेल्या बाह्य फाईलचा संदर्भ देतो. प्लेग्राउंड विविध प्रकारच्या संसाधनांना समर्थन देते, त्यात पुढील समाविष्ट आहेत

<!--
The `themeData` defines a [resource](/blueprints/steps/resources) and references an external file required to complete the step. Playground supports different types of resources, including
-->

- `url`,
- `wordpress.org/themes`,
- `wordpress.org/plugins`,
- `vfs`(व्हर्च्युअल फाईल सिस्टम), किंवा
- `literal`.

<!--
- `url`,
- `wordpress.org/themes`,
- `wordpress.org/plugins`,
- `vfs`(virtual file system), or
- `literal`.
-->

उदाहरणात `wordpress.org/themes` संसाधन वापरले आहे, ज्याला वर्डप्रेस थिम डिरेक्टरीत वापरलेल्या `slug` सारखाच `slug` लागतो:

<!--
The example uses the `wordpress.org/themes` resource, which requires a `slug` identical to the one used in WordPress theme directory:
-->

ह्या उदाहरणात, `https://wordpress.org/themes/<slug>/` हे `https://wordpress.org/themes/adventurer/` होते.

<!--
In this case, `https://wordpress.org/themes/<slug>/` becomes `https://wordpress.org/themes/adventurer/`.
-->

<div class="callout callout-info">

समर्थित संसाधनांविषयी [ब्लूप्रिंट रिसोर्सेस API संदर्भात](/blueprints/steps/resources/) अधिक जाणून घ्या.

<!--
Learn more about the supported resources in the [Blueprint Resources API Reference](/blueprints/steps/resources/).
-->

</div>

## 4. _Hello Dolly_ प्लगईन इन्स्टॉल करा {#4-install-the-_hello-dolly_-plugin}

<!--
## 4. Install the _Hello Dolly_ plugin
-->

ॲडमिन डॅशबोर्डमध्ये "Hello, Dolly!" गाण्यातील यादृच्छिक ओळी दाखवणारे हे एक क्लासिक वर्डप्रेस प्लगईन आहे. चला, ते [`installPlugin` स्टेप](/blueprints/steps#InstallPluginStep) वापरून इन्स्टॉल करूया:

<!--
A classic WordPress plugin that displays random lyrics from the song "Hello, Dolly!" in the admin dashboard. Let's install it using the [`installPlugin` step](/blueprints/steps#InstallPluginStep):
-->

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyJzaXRlT3B0aW9ucyI6eyJibG9nbmFtZSI6Ik15IGZpcnN0IEJsdWVwcmludCJ9LCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX0seyJzdGVwIjoiaW5zdGFsbFBsdWdpbiIsInBsdWdpbkRhdGEiOnsicmVzb3VyY2UiOiJ3b3JkcHJlc3Mub3JnL3BsdWdpbnMiLCJzbHVnIjoiaGVsbG8tZG9sbHkifX1dfQ==)

Hello Dolly प्लगईन आता इन्स्टॉल आणि कार्यान्वित झाले आहे.

<!--
The Hello Dolly plugin is now installed and activated.
-->

`themeData` प्रमाणेच, `pluginData` स्टेपसाठी आवश्यक असलेल्या बाह्य फाईलचा संदर्भ निश्चित करतो. वर्डप्रेस प्लगईन डिरेक्टरीमधून जुळणाऱ्या `slug` चे प्लगईन इन्स्टॉल करण्यासाठी उदाहरणात `wordpress.org/plugins` संसाधन वापरले आहे.

<!--
Like the `themeData`, the `pluginData` defines a reference to an external file required for the step. The example uses the `wordpress.org/plugins` resource to install the plugin with the matching `slug` from the WordPress plugin directory.
-->

## 5. कस्टम प्लगईन इन्स्टॉल करा {#5-install-a-custom-plugin}

<!--
## 5. Install a custom plugin
-->

ॲडमिन डॅशबोर्डमध्ये एक संदेश जोडणारे कस्टम वर्डप्रेस प्लगईन इन्स्टॉल करूया:

<!--
Let's install a custom WordPress plugin that adds a message to the admin dashboard:
-->

```php
<?php
/*
Plugin Name: "Hello" on the Dashboard
Description: A custom plugin to showcase WordPress Blueprints
Version: 1.0
Author: WordPress Contributors
*/

function my_custom_plugin() {
    echo '<h1>Hello from My Custom Plugin!</h1>';
}

add_action('admin_notices', 'my_custom_plugin');
```

आपण [installPlugin](/blueprints/steps#InstallPluginStep) वापरू शकता, पण त्यासाठी ZIP फाईल तयार करावी लागते. प्लगईन काम करते का ते पाहण्यासाठी, काहीतरी वेगळ्या पद्धतीने सुरुवात करूया:

<!--
You can use the [installPlugin](/blueprints/steps#InstallPluginStep), but that requires creating a ZIP file. Let's start with something different to see if the plugin works:
-->

1. [`mkdir` स्टेप](/blueprints/steps#MkdirStep) वापरून `wp-content/plugins/hello-from-the-dashboard` डिरेक्टरी तयार करा.
2. [`writeFile` स्टेप](/blueprints/steps#WriteFileStep) वापरून `plugin.php` फाईल लिहा.
3. [`activatePlugin` स्टेप](/blueprints/steps#ActivatePluginStep) वापरून प्लगईन कार्यान्वित करा.

<!--
1. Create a `wp-content/plugins/hello-from-the-dashboard` directory using the [`mkdir` step](/blueprints/steps#MkdirStep).
2. Write a `plugin.php` file using the [`writeFile` step](/blueprints/steps#WriteFileStep).
3. Activate the plugin using the [`activatePlugin` step](/blueprints/steps#ActivatePluginStep).
-->

ब्लूप्रिंटमध्ये ते असे दिसते:

<!--
Here's what that looks like in a Blueprint:
-->

```json
{
	"steps": [
		{
			"step": "mkdir",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard/plugin.php",
			"data": "<?php\n/*\nPlugin Name: \"Hello\" on the Dashboard\nDescription: A custom plugin to showcase WordPress Blueprints\nVersion: 1.0\nAuthor: WordPress Contributors\n*/\n\nfunction my_custom_plugin() {\n    echo '<h1>Hello from My Custom Plugin!</h1>';\n}\n\nadd_action('admin_notices', 'my_custom_plugin');"
		},
		{
			"step": "activatePlugin",
			"pluginPath": "hello-from-the-dashboard/plugin.php"
		}
	]
}
```

शेवटचे काम म्हणजे युझरला ॲडमिन म्हणून लॉग इन करणे. [`login` स्टेपच्या](/blueprints/steps#LoginStep) शॉर्टहँडने आपण ते करू शकता:

<!--
The last thing to do is log the user in as an admin. You can do that with a shorthand of the [`login` step](/blueprints/steps#LoginStep):
-->

```json
{
	"login": true
}
```

संपूर्ण ब्लूप्रिंट हा आहे:

<!--
Here's the complete Blueprint:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "mkdir",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard/plugin.php",
			"data": "<?php\n/*\nPlugin Name: \"Hello\" on the Dashboard\nDescription: A custom plugin to showcase WordPress Blueprints\nVersion: 1.0\nAuthor: WordPress Contributors\n*/\n\nfunction my_custom_plugin() {\n    echo '<h1>Hello from My Custom Plugin!</h1>';\n}\n\nadd_action('admin_notices', 'my_custom_plugin');"
		},
		{
			"step": "activatePlugin",
			"pluginPath": "hello-from-the-dashboard/plugin.php"
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInN0ZXBzIjpbeyJzdGVwIjoiaW5zdGFsbFRoZW1lIiwidGhlbWVEYXRhIjp7InJlc291cmNlIjoid29yZHByZXNzLm9yZy90aGVtZXMiLCJzbHVnIjoiYWR2ZW50dXJlciJ9fSx7InN0ZXAiOiJpbnN0YWxsUGx1Z2luIiwicGx1Z2luRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvcGx1Z2lucyIsInNsdWciOiJoZWxsby1kb2xseSJ9fSx7InN0ZXAiOiJta2RpciIsInBhdGgiOiIvd29yZHByZXNzL3dwLWNvbnRlbnQvcGx1Z2lucy9oZWxsby1mcm9tLXRoZS1kYXNoYm9hcmQifSx7InN0ZXAiOiJ3cml0ZUZpbGUiLCJwYXRoIjoiL3dvcmRwcmVzcy93cC1jb250ZW50L3BsdWdpbnMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkL3BsdWdpbi5waHAiLCJkYXRhIjoiPD9waHBcbi8qXG5QbHVnaW4gTmFtZTogXCJIZWxsb1wiIG9uIHRoZSBEYXNoYm9hcmRcbkRlc2NyaXB0aW9uOiBBIGN1c3RvbSBwbHVnaW4gdG8gc2hvd2Nhc2UgV29yZFByZXNzIEJsdWVwcmludHNcblZlcnNpb246IDEuMFxuQXV0aG9yOiBXb3JkUHJlc3MgQ29udHJpYnV0b3JzXG4qL1xuXG5mdW5jdGlvbiBteV9jdXN0b21fcGx1Z2luKCkge1xuICAgIGVjaG8gJzxoMT5IZWxsbyBmcm9tIE15IEN1c3RvbSBQbHVnaW4hPC9oMT4nO1xufVxuXG5hZGRfYWN0aW9uKCdhZG1pbl9ub3RpY2VzJywgJ215X2N1c3RvbV9wbHVnaW4nKTsifSx7InN0ZXAiOiJhY3RpdmF0ZVBsdWdpbiIsInBsdWdpblBhdGgiOiJoZWxsby1mcm9tLXRoZS1kYXNoYm9hcmQvcGx1Z2luLnBocCJ9XX0=)

डॅशबोर्डवर गेल्यावर ते असे दिसते:

<!--
That's what it looks like when you navigate to the dashboard:
-->

![कस्टम प्लगईन असलेली साईट](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-custom-plugin.webp)

<!--
![Site with the custom plugin](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-custom-plugin.webp)
-->

### प्लगईन तयार करून ते झिप करा {#create-a-plugin-and-zip-it}

<!--
### Create a plugin and zip it
-->

झटपट चाचणीसाठी PHP फाईल्स `JSON` म्हणून एन्कोड करणे उपयुक्त ठरू शकते, पण ते गैरसोयीचे आणि वाचायला अवघड असते. त्याऐवजी, प्लगईन कोड असलेली फाईल तयार करा, ती कॉम्प्रेस करा आणि ती इन्स्टॉल करण्यासाठी [`installPlugin` स्टेपमध्ये](/blueprints/steps#InstallPluginStep) `ZIP` फाईल `resource` म्हणून वापरा (`URL` मधील पाथ आपल्या GitHub रिपॉझिटरीतील पाथशी जुळायला हवा):

<!--
Encoding PHP files as `JSON` can be useful for quick testing, but it's inconvenient and difficult to read. Instead, create a file with the plugin code, compress it, and use the `ZIP` file as the `resource` in the [`installPlugin` step](/blueprints/steps#InstallPluginStep) to install it (the path in the `URL` should match the one in your GitHub repository):
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
			}
		}
	]
}
```

शॉर्टहँड सिंटॅक्स वापरून आपण हा ब्लूप्रिंट आणखी छोटा करू शकता:

<!--
You can shorten that Blueprint even more using the shorthand syntax:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"],
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInBsdWdpbnMiOlsiaGVsbG8tZG9sbHkiLCJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vd29yZHByZXNzL2JsdWVwcmludHMvdHJ1bmsvZG9jcy9hc3NldHMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkLnppcCJdLCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX1dfQ==)

## 6. साईटचा कंटेंट बदला {#6-change-the-site-content}

<!--
## 6. Change the site content
-->

शेवटी, साईटचा डीफॉल्ट कंटेंट डिलीट करूया आणि वर्डप्रेस एक्सपोर्ट फाईलमधून (WXR) नवीन कंटेंट इम्पोर्ट करूया.

<!--
Finally, let's delete the default content of the site and import a new one from a WordPress export file (WXR).
-->

### जुना कंटेंट डिलीट करा {#delete-the-old-content}

<!--
### Delete the old content
-->

डीफॉल्ट कंटेंट डिलीट करण्यासाठी ब्लूप्रिंट स्टेप नाही, पण PHP कोडच्या छोट्या स्निपेटने आपण ते करू शकता:

<!--
There isn't a Blueprint step to delete the default content, but you can do that with a snippet of PHP code:
-->

```php
<?php
require '/wordpress/wp-load.php';

// Delete all posts and pages
$posts = get_posts(array(
    'numberposts' => -1,
    'post_type' => array('post', 'page'),
    'post_status' => 'any'
));

foreach ($posts as $post) {
    wp_delete_post($post->ID, true);
}
```

साईट सेटअपदरम्यान तो कोड चालवण्यासाठी, [`runPHP` स्टेप](/blueprints/steps#RunPHPStep) वापरा:

<!--
To run that code during the site setup, use the [`runPHP` step](/blueprints/steps#RunPHPStep):
-->

```json
{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire '/wordpress/wp-load.php';\n\n$posts = get_posts(array(\n    'numberposts' => -1,\n    'post_type' => array('post', 'page'),\n    'post_status' => 'any'\n));\n\nforeach ($posts as $post) {\n    wp_delete_post($post->ID, true);\n}"
		}
	]
}
```

### नवीन कंटेंट इम्पोर्ट करा {#import-the-new-content}

<!--
### Import the new content
-->

वर्डप्रेस थिम्सची चाचणी करण्यास मदत करणारी वर्डप्रेस एक्सपोर्ट (`WXR`) फाईल इम्पोर्ट करण्यासाठी [`importWxr` स्टेप](/blueprints/steps#ImportWxrStep) वापरूया. ही फाईल [WordPress/theme-test-data](https://github.com/WordPress/theme-test-data) रिपॉझिटरीमध्ये उपलब्ध आहे आणि आपण ती तिच्या `raw.githubusercontent.com` पत्त्यावरून ॲक्सेस करू शकता: [https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml](https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml).

<!--
Let's use the [`importWxr` step](/blueprints/steps#ImportWxrStep) to import a WordPress export (`WXR`) file that helps test WordPress themes. The file is available in the [WordPress/theme-test-data](https://github.com/WordPress/theme-test-data) repository, and you can access it via its `raw.githubusercontent.com` address: [https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml](https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml).
-->

अंतिम ब्लूप्रिंट असा दिसतो:

<!--
Here's what the final Blueprint looks like:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"],
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "runPHP",
			"code": "<?php\nrequire '/wordpress/wp-load.php';\n\n$posts = get_posts(array(\n    'numberposts' => -1,\n    'post_type' => array('post', 'page'),\n    'post_status' => 'any'\n));\n\nforeach ($posts as $post) {\n    wp_delete_post($post->ID, true);\n}"
		},
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml"
			}
		}
	]
}
```

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInBsdWdpbnMiOlsiaGVsbG8tZG9sbHkiLCJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vd29yZHByZXNzL2JsdWVwcmludHMvdHJ1bmsvZG9jcy9hc3NldHMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkLnppcCJdLCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX0seyJzdGVwIjoicnVuUEhQIiwiY29kZSI6Ijw/cGhwXG5yZXF1aXJlICcvd29yZHByZXNzL3dwLWxvYWQucGhwJztcblxuJHBvc3RzID0gZ2V0X3Bvc3RzKGFycmF5KFxuICAgICdudW1iZXJwb3N0cycgPT4gLTEsXG4gICAgJ3Bvc3RfdHlwZScgPT4gYXJyYXkoJ3Bvc3QnLCAncGFnZScpLFxuICAgICdwb3N0X3N0YXR1cycgPT4gJ2FueSdcbikpO1xuXG5mb3JlYWNoICgkcG9zdHMgYXMgJHBvc3QpIHtcbiAgICB3cF9kZWxldGVfcG9zdCgkcG9zdC0+SUQsIHRydWUpO1xufSJ9LHsic3RlcCI6ImltcG9ydFd4ciIsImZpbGUiOnsicmVzb3VyY2UiOiJ1cmwiLCJ1cmwiOiJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vV29yZFByZXNzL3RoZW1lLXRlc3QtZGF0YS9tYXN0ZXIvdGhlbWV1bml0dGVzdGRhdGEud29yZHByZXNzLnhtbCJ9fV19)

झाले! आपला पहिला ब्लूप्रिंट तयार केल्याबद्दल अभिनंदन! 🥳

<!--
And that's it. Congratulations on creating your first Blueprint! 🥳
-->

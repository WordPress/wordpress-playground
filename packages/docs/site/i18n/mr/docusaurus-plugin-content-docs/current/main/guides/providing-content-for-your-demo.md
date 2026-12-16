---
title: प्लेग्राउंडसह तुमच्या डेमोसाठी मजकूर देणे
slug: /guides/providing-content-for-your-demo
description: थीम्स आणि प्लगइन्स दाखवण्यासाठी Blueprints, WP-CLI किंवा PHP वापरून तुमच्या प्लेग्राउंड डेमोमध्ये मजकूर कसा भरायचा ते शिका.
---

वर्डप्रेस प्लेग्राउंडसह चांगला डेमो देण्यासाठी तुम्ही करू शकता अशी एक गोष्ट म्हणजे डीफॉल्ट मजकूर लोड करणे, ज्यामुळे तुमच्या प्लगइन किंवा थीमची वैशिष्ट्ये अधिक चांगल्या प्रकारे दिसतात. या डीफॉल्ट मजकुरात इमेजेस किंवा इतर ॲसेट्सचा समावेश असू शकतो.

<!--
One of the things you may want to do to provide a good demo with WordPress
Playground is to load default content to better highlight the features of your
plugin or theme. This default content may include images or other assets.
-->

प्लेग्राउंड इन्स्टन्समध्ये मजकूर इम्पोर्ट करण्यासाठी (किंवा तयार करण्यासाठी) तुम्ही वापरू शकता असे अनेक [Blueprint steps](/blueprints/steps) आणि पद्धती आहेत. हे मार्गदर्शक उपलब्ध स्रोतांची ओळख करून देते. XML, PHP आणि ZIP इम्पोर्ट्सच्या सविस्तर तुलनेसाठी—फायदे, तोटे आणि मोजलेल्या कामगिरीसह—[Blueprints वापरून वर्डप्रेसमध्ये मजकूर इम्पोर्ट करणे](/guides/import-content-with-blueprints) पाहा.

<!--
There are several [Blueprint steps](/blueprints/steps) and strategies you can
use to import content (or generate it) in the Playground instance. This guide
walks through the available sources. For a focused comparison of XML, PHP, and
ZIP imports—including pros, cons, and measured performance—see
[Importing content into WordPress with Blueprints](/guides/import-content-with-blueprints).
-->

## `importWxr`

[`importWxr` step](/blueprints/steps#importWxr) वापरून, तुम्ही [आधीपासून असलेल्या वर्डप्रेस इंस्टॉलेशनमधून एक्सपोर्ट केलेल्या](https://wordpress.org/documentation/article/tools-export-screen/) WordPress eXtended RSS (WXR) `.xml` फाइलमधून मजकूर इम्पोर्ट करू शकता.

<!--
With the [`importWxr` step](/blueprints/steps#importWxr), you can import content from a
WordPress eXtended RSS (WXR) `.xml` file previously
[exported from an existing WordPress installation](https://wordpress.org/documentation/article/tools-export-screen/).
-->

ही step अटॅचमेंट्स आणू शकते, URL पुन्हा लिहू शकते, कमेंट्सचा समावेश करू किंवा त्या वगळू शकते, आणि इम्पोर्ट केलेले लेखक स्थानिक युजर्सशी कसे जोडायचे ते नियंत्रित करू शकते. हे उदाहरण इम्पोर्ट केलेला मजकूर आधीच्या `admin` युजरला देते आणि अटॅचमेंट डाउनलोड बंद ठेवते:

<!--
The step can fetch attachments, rewrite URLs, include or exclude comments, and
control how imported authors map to local users. This example assigns imported
content to the existing `admin` user and leaves attachment downloads disabled:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"login": true,
	"steps": [
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint-content.xml"
			},
			"fetchAttachments": false,
			"rewriteUrls": true,
			"importComments": true,
			"authorsMode": "default-author",
			"defaultAuthorUsername": "admin"
		}
	]
}
```

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json) &nbsp; [<kbd> &nbsp; See <code>blueprint.json</code> &nbsp; </kbd>](https://github.com/WordPress/blueprints/blob/eb6da7dfa295a095eea2e424c0ae83a219803a8d/blueprints/install-activate-setup-theme-from-gh-repo/blueprint.json#L43)

इम्पोर्ट केलेल्या लेखकांसाठी स्थानिक युजर्स तयार करण्यासाठी `authorsMode` ला `create` वर सेट करा, किंवा संबंधित युजर्स आधीच असल्यास `map` वर सेट करून `authorsMap` द्या. जुने URL स्पष्टपणे नव्या URL ने बदलण्यासाठी तुम्ही `urlMapping` देखील देऊ शकता.

<!--
Set `authorsMode` to `create` to create local users for imported authors, or to
`map` and provide `authorsMap` when the corresponding users already exist. You
can also provide `urlMapping` for explicit old-to-new URL replacements.
-->

एक्सपोर्टमध्ये संदर्भ असलेला मीडिया डाउनलोड करण्यासाठी, `fetchAttachments` ला `true` वर सेट करा आणि Blueprint नेटवर्किंग सुरू करा. मूळ मीडिया URL अजूनही उपलब्ध असणे आवश्यक आहे:

<!--
To download the media referenced by the export, set `fetchAttachments` to
`true` and enable Blueprint networking. The original media URLs must still be
available:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://example.com/wordpress-export.xml"
			},
			"fetchAttachments": true
		}
	]
}
```

<div class="callout callout-info">

मूळ अटॅचमेंट URL उपलब्ध नसतील तेव्हा, एक उपाय म्हणजे Blueprint होस्ट करणाऱ्या रिपॉझिटरीमध्ये इमेजेस अपलोड करणे आणि एक्सपोर्ट केलेल्या `.xml` फाइलमधील त्यांचे पाथ बदलणे. पब्लिक GitHub रिपॉझिटरीसाठी, `https://raw.githubusercontent.com/{repo}/{branch}/{image_path}` यासारखा raw URL वापरा.

<!--
When the original attachment URLs are unavailable, one approach is to upload
the images to the repository that hosts the Blueprint and replace their paths
in the exported `.xml` file. For a public GitHub repository, use a raw URL such
as `https://raw.githubusercontent.com/{repo}/{branch}/{image_path}`.
-->

```html
<!-- wp:image {"lightbox":{"enabled":false},"id":4751,"width":"78px","sizeSlug":"full","linkDestination":"none","align":"center","className":"no-border"} -->
<figure class="wp-block-image aligncenter size-full is-resized no-border">
	<img src="https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/install-activate-setup-theme-from-gh-repo/images/avatars.png" alt="" class="wp-image-4751" style="width:78px" />
</figure>
<!-- /wp:image -->
```

</div>

स्वयंपूर्ण डेमोसाठी, एक्सपोर्ट केलेली `.xml` फाइल आणि तिची ॲसेट्स [Blueprint bundle](/blueprints/bundles) मध्ये `blueprint.json` च्या शेजारी ठेवा, आणि रिमोट URL ऐवजी [`bundled` resource](/blueprints/steps/resources) वापरा.

<!--
For a self-contained demo, place the exported `.xml` file and its assets next
to `blueprint.json` in a [Blueprint bundle](/blueprints/bundles), and use a
[`bundled` resource](/blueprints/steps/resources) instead of a remote URL.
-->

## `importWordPressFiles`

[`importWordPressFiles` step](/blueprints/steps) वापरून, तुम्ही `.zip` फाइलमधील वरच्या स्तरावरील वर्डप्रेस फाइल्स इन्स्टन्सच्या रूट फोल्डरमध्ये रिस्टोअर करू शकता. उदाहरणार्थ, आर्काइव्हमध्ये `wp-content` आणि `wp-includes` असल्यास, त्या डिरेक्टरीज प्लेग्राउंडमधील संबंधित डिरेक्टरीजची जागा घेतात.

<!--
With the [`importWordPressFiles` step](/blueprints/steps), you can restore the
top-level WordPress files from a `.zip` file into the instance's root folder.
For example, if an archive contains `wp-content` and `wp-includes`, those
directories replace the corresponding directories in Playground.
-->

[Playground Options Menu](/web-instance) मधील **Download as zip** पर्याय वापरून प्लेग्राउंड इन्स्टन्समधून ZIP तयार करता येते. सध्याच्या प्लेग्राउंड एक्सपोर्ट्समध्ये एक मॅनिफेस्ट असतो, ज्यामुळे इम्पोर्ट step रिस्टोअर केल्यानंतर प्लेग्राउंड scope URL अपडेट करू शकते.

<!--
The ZIP can be created from a Playground instance with the **Download as zip**
option in the [Playground Options Menu](/web-instance).
Current Playground exports include a manifest that lets the import step update
Playground scope URLs after restoration.
-->

तुम्ही तुमच्या वर्डप्रेस थीम किंवा प्लगइनचा डेमो—डेटाबेस, इमेजेस, प्लगइन्स, थीम्स आणि सेटिंग्जसह—प्लेग्राउंड इन्स्टन्समध्ये तयार करून त्या डेमोचा स्नॅपशॉट एक्सपोर्ट करू शकता. हा स्नॅपशॉट नंतर `importWordPressFiles` वापरून रिस्टोअर करता येतो. या उदाहरणात [Blueprint bundle](/blueprints/bundles) मध्ये `blueprint.json` च्या शेजारी `site.zip` असणे अपेक्षित आहे:

<!--
You can prepare a demo for your WordPress theme or plugin—including the
database, images, plugins, themes, and settings—in a Playground instance and
then export a snapshot of that demo. The snapshot can be restored later using
`importWordPressFiles`. This example expects `site.zip` next to `blueprint.json`
in a [Blueprint bundle](/blueprints/bundles):
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/",
	"login": true,
	"steps": [
		{
			"step": "importWordPressFiles",
			"wordPressFilesZip": {
				"resource": "bundled",
				"path": "/site.zip"
			}
		}
	]
}
```

ही step एखाद्या रॅपर फोल्डरमधील संपूर्ण वर्डप्रेस डिरेक्टरी ओळखू शकते. आर्काइव्हमध्ये एकापेक्षा जास्त साइट्स असतील किंवा सुरुवातीची डिरेक्टरी स्पष्टपणे सांगायची गरज असेल, तर `pathInZip` ला वर्डप्रेस फाइल्स असलेल्या डिरेक्टरीवर सेट करा. स्रोत आणि गंतव्य येथील वर्डप्रेस, PHP, थीम आणि प्लगइन आवृत्त्या सुसंगत ठेवा, आणि फक्त विश्वासार्ह स्रोतांकडील ZIP फाइल्स रिस्टोअर करा, कारण त्यात संपूर्ण डेटाबेस आणि एक्झिक्युटेबल PHP असू शकते.

<!--
The step can detect a complete WordPress directory inside a wrapper folder. If
an archive contains more than one site or needs an explicit starting directory,
set `pathInZip` to the directory that contains the WordPress files. Keep the
source and destination WordPress, PHP, theme, and plugin versions compatible,
and only restore ZIP files from sources you trust because they can contain an
entire database and executable PHP.
-->

## `importThemeStarterContent`

[काही थीम्समध्ये स्टार्टर कंटेंट असतो](https://make.wordpress.org/core/2016/11/30/starter-content-for-themes-in-4-7/), जो थीमची वैशिष्ट्ये दाखवण्यासाठी प्रकाशित करता येतो.

<!--
[Some themes have starter content](https://make.wordpress.org/core/2016/11/30/starter-content-for-themes-in-4-7/)
that can be published to highlight the features of a theme.
-->

[`importThemeStarterContent` step](/blueprints/steps) वापरून, तुम्ही इंस्टॉल केलेल्या कोणत्याही थीमचा स्टार्टर कंटेंट प्रकाशित करू शकता, जरी ती थीम प्लेग्राउंड इन्स्टन्समध्ये सक्रिय केलेली नसली तरी:

<!--
With the [`importThemeStarterContent` step](/blueprints/steps), you can publish
the starter content of any installed theme, even if that theme is not activated
in the Playground instance:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "twentytwenty"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "twentytwentyone"
			},
			"options": {
				"activate": true
			}
		},
		{
			"step": "importThemeStarterContent",
			"themeSlug": "twentytwenty"
		}
	]
}
```

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwenty%22}},{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwentyone%22},%22options%22:{%22activate%22:true}},{%22step%22:%22importThemeStarterContent%22,%22themeSlug%22:%22twentytwenty%22}]})

थीम [`installTheme` step](/blueprints/steps) ने इंस्टॉल करताना तिचा `importStarterContent` पर्याय `true` वर सेट करूनही तुम्ही तिचा स्टार्टर कंटेंट प्रकाशित करू शकता:

<!--
You can also publish the starter content of a theme while installing it with the
[`installTheme` step](/blueprints/steps) by setting its `importStarterContent`
option to `true`:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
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

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22steps%22:[{%22step%22:%22installTheme%22,%22themeData%22:{%22resource%22:%22wordpress.org/themes%22,%22slug%22:%22twentytwenty%22},%22options%22:{%22activate%22:true,%22importStarterContent%22:true}}]})

## `wp-cli`

तुमच्या थीम किंवा प्लगइनसाठी मजकूर तयार करण्याचा आणखी एक मार्ग म्हणजे [`wp-cli` step](/blueprints/steps). ती [`wp post generate`](https://developer.wordpress.org/cli/commands/post/generate/) सारख्या [WP-CLI कमांड्स](https://developer.wordpress.org/cli/commands/) चालवते:

<!--
Another way of generating content for your theme or plugin is the
[`wp-cli` step](/blueprints/steps). It runs
[WP-CLI commands](https://developer.wordpress.org/cli/commands/) such as
[`wp post generate`](https://developer.wordpress.org/cli/commands/post/generate/):
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"login": true,
	"steps": [
		{
			"step": "wp-cli",
			"command": "wp post generate --count=20 --post_type=post --post_date=1999-01-04"
		}
	]
}
```

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22landingPage%22:%22/wp-admin/edit.php%22,%22login%22:true,%22steps%22:[{%22step%22:%22wp-cli%22,%22command%22:%22wp%20post%20generate%20--count=20%20--post_type=post%20--post_date=1999-01-04%22}]})

आधीच असलेल्या मजकुरातून पोस्ट्स तयार करण्यासाठी आणि प्लेग्राउंड इन्स्टन्समध्ये इमेजेस इम्पोर्ट करण्यासाठी तुम्ही `wp-cli` step ला [`writeFile` step](/blueprints/steps) सोबतही वापरू शकता:

<!--
You can also combine the `wp-cli` step with the
[`writeFile` step](/blueprints/steps) to create posts from existing content and
import images into the Playground instance:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/?p=4",
	"login": true,
	"steps": [
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/postcontent.md",
			"data": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/wpcli-post-with-image/postcontent.md"
			}
		},
		{
			"step": "wp-cli",
			"command": "wp post create --post_title='Welcome to Playground' --post_status='published' /wordpress/wp-content/postcontent.md"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/Select-storage-method.png",
			"data": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/wpcli-post-with-image/Select-storage-method.png"
			}
		},
		{
			"step": "wp-cli",
			"command": "wp media import wordpress/wp-content/Select-storage-method.png --post_id=4 --title='Select your storage method' --featured_image"
		}
	]
}
```

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](https://playground.wordpress.net/builder/builder.html#{%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22meta%22:{%22title%22:%22Use%20wp-cli%20to%20add%20a%20post%20with%20image%22,%22description%22:%22Use%20wp-cli%20to%20create%20a%20post%20from%20text%20file%20with%20block%20markup%20and%20a%20featured%20image%22,%22author%22:%22bph%22,%22categories%22:[%22Content%22,%22wpcli%22]},%22landingPage%22:%22/?p=4%22,%22login%22:true,%22steps%22:[{%22step%22:%22writeFile%22,%22path%22:%22/wordpress/wp-content/postcontent.md%22,%22data%22:{%22resource%22:%22url%22,%22url%22:%22https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/wpcli-post-with-image/postcontent.md%22}},{%22step%22:%22wp-cli%22,%22command%22:%22wp%20post%20create%20--post_title='Welcome%20to%20Playground'%20--post_status='published'%20/wordpress/wp-content/postcontent.md%22},{%22step%22:%22writeFile%22,%22path%22:%22/wordpress/wp-content/Select-storage-method.png%22,%22data%22:{%22resource%22:%22url%22,%22url%22:%22https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/wpcli-post-with-image/Select-storage-method.png%22}},{%22step%22:%22wp-cli%22,%22command%22:%22wp%20media%20import%20wordpress/wp-content/Select-storage-method.png%20--post_id=4%20--title='Select%20your%20storage%20method'%20--featured_image%22}]})

<div class="callout callout-tip">

मजकूर आणि फीचर्ड इमेज यांच्यातील संबंध दाखवणारे संपूर्ण उदाहरण पाहण्यासाठी [Blueprints Gallery](https://wordpress.github.io/blueprints/) मधील [“Use wp-cli to add a post with image”](https://github.com/WordPress/blueprints/tree/trunk/blueprints/wpcli-post-with-image) हे उदाहरण पाहा.

<!--
Check the
[“Use wp-cli to add a post with image”](https://github.com/WordPress/blueprints/tree/trunk/blueprints/wpcli-post-with-image)
example from the
[Blueprints Gallery](https://wordpress.github.io/blueprints/)
to see the full example showing the connection between the content and the
featured image.
-->

</div>

## `runPHP`

[`runPHP` step](/blueprints/steps) वापरून, तुम्ही तुमच्या वर्डप्रेस इंस्टॉलेशनमध्ये डेटा घालण्यासाठी किंवा कॉन्फिगर करण्यासाठी PHP कोड चालवू शकता, उदाहरणार्थ [`wp_insert_post` function](https://developer.wordpress.org/reference/functions/wp_insert_post/) वापरून. वर्डप्रेस API कॉल करण्यापूर्वी `/wordpress/wp-load.php` लोड करा, आणि एरर्स हाताळा, जेणेकरून सेटअप अयशस्वी झाल्यास नकळत अपूर्ण डेमो तयार होणार नाही:

<!--
With the [`runPHP` step](/blueprints/steps), you can run PHP code to insert or
configure data in your WordPress installation, for example with the
[`wp_insert_post` function](https://developer.wordpress.org/reference/functions/wp_insert_post/).
Load `/wordpress/wp-load.php` before calling WordPress APIs, and handle errors
so a failed setup does not silently produce an incomplete demo:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"login": true,
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire_once '/wordpress/wp-load.php';\n\n$post_id = wp_insert_post(\n\tarray(\n\t\t'post_title'   => 'Simple post from PHP',\n\t\t'post_content' => '<!-- wp:paragraph --><p>This is a simple post inserted with wp_insert_post.</p><!-- /wp:paragraph -->',\n\t\t'post_author'  => 1,\n\t\t'post_status'  => 'publish',\n\t),\n\ttrue\n);\n\nif ( is_wp_error( $post_id ) ) {\n\tthrow new RuntimeException( $post_id->get_error_message() );\n}"
		}
	]
}
```

[<kbd> &nbsp; Run Blueprint &nbsp; </kbd>](<https://playground.wordpress.net/builder/builder.html#{%22$schema%22:%22https://playground.wordpress.net/blueprint-schema.json%22,%22landingPage%22:%22/wp-admin/edit.php%22,%22login%22:true,%22steps%22:[{%22step%22:%22runPHP%22,%22code%22:%22%3C?php%5Cnrequire_once%20'/wordpress/wp-load.php'%3B%5Cn%5Cn$post_id%20=%20wp_insert_post(%5Cn%5Ctarray(%5Cn%5Ct%5Ct'post_title'%20%20%20=%3E%20'Simple%20post%20from%20PHP',%5Cn%5Ct%5Ct'post_content'%20=%3E%20'%3C!--%20wp:paragraph%20--%3E%3Cp%3EThis%20is%20a%20simple%20post%20inserted%20with%20wp_insert_post.%3C/p%3E%3C!--%20/wp:paragraph%20--%3E',%5Cn%5Ct%5Ct'post_author'%20%20=%3E%201,%5Cn%5Ct%5Ct'post_status'%20%20=%3E%20'publish',%5Cn%5Ct),%5Cn%5Cttrue%5Cn)%3B%5Cn%5Cnif%20(%20is_wp_error(%20$post_id%20)%20)%20{%5Cn%5Ctthrow%20new%20RuntimeException(%20$post_id-%3Eget_error_message()%20)%3B%5Cn}%22}]}>)

लहान आणि दरवेळी सारखाच परिणाम देणाऱ्या fixtures साठी, `runPHP` सेटअपचे लॉजिक Blueprint च्या जवळ ठेवते. मोठ्या संपादकीय डेटासेट्ससाठी किंवा पूर्णपणे तयार केलेल्या साइटसाठी, WXR किंवा ZIP स्नॅपशॉट सांभाळणे सहसा सोपे असते. [इम्पोर्ट तुलना मार्गदर्शक](/guides/import-content-with-blueprints) मध्ये फायदे-तोटे सविस्तर समजावले आहेत.

<!--
For small, deterministic fixtures, `runPHP` keeps setup logic close to the
Blueprint. For large editorial datasets or a complete prepared site, WXR or a
ZIP snapshot is usually easier to maintain. The
[import comparison guide](/guides/import-content-with-blueprints) explains the
trade-offs in detail.
-->

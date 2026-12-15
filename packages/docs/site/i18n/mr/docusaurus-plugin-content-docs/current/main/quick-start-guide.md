---
title: झटपट सुरुवात मार्गदर्शक
slug: /quick-start-guide
description: प्लेग्राउंड वापरायला सुरुवात करण्यासाठी ५ मिनिटांचे मार्गदर्शक. प्लगइन्स तपासणे, थीम्स वापरून पाहणे आणि वर्डप्रेस/PHP च्या वेगवेगळ्या आवृत्त्या वापरणे शिका.
---

# ५ मिनिटांत वर्डप्रेस प्लेग्राउंड वापरायला सुरुवात करा

<!--
# Start using WordPress Playground in 5 minutes
-->

वर्डप्रेस प्लेग्राउंड आपल्याला पुढीलपैकी कोणत्याही कामात मदत करू शकते:

<!--
WordPress Playground can help you with any of the following:
-->

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

हे पृष्ठ आपल्याला ह्यातील प्रत्येक गोष्टीसाठी मार्गदर्शन करेल. आणि हो, आपल्याला पाहून शिकायला आवडत असेल तर हा एक व्हिडिओ आहे. व्हिडिओतील इंटरफेसचे काही तपशील डॉक (Dock) येण्यापूर्वीचे आहेत; सध्याच्या इंटरफेससाठी खाली दिलेल्या लेखी पायऱ्या पाळा.

<!--
This page will guide you through each of these. Oh, and if you're a visual learner – here's a video. Some interface details in the video predate the Dock; follow the written steps below for the current UI.
-->

<iframe width="752" height="423.2" title="Getting started with WordPress Playground" src="https://video.wordpress.com/v/3UBIXJ9S?autoPlay=false&amp;height=1080&amp;width=1920&amp;fill=true" class="editor-media-modal-detail__preview is-video" allowFullScreen></iframe>

## नवीन वर्डप्रेस साइट सुरू करा {#start-a-new-wordpress-site}

<!--
## Start a new WordPress site
-->

आपल्या ब्राउझरमध्ये वर्डप्रेस सुरू करण्यासाठी [playground.wordpress.net वरील अधिकृत डेमो](https://playground.wordpress.net/) उघडा.

आपण पृष्ठे तयार करू शकता, प्लगइन्स अपलोड करू शकता, थीम्स इन्स्टॉल करू शकता, मजकूर आयात करू शकता आणि सामान्य वर्डप्रेस साइटवर करता येणाऱ्या बहुतेक गोष्टी करू शकता.

ब्राउझर स्टोरेज उपलब्ध असल्यास नवीन प्लेग्राउंड्स आपोआप जतन (autosave) होतात. डॉकमधील **Your Playgrounds** मध्ये आपल्याला अलीकडील जास्तीत जास्त पाच आपोआप जतन झालेले प्लेग्राउंड्स सापडतील. रिफ्रेश केल्यावर हटवली जाणारी साइट हवी असल्यास, प्लेग्राउंड `?storage=temp` सोबत उघडा.

<!--
Open the [official demo on playground.wordpress.net](https://playground.wordpress.net/) to start WordPress in your browser.

You can create pages, upload plugins, install themes, import content, and do most things you would do on a regular WordPress site.

When browser storage is available, new Playgrounds are autosaved. You can find
up to five recent autosaves in **Your Playgrounds** from the Dock. If you need a
site that is discarded on refresh, open Playground with `?storage=temp`.
-->

<div class="callout callout-info">

**वर्डप्रेस प्लेग्राउंड खाजगी आहे**

प्लेग्राउंड आपल्या ब्राउझरमध्ये स्थानिक पातळीवर चालते. आपण **Export to GitHub** सारखी एखादी कृती निवडल्याशिवाय ते आपली साइट कुठेही अपलोड करत नाही. काम पूर्ण झाल्यावर आपण प्लेग्राउंड कायमस्वरूपी जतन करू शकता, ZIP स्वरूपात निर्यात करू शकता किंवा **New Playground** मधून पुन्हा सुरुवात करू शकता.

</div>

<!--
<div class="callout callout-info">

**WordPress Playground is private**

The Playground runs locally in your browser. It does not upload your site
unless you choose an action such as **Export to GitHub**. Once you're finished,
you can store the Playground permanently, export it as a ZIP, or start over
from **New Playground**.

</div>
-->

## ब्लॉक, थीम किंवा प्लगइन वापरून पाहा {#try-a-block-a-theme-or-a-plugin}

<!--
## Try a block, a theme, or a plugin
-->

आपल्याला हवे असलेले कोणतेही प्लगइन किंवा थीम आपण [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/) मध्ये अपलोड करू शकता.

काही क्लिक्स वाचवण्यासाठी, URL मध्ये `plugin` किंवा `theme` पॅरामीटर जोडून आपण वर्डप्रेस प्लगइन डिरेक्टरीमधील प्लगइन्स किंवा थीम्स आधीच इन्स्टॉल करू शकता. उदाहरणार्थ, coblocks प्लगइन इन्स्टॉल करण्यासाठी हा URL वापरा:

https://playground.wordpress.net/?plugin=coblocks

किंवा `pendant` थीम आधीच इन्स्टॉल करण्यासाठी हा URL वापरा:

https://playground.wordpress.net/?theme=pendant

एकापेक्षा जास्त थीम्स आणि प्लगइन्स इन्स्टॉल करायचे असल्यास, `theme` किंवा `plugin` पॅरामीटर पुन्हा पुन्हा वापरता येतो:

https://playground.wordpress.net/?theme=pendant&theme=acai

आपण हे पॅरामीटर्स एकत्र वापरू शकता आणि अनेक प्लगइन्सदेखील जोडू शकता:

https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant

ह्याला [Query API](/developers/apis/query-api/) म्हणतात आणि आपण त्याविषयी [इथे](/developers/apis/query-api/) अधिक जाणून घेऊ शकता.

<!--
You can upload any plugin or theme you want in [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/).

To save a few clicks, you can preinstall plugins or themes from the WordPress plugin directory by adding a `plugin` or `theme` parameter to the URL. For example, to install the coblocks plugin, you can use this URL:

https://playground.wordpress.net/?plugin=coblocks

Or this URL to preinstall the `pendant` theme:

https://playground.wordpress.net/?theme=pendant

In case you would like to install multiple themes and plugins, it is possible to repeat the `theme` or `plugin` parameters:

https://playground.wordpress.net/?theme=pendant&theme=acai

You can also mix and match these parameters and even add multiple plugins:

https://playground.wordpress.net/?plugin=coblocks&plugin=friends&theme=pendant

This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/).
-->

## प्लेग्राउंड ब्राउझर स्टोरेजमध्ये जतन करा {#store-a-playground-in-browser-storage}

<!--
## Store a Playground in browser storage
-->

**Store permanently** उघडण्यासाठी डॉकमधील **Autosaved** किंवा **Unsaved** स्थितीवर क्लिक करा, **Save in browser storage** निवडा आणि **Save** वर क्लिक करा.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

ब्राउझरमध्ये जतन केलेले प्लेग्राउंड **Your Playgrounds** मध्ये दिसते. आपोआप जतन झालेले प्लेग्राउंड्सदेखील तिथे दिसतात, पण प्लेग्राउंड फक्त अलीकडील पाच आपोआप जतन केलेल्या प्रती ठेवते. प्लेग्राउंड ह्या मर्यादेपलीकडे टिकवून ठेवायचे असल्यास ते कायमस्वरूपी जतन करा.

ब्राउझर स्टोरेज शेवटी ब्राउझरचाच भाग असते. हलवता येईल, संग्रहित करता येईल किंवा नंतर पुनर्संचयित करता येईल अशी फाइल हवी असल्यास ZIP निर्यात करा.

<!--
Click the **Autosaved** or **Unsaved** status in the Dock to open **Store
permanently**, choose **Save in browser storage**, and click **Save**.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

A saved browser Playground appears in **Your Playgrounds**. Autosaves also
appear there, but Playground keeps up to five recent autosaves. Store a
Playground permanently when you want to keep it beyond the autosave lifecycle.

Browser storage still belongs to the browser. Export a ZIP when you need a file you can move, archive, or restore later.
-->

## कुठेही वापरता येणारी ZIP निर्यात करा {#export-a-portable-zip}

<!--
## Export a portable ZIP
-->

डॉकमधून **Export** उघडा आणि **Download as .zip** वापरा.

![The Export pane with ZIP, setup link, and GitHub options](/img/dock/dock-export-playground.webp)

निर्यात केलेल्या फाइलमध्ये सध्याच्या फाइल्स, डेटाबेस, प्लगइन्स, थीम्स, अपलोड्स आणि आपण केलेले बदल असतात. आपण ती प्लेग्राउंडमध्ये पुनर्संचयित करू शकता किंवा PHP आणि SQLite ला सपोर्ट करणाऱ्या सर्व्हरवर होस्ट करू शकता.

SQLite डेटाबेस `wp-content/database/` मध्ये असतो. ह्या डिरेक्टरीत `db-path.php` असल्यास, ती फाइल एका यादृच्छिक (randomized) सबडिरेक्टरीमधील डेटाबेसचा पाथ परत करते. जुन्या साइट्स `wp-content/database/.ht.sqlite` वापरतात. साइट कॉपी करताना संपूर्ण `database` डिरेक्टरी एकत्र ठेवा. बिंदूने (.) सुरू होणाऱ्या फाइल्स बहुतेक ऑपरेटिंग सिस्टम्समध्ये डीफॉल्टनुसार लपवलेल्या असतात, त्यामुळे आपल्या फाइल मॅनेजरमध्ये लपवलेल्या फाइल्स दाखवण्याचा पर्याय सुरू करावा लागू शकतो.

<!--
Open **Export** from the Dock and use **Download as .zip**.

![The Export pane with ZIP, setup link, and GitHub options](/img/dock/dock-export-playground.webp)

The exported file contains the current files, database, plugins, themes, uploads, and edits. You can restore it in Playground or host it on a server that supports PHP and SQLite.

The SQLite database is included in `wp-content/database/`. When this directory contains `db-path.php`, that file returns the database path inside a randomized subdirectory. Older sites use `wp-content/database/.ht.sqlite`. Keep the whole `database` directory together when copying a site. Files starting with a dot are hidden by default on most operating systems, so you may need to enable hidden files in your file manager.
-->

## ZIP पुनर्संचयित करा {#restore-a-zip}

<!--
## Restore a ZIP
-->

डॉकमधून **New Playground** उघडा, **Import zip** निवडा आणि ZIP फाइल निवडा.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

ह्यामुळे ZIP मधील फाइल्स आणि डेटाबेस नवीन प्लेग्राउंडमध्ये पुनर्संचयित होतात.

<!--
Open **New Playground** from the Dock, choose **Import zip**, and select the ZIP file.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

This restores the files and database from the ZIP into a new Playground.
-->

## वर्डप्रेस किंवा PHP ची विशिष्ट आवृत्ती वापरा {#use-a-specific-wordpress-or-php-version}

<!--
## Use a specific WordPress or PHP version
-->

वर्डप्रेस, PHP, भाषा, मल्टीसाइट आणि नेटवर्किंगचे पर्याय निवडण्यासाठी डॉकमधून **Site Settings** उघडा.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

<!--
Open **Site Settings** from the Dock to choose WordPress, PHP, language, multisite, and networking options.

![The Site Settings pane](/img/dock/dock-site-settings.webp)
-->

<div class="callout callout-info">

**आपले प्लगइन किंवा थीम तपासा**

वर्डप्रेस आणि PHP च्या इतक्या आवृत्त्यांसोबत सुसंगतता तपासणे नेहमीच त्रासदायक होते. वर्डप्रेस प्लेग्राउंड ही प्रक्रिया अगदी सोपी करते – त्याचा पुरेपूर फायदा घ्या!

</div>

<!--
<div class="callout callout-info">

**Test your plugin or theme**

Compatibility testing with so many WordPress and PHP versions was always a pain. WordPress Playground makes this process effortless – use it to your advantage!

</div>
-->

योग्य आवृत्त्या आधीच लोड करून प्लेग्राउंड उघडण्यासाठी आपण `wp` आणि `php` [क्वेरी पॅरामीटर्स](/developers/apis/query-api) देखील वापरू शकता:

- https://playground.wordpress.net/?wp=6.5
- https://playground.wordpress.net/?php=8.3
- https://playground.wordpress.net/?php=8.2&wp=6.2
- https://playground.wordpress.net/?php=next

ह्याला [Query API](/developers/apis/query-api/) म्हणतात आणि आपण त्याविषयी [इथे](/developers/apis/query-api/) अधिक जाणून घेऊ शकता.

php-src च्या डेव्हलपमेंट ब्रँचमधून तयार केलेली PHP ची पुढील आवृत्ती पाहण्यासाठी `php=next` वापरा. उदाहरणार्थ, [PHP 8.6 फीचर प्रिव्ह्यू](https://playground.wordpress.net/php-8-6.html) पाहा.

डेमोसाठी मजकूर तयार करण्याविषयी अधिक जाणून घेण्यासाठी [आपल्या डेमोसाठी मजकूर पुरवण्याचे मार्गदर्शक](/guides/providing-content-for-your-demo) पाहा.

<!--
You can also use the `wp` and `php` [query parameters](/developers/apis/query-api) to open Playground with the right versions already loaded:

- https://playground.wordpress.net/?wp=6.5
- https://playground.wordpress.net/?php=8.3
- https://playground.wordpress.net/?php=8.2&wp=6.2
- https://playground.wordpress.net/?php=next

This is called [Query API](/developers/apis/query-api/) and you can learn more about it [here](/developers/apis/query-api/).

Use `php=next` to preview the next PHP version built from the php-src development branch. For example, see the [PHP 8.6 feature preview](https://playground.wordpress.net/php-8-6.html).

To learn more about preparing content for demos, see the [providing content for your demo guide](/guides/providing-content-for-your-demo).
-->

<div class="callout callout-info">

**फक्त मुख्य आवृत्त्या**

आपण `wp=6.2` किंवा `php=8.1` सारख्या मुख्य आवृत्त्या नमूद करू शकता आणि त्या मालिकेतील सर्वात नवीन रिलीज मिळेल. मात्र, जुन्या उप-आवृत्त्या मागवता येत नाहीत, त्यामुळे `wp=6.1.2` किंवा `php=7.4.9` दोन्ही चालणार नाहीत. `latest` आणि `next` सारखी सामान्य उपनावे ह्याला अपवाद आहेत.

</div>

<!--
<div class="callout callout-info">

**Major versions only**

You can specify major versions like `wp=6.2` or `php=8.1` and expect the most recent release in that line. You cannot, however, request older minor versions so neither `wp=6.1.2` nor `php=7.4.9` will work. Generic aliases like `latest` and `next` are exceptions.

</div>
-->

## WXR फाइल आयात करा {#import-a-wxr-file}

<!--
## Import a WXR file
-->

[/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/import.php) मध्ये WXR फाइल अपलोड करून आपण वर्डप्रेस निर्यात फाइल आयात करू शकता.

आपण [JSON ब्लूप्रिंट्स](/blueprints) देखील वापरू शकता. अधिक जाणून घेण्यासाठी [ब्लूप्रिंट्ससोबत सुरुवात](/blueprints/getting-started) पाहा.

हे प्लेग्राउंड ZIP पुनर्संचयित करण्यापेक्षा वेगळे आहे. WXR फाइल वर्डप्रेस मजकूर अस्तित्वात असलेल्या साइटमध्ये आयात करते. प्लेग्राउंड ZIP फाइल्स आणि डेटाबेस नवीन प्लेग्राउंडमध्ये पुनर्संचयित करते.

<!--
You can import a WordPress export file by uploading a WXR file in [/wp-admin/](https://playground.wordpress.net/?url=/wp-admin/import.php).

You can also use [JSON Blueprints](/blueprints). See [getting started with Blueprints](/blueprints/getting-started) to learn more.

This is different from restoring a Playground ZIP. A WXR file imports WordPress content into an existing site. A Playground ZIP restores files and the database into a new Playground.
-->

## वर्डप्रेस प्लेग्राउंडसोबत ॲप्स तयार करा {#build-apps-with-wordpress-playground}

<!--
## Build apps with WordPress Playground
-->

वर्डप्रेस प्लेग्राउंड प्रोग्राम करता येणारे आहे, म्हणजे आपण [वर्डप्रेस ॲप्स तयार करू शकता](https://developer.wordpress.org/playground/developers/build-an-app/), प्लगइन डेमो तयार करू शकता आणि कोणतीही सेटअप न करता [लोकल डेव्हलपमेंट एन्व्हायर्नमेंट](/developers/local-development/) म्हणूनही वापरू शकता.

वर्डप्रेस प्लेग्राउंडसोबत डेव्हलपमेंटविषयी अधिक जाणून घेण्यासाठी [डेव्हलपमेंट झटपट सुरुवात](https://developer.wordpress.org/playground/developers/build-an-app/) विभाग पाहा.

<!--
WordPress Playground is programmable, which means you can [build WordPress apps](https://developer.wordpress.org/playground/developers/build-an-app/), set up plugin demos, and even use it as a zero-setup [local development environment](/developers/local-development/).

To learn more about developing with WordPress Playground, check out the [development quick start](https://developer.wordpress.org/playground/developers/build-an-app/) section.
-->

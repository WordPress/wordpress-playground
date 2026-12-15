---
title: तयार करा
slug: /about/build
description: वर्डप्रेस प्लेग्राउंड उत्पादने तयार करण्यात कशी मदत करते ते जाणून घ्या – लोकल एन्व्हायर्नमेंट सेट करण्यापासून थिम्स आणि नवीन साधने तयार करण्यापर्यंत.
sidebar_class_name: navbar-build-item
---

# तयार करा

<!--
# Build
-->

वर्डप्रेस प्लेग्राउंड आपल्याला वर्डप्रेस पटकन तयार करण्यात आणि शिकण्यात मदत करू शकते, अगदी नेटवर्क नसलेल्या मोबाइलवरही. आपण ज्या ठिकाणी उत्तम काम करता तिथे प्लेग्राउंड वापरू शकता – ब्राउझर, Node.js, मोबाइल ॲप्स, VS Code किंवा इतर कुठेही.

<!--
WordPress Playground can help you to create and learn WordPress quickly, even on mobile with no signal. You can use Playground where you work best, whether that’s in the browser, Node.js, mobile apps, VS Code, or elsewhere.
-->

## लोकल वर्डप्रेस एन्व्हायर्नमेंट झटपट सेट करा {#setting-up-a-local-wordpress-environment-quickly}

<!--
## Setting up a local WordPress environment quickly
-->

आपला कोड तपासण्यासाठी लोकल वर्डप्रेस एन्व्हायर्नमेंट झटपट सुरू करण्यासाठी आपण प्लेग्राउंडला आपल्या डेव्हलपमेंट वर्कफ्लोमध्ये सहजपणे समाविष्ट करू शकता. हे आपण थेट [टर्मिनलमधून](/developers/local-development/wp-playground-cli) किंवा [आपल्या आवडत्या IDE मधून](/developers/local-development/vscode-extension) करू शकता.

<!--
You can seamlessly integrate Playground into your development workflow to launch a local WordPress environment quickly for testing your code. You can do this directly [from the terminal](/developers/local-development/wp-playground-cli) or [your preferred IDE.](/developers/local-development/vscode-extension)
-->

## ब्लॉक थिमवर केलेले बदल जतन करा आणि गिटहब पुल रिक्वेस्ट तयार करा {#save-changes-done-on-a-block-theme-and-create-github-pull-requests}

<!--
## Save changes done on a Block Theme and create GitHub Pull Requests
-->

आपण आपला प्लेग्राउंड इन्स्टन्स गिटहब रिपॉझिटरीशी जोडू शकता आणि [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) प्लगईनच्या मदतीने वर्डप्रेस UI मधून केलेल्या बदलांसह पुल रिक्वेस्ट तयार करू शकता.

<!--
You can connect your Playground instance to a GitHub repository and create a Pull Request with the changes you’ve made through the WordPress UI, leveraging the [Create Block Theme](https://wordpress.org/plugins/create-block-theme/) plugin.
-->

ह्या वर्कफ्लोमुळे आपण संपूर्ण ब्लॉक थिम आपल्या ब्राउझरमध्येच तयार करून आपले बदल गिटहबवर जतन करू शकता, किंवा अस्तित्वात असलेल्या थिममध्ये सुधारणा/दुरुस्ती करू शकता.

<!--
With this workflow, you could build a block theme completely in your browser and save your changes to GitHub, or you could improve/fix an existing one.
-->

<iframe width="800" src="https://www.youtube.com/embed/94KnoFhQg1g" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<p></p>

ह्या वर्कफ्लोची आणखी काही उदाहरणे:

<!--
Some more examples of this workflow:
-->

- [Developer Hours: Creating WordPress Playground Blueprints for Testing and Demos](https://www.youtube.com/watch?v=gKrij8V3nK0&t=2488s)
- [Recap Hallway Hangout: Theme Building with Playground, Create-block-theme plugin, and गिटहब](https://make.wordpress.org/core/2024/06/25/recap-hallway-hangout-theme-building-with-playground-create-block-theme-plugin-and-github/)

## आपला प्लेग्राउंड लोकल फोल्डरशी सिंक्रोनाइझ करा आणि गिटहब पुल रिक्वेस्ट तयार करा {#synchronize-your-playground-with-a-local-folder-and-create-github-pull-requests}

<!--
## Synchronize your Playground with a local folder and create GitHub Pull Requests
-->

Dock मध्ये **Autosaved** किंवा **Unsaved** ह्या सेव्ह स्थितीवर क्लिक करा, **Save in a local directory** निवडा, **Choose...** वर क्लिक करा आणि ह्या प्लेग्राउंडसाठी राखून ठेवलेली एक डिरेक्टरी निवडा. लेखन-प्रवेश दिल्यानंतर **Save** वर क्लिक करा. प्लेग्राउंड सध्याची साईट निवडलेल्या डिरेक्टरीमध्ये कॉपी करते आणि जुळणाऱ्या नावांच्या फाईल्स ओव्हरराइट करते; ते त्या डिरेक्टरीतील अस्तित्वात असलेली साईट इम्पोर्ट करत नाही.

<!--
In the Dock, click the **Autosaved** or **Unsaved** save status, select **Save
in a local directory**, click **Choose...**, and select a directory dedicated
to this Playground. After granting write access, click **Save**. Playground
copies the current site into the selected directory and overwrites files with
matching names; it does not import an existing site from that directory.
-->

![The Store permanently pane with local-directory storage selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/store-permanently-local-directory.webp)

लोकल-डिरेक्टरी स्टोरेज File System Access API वापरते, त्यामुळे डिरेक्टरी निवडण्यासाठी आणि त्यात लिहिण्यासाठी ब्राउझर व प्लॅटफॉर्मच्या समर्थनावर त्याची उपलब्धता अवलंबून असते. Chromium-आधारित डेस्कटॉप ब्राउझर सहसा त्याला समर्थन देतात. ही क्षमता नसलेले ब्राउझर अजूनही ब्राउझर स्टोरेज आणि ZIP एक्सपोर्ट वापरू शकतात. व्यापक सुसंगततेच्या मॉडेलसाठी [ब्राउझर समर्थन](/developers/limitations#browser-support) पाहा.

<!--
Local-directory storage uses the File System Access API, so availability depends on browser and platform support for choosing and writing to directories. Chromium-based desktop browsers usually support it. Browsers without that capability can still use browser storage and ZIP export. See [Browser support](/developers/limitations#browser-support) for the broader compatibility model.
-->

प्लेग्राउंडमध्ये बदललेल्या फाईल्स निवडलेल्या डिरेक्टरीमध्ये लिहिल्या जातात. डिस्कवर बदललेल्या फाईल्स चालू प्लेग्राउंडमध्ये आपोआप ओढल्या जात नाहीत. लोकल-डिरेक्टरी प्लेग्राउंडसाठी, प्लेग्राउंडने डिरेक्टरीतील सध्याच्या फाईल्स वाचाव्यात असे वाटत असेल, तेव्हा Dock मधील **Saved** स्थिती मेनू उघडा आणि **Reload files from disk** निवडा.

<!--
Files changed in Playground are written to the selected directory. Files changed on disk are not pulled into the running Playground automatically. For a local-directory Playground, open the **Saved** status menu in the Dock and choose **Reload files from disk** when you want Playground to read the current files from the directory.
-->

ह्या वर्कफ्लोमुळे आपण आपल्या लोकल डिरेक्टरीमध्ये केलेल्या बदलांमधून थेट गिटहब पीआर तयार करू शकता.

<!--
With this workflow, you can create GitHub PRs directly from changes made in your local directory.
-->

ह्या वर्कफ्लोचे एक छोटे प्रात्यक्षिक येथे पाहा:

<!--
See here a little demo of this workflow in action:
-->

<iframe width="800" src="https://www.youtube.com/embed/UYK88eZqrjo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

<p></p>

## नवीन साधने तयार करण्यासाठी इतर API सोबत एकत्रित करा {#integrate-with-other-apis-to-create-new-tools}

<!--
## Integrate with other APIs to create new tools.
-->

प्लेग्राउंडला वेगवेगळ्या API सोबत जोडून अप्रतिम साधने तयार करता येतात. शक्यता अगणित आहेत.

<!--
Playground can be combined with different APIs to create amazing tools. The possibilities are endless.
-->

नवीन साधने तयार करण्यासाठी आपण [Node.js मध्ये वर्डप्रेस प्लेग्राउंड वापरू शकता](/developers/local-development/php-wasm-node). PHP WebAssembly रनटाइम पुरवणारे [@php-wasm/node पॅकेज](https://npmjs.org/@php-wasm/node) हे उदाहरणार्थ [https://playground.wordpress.net/](https://playground.wordpress.net/) साठी वापरले जाणारे पॅकेज आहे.

<!--
You can [use WordPress Playground in Node.js](/developers/local-development/php-wasm-node) to create new tools. The [@php-wasm/node package](https://npmjs.org/@php-wasm/node), which ships the PHP WebAssembly runtime, is the package used for [https://playground.wordpress.net/](https://playground.wordpress.net/), for example.
-->

प्लेग्राउंडवर तयार केलेले आणखी एक रंजक ॲप म्हणजे **Translate Live** (पाहा [उदाहरण](https://translate.wordpress.org/projects/wp-plugins/friends/dev/de/default/playground/)). OpenAI सोबत एकत्रितपणे ते "जागेवरच" वर्डप्रेस भाषांतर करण्याचे साधन पुरवते, ज्यामध्ये भाषांतरे त्यांच्या प्रत्यक्ष संदर्भात पाहता आणि बदलता येतात (उदाहरण पाहा). ह्या साधनाविषयी अधिक माहिती [Translate Live: Updates to the Translation Playground](https://make.wordpress.org/polyglots/2023/05/08/translate-live-updates-to-the-translation-playground/) येथे वाचा.

<!--
Another interesting app built on top of Playground is **Translate Live** (see [example](https://translate.wordpress.org/projects/wp-plugins/friends/dev/de/default/playground/)) which, in combination with OpenAI provides a WordPress translations tool “in place” where translations can be seen and modified in their real context (see example). Read more about this tool at [Translate Live: Updates to the Translation Playground](https://make.wordpress.org/polyglots/2023/05/08/translate-live-updates-to-the-translation-playground/)
-->

## ऑफलाइन आणि नेटिव्ह ॲप म्हणून काम करा {#work-offline-and-as-a-native-app}

<!--
## Work offline and as a native app
-->

आपण [playground.wordpress.net](https://playground.wordpress.net/) ला पहिल्यांदा भेट देता, तेव्हा आपला ब्राउझर प्लेग्राउंड वापरण्यासाठी आवश्यक सर्व फाईल्स आपोआप कॅश करतो. त्यानंतर आपण इंटरनेट कनेक्शनशिवायही [playground.wordpress.net](https://playground.wordpress.net/) वापरू शकता, त्यामुळे आपले प्रकल्प कोणत्याही व्यत्ययाशिवाय सुरू ठेवता येतात.

<!--
When you first visit [playground.wordpress.net](https://playground.wordpress.net/), your browser automatically caches all the necessary files to use Playground. From that point on, you can access [playground.wordpress.net](https://playground.wordpress.net/), even without an internet connection, ensuring you can continue working on your projects without interruptions.
-->

आपण प्लेग्राउंड आपल्या डिव्हाइसवर प्रोग्रेसिव्ह वेब ॲप (PWA) म्हणून देखील इन्स्टॉल करू शकता, जेणेकरून नेटिव्ह ॲपप्रमाणेच होम स्क्रीनवरून थेट प्लेग्राउंड सुरू करता येईल.

<!--
You can also install Playground on your device as a Progressive Web App (PWA) to launch the Playground directly from your home screen—just like a native app.
-->

अधिक माहितीसाठी [Introducing Offline Mode and PWA Support for WordPress Playground](https://make.wordpress.org/playground/2024/08/05/offline-mode-and-pwa-support/) वाचा.

<!--
Read [Introducing Offline Mode and PWA Support for WordPress Playground](https://make.wordpress.org/playground/2024/08/05/offline-mode-and-pwa-support/) for more info.
-->

## वर्डप्रेस साईट वेबव्यतिरिक्त इतर वातावरणांमध्ये एम्बेड करा {#embed-a-wordpress-site-in-non-web-environments}

<!--
## Embed a WordPress site in non-web environments
-->

[प्लेग्राउंडद्वारे नेटिव्ह iOS ॲपमध्ये खरी वर्डप्रेस साईट कशी पाठवावी?](../guides/wordpress-native-ios-app) हे मार्गदर्शक, वर्डप्रेस साईट iOS ॲपमध्ये गुंडाळण्यासाठी प्लेग्राउंडचा उपयोग कसा करता येतो हे दाखवते.

<!--
The [How to ship a real WordPress site in a native iOS app via Playground?](../guides/wordpress-native-ios-app) guide shows how we can leverage Playground to wrap a WordPress site into an IOS app.
-->

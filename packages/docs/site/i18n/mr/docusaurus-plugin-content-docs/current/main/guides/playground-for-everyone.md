---
title: सर्वांसाठी वर्डप्रेस प्लेग्राउंड
slug: /guides/playground-for-everyone
description: वर्डप्रेस प्लेग्राउंड नवशिक्यांना, साइट मालकांना आणि शिकणाऱ्यांना वर्डप्रेससोबत सुरक्षितपणे प्रयोग करण्यात कशी मदत करते ते जाणून घ्या - तांत्रिक कौशल्याची गरज नाही.
---

# सर्वांसाठी वर्डप्रेस प्लेग्राउंड

<!--
# WordPress Playground for Everyone
-->

**वर्डप्रेस प्लेग्राउंडमुळे तुम्ही वर्डप्रेस त्वरित चालवू शकता—सर्व्हर नाही, सेटअप नाही, धोका नाही.** ते तुमच्या ब्राउझरमध्ये [playground.wordpress.net](https://playground.wordpress.net) येथे चालते, आणि डेव्हलपर्स ते CLI, Node.js द्वारे किंवा स्वतःच्या ॲप्समध्ये एम्बेड करूनही वापरू शकतात. पण त्याचा फायदा घेण्यासाठी तुम्हाला तांत्रिक ज्ञान असण्याची गरज नाही.

<!--
**WordPress Playground lets you run WordPress instantly—no server, no setup, no risk.** It works in your browser at [playground.wordpress.net](https://playground.wordpress.net), and developers can also use it via CLI, Node.js, or embedded in their own apps. But you don't need to be technical to benefit from it.
-->

ही थोडक्यात ओळख पाहा:

<!--
Watch this quick overview:
-->

<iframe width="800" src="https://www.youtube.com/embed/8_rH2k-OQ8E" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## याला कार सिम्युलेटरसारखे समजा {#think-of-it-like-a-car-simulator}

<!--
## Think of It Like a Car Simulator
-->

कार सिम्युलेटरमध्ये तुम्हाला स्टीअरिंग व्हील, पेडल्स आणि आभासी रस्ते मिळतात. गाडी चालवण्याचा सराव करा, कोनला धडक द्या, चुका करा — काहीही वाईट होत नाही. कोणत्याही खऱ्या गाडीचे नुकसान होत नाही. पुन्हा प्रयत्न करायचा आहे? फक्त रीस्टार्ट करा.

<!--
A car simulator gives you a steering wheel, pedals, and virtual streets. Practice driving, hit cones, make mistakes — nothing bad happens. No real car gets damaged. Want to try again? Just restart.
-->

वर्डप्रेस प्लेग्राउंडही असेच काम करते. प्रयोग करण्यासाठी ते तुम्हाला एक संपूर्ण वर्डप्रेस साइट देते, पण तुम्ही जे काही करता त्याचा कोणत्याही खऱ्या वेबसाइटवर परिणाम होत नाही. बदल करा, गोष्टी बिघडवा, चुकांमधून शिका — आणि हवे तेव्हा पुन्हा नव्याने सुरुवात करा.

<!--
WordPress Playground works the same way. It gives you a complete WordPress site to experiment with, but nothing you do affects any real website. Make changes, break things, learn from mistakes — then start fresh whenever you want.
-->

![वर्डप्रेस प्लेग्राउंडचे लँडिंग पेज](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/guides/wordpress-playground-landing-page.webp)

## प्लेग्राउंडमध्ये तुम्ही काय करू शकता? {#what-can-you-do-with-playground}

<!--
## What Can You Do with Playground?
-->

तुम्ही [playground.wordpress.net](https://playground.wordpress.net) ला भेट देता तेव्हा, तुम्हाला पूर्णपणे तुमच्या ब्राउझरमध्ये चालणारी वर्डप्रेस साइट मिळते. तुम्ही हे करू शकता:

- प्लगइन्स आणि थीम्स इंस्टॉल करणे
- पेजेस संपादित करणे आणि मजकूर तयार करणे
- वर्डप्रेस आणि PHP आवृत्त्या बदलणे
- आधी कधीही न वापरलेली वैशिष्ट्ये आजमावणे

<!--
When you visit [playground.wordpress.net](https://playground.wordpress.net), you get a WordPress site running entirely in your browser. You can:

- Install plugins and themes
- Edit pages and create content
- Change WordPress and PHP versions
- Explore features you've never tried before
-->

डीफॉल्टनुसार, वर्डप्रेस प्लेग्राउंड त्याची ओळख करून देणारे लँडिंग पेज लोड करते. साध्या वर्डप्रेस इंस्टॉलेशनने सुरुवात करण्यासाठी, Dock मधील **New** उघडा आणि Blueprint गॅलरीमधून **Vanilla WordPress** निवडा.

<!--
By default, WordPress Playground loads a landing page that introduces Playground. To start with a plain WordPress install, open **New** in the Dock and choose **Vanilla WordPress** from the Blueprint gallery.
-->

![Blueprint गॅलरीमध्ये सर्वात आधी Vanilla WordPress दाखवणारे New Playground पॅनेल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

## तुम्ही वर्डप्रेस शिकत असाल तर {#if-youre-learning-wordpress}

<!--
## If You're Learning WordPress
-->

तुम्ही वर्डप्रेसमध्ये नवीन आहात का, किंवा Site Editor सारखी वैशिष्ट्ये अथवा वर्डप्रेसच्या नवीनतम रिलीजमधील नवीन वैशिष्ट्ये समजून घेण्याचा प्रयत्न करत आहात का? सरावासाठी प्लेग्राउंड ही अगदी योग्य जागा आहे.

<!--
Are you new to WordPress or trying to understand features like the Site Editor or the new features of the latest WordPress Release? Playground is your perfect practice space.
-->

### पेजेस कशी तयार केली जातात ते पाहा {#explore-how-pages-are-built}

<!--
### Explore How Pages Are Built
-->

प्लेग्राउंड तुम्हाला ॲडमिनिस्ट्रेटर म्हणून लॉग इन करते, त्यामुळे तुम्ही कोणतेही पेज संपादित करू शकता. एडिटर उघडण्यासाठी वरच्या टूलबारमध्ये, पोस्ट्स संपादित करण्यासाठी **Edit** वर आणि वेबसाइटचा लेआउट बदलण्यासाठी **Edit Site** वर क्लिक करा.

<!--
Playground logs you in as an administrator, so you can edit any page. Click **Edit** for editing posts and **Edit Site** to update the website layout in the top toolbar to open the editor.
-->

![वर्डप्रेस वेबसाइट्स संपादित करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/guides/edit-sites-with-playground.webp)

एखाद्या पेजचा लेआउट कसा तयार केला आहे हे समजून घ्यायचे आहे का? पेज बनवणारा प्रत्येक ब्लॉक पाहण्यासाठी **List View** (तीन आडव्या रेषांचा आयकॉन) उघडा.

<!--
Want to understand how a page layout was created? Open the **List View** (the three horizontal lines icon) to see every block that makes up the page.
-->

![Site Editor मधील List view](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/guides/site-editor-list-view.webp)

तुम्ही कॉलम्स, हेडिंग्ज, इमेजेस आणि बटणे तपासू शकता — आणि त्यांची मांडणी नेमकी कशी केली आहे ते पाहू शकता. उदाहरणातून शिकण्याचा हा एक प्रभावी मार्ग आहे.

<!--
You can inspect columns, headings, images, and buttons — and see exactly how they're arranged. This is a powerful way to learn by example.
-->

#### Blueprint लायब्ररी पाहा {#explore-the-blueprint-library}

<!--
#### Explore the Blueprint Library
-->

Blueprint गॅलरी पाहण्यासाठी Dock मधील **New** उघडा. गॅलरीमध्ये आर्ट गॅलरी, स्टोअर्स, पोर्टफोलिओ, शिक्षणासाठीची वातावरणे आणि इतर अनेक सुरुवातीच्या पर्यायांची उदाहरणे आहेत.

<!--
Open **New** in the Dock to browse the Blueprint gallery. The gallery has examples for art galleries, stores, portfolios, learning environments, and many other starting points.
-->

![New Playground पॅनेलमधील Blueprint गॅलरी](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

### नवीन वैशिष्ट्ये सुरक्षितपणे आजमावा {#try-new-features-safely}

<!--
### Try New Features Safely
-->

वर्डप्रेस टीम नवीन वैशिष्ट्ये रिलीज करते तेव्हा, त्यांचा तुमच्या खऱ्या साइटवर परिणाम होण्यापूर्वी तुम्ही ती प्लेग्राउंडमध्ये तपासू शकता. वर्डप्रेस किंवा PHP आवृत्ती निवडण्यासाठी Dock मधून **Site Settings** उघडा.

<!--
When the WordPress team releases new features, you can test them in Playground before they affect your real site. Open **Site Settings** from the Dock to choose a WordPress or PHP version.
-->

![Site Settings पॅनेल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-site-settings.webp)

## तुमच्याकडे वर्डप्रेस साइट असेल तर {#if-you-own-a-wordpress-site}

<!--
## If You Own a WordPress Site
-->

लाइव्ह वेबसाइट चालवताना प्रत्येक बदलामुळे काहीतरी बिघडण्याचा धोका असतो. प्लेग्राउंडमुळे तुम्ही बदल लागू करण्यापूर्वी त्याची चाचणी करू शकता.

<!--
Running a live website means every change risks breaking something. Playground lets you test before you commit.
-->

### इंस्टॉल करण्यापूर्वी प्लगइन्स तपासा {#test-plugins-before-installing}

<!--
### Test Plugins Before Installing
-->

एखाद्या नवीन SEO प्लगइनबद्दल उत्सुकता आहे? दोन कॉन्टॅक्ट फॉर्म पर्यायांची तुलना करायची आहे? ते आधी प्लेग्राउंडमध्ये इंस्टॉल करा:

1. [playground.wordpress.net](https://playground.wordpress.net) उघडा
2. **Plugins → Add New** वर जा
3. कोणतेही प्लगइन शोधा आणि इंस्टॉल करा
4. त्याची पूर्णपणे चाचणी करा

प्लगइन तुमच्या गरजा पूर्ण करते का हे तपासत असताना तुमच्या खऱ्या साइटला कोणताही धक्का लागत नाही.

<!--
Curious about a new SEO plugin? Want to compare two contact form options? Install them in Playground first:

1. Open [playground.wordpress.net](https://playground.wordpress.net)
2. Go to **Plugins → Add New**
3. Search for and install any plugin
4. Test it thoroughly

Your real site stays untouched while you evaluate whether the plugin fits your needs.
-->

![प्लगइन्स इंस्टॉल करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/guides/installing-plugins.webp)

### थीममधील बदल आधी पाहा {#preview-theme-changes}

<!--
### Preview Theme Changes
-->

थीम बदलण्याचा विचार करत आहात? तुमच्या अभ्यागतांना कोणताही अडथळा न आणता, नवीन थीम तुमचा मजकूर कसा दाखवते हे पाहण्यासाठी ती प्लेग्राउंडमध्ये तपासा.

<!--
Thinking about switching themes? Test your new theme in Playground to see how it handles your content — without disrupting your visitors.
-->

### पर्यायांची शेजारी-शेजारी तुलना करा {#compare-options-side-by-side}

<!--
### Compare Options Side by Side
-->

वेगवेगळ्या प्लेग्राउंड सेटअपसह ब्राउझरचे अनेक टॅब उघडा. प्लगइन A आणि प्लगइन B यांची तुलना करा, किंवा वेगवेगळ्या थीम्समध्ये तुमचा मजकूर कसा दिसतो ते पाहा. तुमच्या प्रोडक्शन साइटला हात लावण्यापूर्वी माहितीपूर्ण निर्णय घ्या.

<!--
Open multiple browser tabs with different Playground setups. Compare plugin A versus plugin B, or see how your content looks in different themes. Make informed decisions before touching your production site.
-->

<div class="callout callout-info">

**तुमची खरी साइट सुरक्षित राहते**

प्रत्येक प्लेग्राउंड तुमच्या ब्राउझरमध्ये स्वतंत्रपणे चालते. कोणत्याही बाह्य सर्व्हरवर काहीही सिंक होत नाही, आणि तुमच्या लाइव्ह वर्डप्रेस इंस्टॉलेशनवर कोणताही परिणाम होत नाही.

<!--
**Your Real Site Stays Safe**

Every Playground runs independently in your browser. Nothing syncs to any external server, and nothing affects your live WordPress installation.
-->

</div>

## तुम्ही रोज वर्डप्रेस वापरत असाल तर {#if-you-use-wordpress-daily}

<!--
## If You Use WordPress Daily
-->

अनुभवी वर्डप्रेस वापरकर्त्यांनाही सुरक्षित चाचणी वातावरणाचा फायदा होतो.

<!--
Even experienced WordPress users benefit from a safe testing environment.
-->

### डिझाइनचे प्रयोग करा {#make-design-experiments}

<!--
### Make Design Experiments
-->

वेगळा फॉन्ट आकार वापरून पाहायचा आहे? स्पेसिंग जुळवायचे आहे? रंग बदलायचे आहेत? तुम्ही प्रोडक्शनमध्ये वापरत असलेल्याच थीमसह प्लेग्राउंड लोड करा आणि मोकळेपणाने संपादन करा:

1. एडिटरमध्ये कोणतेही पेज उघडा
2. एक ब्लॉक निवडा आणि त्याच्या सेटिंग्ज बदला
3. परिणाम लगेच पाहा

तुम्हाला जे दिसते ते आवडले, तर तेच बदल तुमच्या खऱ्या साइटवर करा. आवडले नाही, तर
दुसरे प्लेग्राउंड सुरू करा. नवीन ऑटोसेव्ह त्याची जागा घेईपर्यंत तो प्रयोग अलीकडील
ऑटोसेव्ह म्हणून राहू शकतो.

<!--
Want to try a different font size? Adjust spacing? Change colors? Load a Playground with the same theme that you are using in production and edit it freely:

1. Open any page in the editor
2. Select a block and modify its settings
3. See the results immediately

If you like what you see, recreate those changes on your real site. If not,
start another Playground. The experiment may remain as a recent autosave until
newer autosaves replace it.
-->

## होय, तुम्ही तुमचे काम सेव्ह करू शकता {#yes-you-can-save-your-work}

<!--
## Yes, You Can Save Your Work
-->

**प्लेग्राउंड तात्पुरतेच असले पाहिजे असे नाही.** तुम्ही तुमची प्रगती सेव्ह करून नंतर त्यावर परत येऊ शकता.

<!--
**Playground doesn't have to be temporary.** You can save your progress and return to it later.
-->

### तुमच्या ब्राउझरमध्ये सेव्ह करा {#save-to-your-browser}

<!--
### Save to Your Browser
-->

ब्राउझर स्टोरेज उपलब्ध असल्यास नवीन प्लेग्राउंड्स आपोआप सेव्ह होतात. अलीकडील ऑटोसेव्हवर परत जाण्यासाठी Dock मधून **Your Playgrounds** उघडा. प्लेग्राउंड जास्तीत जास्त पाच अलीकडील ऑटोसेव्ह ठेवते.

<!--
New Playgrounds are autosaved when browser storage is available. Open **Your Playgrounds** from the Dock to return to recent autosaves. Playground keeps up to five recent autosaves.
-->

![सध्याचे प्लेग्राउंड दाखवणारे Your Playgrounds पॅनेल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/your-playgrounds.webp)

एखादा ऑटोसेव्ह कायमचा ठेवण्यासाठी, Dock मधील **Autosaved** स्थितीवर क्लिक करा, **Save in browser storage** निवडा आणि तो सेव्ह करा.

<!--
To keep an autosave permanently, click the **Autosaved** status in the Dock, choose **Save in browser storage**, and save it.
-->

![ब्राउझर स्टोरेज निवडलेले Store permanently पॅनेल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/store-permanently-browser.webp)

### ZIP फाइल म्हणून डाउनलोड करा {#download-as-a-zip-file}

<!--
### Download as a ZIP File
-->

तुमचे काम दुसरीकडे न्यायचे आहे? **Export** उघडा आणि **Download as .zip** निवडा. ZIP मध्ये सध्याच्या फाइल्स, डेटाबेस, प्लगइन्स, थीम्स, अपलोड्स आणि तुम्ही केलेले बदल असतात. तुम्ही ते नंतर **New → Import zip** वापरून पुन्हा आणू शकता किंवा PHP आणि SQLite ला सपोर्ट करणाऱ्या सर्व्हरवर होस्ट करू शकता.

<!--
Need to move your work elsewhere? Open **Export** and choose **Download as .zip**. The ZIP contains the current files, database, plugins, themes, uploads, and edits. You can restore it later with **New → Import zip** or host it on a server that supports PHP and SQLite.
-->

![Export पॅनेल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-export-playground.webp)

<div class="callout callout-tip">

**सोबत नेता येईल असा बॅकअप ठेवा**

ब्राउझर स्टोरेज तुमच्या ब्राउझर प्रोफाइलशी जोडलेले असते आणि ते साफ केले किंवा हटवले जाऊ शकते. तुम्हाला हलवता किंवा जतन करून ठेवता येणारी फाइल हवी असेल तेव्हा ZIP एक्सपोर्ट करा.

<!--
**Keep a portable backup**

Browser storage belongs to your browser profile and can be cleared or evicted. Export a ZIP when you need a file you can move or archive.
-->

</div>

## पुढील पायऱ्या {#next-steps}

<!--
## Next Steps
-->

प्लेग्राउंड सर्वांसाठी आहे हे आता तुम्हाला माहीत झाले आहे, तर आणखी जाणून घ्या:

- [क्विक स्टार्ट गाइड](/quick-start-guide) — प्लेग्राउंडच्या मूलभूत गोष्टींचा ५ मिनिटांचा आढावा
- [वर्डप्रेस प्लेग्राउंडबद्दल](/about) — तुम्ही काय तयार, तपासू आणि लाँच करू शकता ते जाणून घ्या

<!--
Now that you know Playground is for everyone, explore further:

- [Quick Start Guide](/quick-start-guide) — A 5-minute walkthrough of Playground basics
- [About WordPress Playground](/about) — Learn what you can build, test, and launch
-->

---
title: नेटिव्ह iOS ॲप्समध्ये वर्डप्रेस प्लेग्राउंड
slug: /guides/wordpress-native-ios-app
description: प्लेग्राउंड वापरणाऱ्या "Blocknotes" केस स्टडीच्या आधारे, नेटिव्ह iOS ॲपमध्ये वर्डप्रेस साइट कशी चालवायची ते जाणून घ्या.
---

## प्लेग्राउंडद्वारे नेटिव्ह iOS ॲपमध्ये खरीखुरी वर्डप्रेस साइट कशी पाठवायची? {#how-to-ship-a-real-wordpress-site-in-a-native-ios-app-via-playground}

<!--
## How to ship a real WordPress site in a native iOS app via Playground?
-->

Blocknotes हे वर्डप्रेस प्लेग्राउंडचा वापर करून iOS डिव्हाइसेसवर वर्डप्रेस नेटिव्हली चालवणारे पहिले iOS ॲप्लिकेशन आहे. वर्डप्रेसच्या कोअर कमिटर [Ella van Durpe](https://profiles.wordpress.org/ellatrix/) यांनी विकसित केलेले Blocknotes, पारंपरिक PHP सर्व्हरशिवाय वर्डप्रेस चालवण्यासाठी WebAssembly चा वापर करून मोबाइल ॲप्लिकेशन्सच्या क्षमतांमध्ये मोठी झेप दर्शवते.

<!--
Blocknotes is the first iOS application that ran WordPress natively on iOS devices by leveraging WordPress Playground. Developed by [Ella van Durpe](https://profiles.wordpress.org/ellatrix/), a core committer for WordPress, Blocknotes represents a significant leap in the capabilities of mobile applications by utilizing WebAssembly to run WordPress without the need for a traditional PHP server.
-->

ही केस स्टडी Blocknotes ची वैशिष्ट्ये, तांत्रिक अंमलबजावणी आणि मोबाइल व वेब डेव्हलपमेंटच्या भविष्यावर होऊ शकणारे परिणाम यांचा आढावा घेते.

<!--
This case study explores the features, technical implementation, and potential implications of Blocknotes for the future of mobile and web development.
-->

**महत्त्वाचे!** Blocknotes ची सध्याची आवृत्ती आता वर्डप्रेस प्लेग्राउंड चालवत नाही. पहिल्या रिलीजनंतर, उर्वरित वर्डप्रेस वगळून फक्त वर्डप्रेस ब्लॉक एडिटर वापरण्यासाठी ॲप पुन्हा लिहिण्यात आले. ही केस स्टडी Blocknotes च्या सुरुवातीच्या आवृत्त्यांबद्दल आहे, ज्यांनी वर्डप्रेससाठी नव्या शक्यतांचे एक संपूर्ण जग खुले केले.

<!--
**Important!** The current version of Blocknotes isn’t running WordPress Playground anymore. Since the initial release, the app was rewritten to only use the WordPress block editor without the rest of WordPress. This case study covers the early versions of Blocknotes that opened an entire world of new possibilities for WordPress.
-->

## Blocknotes ची वैशिष्ट्ये {#blocknotes-features}

<!--
## Blocknotes features
-->

Blocknotes मध्ये युजर्स वर्डप्रेस ब्लॉक एडिटर वापरून नोट्स तयार आणि संपादित करू शकतात. नोट्स युजरच्या iCloud Drive मध्ये HTML फाइल्स म्हणून आपोआप सेव्ह होतात आणि सर्व डिव्हाइसेसवर सहजपणे सिंक होतात.

<!--
Blocknotes allows users to create and edit notes using the WordPress block editor. The notes are automatically saved as HTML files to the user’s iCloud Drive and seamlessly synchronized across devices.
-->

## तांत्रिक अंमलबजावणी {#technical-implementation}

<!--
## Technical Implementation
-->

Blocknotes हे एका WebView च्या स्वरूपात काम करत होते, ज्यामध्ये एक HTML पेज चालत असे आणि त्यात PHP ची WebAssembly आवृत्ती वर्डप्रेस चालवत असे. ते HTML पेज [Capacitor](https://capacitorjs.com/) द्वारे नेटिव्ह iOS ॲप म्हणून पॅकेज केले होते. या सेटअपमुळे पारंपरिकरीत्या समर्थित नसलेल्या वातावरणातही वर्डप्रेस चालू शकले.

<!--
Blocknotes operated as a WebView running an HTML page where a WebAssembly version of PHP was running WordPress. That HTML page was packaged as a native iOS app via [Capacitor](https://capacitorjs.com/). This setup allowed WordPress to function in environments traditionally not supported.
-->

[Blocknotes GitHub रिपॉझिटरी](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748) मध्ये तुम्ही प्लेग्राउंडवर आधारित शेवटचे रिलीज पाहू शकता. त्यातील सर्वात महत्त्वाचे भाग हे आहेत:

<!--
In the [Blocknotes GitHub repository](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748) you can review the last Playground-based release. Here are the most important parts:
-->

- [वर्डप्रेस बिल्ड](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/wp-6.2.data) (`.data` फाइल म्हणून पॅकेज केलेले).
- [स्टॅटिक वर्डप्रेस ॲसेट्स](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748/public).
- [PHP चे WebAssembly बिल्ड](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748/node_modules/%40php-wasm/web) ([@php-wasm/web](https://npmjs.com/package/@php-wasm/web) द्वारे).
- [PHP आणि वर्डप्रेस चालवणारा वेब वर्कर](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/worker.js).
- wp-admin ला नोट्स घेणाऱ्या ॲपमध्ये बदलण्यासाठी [Hypernotes](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/plugin.php) हे वर्डप्रेस प्लगइन ([येथे इंस्टॉल केले आहे](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/index.js#L160)).
- [iOS फाइल्समधून वर्डप्रेस पोस्ट्स लोड करणे](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/index.js#L39) आणि [बदल iOS फाइल्स म्हणून सेव्ह करणे](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/save-data.js) यासाठी एक लेयर.

<!--
- [A WordPress build](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/wp-6.2.data) (packaged as a `.data` file).
- [Static WordPress assets](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748/public).
- [A WebAssembly build of PHP](https://github.com/blocknotes-org/blocknotes/tree/e08535883332be9a45a0c75b750c54a4e17f6748/node_modules/%40php-wasm/web) (via [@php-wasm/web](https://npmjs.com/package/@php-wasm/web)).
- [A web worker running PHP and WordPress](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/worker.js).
- [Hypernotes](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/plugin.php) WordPress plugin ([installed here](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/index.js#L160)) to turn wp-admin into a note-taking app.
- A layer to [load WordPress posts from iOS files](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/index.js#L39) and [save changes as iOS files](https://github.com/blocknotes-org/blocknotes/blob/e08535883332be9a45a0c75b750c54a4e17f6748/src/js/save-data.js).
-->

## वर्डप्रेस प्लेग्राउंडसह तुमचे स्वतःचे iOS ॲप तयार करणे {#building-your-own-ios-app-with-wordpress-playground}

<!--
## Building your own iOS app with WordPress Playground
-->

वर्डप्रेसवर आधारित iOS ॲप रिलीज करणे शक्य आहे हे Blocknotes ने सिद्ध केले असले, तरी हे क्षेत्र अजूनही खूपच प्रायोगिक आहे. यासाठी प्रस्थापित वर्कफ्लो, लायब्ररी किंवा नॉलेज बेस उपलब्ध नाहीत.

<!--
Although Blocknotes proved releasing a WordPress-based iOS app is possible, this is still a highly exploratory area. There are no established workflows, libraries, or knowledge bases.
-->

आपल्याकडे असलेले सर्वोत्तम डॉक्युमेंटेशन म्हणजे Blocknotes रिपॉझिटरी. तुमच्या नव्या ॲपचा शोध घेताना तिचा संदर्भ आणि सुरुवातीचा आधार म्हणून वापर करा. PHP चे WebAssembly बिल्ड, वर्डप्रेस ब्लॉक एडिटरचे इंटिग्रेशन आणि वर्डप्रेस कार्यक्षमतेने चालवण्यासाठी वेब वर्कर्सचा वापर कसा केला आहे यांसारखे प्रमुख घटक तपासा. या घटकांचे बारकाईने विश्लेषण करून, तुम्ही वर्डप्रेस प्लेग्राउंडसह स्वतःचे iOS ॲप कसे तयार करायचे हे समजून घेऊ शकता आणि मोबाइल वेब ॲप्लिकेशन्समध्ये काय शक्य आहे याच्या सीमा विस्तारू शकता.

<!--
The best documentation we have is the Blocknotes repository. Use it as a reference and a starting point for exploring your new app. Review the key components like the WebAssembly build of PHP, the integration of the WordPress block editor, and how web workers are utilized to run WordPress efficiently. By dissecting these elements, you can gain insights into building your own iOS app with WordPress Playground, pushing the boundaries of what’s possible with mobile web applications.
-->

या नावीन्यपूर्ण क्षेत्रात काम करताना, तुम्हाला मिळालेली माहिती आणि आलेल्या अडचणी प्लेग्राउंड टीम आणि व्यापक वर्डप्रेस कम्युनिटीसोबत शेअर करा. तुम्ही शिकलेल्या गोष्टी प्रकाशित केल्याने तुमच्या डेव्हलपमेंटला मदत होईलच, शिवाय सामूहिक ज्ञानभांडारातही भर पडेल आणि मोबाइलवरील वर्डप्रेसचे भविष्य पुढे नेता येईल.

<!--
As you navigate this innovative space, share your findings and challenges with the Playground team and the broader WordPress community. Publishing your learnings will not only aid in your development but also contribute to a collective knowledge base, driving forward the future of WordPress on mobile.
-->

## क्षमता आणि भविष्य {#potential-and-the-future}

<!--
## Potential and the future
-->

Blocknotes अधिक सुलभ, लवचिक आणि शक्तिशाली ॲप्लिकेशन्सच्या नव्या पिढीचा मार्ग मोकळा करते.

<!--
Blocknotes paves the way for a new generation of applications that are more accessible, flexible, and powerful.
-->

ॲप तयार करण्याचे वर्कफ्लो परिपक्व झाल्यावर, प्लेग्राउंड साइट्स iOS ॲप्स म्हणून पॅकेज करणाऱ्या स्वयंचलित पाइपलाइन्स पाहायला मिळू शकतात. त्यामुळे एकच कोडबेस सर्व्हरवर, ब्राउझरमध्ये आणि मोबाइल ॲप म्हणून चालवणे अत्यंत सोपे होईल.

<!--
Once the app-building workflows mature, we may see automated pipelines for packaging Playground sites as iOS apps. It would make it extremely easy to run the same codebase on the server, in the browser, and as a mobile app.
-->

एकत्र काम करून आणि आपले निष्कर्ष शेअर करून, आपण वर्डप्रेस आणि मोबाइल ॲप डेव्हलपमेंटमध्ये काय शक्य आहे याच्या सीमा विस्तारू शकतो.

<!--
By working together and sharing our findings, we can push the boundaries of what’s possible with WordPress and mobile app development.
-->

---
slug: /contributing/documentation
title: डॉक्युमेन्टेशन योगदान
description: इश्यू उघडण्यापासून पुल रिक्वेस्ट सबमिट करण्यापर्यंत, प्लेग्राउंड डॉक्युमेन्टेशनमध्ये योगदान कसे द्यावे याचे मार्गदर्शक.
---

# डॉक्युमेन्टेशन योगदान

<!--
# Documentation contributions
-->

[वर्डप्रेस प्लेग्राउंडची डॉक्युमेन्टेशन साईट](/) आपल्यासारखे स्वयंसेवक सांभाळतात, ज्यांना आपली मदत नक्कीच आवडेल.

<!--
[WordPress Playground's documentation site](/) is maintained by volunteers like you, who'd love your help.
-->

डॉक्युमेन्टेशनशी संबंधित सर्व इश्यूंना [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) रिपॉझिटरीमध्ये [`[Type] Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Documentation%22) किंवा [`[Type] Developer Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Developer%20Documentation%22) हे लेबल दिलेले आहे. खुल्या इश्यूंची यादी पाहून आपल्याला ज्यावर काम करायला आवडेल असा इश्यू शोधा. किंवा, सध्याच्या डॉक्युमेन्टेशनमध्ये काही कमी आहे असे आपल्याला वाटत असेल, तर आपली सूचना मांडण्यासाठी इश्यू उघडा.

<!--
All documentation-related issues are labeled [`[Type] Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Documentation%22) or [`[Type] Developer Documentation`](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20label%3A%22%5BType%5D%20Developer%20Documentation%22) in the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository. Browse the list of open issues to find one you'd like to work on. Alternatively, if you believe something is missing from the current documentation, open an issue to discuss your suggestion.
-->

## योगदान कसे देता येईल? {#how-can-i-contribute}

<!--
## How can I contribute?
-->

आपण [प्रकल्पाच्या रिपॉझिटरीमध्ये इश्यू उघडून](https://github.com/WordPress/wordpress-playground/issues/new) आणि आपल्याला काय जोडायचे किंवा बदलायचे आहे ते वर्णन करून योगदान देऊ शकता.

<!--
You can contribute by [opening an issue in the project repository](https://github.com/WordPress/wordpress-playground/issues/new) and describing what you'd like to add or change.
-->

आपल्याला जमत असेल, तर इश्यूच्या वर्णनातच मजकूर लिहा, आणि प्रकल्पातील योगदानकर्ते बाकीचे पाहून घेतील.

<!--
If you feel up to it, write the content in the issue description, and the project contributors will take care of the rest.
-->

आपल्या भाषेतील डॉक्युमेन्टेशन पाहायला आपल्याला आवडेल का? [भाषांतर विभाग](/contributing/translations) पाहा.

<!--
Would you like to see the documentation in your language? Check the [Translation section](/contributing/translations).
-->

लोकल डेव्हलपमेंट एन्व्हायर्नमेंट सेट न करता डॉक्युमेन्टेशनमध्ये छोटा बदल करायचा असल्यास, [गिटहब वेब इंटरफेसद्वारे योगदान](/contributing/github-ui) पाहा.

<!--
If you want to make a small documentation change without setting up a local development environment, see [Contribute with the GitHub web interface](/contributing/github-ui).
-->

### रिपॉझिटरी फोर्क करणे, फाईल्स लोकली एडीट करणे आणि पुल रिक्वेस्ट्स उघडणे {#forking-the-repo-edit-files-locally-and-opening-pull-requests}

<!--
### Forking the repo, edit files locally and opening Pull Requests
-->

आपल्याला मार्कडाउनची ओळख असल्यास, आपण `wordpress-playground` रिपॉझिटरी [फोर्क](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) करून पुल रिक्वेस्ट सबमिट करून बदल आणि नवीन डॉक्युमेन्टेशन पृष्ठे सुचवू शकता.

<!--
If you are familiar with markdown, you can [fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo) the `wordpress-playground` repo and propose changes and new documentation pages by submitting a Pull Request.
-->

[WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) रिपॉझिटरीवर भाषांतरित पृष्ठांसह नवीन पीआर उघडण्यासाठी ब्रँच तयार करण्याची प्रक्रिया ही गटेनबर्ग सारख्या इतर वर्डप्रेस रिपॉझिटरीजमध्ये योगदान देण्याच्या प्रक्रियेसारखीच आहे:
https://developer.wordpress.org/block-editor/contributors/code/git-workflow/

<!--
The process of creating a branch to open new PRs with translated pages on the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository is the same as contributing to other WordPress repositories such as Gutenberg:
https://developer.wordpress.org/block-editor/contributors/code/git-workflow/
-->

डॉक्युमेन्टेशन फाईल्स (`.md` फाईल्स) प्लेग्राउंडच्या गिटहब रिपॉझिटरीमध्ये साठवलेल्या आहेत – इंग्रजीसाठी [`/packages/docs/site/docs` अंतर्गत](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) आणि इतर भाषांसाठी [`/packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n) अंतर्गत.

<!--
The documentation files (`.md` files) are stored in Playground's GitHub repository, [under `/packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) for English and [`/packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n) for other languages.
-->

### ब्राउझरमध्ये एडीट करा {#edit-in-the-browser}

<!--
### Edit in the browser
-->

आपण गिटहब वेबसाईटवरून थेट अस्तित्वातील फाईल्स एडीट करू शकता किंवा नवीन डॉक्युमेन्टेशन पृष्ठे जोडू शकता. ह्या पद्धतीसाठी Git, टर्मिनल किंवा लोकल डेव्हलपमेंट एन्व्हायर्नमेंटची गरज नाही.

<!--
You can edit existing files or add new documentation pages directly from the GitHub website. This approach does not require Git, a terminal, or a local development environment.
-->

संपूर्ण टप्प्याटप्प्याच्या वर्कफ्लोसाठी [गिटहब वेब इंटरफेसद्वारे योगदान](/contributing/github-ui) पाहा.

<!--
For the full step-by-step workflow, see [Contribute with the GitHub web interface](/contributing/github-ui).
-->

### लोकल प्रिव्ह्यू {#local-preview}

<!--
### Local preview
-->

रिपॉझिटरी क्लोन करा आणि आपल्या डिव्हाइसवरील डिरेक्टरीमध्ये जा. आता पुढील कमांड्स चालवा:

<!--
Clone the repository and navigate to the directory on your device. Now run the following commands:
-->

```bash
npm install
npm run build:docs
npm run dev:docs
```

डॉक्युमेन्टेशन साईट नवीन ब्राउझर टॅबमध्ये उघडते आणि प्रत्येक बदलासोबत आपोआप रिफ्रेश होते. आपल्या कोड एडीटरमध्ये संबंधित फाईल एडीट करत राहा आणि बदल रिअल-टाइममध्ये तपासा.

<!--
The documentation site opens in a new browser tab and refreshes automatically with each change. Continue to edit the relevant file in your code editor and test the changes in real-time.
-->

### जनरेट केलेले हँडबुक मॅनिफेस्ट {#generated-handbook-manifest}

<!--
### Generated handbook manifest
-->

डॉक्युमेन्टेशन बिल्ड `dist/docs/build` मध्ये `translation-availability.json` सोबत `manifest.json` तयार करते. दोन्ही Docusaurus च्या `postBuild` हुकचा वापर करतात आणि फक्त डीफॉल्ट लोकेलसाठी चालतात. तैनात केलेले मॅनिफेस्ट `https://wordpress.github.io/wordpress-playground/manifest.json` येथे उपलब्ध आहे.

<!--
The documentation build generates `manifest.json` alongside `translation-availability.json`
in `dist/docs/build`. Both use Docusaurus's `postBuild` hook and run only for the default
locale. The deployed manifest is available at
`https://wordpress.github.io/wordpress-playground/manifest.json`.
-->

पृष्ठ जोडताना, त्याचा मार्कडाउन स्रोत जोडा आणि `sidebars.js` मध्ये त्याचा संदर्भ द्या. मॅनिफेस्ट Docusaurus ने निश्चित केलेली डॉक्युमेंट शीर्षके आणि स्लग्स, तसेच साईडबारची श्रेणीरचना आणि क्रम वापरते. पृष्ठ काढल्यास किंवा हलवल्यास पुढील बिल्डवर मॅनिफेस्ट अपडेट होते. ड्राफ्ट्स, अनलिस्टेड पृष्ठे आणि `orphan: true` असे चिन्हांकित केलेली पृष्ठे वगळली जातात. यापैकी एकही फ्लॅग नसलेले आणि साईडबारमध्ये नसलेले पृष्ठ मॅनिफेस्ट निर्मितीत अपयशी ठरते.

<!--
When adding a page, add its Markdown source and reference it in `sidebars.js`.
The manifest uses Docusaurus's resolved document titles and slugs, plus the sidebar
hierarchy and order. Removing or moving a page updates the manifest on the next build.
Drafts, unlisted pages, and pages marked `orphan: true` are excluded. A page missing
from the sidebar without one of these flags fails manifest generation.
-->

जनरेटर, Docusaurus च्या रूट्सपेक्षा वेगळे असलेले अस्तित्वातील हँडबुक URL जपतो, आणि Steps आणि Playground API Client पृष्ठांच्या जनरेट केलेल्या मार्कडाउन आवृत्त्या वापरतो. इंग्रजी रिडायरेक्ट प्लगईन तीच एंट्री वापरतो. ह्या अपवादांमधील बदल `plugins/generate-handbook-manifest.js` मध्ये करायचे आहेत.

<!--
The generator preserves existing handbook URLs that differ from Docusaurus routes,
and uses the generated Markdown versions of the Steps and Playground API Client pages.
The English redirect plugin uses the same entries. Changes to these exceptions belong
in `plugins/generate-handbook-manifest.js`.
-->

जनरेट केलेले मॅनिफेस्ट आपल्या मार्कडाउन स्रोतांसाठी संपूर्ण raw गिटहब URL वापरते, जेणेकरून JSON गिटहब पेजेसवर होस्ट केलेले असले तरी हँडबुक इम्पोर्टर ते मिळवू शकतो. सध्याच्या इम्पोर्टरसाठी, स्थलांतराच्या काळात कमिट केलेले `packages/docs/site/manifest.json` ठेवले आहे. तो जुना स्नॅपशॉट काढून टाकण्यापूर्वी इम्पोर्टरचा मॅनिफेस्ट URL वर दिलेल्या तैनात केलेल्या एंडपॉइंटवर बदला; बिल्ड्स तो अपडेट करत नाहीत.

<!--
The generated manifest uses absolute raw GitHub URLs for its Markdown sources so the
handbook importer can fetch them even though the JSON is hosted on GitHub Pages.
The committed `packages/docs/site/manifest.json` is retained for the existing importer
during migration. Switch the importer's manifest URL to the deployed endpoint above
before removing that legacy snapshot; builds do not update it.
-->

बिल्ड प्लगईन्स तपासण्यासाठी `npx nx run docs-site:test-plugins` चालवा.

<!--
To check the build plugins, run `npx nx run docs-site:test-plugins`.
-->

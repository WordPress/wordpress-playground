---
slug: /contributing/github-ui
title: गिटहब वेब इंटरफेसद्वारे योगदान
description: लोकल डेव्हलपमेंट एन्व्हायर्नमेंट सेट न करता प्लेग्राउंड डॉक्युमेन्टेशन थेट गिटहबवर कसे एडीट करावे ते जाणून घ्या.
---

# गिटहब वेब इंटरफेसद्वारे योगदान

<!--
# Contribute with the GitHub web interface
-->

आपण प्लेग्राउंड डॉक्युमेन्टेशन थेट गिटहबवर सुधारू शकता. रिपॉझिटरी क्लोन करायची किंवा लोकल डेव्हलपमेंट एन्व्हायर्नमेंट सेट करायची नसताना, टायपोंची दुरुस्ती, छोटे स्पष्टीकरण आणि भाषांतर अपडेटस् यांसाठी हे उपयुक्त आहे.

<!--
You can improve Playground documentation directly on GitHub. This is useful for typo fixes, small clarifications, and translation updates when you do not want to clone the repository or set up a local development environment.
-->

सुरुवात करण्यापूर्वी, गिटहबमध्ये साइन इन करा आणि आपल्याला जे डॉक्युमेन्टेशन पृष्ठ बदलायचे आहे ते ओळखा.

<!--
Before you start, sign in to GitHub and identify the documentation page you want to change.
-->

## हा वर्कफ्लो केव्हा वापरावा {#when-to-use-this-workflow}

<!--
## When to use this workflow
-->

गिटहब वेब इंटरफेस पुढील गोष्टींसाठी योग्य आहे:

<!--
The GitHub web interface is a good fit for:
-->

- टायपो दुरुस्त करणे.
- एखादे वाक्य किंवा परिच्छेद स्पष्ट करणे.
- लिंक्स अपडेट करणे.
- अस्तित्वातील भाषांतर सुधारणे.
- एखादे छोटे डॉक्युमेन्टेशन पृष्ठ जोडणे.

<!--
- Fixing typos.
- Clarifying a sentence or paragraph.
- Updating links.
- Improving an existing translation.
- Adding a short documentation page.
-->

मोठ्या बदलांसाठी, लोकल प्रिव्ह्यू आवश्यक असलेल्या अपडेटसाठी किंवा कोडवर परिणाम करणाऱ्या बदलांसाठी, [डॉक्युमेन्टेशन योगदान](/contributing/documentation) किंवा [कोड योगदान](/contributing/code) मधील लोकल वर्कफ्लो वापरा.

<!--
For larger changes, updates that need local preview, or changes that affect code, use the local workflow in [Documentation contributions](/contributing/documentation) or [Code contributions](/contributing/code).
-->

## डॉक्युमेन्टेशन फाईल शोधा {#find-the-documentation-file}

<!--
## Find the documentation file
-->

बहुतेक इंग्रजी डॉक्युमेन्टेशन पृष्ठे [`packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) डिरेक्टरीमध्ये आहेत.

<!--
Most English documentation pages live in the [`packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) directory.
-->

भाषांतरित डॉक्युमेन्टेशन [`packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n) मध्ये आहे. भाषांतर फाईल पाथविषयी अधिक तपशीलांसाठी [भाषांतरांसाठी योगदान](/contributing/translations) पाहा.

<!--
Translated documentation lives in [`packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n). For more details about translation file paths, see [Contributions to translations](/contributing/translations).
-->

अस्तित्वातील पृष्ठांसाठी, स्रोत फाईल शोधण्याचा सर्वात जलद मार्ग डॉक्युमेन्टेशन साईटवरूनच आहे:

<!--
For existing pages, the fastest way to find the source file is from the documentation site:
-->

1. आपल्याला अपडेट करायचे असलेले डॉक्युमेन्टेशन पृष्ठ उघडा.
2. पृष्ठाच्या तळाजवळील **Edit this page** लिंक निवडा.
3. गिटहब त्या पृष्ठाची स्रोत फाईल उघडतो.

<!--
1. Open the documentation page you want to update.
2. Select the **Edit this page** link near the bottom of the page.
3. GitHub opens the source file for that page.
-->

आपण रिपॉझिटरी थेटही ब्राउझ करू शकता:

<!--
You can also browse the repository directly:
-->

1. [वर्डप्रेस प्लेग्राउंड रिपॉझिटरी](https://github.com/WordPress/wordpress-playground) उघडा.
2. संबंधित डॉक्युमेन्टेशन डिरेक्टरीमध्ये जा.
3. आपल्याला अपडेट करायच्या पृष्ठाशी जुळणारी फाईल निवडा.

<!--
1. Open the [WordPress Playground repository](https://github.com/WordPress/wordpress-playground).
2. Browse to the relevant documentation directory.
3. Select the file that matches the page you want to update.
-->

खालील स्क्रीनशॉट्स उदाहरण म्हणून भाषांतर फाईल्स वापरतात, पण तेच गिटहब कंट्रोल्स इंग्रजी डॉक्युमेन्टेशन फाईल्सनाही लागू होतात.

<!--
The screenshots below use translation files as examples, but the same GitHub controls apply to English documentation files.
-->

## अस्तित्वातील पृष्ठ एडीट करा {#edit-an-existing-page}

<!--
## Edit an existing page
-->

1. गिटहबमध्ये फाईल उघडा.
2. फाईल एडीट करण्यासाठी पेन्सिल आयकॉन निवडा.
3. गिटहबने रिपॉझिटरी फोर्क करण्यास सांगितले, तर सूचनेचे पालन करा. यामुळे आपल्या गिटहब अकाऊंटअंतर्गत एक प्रत तयार होते.
4. एडीटरमध्ये आपले बदल करा.

<!--
1. Open the file in GitHub.
2. Select the pencil icon to edit the file.
3. If GitHub asks you to fork the repository, follow the prompt. This creates a copy under your GitHub account.
4. Make your changes in the editor.
-->

![गिटहबमध्ये डॉक्युमेन्टेशन फाईल एडीट करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editing-translations.webp)

<!--
![Editing a documentation file in GitHub](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editing-translations.webp)
-->

गिटहबचा वेब एडीटर छोट्या, केंद्रित बदलांसाठी सर्वोत्तम आहे. आपले अपडेट मोठे असल्यास किंवा लोकल प्रिव्ह्यू आवश्यक असल्यास, [डॉक्युमेन्टेशन योगदान](/contributing/documentation) मधील लोकल वर्कफ्लो वापरा.

<!--
GitHub's web editor is best for small, focused changes. If your update is large or needs local preview, use the local workflow in [Documentation contributions](/contributing/documentation).
-->

## नवीन पृष्ठ जोडा {#add-a-new-page}

<!--
## Add a new page
-->

1. नवीन पृष्ठ ज्या डिरेक्टरीमध्ये असायचे आहे ती उघडा.
2. **Add file** आणि नंतर **Create new file** निवडा.
3. फाईलचे नाव टाका. फोल्डरचे नाव आणि त्यानंतर `/` टाइप करून आपण फोल्डर्स तयार करू शकता.
4. पृष्ठाचा मजकूर जोडा.
5. पुल रिक्वेस्ट उघडताना, पृष्ठ डॉक्युमेन्टेशन साईडबारमध्ये कुठे दिसावे ते नमूद करा.
   आपल्याला दुसरी फाईल एडीट करणे जमत असल्यास, आपण पृष्ठ
   [`packages/docs/site/sidebars.js`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/docs/site/sidebars.js) मध्येही जोडू शकता.

<!--
1. Open the directory where the new page should live.
2. Select **Add file** and then **Create new file**.
3. Enter the file name. You can create folders by typing the folder name followed by `/`.
4. Add the page content.
5. Mention where the page should appear in the documentation sidebar when you open the pull request.
   If you are comfortable editing another file, you can also add the page to
   [`packages/docs/site/sidebars.js`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/docs/site/sidebars.js).
-->

![गिटहबमध्ये नवीन डॉक्युमेन्टेशन फाईल तयार करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/adding-file-github-ui.webp)

<!--
![Creating a new documentation file in GitHub](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/adding-file-github-ui.webp)
-->

नवीन इंग्रजी डॉक्युमेन्टेशन पृष्ठांसाठी, फाईलच्या वरच्या भागात फ्रंट मॅटर जोडा:

<!--
For new English documentation pages, add front matter at the top of the file:
-->

```markdown
---
slug: /example-page
title: Example page
description: A short description of the page.
---
```

नवीन भाषांतरित पृष्ठांसाठी, इंग्रजी फाईलचा पाथ संबंधित भाषेच्या डिरेक्टरीमध्ये तसाच ठेवा. उदाहरणार्थ,
`packages/docs/site/docs/main/contributing/documentation.md` चे फ्रेंच भाषांतर
`packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md` मध्ये असावे.
समीक्षकांना मजकुराची तुलना करता यावी म्हणून मूळ इंग्रजी मजकूर भाषांतराच्या वर कमेंटमध्ये ठेवा.

<!--
For new translated pages, mirror the English file path in the matching language directory. For example,
a French translation of `packages/docs/site/docs/main/contributing/documentation.md` belongs in
`packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md`.
Keep the original English content in a comment above the translation so reviewers can compare the text.
-->

## आपले बदल तपासा {#review-your-changes}

<!--
## Review your changes
-->

सबमिट करण्यापूर्वी, मूलभूत मार्कडाउन फॉरमॅटिंग तपासण्यासाठी गिटहबमधील **Preview** टॅब वापरा. हे संपूर्ण Docusaurus प्रिव्ह्यू नाही, त्यामुळे लिंक्स आणि इमेजही काळजीपूर्वक तपासा. स्क्रीनशॉट्ससाठी, कमिट केलेल्या इमेजची raw गिटहब URL वापरा, जेणेकरून ती WordPress.org हँडबुकमध्येही लोड होईल.

<!--
Before submitting, use the **Preview** tab in GitHub to check basic Markdown formatting. This is not
a full Docusaurus preview, so also review links and images carefully. For screenshots, use the raw
GitHub URL of the committed image so it also loads in the WordPress.org handbook.
-->

![गिटहब वेब एडीटरमध्ये मजकूर एडीट करणे](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editor-github-ui.webp)

<!--
![Editing content in the GitHub web editor](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editor-github-ui.webp)
-->

यांकडे लक्ष द्या:

<!--
Look for:
-->

- शीर्षके योग्य क्रमात.
- चालणाऱ्या लिंक्स.
- योग्यरित्या रेंडर होणाऱ्या याद्या आणि कोड ब्लॉक्स.
- सहज तपासता येणारा, केंद्रित बदल.

<!--
- Headings in the right order.
- Working links.
- Lists and code blocks that render correctly.
- A focused change that is easy to review.
-->

## बदल सुचवा {#propose-the-change}

<!--
## Propose the change
-->

1. एडीटरच्या वरील **Commit changes...** बटण निवडून कमिट डायलॉग उघडा.
2. डायलॉगमध्ये, **Commit message** फील्डमध्ये `Fix typo in documentation guide` सारखा छोटा कमिट मेसेज टाका.
3. बदलाला संदर्भ हवा असल्यास छोटे वर्णन जोडा.
4. विचारले गेल्यास, कमिटसाठी नवीन ब्रँच तयार करण्याचा पर्याय निवडा.
5. **Propose changes** निवडा.
6. पुढील पृष्ठावर **Create pull request** निवडा.

<!--
1. Select the **Commit changes...** button above the editor to open the commit dialog.
2. In the dialog, enter a short commit message in the **Commit message** field, such as `Fix typo in documentation guide`.
3. Add a short description if the change needs context.
4. If prompted, select the option to create a new branch for the commit.
5. Select **Propose changes**.
6. On the next page, select **Create pull request**.
-->

## पुढे काय होते {#what-happens-next}

<!--
## What happens next
-->

एक मेंटेनर आपली पुल रिक्वेस्ट तपासेल. ती मर्ज करण्यापूर्वी ते बदल सुचवू शकतात.

<!--
A maintainer will review your pull request. They may ask for changes before merging it.
-->

आपण भाषांतरांमध्ये योगदान देत असल्यास, [Make WordPress Slack](https://make.wordpress.org/chat/) मधील `#polyglots` किंवा `#playground` चॅनेलमध्येही आपण समीक्षा मागू शकता.

<!--
If you are contributing translations, you can also request a review in the `#polyglots` or `#playground` channel in [Make WordPress Slack](https://make.wordpress.org/chat/).
-->

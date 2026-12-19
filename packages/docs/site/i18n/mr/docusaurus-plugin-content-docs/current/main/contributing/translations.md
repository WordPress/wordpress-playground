---
slug: /contributing/translations
title: भाषांतरांसाठी योगदान
description: GlotPress मध्ये प्लेग्राउंड वेबसाईटच्या इंटरफेसचे भाषांतर कसे करावे आणि गिटहबवर डॉक्युमेन्टेशन भाषांतरांमध्ये योगदान कसे द्यावे ते जाणून घ्या.
---

# भाषांतरांसाठी योगदान

<!--
# Contributions to translations
-->

## प्लेग्राउंड वेबसाईट UI चे भाषांतर करा {#translate-the-playground-website-ui}

<!--
## Translate the Playground website UI
-->

वेबसाईट बिल्ड्स इंटरफेस स्ट्रिंग्स [प्लेग्राउंड वेबसाईट POT टेम्पलेटमध्ये](https://playground.wordpress.net/languages/playground-website.pot) काढतात.
आपल्या लोकेलसाठी भाषांतरे [GlotPress वरील प्लेग्राउंड प्रोजेक्टमध्ये](https://translate.wordpress.org/projects/meta/playground/) सबमिट करा.
भाषांतरे सबमिट करण्यासाठी आणि समीक्षा मागण्यासाठी मदतीकरिता, Polyglots हँडबुकमधील [How to Translate](https://make.wordpress.org/polyglots/handbook/translating/how-to-translate/) पाहा.

<!--
Website builds extract interface strings into the [Playground website POT template](https://playground.wordpress.net/languages/playground-website.pot).
Submit translations for your locale in the [Playground project on GlotPress](https://translate.wordpress.org/projects/meta/playground/).
For help submitting translations and requesting a review, see [How to Translate in the Polyglots handbook](https://make.wordpress.org/polyglots/handbook/translating/how-to-translate/).
-->

एखाद्या लोकेलच्या डीफॉल्ट भाषांतर संचातील किमान 90% स्ट्रिंग्सना मंजूर भाषांतरे मिळाली की, वेबसाईट बिल्ड करणारी पुढील तैनाती तो कॅटलॉग समाविष्ट करते.

<!--
Once at least 90% of the strings in a locale's default translation set have approved translations, the next deployment that builds the website bundles that catalog.
-->

कमांड चालवण्यापूर्वी, लोकली एडीट केलेले कोणतेही कॅटलॉग्ज `packages/playground/website/public/assets/translations/` मधून बाहेर कॉपी करा. डाउनलोड इतर लोकेल्सच्या कॅटलॉग्जसह संपूर्ण डिरेक्टरी बदलून टाकते.

<!--
Copy any locally edited catalogs out of `packages/playground/website/public/assets/translations/` before running the command. The download replaces the entire directory, including catalogs for other locales.
-->

कोणत्याही भाषांतर टक्केवारीवर लोकल चाचणीसाठी कॅटलॉग डाउनलोड करण्यासाठी, रिपॉझिटरीच्या रूटमधून ही कमांड चालवा:

<!--
To download a catalog for local testing at any translation percentage, run this command from the repository root:
-->

```bash
npm run i18n:website:download -- --locale=<code>
```

`<code>` च्या जागी `de` सारखा GlotPress स्लग किंवा `de_DE` सारखे वर्डप्रेस लोकेल वापरा.
[प्लेग्राउंड वेबसाईट README](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/README.md#website-translations) मधील प्रिव्ह्यू टप्प्यांचे अनुसरण करा.

<!--
Replace `<code>` with a GlotPress slug such as `de` or a WordPress locale such as `de_DE`.
Follow the preview steps in the [Playground website README](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/README.md#website-translations).
-->

## डॉक्युमेन्टेशनचे भाषांतर करा {#translate-the-documentation}

<!--
## Translate the documentation
-->

डॉक्युमेन्टेशन भाषांतरे इतर कोणत्याही डॉक्युमेन्टेशन बदलाप्रमाणेच वर्कफ्लो वापरतात. आपण [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) रिपॉझिटरी फोर्क करून आपल्या बदलांसह पुल रिक्वेस्ट (पीआर) तयार करू शकता, किंवा गिटहब UI वापरून पृष्ठे थेट एडीट करू शकता.

<!--
Documentation translations follow the same workflow as any other documentation change. You can either fork the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository and create a pull request (PR) with your changes or edit pages directly using the GitHub UI.
-->

<div class="callout callout-info">

योगदान वर्कफ्लोविषयी (फोर्क करणे, पीआर तयार करणे इत्यादी) सविस्तर मार्गदर्शकासाठी कृपया आमचे [डॉक्युमेन्टेशन योगदान मार्गदर्शक](/contributing/documentation#how-can-i-contribute) पाहा. गिटहबमध्ये थेट बदल करण्यासाठी, [गिटहब वेब इंटरफेसद्वारे योगदान](/contributing/github-ui) पाहा.

<!--
For a detailed guide on the contribution workflow (forking, creating PRs, etc.), please see our [documentation contribution guide](/contributing/documentation#how-can-i-contribute). To make changes directly in GitHub, see [Contribute with the GitHub web interface](/contributing/github-ui).
-->

</div>

## भाषांतरे कशी काम करतात {#how-translations-work}

<!--
## How Translations Work
-->

प्लेग्राउंडची डॉक्युमेन्टेशन साईट Docusaurus वर बनवलेली आहे, जे इंटरनॅशनलायझेशन (i18n) वैशिष्ट्ये हाताळते.

<!--
Playground's documentation site is built with Docusaurus, which handles the internationalization (i18n) features.
-->

<div class="callout callout-info">

Docusaurus भाषांतरे कशी व्यवस्थापित करते याविषयी अधिक जाणून घेण्यासाठी, अधिकृत Docusaurus डॉक्युमेन्टेशनमधील [Internationalization विभाग](https://docusaurus.io/docs/i18n/introduction) पाहा.

<!--
To learn more about how Docusaurus manages translations, see the [Internationalization section](https://docusaurus.io/docs/i18n/introduction) of the official Docusaurus documentation.
-->

</div>

### कॉनफिग्युरेशन {#configuration}

<!--
### Configuration
-->

उपलब्ध भाषा `packages/docs/site/docusaurus.config.js` फाईलमध्ये परिभाषित केल्या आहेत. उदाहरणार्थ:

<!--
Available languages are defined in the `packages/docs/site/docusaurus.config.js` file. For example:
-->

```
i18n: {
  defaultLocale: 'en',
  path: 'i18n',
  locales: ['en', 'fr'],
  localeConfigs: {
	en: {
		label: 'English',
		path: 'en',
	},
	fr: {
		label: 'French',
		path: 'fr',
	},
  },
}
```

### फाईल रचना {#file-structure}

<!--
### File Structure
-->

सर्व भाषांतरित डॉक्युमेन्टेशन पृष्ठे `packages/docs/site/i18n/` डिरेक्टरीमध्ये, भाषा कोडनुसार आयोजित करून ठेवलेली आहेत.

<!--
All translated documentation pages are located within the `packages/docs/site/i18n/` directory, organized by language code.
-->

एखादी भाषा योग्यरित्या चालण्यासाठी, तिची फाईल रचना `packages/docs/site/docs` मधील मूळ इंग्रजी डॉक्युमेन्टेशनची तंतोतंत प्रतिकृती असणे आवश्यक आहे.

<!--
For a language to work correctly, its file structure must mirror the original English documentation found in `packages/docs/site/docs`.
-->

उदाहरणार्थ, `docs/main/intro.md` चे स्पॅनिश (es) भाषांतर
`packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/main/intro.md` येथे ठेवले पाहिजे.

<!--
For example, the Spanish (es) translation for `docs/main/intro.md` must be placed at:
`packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/main/intro.md`.
-->

विशिष्ट भाषेसाठी भाषांतरित फाईल अस्तित्वात नसल्यास, Docusaurus आपोआप त्या पृष्ठाच्या इंग्रजी आवृत्तीकडे परत जाईल.

<!--
If a translated file does not exist for a specific language, Docusaurus will automatically fall back to the English version of that page.
-->

### भाषांतर फाईल्स तयार करणे {#generating-translation-files}

<!--
### Generating Translation Files
-->

नवीन भाषा जोडताना, `packages/docs/site` डिरेक्टरीमधून पुढील कमांड चालवून आपण UI स्ट्रिंग्ससाठी (जसे की बटण लेबल्स आणि नेव्हिगेशन आयटम्स) आवश्यक JSON फाईल्स तयार करू शकता:

<!--
When adding a new language, you can generate the necessary JSON files for UI strings (like button labels and navigation items) by running the following command from the `packages/docs/site` directory:
-->

```bash
npm run write-translations -- --locale <LANGUAGE_CODE>
```

योग्य i18n `docusaurus.config.js` कॉनफिग्युरेशन आणि `i18n` अंतर्गत फाईल्ससह, प्रकल्पाच्या रूटमधून `npm run build:docs` चालवल्यावर, `dist` अंतर्गत प्रत्येक भाषेसाठी विशिष्ट फोल्डर्स तयार होतील.

<!--
With the proper i18n `docusaurus.config.js` configuration and files under `i18n` when running `npm run build:docs` from the root of the project, specific folders under `dist` for each language will be created.
-->

## भाषांतरे लोकली तपासणे {#testing-translations-locally}

<!--
## Testing Translations Locally
-->

अस्तित्वातील भाषेसाठी आपले बदल प्रिव्ह्यू करण्यासाठी:

<!--
To preview your changes for an existing language:
-->

1. योग्य भाषा डिरेक्टरीमध्ये, उदा. `packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/`, भाषांतरित फाईल बदला किंवा जोडा.
2. `/packages/docs/site` डिरेक्टरीमधून आपल्या लक्ष्य भाषेसाठी लोकल डेव्हलपमेंट सर्व्हर चालवा. उदाहरणार्थ, स्पॅनिश (es) तपासण्यासाठी:

<!--
1. Modify or add a translated file in the appropriate language directory, such as `packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/`.
2. From the `/packages/docs/site` directory, run the local development server for your target language. For example, to test Spanish (es):
-->

```bash

npm run dev -- --locale es

```

## भाषा स्विचर {#the-language-switcher}

<!--
## The Language Switcher
-->

भाषा स्विचर हा एक ड्रॉपडाउन मेनू आहे, जो वापरकर्त्यांना आपली पसंतीची भाषा निवडू देतो.

<!--
The language switcher is a dropdown menu that allows users to select their preferred language.
-->

![डॉक्युमेन्टेशन भाषा स्विचर](/img/contributing/language-switcher-docs.webp)

<!--
![Documentation Language Switcher](/img/contributing/language-switcher-docs.webp)
-->

### भाषा स्विचरवर भाषा सार्वजनिकरीत्या उपलब्ध करणे {#making-a-language-publicly-available-on-the-language-switcher}

<!--
### Making a language publicly available on the Language Switcher
-->

डॉक्युमेन्टेशनचा महत्त्वपूर्ण भाग भाषांतरित झाल्यावरच स्विचरमध्ये भाषा जोडण्याची आम्ही शिफारस करतो. नवीन भाषेत स्विच केल्यावर बहुतेक भाषांतर न झालेला इंग्रजी मजकूर दिसेल, अशा वाईट वापरकर्ता अनुभवापासून हे वाचवते.

<!--
We recommend only adding a language to the switcher when a significant portion of the documentation has been translated. This avoids a poor user experience where switching to a new language results in seeing mostly untranslated English content.
-->

मार्गदर्शक तत्त्व म्हणून, पुढील प्रमुख विभागांसह संपूर्ण "डॉक्युमेन्टेशन" हब भाषांतरित झाल्यावरच भाषा स्विचरमध्ये सार्वजनिकरीत्या उपलब्ध करावी:

<!--
As a guideline, a language should be made publicly available in the switcher only when the entire "Documentation" hub is translated, including these key sections:
-->

- [झटपट सुरुवात मार्गदर्शक](https://wordpress.github.io/wordpress-playground/quick-start-guide)
- [प्लेग्राउंड वेब इन्स्टन्स](https://wordpress.github.io/wordpress-playground/web-instance)
- [प्लेग्राउंडविषयी](https://wordpress.github.io/wordpress-playground/about)
- [मार्गदर्शक](https://wordpress.github.io/wordpress-playground/guides)
- [योगदान](https://wordpress.github.io/wordpress-playground/contributing)
- [लिंक्स आणि संसाधने](https://wordpress.github.io/wordpress-playground/links-and-resources)

<!--
- [Quick Start Guide](https://wordpress.github.io/wordpress-playground/quick-start-guide)
- [Playground web instance](https://wordpress.github.io/wordpress-playground/web-instance)
- [About Playground](https://wordpress.github.io/wordpress-playground/about)
- [Guides](https://wordpress.github.io/wordpress-playground/guides)
- [Contributing](https://wordpress.github.io/wordpress-playground/contributing)
- [Links and Resources](https://wordpress.github.io/wordpress-playground/links-and-resources)
-->

भाषेचे i18n सेटअप पूर्ण झाल्यावर आणि `i18n` अंतर्गत योग्य फाईल रचना असल्यावर सर्व भाषा उपलब्ध होतात.

<!--
All languages are available once the i18n setup for a language is complete and the correct file structure is in place under `i18n`.
-->

- https://wordpress.github.io/wordpress-playground/
- https://wordpress.github.io/wordpress-playground/es/
- https://wordpress.github.io/wordpress-playground/fr/

<!--
- https://wordpress.github.io/wordpress-playground/
- https://wordpress.github.io/wordpress-playground/es/
- https://wordpress.github.io/wordpress-playground/fr/
-->

समजा `fr` ही अशी पहिली भाषा आहे जिची डॉक्युमेन्टेशन हब पृष्ठे (झटपट सुरुवात मार्गदर्शक, प्लेग्राउंड वेब इन्स्टन्स, प्लेग्राउंडविषयी, मार्गदर्शक,... ) पूर्णपणे फ्रेंचमध्ये भाषांतरित झाली आहेत. तर `npm run build:docs` `fr` उप-साईट योग्यरित्या तयार करावी आणि `localeDropdown` भाषा स्विचरमध्ये फक्त फ्रेंच भाषा दाखवावी, यासाठी त्या ब्रँचमध्ये `docusaurus.config.js` असे दिसले पाहिजे.

<!--
Assuming the `fr` language is the first language with the Documentation hub pages (Quick Start Guide, Playground web instance, About Playground, Guides,... ) completely translated to French, the `docusaurus.config.js` should look like this in that branch so `npm run build:docs` properly generates the `fr` subsite and only displays the French language in the `localeDropdown` language switcher.
-->

```
  {
    "i18n": {
      "defaultLocale": "en",
      "path": "i18n",
      "locales": [
        "en",
        "fr"
      ],
      "localeConfigs": {
        "en": {
          "label": "English",
          "path": "en"
        },
        "fr": {
          "label": "French",
          "path": "fr"
        }
      }
    }
  },
  {
    "type": "localeDropdown",
    "position": "right"
  }
```

## भाषांतर वर्कफ्लो {#translation-workflow}

<!--
## Translation Workflow
-->

एखाद्या पृष्ठाचे भाषांतर करण्यासाठी हे टप्पे अनुसरा:

<!--
Follow these steps to translate a page:
-->

1. **विद्यमान भाषांतर इश्यू तपासा**: प्रथम, आपल्या इच्छित भाषेसाठी ट्रॅकिंग इश्यू आधीच अस्तित्वात आहे का हे पाहण्यासाठी [रिपॉझिटरी इश्यूंमध्ये शोधा](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20%5Btranslation%5D%20progress). तो असल्यास, आपल्याला ज्या पृष्ठांचे भाषांतर करायचे आहे ती पृष्ठे दावा करण्यासाठी इश्यूवर कमेंट करा.
2. **नवीन भाषांतर इश्यू तयार करा**: इश्यू नसल्यास, त्या भाषेच्या भाषांतर प्रगतीचा मागोवा घेण्यासाठी कृपया नवीन इश्यू तयार करा. आपण तो इश्यू [#2202](https://github.com/WordPress/wordpress-playground/issues/2202) च्या धर्तीवर तयार करू शकता आणि प्रगती ट्रॅक करण्यासाठी खालील मार्कडाउन चेकलिस्ट वापरू शकता.
3. **फाईलचे भाषांतर करा**:

<!--
1. **Check for an Existing Translation Issue**: First, [search the repository issues](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20%5Btranslation%5D%20progress) to see if a tracking issue for your desired language already exists. If it does, comment on the issue to claim the page(s) you would like to translate.
2. **Create a New Translation Issue**: If no issue exists, please create a new one to track the translation progress for the language. You can model it after issue [#2202](https://github.com/WordPress/wordpress-playground/issues/2202) and use the markdown checklist below to track progress.
3. **Translate the File**:
-->

- आपल्याकडे डॉक्युमेन्टेशनची नवीनतम आवृत्ती आहे का ते तपासा
- मूळ .md फाईल `packages/docs/site/docs/...` मधून भाषा डिरेक्टरीतील संबंधित पाथवर कॉपी करा (उदा. `packages/docs/site/i18n/<LANGUAGE_CODE>/...`). मूळ फाईल रचनेची प्रतिकृती करणे अत्यंत महत्त्वाचे आहे.
- नवीन फाईलच्या मजकुराचे भाषांतर करा, आणि मूळ मजकूर `<!-- English Content -->` प्रमाणे कमेंटमध्ये ठेवा.
- असेट्स `packages/docs/site/static/img/` येथे सूचीबद्ध आहेत. असेट्स भाषांतर फोल्डरमध्ये फक्त तेव्हाच ठेवा जेव्हा त्यांना स्थानिकीकृत मजकूर आवश्यक असेल.
- भाषांतरे तयार झाल्यावर, डॉक्युमेन्टेशन बिल्ड स्क्रिप्ट `npm run build:docs` योग्यरित्या चालत आहे का ते तपासा.

<!--
- Check if you have the latest version of the documentation
- Copy the original .md file from `packages/docs/site/docs/...` to the corresponding path in the language directory (e.g., `packages/docs/site/i18n/<LANGUAGE_CODE>/...`). It is crucial to replicate the original file structure.
-->

<!-- prettier-ignore -->
{/* - Translate the content of the new file, keeping the original content commented out `<!-- English Content -->`. */}

<!--
- The assets are listed at `packages/docs/site/static/img/`. Only place assets inside the translation folder when they require localized content.
- Once the translations are ready, check if the docs build script is running properly `npm run build:docs`.
-->

4. **आपल्या बदलांसह पुल रिक्वेस्ट तयार करा**

<!--
4. **Create a pull request with your changes**
-->

- शीर्षकाच्या सुरुवातीला `[i18n]` हा उपसर्ग जोडा, जेणेकरून भाषांतरे ओळखणे सोपे जाईल
- आपण भाषांतर केलेल्या पृष्ठांचे वर्णन द्या
- `wordpress.slack.com` वरील `#playground` किंवा `#polyglots` येथे समीक्षा मागा

<!--
- Add a prefix to the title `[i18n]` to help to identify the translations
- Describe the pages that you translated
- Request a review at `#playground` or `#polyglots` at `wordpress.slack.com`
-->

<div class="callout callout-info">

आम्ही कमी संख्येच्या भाषांतरित पृष्ठांसह पुल रिक्वेस्ट सबमिट करण्याची जोरदार शिफारस करतो. ह्या दृष्टिकोनामुळे समीक्षा प्रक्रिया सोपी होते आणि आपल्या कामाचे हळूहळू, सुलभपणे एकत्रीकरण करता येते.

<!--
We highly recommend submitting pull requests with a small number of translated pages. This approach simplifies the review process and allows for a more gradual and manageable integration of your work.
-->

</div>

### भाषांतर ट्रॅकिंग टेम्पलेट {#translation-tracking-template}

<!--
### Translation Tracking Template
-->

आपण आपल्या ट्रॅकिंग इश्यूमध्ये पुढील मार्कडाउन वापरू शकता:

<!--
You can use the following markdown in your tracking issue:
-->

```
## Remaining translation pages

<details open>
<summary><h3>Main</h3></summary>

- about
  - [ ] build.md
  - [ ] index.md
  - [ ] launch.md
  - [ ] test.md
- contributing
  - [ ] code.md
  - [ ] coding-standards.md
  - [ ] contributor-badge.md
  - [ ] contributor-day.md
  - [ ] contributor-day-table-lead.md
  - [ ] documentation.md
  - [ ] github-ui.md
  - [ ] index.md
  - [ ] releases.md
  - [ ] translations.md
- guides
  - [ ] agent-skill-wp-playground.md
  - [ ] ai-assistants-mcp.md
  - [ ] e2e-testing-with-playwright.md
  - [ ] for-plugin-developers.md
  - [ ] for-theme-developers.md
  - [ ] github-action-pr-preview.md
  - [ ] import-content-with-blueprints.md
  - [ ] index.md
  - [ ] php-code-snippets.md
  - [ ] php-frameworks.md
  - [ ] phpunit-testing.md
  - [ ] playground-for-everyone.md
  - [ ] programmatic-playground-cli.md
  - [ ] providing-content-for-your-demo.md
  - [ ] wordpress-native-ios-app.md
- [ ] changelog.md
- [ ] intro.md
- [ ] quick-start-guide.md
- [ ] resources.md
- [ ] troubleshooting.md
- [ ] web-instance.md

</details>

<details open>
<summary><h3>Blueprints</h3></summary>

- [ ] 01-index.md
- [ ] 02-using-blueprints.md
- [ ] 03-data-format.md
- [ ] 04-resources.md
- [ ] 05-steps.md
- [ ] 05-steps-shorthands.md
- [ ] 06-bundles.md
- [ ] 07-json-api-and-function-api.md
- [ ] 08-examples.md
- [ ] 09-troubleshoot-and-debug-blueprints.md
- [ ] intro.md
- tutorial
  - [ ] 01-what-are-blueprints-what-you-can-do-with-them.md
  - [ ] 02-how-to-load-run-blueprints.md
  - [ ] 03-build-your-first-blueprint.md
  - [ ] index.md

</details>

<details open>
<summary><h3>Developers</h3></summary>

- 03-build-an-app
  - [ ] 01-index.md
- 05-local-development
  - [ ] 01-wp-now.md
  - [ ] 02-vscode-extension.md
  - [ ] 03-php-wasm-node.md
  - [ ] 04-wp-playground-cli.md
  - [ ] intro.md
- 06-apis
  - [ ] 01-index.md
  - javascript-api
    - [ ] 01-index.md
    - [ ] 02-index-html-vs-remote-html.md
    - [ ] 03-playground-api-client.md
    - [ ] 04-blueprint-json-in-api-client.md
    - [ ] 05-blueprint-functions-in-api-client.md
    - [ ] 06-mount-data.md
    - [ ] 07-php-extensions.md
    - [ ] 08-build-php-extensions.md
    - [ ] 09-php-extension-dependencies.md
  - query-api
    - [ ] 01-index.md
  - sites-api
    - [ ] 01-index.md
- 07-xdebug
  - [ ] 01-introduction.md
  - [ ] 02-getting-started.md
  - [ ] 03-trace-and-profile.md
- 23-architecture
  - [ ] 01-index.md
  - [ ] 02-wasm-php-overview.md
  - [ ] 03-wasm-php-compiling.md
  - [ ] 04-wasm-php-javascript-module.md
  - [ ] 05-wasm-php-filesystem.md
  - [ ] 06-php-wasm-packages.md
  - [ ] 07-wasm-asyncify.md
  - [ ] 08-browser-concepts.md
  - [ ] 09-browser-tab-orchestrates-execution.md
  - [ ] 10-browser-iframe-rendering.md
  - [ ] 11-browser-php-worker-threads.md
  - [ ] 12-browser-service-workers.md
  - [ ] 13-browser-scopes.md
  - [ ] 14-browser-cross-process-communication.md
  - [ ] 15-wordpress.md
  - [ ] 16-wordpress-database.md
  - [ ] 17-browser-wordpress.md
  - [ ] 18-host-your-own-playground.md
- 24-limitations
  - [ ] 01-index.md
- [ ] intro-devs.md

</details>
```

### गिटहब वेब इंटरफेसद्वारे भाषांतर करणे {#translating-with-the-github-web-interface}

<!--
### Translating with the GitHub Web Interface
-->

आपल्याला डेव्हलपर टूल्स वापरायची नसतील, तर आपण गिटहब वेबसाईटवर थेट भाषांतरांमध्ये सहजपणे योगदान देऊ शकता. आपल्याला फक्त एका मोफत गिटहब अकाऊंटची गरज आहे.

<!--
If you prefer not to use developer tools, you can easily contribute translations directly on the GitHub website. All you need is a free GitHub account.
-->

हे मार्गदर्शक आपल्याला अस्तित्वातील भाषांतर कसे अपडेट करावे आणि अगदी नवीन भाषांतर कसे जोडावे, हे दोन्ही दाखवेल.

<!--
This guide will show you how to both update an existing translation and add a brand-new one.
-->

---

#### अस्तित्वातील भाषांतर अपडेट करणे {#updating-an-existing-translation}

<!--
#### Updating an Existing Translation
-->

1.  **फाईलकडे जा.** रिपॉझिटरीमध्ये जा आणि आपल्याला अपडेट करायची फाईल शोधा. भाषांतर फाईल्स त्यांच्या भाषा कोडच्या नावाच्या फोल्डरमध्ये असतात. उदाहरणार्थ, सर्व फ्रेंच भाषांतरे `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/` मध्ये आहेत.

<!--
1.  **Navigate to the file.** Go to the repository and find the file you want to update. Translation files are located in a folder named after their language code. For example, all French translations are in `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/`.
-->

2.  **एडीटर उघडा.** आपल्याला एडीट करायची फाईल निवडा आणि वरच्या उजव्या कोपऱ्यातील पेन्सिल आयकॉनवर (**Edit this file**) क्लिक करा.
    ![अस्तित्वातील भाषांतर एडीट करणे](/img/contributing/editing-translations.webp)

<!--
2.  **Open the editor.** Select the file you wish to edit and click the pencil icon (**Edit this file**) in the upper right corner.
    ![Editing existing translation](/img/contributing/editing-translations.webp)
-->

3.  **रिपॉझिटरी फोर्क करा.** गिटहब आपोआप आपल्याला **Fork this repository** करण्यास सांगेल. यामुळे सुरक्षितपणे एडीट करण्यासाठी आपली वैयक्तिक प्रत तयार होते. पुढे जाण्यासाठी बटणावर क्लिक करा.

<!--
3.  **Fork the repository.** GitHub will automatically prompt you to **Fork this repository**. This creates a personal copy for you to edit safely. Click the button to proceed.
-->

4.  **आपले बदल करा.** एडीटर आपल्या ब्राउझरमध्ये उघडेल. आपल्या सुधारित भाषांतरांसह मजकूर अपडेट करा.

<!--
4.  **Make your changes.** The editor will open in your browser. Update the text with your improved translations.
-->

5.  **आपले बदल सुचवा.** पूर्ण झाल्यावर, पृष्ठाच्या तळाशी स्क्रोल करा. आपल्या बदलांचे थोडक्यात शीर्षक आणि वर्णन जोडा (उदा., "फ्रेंच भाषांतरातील टायपो दुरुस्त करणे") आणि **Propose changes** बटणावर क्लिक करा.

<!--
5.  **Propose your changes.** Once you are finished, scroll to the bottom of the page. Add a brief title and description of your changes (e.g., "Fixing typos in French translation") and click the **Propose changes** button.
-->

6.  **पुल रिक्वेस्ट तयार करा.** पुढील स्क्रीनवर, **Create pull request** बटणावर क्लिक करा. यामुळे आपले बदल पुनरावलोकनासाठी प्रकल्प मेंटेनर्सकडे सबमिट होतील.

<!--
6.  **Create a Pull Request.** On the next screen, click the **Create pull request** button. This will submit your changes to the project maintainers for review.
-->

---

#### नवीन भाषांतर जोडणे {#adding-a-new-translation}

<!--
#### Adding a New Translation
-->

1.  **योग्य फाईल पाथ ठरवा.** नवीन फाईलचा पाथ आणि नाव मूळ इंग्रजी फाईलच्या अनुरूप असणे आवश्यक आहे.
    - **इंग्रजी मूळ:** `packages/docs/site/docs/main/contributing/documentation.md`
    - **फ्रेंच भाषांतर:** `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md`

<!--
1.  **Determine the correct file path.** The new file's path and name must mirror the original English file.
    - **English original:** `packages/docs/site/docs/main/contributing/documentation.md`
    - **French translation:** `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md`
-->

2.  **नवीन फाईल तयार करा.** योग्य भाषा फोल्डरमध्ये जा (उदा. `/packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/`). **Add file** > **Create new file** वर क्लिक करा.
    ![नवीन भाषांतर तयार करणे](/img/contributing/adding-file-github-ui.webp)
    - **प्रो टीप:** फाईलनावाच्या बॉक्समध्ये, फोल्डरचे नाव आणि त्यानंतर `/` टाइप करून आपण नवीन फोल्डर्स तयार करू शकता. उदाहरणार्थ, `main/contributing/documentation.md` टाइप केल्यास `main` आणि `contributing` फोल्डर्स आपोआप तयार होतील.

<!--
2.  **Create the new file.** Navigate to the correct language folder (e.g., `/packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/`). Click **Add file** > **Create new file**.
    ![Creating a new translation](/img/contributing/adding-file-github-ui.webp)
    - **Pro Tip:** In the filename box, you can create new folders by typing the folder name followed by a `/`. For example, typing `main/contributing/documentation.md` will create the `main` and `contributing` folders automatically.
-->

3.  **रिपॉझिटरी फोर्क करा.** आधीप्रमाणेच, गिटहब आपल्याला **Fork this repository** करण्यास सांगेल. आपली वैयक्तिक प्रत तयार करण्यासाठी बटणावर क्लिक करा.

<!--
3.  **Fork the repository.** Just like before, GitHub will prompt you to **Fork this repository**. Click the button to create your personal copy.
-->

4.  **भाषांतरित मजकूर जोडा.** एडीटर रिकाम्या फाईलसह उघडेल. समीक्षकांच्या सोयीसाठी, कृपया मूळ इंग्रजी फाईलमधील मजकूर कॉपी करा आणि कमेंट टॅग्जमध्ये गुंडाळून आपल्या नवीन फाईलमध्ये पेस्ट करा. त्याच्या खाली आपले भाषांतर जोडा.

<!--
4.  **Add the translated content.** The editor will open with an empty file. For the convenience of reviewers, please copy the content from the original English file and paste it into your new file, wrapping it in comment tags. Add your translation below it.
-->

    ```markdown
    <!--
    This is the original English content.
    It helps reviewers understand the context of the translation.
    -->

    Ceci est le contenu traduit en français.
    ```

    ![गिटहब UI एडीटर](/img/contributing/editor-github-ui.webp)

<!--
    ![GitHub UI Editor](/img/contributing/editor-github-ui.webp)
-->

5.  **नवीन फाईल कमिट करा.** पूर्ण झाल्यावर, तळाशी स्क्रोल करा. आपल्या नवीन फाईलसाठी शीर्षक जोडा (उदा., "documentation.md साठी फ्रेंच भाषांतर जोडा") आणि **Commit new file** बटणावर क्लिक करा.

<!--
5.  **Commit the new file.** When you are done, scroll to the bottom. Add a title for your new file (e.g., "Add French translation for documentation.md") and click the **Commit new file** button.
-->

6.  **पुल रिक्वेस्ट तयार करा.** पुढील स्क्रीनवर, आपले नवीन भाषांतर पुनरावलोकनासाठी सबमिट करण्यासाठी **Create pull request** वर क्लिक करा.

<!--
6.  **Create a Pull Request.** On the next screen, click **Create pull request** to submit your new translation for review.
-->

## समीक्षा प्रक्रिया {#review-process}

<!--
## Review Process
-->

समीक्षा प्रक्रिया सोपी करण्यासाठी, कृपया मूळ इंग्रजी मजकूर भाषांतरित मजकुराच्या अगदी वर कमेंट म्हणून ठेवा.

<!--
To simplify the review process, please keep the original English text as a comment directly above the translated content.
-->

```
<!--
👋 Hi! Welcome to WordPress Playground documentation.

Playground is an online tool to experiment and learn about WordPress. This site (Documentation) is where you will find all the information you need to start using Playground.
-->

👋 Olá! Bem vindo a documentação oficial do WordPress Playground.

WordPress Playground é uma ferramenta online onde podes testar e aprender mais sobre o WordPress. Nesta página(Documentação) irá encontrar todas as informações necessárias para começar a trabalhar com o Playground.
```

<div class="callout callout-info">

ही पद्धत देखभाल टीमला कालबाह्य भाषांतरे ओळखण्यासही मदत करते. मूळ इंग्रजी मजकूर अपडेट झाल्यावर, आपण जुन्या मजकुरासाठी (आता कमेंट्समध्ये असलेल्या) कोडबेसमध्ये शोध घेऊन संबंधित भाषांतर पुनरावलोकनासाठी चिन्हांकित करू शकतो.

<!--
This practice also helps the maintenance team identify outdated translations. When the original English content is updated, we can search the codebase for the old text (now in comments) and flag the corresponding translation for review.
-->

</div>

आपल्या पीआरच्या भाषेत प्रवाही असलेला समीक्षक शोधण्यासाठी, आपण [Make WordPress Polyglots ब्लॉगवर](https://make.wordpress.org/polyglots/) विनंती पोस्ट करू शकता. योग्य जनरल ट्रान्सलेशन एडिटर्सना (GTEs) सूचित करण्यासाठी लोकेल टॅग (उदा. जपानीसाठी #ja) नक्की समाविष्ट करा.

<!--
To find a reviewer fluent in the language of your PR, you can post a request on the [Make WordPress Polyglots blog](https://make.wordpress.org/polyglots/). Be sure to include the locale tag (e.g., #ja for Japanese) to notify the appropriate General Translation Editors (GTEs).
-->

पीआर मर्ज झाल्यावर, त्या पृष्ठाची भाषांतरित आवृत्ती `https://wordpress.github.io/wordpress-playground/{%LANGUAGE%}` अंतर्गत दिसली पाहिजे. आपण पहिल्यांदाच योगदान देत असल्यास, आपला [योगदानकर्ता बॅज](/contributing/contributor-badge) मागा.

<!--
When the PR is merged, the translated version of that page should appear under `https://wordpress.github.io/wordpress-playground/{%LANGUAGE%}`. If you are contributing for the first time, request your [Contributor Badge](/contributing/contributor-badge).
-->

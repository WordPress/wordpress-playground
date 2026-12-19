---
slug: /contributing/releases
title: पॅकेजेस रिलीझ करणे
description: प्लेग्राउंड पॅकेजेस npm वर कशी रिलीझ केली जातात, आणि नवीन पॅकेजेस जोडताना काय करावे.
---

# पॅकेजेस रिलीझ करणे

<!--
# Releasing packages
-->

प्लेग्राउंड आपली पॅकेजेस स्वयंचलित CI वर्कफ्लोद्वारे npm वर प्रकाशित करते. रिलीझ प्रक्रिया कशी काम करते आणि नवीन पॅकेजेस जोडताना आपल्याला काय माहीत असायला हवे, हे ह्या पृष्ठावर स्पष्ट केले आहे.

<!--
Playground publishes its packages to npm using automated CI workflows. This page explains how the release process works and what you need to know when adding new packages.
-->

## स्वयंचलित रिलीझेस {#automated-releases}

<!--
## Automated releases
-->

npm पॅकेजेस दर सोमवारी गिटहब ॲक्शन्सद्वारे आपोआप प्रकाशित होतात, किंवा मेंटेनर्स वर्कफ्लो डिस्पॅचचा वापर करून ती हाताने प्रकाशित करतात. हा वर्कफ्लो [Lerna](https://lerna.js.org/) वापरून आवृत्त्या वाढवतो, रिलीझला टॅग करतो आणि सर्व सार्वजनिक पॅकेजेस npm वर प्रकाशित करतो.

<!--
The npm packages are published automatically every Monday via GitHub Actions, or manually by maintainers using the workflow dispatch. The workflow bumps versions using [Lerna](https://lerna.js.org/), tags the release, and publishes all public packages to npm.
-->

CI [OpenID Connect (OIDC) ट्रस्टेड पब्लिशिंग](https://docs.npmjs.com/generating-provenance-statements#publishing-packages-with-provenance-via-github-actions) वापरून npm सोबत प्रमाणीकरण करते. हे दीर्घकाळ चालणारे npm टोकन वापरण्यापेक्षा अधिक सुरक्षित आहे, कारण ते प्रत्येक वर्कफ्लो रनसाठी अल्पकालीन क्रेडेन्शियल्स तयार करते आणि पॅकेजची उत्पत्ती थेट गिटहब रिपॉझिटरीशी जोडते.

<!--
The CI authenticates with npm using [OpenID Connect (OIDC) trusted publishing](https://docs.npmjs.com/generating-provenance-statements#publishing-packages-with-provenance-via-github-actions). This is more secure than using long-lived npm tokens because it generates short-lived credentials for each workflow run and ties package provenance directly to the GitHub repository.
-->

## नवीन पॅकेज जोडणे {#adding-a-new-package}

<!--
## Adding a new package
-->

आपण मोनोरेपोमध्ये नवीन npm पॅकेज जोडता, तेव्हा स्वयंचलित रिलीझ वर्कफ्लो पहिल्या रनमध्ये ते प्रकाशित करू शकत नाही. हे npm चे सुरक्षा वैशिष्ट्य आहे: OIDC ट्रस्टेड पब्लिशिंग फक्त अशाच पॅकेजेससाठी चालते जी आधीपासून अस्तित्वात आहेत आणि ज्यांना गिटहब रिपॉझिटरीवर विश्वास ठेवण्यासाठी कॉनफिग्युर केले आहे.

<!--
When you add a new npm package to the monorepo, the automated release workflow won't be able to publish it on the first run. This is an npm security feature: OIDC trusted publishing only works for packages that already exist and have been configured to trust the GitHub repository.
-->

आपल्याला हे करावे लागेल:

<!--
Here's what you need to do:
-->

### 1. पॅकेज हाताने प्रकाशित करा {#1-publish-the-package-manually}

<!--
### 1. Publish the package manually
-->

प्रथम, आपल्या लोकल मशीनवर npm सोबत प्रमाणीकरण करा:

<!--
First, authenticate with npm on your local machine:
-->

```bash
npm login
```

नंतर पॅकेज पहिल्यांदा प्रकाशित करा:

<!--
Then publish the package for the first time:
-->

```bash
cd packages/your-new-package
npm publish --access public
```

हे npm रजिस्ट्रीवर, त्या पॅकेजच्या स्कोपची मालकी असलेल्या संस्थेअंतर्गत (`@wp-playground/*` पॅकेजेससाठी `wp-playground`, `@php-wasm/*` पॅकेजेससाठी `php-wasm`) पॅकेज तयार करते.

<!--
This creates the package on the npm registry, under the organization that owns its scope (`wp-playground` for `@wp-playground/*` packages, `php-wasm` for `@php-wasm/*` packages).
-->

### 2. ट्रस्टेड पब्लिशिंग कॉनफिग्युर करा {#2-configure-trusted-publishing}

<!--
### 2. Configure trusted publishing
-->

पहिल्या प्रकाशनानंतर, npmjs.com वरील पॅकेजच्या सेटिंग्समध्ये जा आणि OIDC ट्रस्टेड पब्लिशिंग सेट करा:

<!--
After the initial publish, go to the package's settings on npmjs.com and set up OIDC trusted publishing:
-->

1. [npmjs.com](https://www.npmjs.com) वर आपल्या पॅकेजकडे जा
2. **Settings** → **Configure Trusted Publishers** वर जा
3. ह्या सेटिंग्जसह नवीन ट्रस्टेड पब्लिशर जोडा. ह्या सर्व केस-सेन्सिटिव्ह आहेत!
    - **Repository owner**: `WordPress`
    - **Repository name**: `wordpress-playground`
    - **Workflow filename**: `publish-npm-packages.yml`
    - **Environment**: `npm`
4. **Allowed actions** अंतर्गत `npm publish` निवडा. नवीन ट्रस्टेड पब्लिशर डीफॉल्टनुसार फक्त `npm stage publish` ला परवानगी देतो, आणि रिलीझ वर्कफ्लो थेट प्रकाशित करतो.
5. रिलीझ वर्कफ्लो 48 तासांच्या आत चालवा, उदाहरणार्थ वर्कफ्लो डिस्पॅचसह. नवीन ट्रस्टेड पब्लिशर त्या वेळेत प्रकाशन पूर्ण न करू शकल्यास तो कालबाह्य होतो, आणि मग आपल्याला तो हटवून नवीन तयार करावा लागतो.

<!--
1. Navigate to your package on [npmjs.com](https://www.npmjs.com)
2. Go to **Settings** → **Configure Trusted Publishers**
3. Add a new trusted publisher with these settings. All of them are case-sensitive!
    - **Repository owner**: `WordPress`
    - **Repository name**: `wordpress-playground`
    - **Workflow filename**: `publish-npm-packages.yml`
    - **Environment**: `npm`
4. Under **Allowed actions**, select `npm publish`. A new trusted publisher allows only `npm stage publish` by default, and the release workflow publishes directly.
5. Run the release workflow within 48 hours, for example with the workflow dispatch. A new trusted publisher expires if it doesn't complete a publish in that time, and you then need to delete it and create a new one.
-->

![npm वर OIDC ट्रस्टेड पब्लिशिंग सेट करणे](/img/php-wasm-node-oidc.webp)

<!--
![Setting up OIDC trusted publishing on npm](/img/php-wasm-node-oidc.webp)
-->

### 3. टीम प्रवेश तपासा {#3-check-team-access}

<!--
### 3. Check team access
-->

पॅकेजच्या npm संस्थेतील योग्य टीमला प्रकाशित करण्याचा प्रवेश असल्याची खात्री करा.

<!--
Make sure the appropriate team in the package's npm organization has publish access.
-->

कॉनफिग्युरेशन झाल्यावर, पुढील रिलीझेस CI वर्कफ्लोद्वारे आपोआप चालतील.

<!--
Once configured, subsequent releases will work automatically through the CI workflow.
-->

## OIDC नवीन पॅकेजेस का प्रकाशित करू शकत नाही {#why-oidc-cant-publish-new-packages}

<!--
## Why OIDC can't publish new packages
-->

npm च्या OIDC अंमलबजावणीसाठी, ट्रस्टेड पब्लिशर कॉनफिग्युर करण्यापूर्वी पॅकेज आधीच अस्तित्वात असणे आवश्यक आहे. ही रचनेनुसारच "कोंबडी आधी की अंडे आधी" अशी परिस्थिती आहे – खरा मालक दावा करण्यापूर्वी कोणीतरी गिटहब वर्कफ्लोद्वारे पॅकेजचे नाव हिसकावून घेऊ नये, यासाठी ती आहे.

<!--
npm's OIDC implementation requires the package to already exist before a trusted publisher can be configured. This is a chicken-and-egg situation by design—it prevents someone from hijacking a package name through a GitHub workflow before the legitimate owner can claim it.
-->

पहिले हाताने केलेले प्रकाशन मालकी प्रस्थापित करते, आणि त्यानंतर ट्रस्टेड पब्लिशिंग सर्व भावी रिलीझेससाठी सुरक्षित, टोकन-विरहित प्रमाणीकरण पुरवते.

<!--
The manual first publish establishes ownership, and trusted publishing then provides secure, token-free authentication for all future releases.
-->

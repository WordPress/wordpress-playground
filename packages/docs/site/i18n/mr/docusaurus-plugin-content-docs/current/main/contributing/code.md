---
slug: /contributing/code
title: कोड योगदान
description: रिपॉझिटरी फोर्क कशी करावी, लोकल एन्व्हायर्नमेंट कसे सेट करावे आणि पुल रिक्वेस्ट कशी सबमिट करावी, हे सांगणारे कोड योगदानासाठीचे मार्गदर्शक.
---

# कोड योगदान

<!--
# Code contributions
-->

सर्व वर्डप्रेस प्रकल्पांप्रमाणे, प्लेग्राउंड कोड व्यवस्थापित करण्यासाठी आणि इश्यू ट्रॅक करण्यासाठी गिटहब वापरते. मुख्य रिपॉझिटरी [https://github.com/WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) येथे आहे आणि प्लेग्राउंड टूल्स रिपॉझिटरी [https://github.com/WordPress/playground-tools/](https://github.com/WordPress/playground-tools/) येथे आहे.

<!--
Like all WordPress projects, Playground uses GitHub to manage code and track issues. The main repository is at [https://github.com/WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) and the Playground Tools repository is at [https://github.com/WordPress/playground-tools/](https://github.com/WordPress/playground-tools/).
-->

<div class="callout callout-info">

**प्लेग्राउंड टूल्समध्ये योगदान द्या**

<!--
**Contribute to Playground Tools**
-->

ह्या मार्गदर्शकात मुख्य रिपॉझिटरीच्या लिंक्स आहेत, पण सर्व टप्पे आणि पर्याय दोन्हींना लागू होतात. आपल्याला प्लगईन्स किंवा [लोकल डेव्हलपमेंट](/developers/local-development/) साधनांमध्ये रस असल्यास – तिथून सुरुवात करा.

<!--
This guide includes links to the main repository, but all the steps and options apply for both. If you're interested in the plugins or [local development](/developers/local-development/) tools—start there.
-->

</div>

काय काम करायचे ते शोधण्यासाठी [खुल्या इश्यूंची यादी](https://github.com/wordpress/wordpress-playground/issues) पाहा. पहिल्यांदाच योगदान देणाऱ्यांसाठी [`Good First Issue`](https://github.com/wordpress/wordpress-playground/issues?q=is%3Aopen+is%3Aissue+label%3A%22Good+First+Issue%22) लेबल हा शिफारस केलेला प्रारंभबिंदू आहे.

<!--
Browse [the list of open issues](https://github.com/wordpress/wordpress-playground/issues) to find what to work on. The [`Good First Issue`](https://github.com/wordpress/wordpress-playground/issues?q=is%3Aopen+is%3Aissue+label%3A%22Good+First+Issue%22) label is a recommended starting point for first-time contributors.
-->

सुरुवात करण्यापूर्वी पुढील स्रोत नक्की वाचा:

<!--
Be sure to review the following resources before you begin:
-->

- [कोडिंग तत्त्वे](/contributing/coding-standards)
- [आर्किटेक्चर](/developers/architecture)
- [दृष्टी आणि तत्त्वज्ञान](https://github.com/WordPress/wordpress-playground/issues/472)
- [वर्डप्रेस प्लेग्राउंड रोडमॅप](https://github.com/WordPress/wordpress-playground/issues/525)

<!--
- [Coding principles](/contributing/coding-standards)
- [Architecture](/developers/architecture)
- [Vision and Philosophy](https://github.com/WordPress/wordpress-playground/issues/472)
- [WordPress Playground Roadmap](https://github.com/WordPress/wordpress-playground/issues/525)
-->

## पुल रिक्वेस्ट्सद्वारे योगदान द्या {#contribute-pull-requests}

<!--
## Contribute Pull Requests
-->

[प्लेग्राउंड रिपॉझिटरी फोर्क करा](https://github.com/WordPress/wordpress-playground/fork) आणि ती आपल्या लोकल मशीनवर क्लोन करा. ते करण्यासाठी, ह्या कमांड्स कॉपी करून आपल्या टर्मिनलमध्ये पेस्ट करा:

<!--
[Fork the Playground repository](https://github.com/WordPress/wordpress-playground/fork) and clone it to your local machine. To do that, copy and paste these commands into your terminal:
-->

```bash
# replace `YOUR-GITHUB-USERNAME` with your GitHub username:
git clone -b trunk --single-branch --depth 1 --recurse-submodules git@github.com:YOUR-GITHUB-USERNAME/wordpress-playground.git
cd wordpress-playground
npm install
```

ब्रँच तयार करा, बदल करा आणि पुढील कमांड चालवून ते लोकली तपासा:

<!--
Create a branch, make changes, and test it locally by running the following command:
-->

```bash
npm run dev
```

प्लेग्राउंड नवीन ब्राउझर टॅबमध्ये उघडेल आणि प्रत्येक बदलासोबत आपोआप रिफ्रेश होईल.

<!--
Playground will open in a new browser tab and refresh automatically with each change.
-->

<div class="callout callout-tip">

**समस्यानिवारण: Linux वरील फाईल वॉचर मर्यादा**

<!--
**Troubleshooting: File watcher limit on Linux**
-->

Linux वर `npm run dev` चालवताना आपल्याला `ENOSPC: System limit for number of file watchers reached` सारखी त्रुटी दिसू शकते. असे घडते कारण प्लेग्राउंड रिपॉझिटरीमध्ये डीफॉल्ट सिस्टम मर्यादेपेक्षा जास्त फाईल्स आहेत, ज्या वॉच करणे शक्य नाही.

<!--
On Linux, you might see an error like `ENOSPC: System limit for number of file watchers reached` when running `npm run dev`. This happens because the Playground repository has more files than the default system limit allows to watch.
-->

हे दुरुस्त करण्यासाठी, आधी आपली सध्याची मर्यादा तपासा:

<!--
To fix this, first check your current limit:
-->

```bash
cat /proc/sys/fs/inotify/max_user_watches
```

ती सुमारे 65,536 किंवा त्याहून कमी असल्यास, पुढील कमांड चालवून ती वाढवा:

<!--
If it's around 65,536 or lower, increase it by running:
-->

```bash
sudo sysctl fs.inotify.max_user_watches=131070
```

नंतर `npm run dev` पुन्हा चालवून पाहा. Debian, Ubuntu आणि इतर Linux वितरणांवर ही सामान्य समस्या आहे.

<!--
Then try `npm run dev` again. This is a common issue on Debian, Ubuntu, and other Linux distributions.
-->

</div>

तयार झाल्यावर, बदल कमिट करा आणि पुल रिक्वेस्ट सबमिट करा.

<!--
When you're ready, commit the changes and submit a Pull Request.
-->

<div class="callout callout-info">

**फॉरमॅटिंग**

<!--
**Formatting**
-->

आम्ही कोड फॉरमॅटिंग आणि लिंटिंग आपोआप हाताळतो. निवांत राहा, बिनधास्त टाइप करा, आणि यंत्रांना काम करू द्या.

<!--
We handle code formatting and linting automatically. Relax, type away, and let the machines do the work.
-->

</div>

### लोकल मल्टीसाईट चालवणे {#running-a-local-multisite}

<!--
### Running a local Multisite
-->

वर्डप्रेस मल्टीसाईट लोकली चालवताना त्याला काही [मर्यादा](https://developer.wordpress.org/advanced-administration/multisite/prepare-network/#restrictions) आहेत. प्लेग्राउंडची `enableMultisite` स्टेप वापरून मल्टीसाईट नेटवर्क तपासण्याचा आपला विचार असल्यास, प्लेग्राउंड CLI चा डीफॉल्ट पोर्ट बदला किंवा HTTPS द्वारे चालणारे लोकल टेस्ट डोमेन सेट करा.

<!--
WordPress Multisite has a few [restrictions when run locally](https://developer.wordpress.org/advanced-administration/multisite/prepare-network/#restrictions). If you plan to test a Multisite network using Playground's `enableMultisite` step, make sure you either change Playground CLI's default port or set a local test domain running via HTTPS.
-->

प्लेग्राउंड CLI चा डीफॉल्ट पोर्ट वर्डप्रेस मल्टीसाईट सपोर्ट करत असलेल्या पोर्टवर बदलण्यासाठी, तो `--port=80` फ्लॅगसह चालवा:

<!--
To change Playground CLI's default port to the one supported by WordPress
Multisite, run it using the `--port=80` flag:
-->

```bash
npx @wp-playground/cli@latest start --port=80
```

लोकल टेस्ट डोमेन सेट करण्याचे अनेक मार्ग आहेत, ज्यात आपली `hosts` फाईल एडीट करण्याचाही समावेश आहे. ते कसे करायचे हे आपल्याला माहीत नसल्यास, [Laravel Valet](https://laravel.com/docs/11.x/valet) इन्स्टॉल करून पुढील कमांड चालवण्याची आम्ही शिफारस करतो:

<!--
There are a few ways to set up a local test domain, including editing your `hosts` file. If you're unsure how to do that, we suggest installing [Laravel Valet](https://laravel.com/docs/11.x/valet) and then running the following command:
-->

```bash
valet proxy playground.test http://127.0.0.1:5400 --secure
```

आपला डेव्ह सर्व्हर आता https://playground.test वर उपलब्ध आहे.

<!--
Your dev server is now available on https://playground.test.
-->

## डीबगिंग {#debugging}

<!--
## Debugging
-->

### VS Code आणि Chrome वापरा {#use-vs-code-and-chrome}

<!--
### Use VS Code and Chrome
-->

आपण VS Code वापरत असल्यास आणि Chrome इन्स्टॉल केलेले असल्यास, आपण कोड एडीटरमध्ये प्लेग्राउंड डीबग करू शकता:

<!--
If you're using VS Code and have Chrome installed, you can debug Playground in the code editor:
-->

- VS Code मध्ये प्रोजेक्ट फोल्डर उघडा.
- मुख्य मेनूमधून Run > Start Debugging निवडा किंवा `F5`/`fn`+`F5` दाबा.

<!--
- Open the project folder in VS Code.
- Select Run > Start Debugging from the main menu or press `F5`/`fn`+`F5`.
-->

### PHP डीबग करणे {#debugging-php}

<!--
### Debugging PHP
-->

प्लेग्राउंड प्रत्येक PHP रिक्वेस्टनंतर ब्राउझर कन्सोलमध्ये PHP त्रुटी लॉग करते.

<!--
Playground logs PHP errors in the browser console after every PHP request.
-->

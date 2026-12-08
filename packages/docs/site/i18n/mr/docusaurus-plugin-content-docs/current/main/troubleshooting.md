---
title: समस्यानिवारण
slug: /troubleshooting
description: वर्डप्रेस प्लेग्राउंड वेबसाईटवरील सामान्य त्रुटींचे निदान करा – बूट अपयश, SQLite समस्या, ब्राउझर स्टोरेज आणि जतन केलेला प्लेग्राउंड पुन्हा मिळवणे यांसह.
---

# वर्डप्रेस प्लेग्राउंडचे समस्यानिवारण

<!--
# Troubleshooting WordPress Playground
-->

ह्या पृष्ठावर प्लेग्राउंड वेबसाईटमधील त्रुटी, जतन केलेले प्लेग्राउंड, ब्राउझर स्टोरेज आणि वर्डप्रेस बूट यांच्याशी संबंधित त्रुटी दिल्या आहेत. ब्लूप्रिंटशी संबंधित त्रुटींसाठी [ब्लूप्रिंट्सचे समस्यानिवारण आणि डीबगिंग](/blueprints/troubleshoot-and-debug) पाहा.

<!--
This page covers errors from the Playground website itself, saved Playgrounds,
browser storage, and WordPress boot. For Blueprint-specific errors, see
[Troubleshoot and debug Blueprints](/blueprints/troubleshoot-and-debug).
-->

## प्लेग्राउंड बिघडलेले दिसते {#playground-looks-broken}

<!--
## Playground looks broken
-->

आधी हे करून पाहा:

<!--
Try these first:
-->

- ब्राउझर टॅब रिफ्रेश करण्याऐवजी प्लेग्राउंडचे **Refresh page** बटण वापरा. ब्राउझर रिफ्रेश (Cmd+R किंवा F5) केल्याने संपूर्ण प्लेग्राउंड ॲप पुन्हा सुरू होते.
- जतन केलेली साईट किंवा ब्राउझर स्टोरेजची स्थिती कारणीभूत नाही ना, हे तपासण्यासाठी तोच URL खाजगी विंडोमध्ये उघडा.
- JavaScript, WebAssembly, स्टोरेज, वर्कर्स किंवा नेटवर्क विनंत्या अडवणारे ब्राउझर एक्स्टेन्शन्स बंद करा.
- ब्राउझर डेव्हलपर टूल्समध्ये Console आणि Network मधील त्रुटी तपासा.
- URL मध्ये `?site-slug=...` असेल, तर नवीन ऑटोसेव्ह केलेला प्लेग्राउंड सुरू करण्यासाठी तो क्वेरी पॅरामीटर काढून पाहा. खरोखर तात्पुरती साईट हवी असल्यास `?storage=temp` वापरा.

<!--
- Use the Playground **Refresh page** button instead of refreshing the browser tab. Browser refresh (Cmd+R or F5) starts the whole Playground app again.
- Open the same URL in a private window to rule out saved-site or browser-storage state.
- Disable browser extensions that block JavaScript, WebAssembly, storage, workers, or network requests.
- Check browser developer tools for Console and Network errors.
- If the URL includes `?site-slug=...`, try removing that query parameter to start a new autosaved Playground. Use `?storage=temp` when you need a truly temporary site.
-->

## नवीन साईट "MySQL एक्स्टेन्शन गहाळ आहे" असे सांगते {#a-clean-site-says-the-mysql-extension-is-missing}

<!--
## A clean site says the MySQL extension is missing
-->

आपल्याला वर्डप्रेसचे असे त्रुटी पृष्ठ दिसू शकते:

<!--
You may see a WordPress error page like this:
-->

```text
Your PHP installation appears to be missing the MySQL extension which is required by WordPress.
```

प्लेग्राउंडमध्ये, याचा सहसा असा अर्थ असतो की वर्डप्रेसने SQLite इंटिग्रेशन लोड केले नाही, ज्यामुळे वर्डप्रेस MySQL शिवाय चालू शकते. प्लेग्राउंड वर्डप्रेस WebAssembly मध्ये चालवते आणि MySQL सर्व्हरऐवजी SQLite वापरते.

<!--
In Playground, this usually means WordPress did not load the SQLite integration
that lets WordPress run without MySQL. Playground runs WordPress in WebAssembly
and uses SQLite instead of a MySQL server.
-->

हे टप्पे करून पाहा:

<!--
Try these steps:
-->

- सार्वजनिक साईट बूट होते का हे तपासण्यासाठी https://playground.wordpress.net/ येथे नवीन प्लेग्राउंड सुरू करा.
- URL मध्ये जतन केलेली साईट असेल, तर `?site-slug=...` काढून नवीन प्लेग्राउंड लोड करा. तात्पुरती साईट हवी असेल तेव्हाच `?storage=temp` जोडा.
- ZIP इम्पोर्ट केल्यानंतर हे घडले असेल, तर इम्पोर्टमध्ये प्लेग्राउंडच्या SQLite सेटअपला ओव्हरराइड करणारी कस्टम `wp-content/db.php` फाईल नाही ना, हे तपासा.
- CLI मध्ये हे घडले असेल, तर आपण स्वतःचे डेटाबेस इंटिग्रेशन पुरवत नसल्यास `--skip-sqlite-setup` वापरू नका.
- ब्लूप्रिंटमध्ये हे घडले असेल, तर [ब्लूप्रिंट समस्यानिवारण पृष्ठ](/blueprints/troubleshoot-and-debug) पाहा.

<!--
- Start a fresh Playground at https://playground.wordpress.net/ to confirm the public site can boot.
- If the URL includes a saved site, remove `?site-slug=...` and load a new Playground. Add `?storage=temp` only when you need an ephemeral site.
- If this happened after importing a ZIP, confirm the import did not include a custom `wp-content/db.php` that overrides Playground's SQLite setup.
- If this happened in the CLI, do not use `--skip-sqlite-setup` unless you provide your own database integration.
- If this happened with a Blueprint, see the [Blueprint troubleshooting page](/blueprints/troubleshoot-and-debug).
-->

आपण ब्लूप्रिंट लिहित असाल आणि SQLite इंटिग्रेशन प्लगईन जोडायचा असेल, तर `plugins` सर्वात वरच्या स्तरावर ठेवा:

<!--
If you are writing a Blueprint and need to add the SQLite integration plugin,
`plugins` goes at the top level:
-->

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["sqlite-database-integration"],
	"steps": [
		{
			"step": "login",
			"username": "admin"
		}
	]
}
```

## SQLite डेटाबेसशी कनेक्ट होताना त्रुटी {#error-connecting-to-the-sqlite-database}

<!--
## Error connecting to the SQLite database
-->

याचा अर्थ प्लेग्राउंडने SQLite इंटिग्रेशन लोड केले, पण वर्डप्रेसला तरीही डेटाबेसशी कनेक्ट होता आले नाही.

<!--
This means Playground loaded the SQLite integration, but WordPress still could
not connect to the database.
-->

सामान्य कारणे:

<!--
Common causes:
-->

- जतन केलेल्या प्लेग्राउंडचे ब्राउझर स्टोरेज जुने किंवा अपूर्ण आहे.
- इम्पोर्ट केलेल्या साईट ZIP मध्ये विसंगत डेटाबेस फाईल किंवा डेटाबेस ड्रॉप-इन आहे.
- माउंट केलेल्या लोकल डिरेक्टरीमध्ये वर्डप्रेसला आवश्यक असलेल्या काही फाईल्स नाहीत.
- ब्राउझर स्टोरेज साफ केले गेले, काढून टाकले गेले किंवा अडवले गेले.

<!--
- A saved Playground's browser storage is stale or incomplete.
- An imported site ZIP contains an incompatible database file or database drop-in.
- A mounted local directory is missing files that WordPress needs.
- Browser storage was cleared, evicted, or blocked.
-->

शिफारस केलेली पुनर्प्राप्ती:

<!--
Recommended recovery:
-->

1. `site-slug` शिवाय नवीन प्लेग्राउंड सुरू करा.
2. नवीन साईट चालत असेल, तर समस्या जतन केलेल्या साईटशी किंवा इम्पोर्ट केलेल्या आर्काइव्हशी संबंधित आहे.
3. शक्य असल्यास **Files**, **Export** किंवा लोकल डिरेक्टरी कॉपी वापरून बिघडलेल्या जतन केलेल्या साईटमधील उपलब्ध फाईल्स एक्सपोर्ट करा.
4. साईट नवीन प्लेग्राउंडमध्ये पुन्हा इम्पोर्ट करा, किंवा तिच्या ब्लूप्रिंटमधून ती पुन्हा तयार करा.

<!--
1. Start a fresh Playground without `site-slug`.
2. If the fresh site works, the issue is tied to the saved site or imported archive.
3. Export accessible files from the broken saved site using **Files**, **Export**, or a local directory copy, if available.
4. Re-import the site into a new Playground, or rebuild it from its Blueprint.
-->

## NotAllowedError {#notallowederror}

<!--
## NotAllowedError
-->

`NotAllowedError` चा सहसा असा अर्थ असतो की वापरकर्त्याची परवानगी किंवा समर्थित ब्राउझर संदर्भ आवश्यक असलेली क्रिया ब्राउझरने अडवली. प्लेग्राउंडमध्ये हे बहुतेकदा जतन केलेल्या साईट्स किंवा लोकल डिरेक्टरीच्या प्रवेशाशी संबंधित असते.

<!--
`NotAllowedError` usually means the browser blocked an operation that requires
user permission or a supported browser context. In Playground, this often
relates to saved sites or local directory access.
-->

आपल्याला हा नेमका संदेश दिसू शकतो:

<!--
You may see this exact message:
-->

```text
The request is not allowed by the user agent or the platform in the current context.
```

हे करून पाहा:

<!--
Try:
-->

- प्लेग्राउंड मर्यादित iframe मध्ये न उघडता, सामान्य टॉप-लेव्हल ब्राउझर टॅबमध्ये उघडा.
- Dock मधील **Your Playgrounds** मधून साईट पुन्हा उघडा.
- साईटने लोकल डिरेक्टरी वापरली असेल, तर जतन केलेली परवानगी संपल्यानंतर प्लेग्राउंड सध्या ती डिरेक्टरी पुन्हा निवडू शकत नाही. फाईल्स डिस्कवर तशाच राहतात; त्या थेट वापरा, किंवा शक्य असल्यास एक्सपोर्ट केलेल्या ZIP मधून किंवा ब्लूप्रिंटमधून प्लेग्राउंड पुन्हा तयार करा.
- वापरल्या जाणाऱ्या फाईल किंवा स्टोरेज API ला ब्राउझर समर्थन देतो का ते तपासा. लोकल डिरेक्टरीसाठी Chrome आणि Edge यांचे समर्थन सर्वसाधारणपणे सर्वात व्यापक आहे.
- खाजगी ब्राउझिंग मोड, एंटरप्राइझ पॉलिसी किंवा ब्राउझर सेटिंग्स स्टोरेज प्रवेश अडवत आहेत का ते तपासा.

<!--
- Open Playground in a normal top-level browser tab, not inside a restricted iframe.
- Reopen the site from **Your Playgrounds** in the Dock.
- If the site used a local directory, Playground cannot currently re-select the directory after its saved permission expires. The files remain on disk; use them directly or recreate the Playground from an exported ZIP or Blueprint, if available.
- Confirm the browser supports the file or storage API being used. Chrome and Edge generally have the broadest local directory support.
- Check whether private browsing mode, enterprise policy, or browser settings block storage access.
-->

## NoModificationAllowedError {#nomodificationallowederror}

<!--
## NoModificationAllowedError
-->

`NoModificationAllowedError` चा अर्थ ब्राउझरने किंवा फाईलसिस्टमने लिहिण्यास नकार दिला. जतन केलेली लोकल डिरेक्टरी केवळ-वाचनीय झाली, परवानगी गेली, किंवा ब्राउझर स्टोरेज उपलब्ध नसेल, तर असे होऊ शकते.

<!--
`NoModificationAllowedError` means the browser or filesystem refused a write.
This can happen when a saved local directory became read-only, permission was
lost, or browser storage is unavailable.
-->

आपल्याला हा नेमका संदेश दिसू शकतो:

<!--
You may see this exact message:
-->

```text
An attempt was made to write to a file or directory which could not be modified due to the state of the underlying filesystem.
```

हे करून पाहा:

<!--
Try:
-->

- प्लेग्राउंड अजूनही उघडत असेल, तर पुन्हा सुरू करण्यापूर्वी **Export → Download as .zip** वापरा.
- लक्ष्य फोल्डर अजूनही अस्तित्वात आहे आणि त्यात लिहिता येते, हे तपासा.
- सिस्टमने संरक्षित केलेले किंवा फाईल्स तात्पुरत्या लॉक करणारे सिंक केलेले फोल्डर टाळा.
- आपल्याला फक्त तात्पुरती चाचणी साईट हवी असल्यास `?storage=temp` वापरून नवीन प्लेग्राउंड सुरू करा.
- फाईलसिस्टममध्ये विश्वसनीय स्थायी साठवण आवश्यक असलेल्या लोकल डेव्हलपमेंटसाठी [प्लेग्राउंड CLI](/developers/local-development/wp-playground-cli) वापरा.

<!--
- If the Playground still opens, use **Export → Download as .zip** before starting over.
- Check that the target folder still exists and is writable.
- Avoid system-protected folders or synced folders that temporarily lock files.
- Start a fresh Playground with `?storage=temp` if you only need a temporary test site.
- Use [Playground CLI](/developers/local-development/wp-playground-cli) for local development that needs reliable filesystem persistence.
-->

## जतन केलेला प्लेग्राउंड पुन्हा लोड होत नाही {#saved-playground-cannot-reload}

<!--
## Saved Playground cannot reload
-->

जतन केलेले प्लेग्राउंड ब्राउझर स्टोरेजमध्ये किंवा आपण निवडलेल्या लोकल डिरेक्टरीमध्ये साठवले जातात. ते रिमोट सर्व्हरवर होस्ट केलेले नसतात.

<!--
Saved Playgrounds are stored in browser storage or in a local directory you
selected. They are not hosted on a remote server.
-->

जतन केलेला प्लेग्राउंड पुन्हा लोड होत नसेल, तर:

<!--
If a saved Playground cannot reload:
-->

- तो जिथे जतन केला होता, तोच ब्राउझर आणि ब्राउझर प्रोफाईल आपण वापरत आहात, हे तपासा.
- ब्राउझरचा डेटा साफ झाला आहे का किंवा स्टोरेज बंद केले आहे का, ते तपासा.
- साईट लोकल डिरेक्टरीमध्ये जतन केली असेल, तर ती डिरेक्टरी अजूनही अस्तित्वात आहे आणि हलवली गेलेली नाही, हे तपासा.
- URL मध्ये `?site-slug=...` असेल, तर नवीन ऑटोसेव्ह केलेला प्लेग्राउंड सुरू करण्यासाठी तो काढा.
- स्टोरेज गमावले असेल, तर जतन केलेली साईट तिच्या मूळ ब्लूप्रिंटमधून किंवा इम्पोर्ट ZIP मधून पुन्हा तयार करा.

<!--
- Confirm you are using the same browser and browser profile where it was saved.
- Check whether browser data was cleared or storage was disabled.
- If the site was saved to a local directory, confirm the directory still exists and has not moved.
- If the URL includes `?site-slug=...`, remove it to start a fresh autosaved Playground.
- Recreate the saved site from its original Blueprint or import ZIP if storage was lost.
-->

## ब्राउझर स्टोरेज आणि स्थायित्व {#browser-storage-and-persistence}

<!--
## Browser storage and persistence
-->

ब्राउझर स्टोरेज आणि जतन करण्याची सुविधा उपलब्ध असताना नवीन प्लेग्राउंड आपोआप जतन केले जातात. अलीकडील ऑटोसेव्ह किंवा जतन केलेले प्लेग्राउंड पुन्हा मिळवण्यासाठी Dock मधील **Your Playgrounds** उघडा. प्लेग्राउंड जास्तीत जास्त पाच अलीकडील ऑटोसेव्ह ठेवते.

<!--
New Playgrounds are autosaved when browser storage and saving are available. Open **Your Playgrounds** in the Dock to recover recent autosaves or saved Playgrounds. Playground keeps up to five recent autosaves.
-->

स्टोरेजचे पर्याय उघडण्यासाठी Dock मधील **Autosaved** किंवा **Unsaved** स्थितीवर क्लिक करा. **Save in browser storage** निवडा, किंवा **Save in a local directory** निवडा आणि **Save** वर क्लिक करण्यापूर्वी त्या प्लेग्राउंडसाठी राखून ठेवलेली डिरेक्टरी निवडा. डिरेक्टरीतील जुळणाऱ्या फाईल्स ओव्हरराइट होऊ शकतात. पोर्टेबल ZIP डाउनलोड करण्यासाठी **Export** वापरा. ब्राउझर रिफ्रेश केल्यावर साठवलेला किंवा ऑटोसेव्ह केलेला प्लेग्राउंड पुन्हा मिळू शकतो, पण `?storage=temp` हा तात्पुरता प्लेग्राउंड तयार करतो, जो रिफ्रेश केल्यावर किंवा टॅब बंद केल्यावर टाकून दिला जातो.

<!--
Click the **Autosaved** or **Unsaved** status in the Dock to open the storage
choices. Select **Save in browser storage**, or select **Save in a local
directory** and choose a directory dedicated to that Playground before
clicking **Save**. Matching files in the directory may be overwritten. Use
**Export** to download a portable ZIP. A browser refresh can recover a stored
or autosaved Playground, but `?storage=temp` creates a temporary Playground
that is discarded on refresh or tab close.
-->

दीर्घकाळ चालणाऱ्या लोकल डेव्हलपमेंटसाठी [प्लेग्राउंड CLI](/developers/local-development/wp-playground-cli) वापरणे चांगले, कारण ते साईटच्या फाईल्स डिस्कवर कायम ठेवते.

<!--
For longer-running local development, prefer the [Playground CLI](/developers/local-development/wp-playground-cli), which persists site files on disk.
-->

Dock मधील सध्याची ठिकाणे आणि एक्सपोर्ट वर्कफ्लोसाठी [Dock मार्गदर्शक](/web-instance) पाहा.

<!--
See [the Dock guide](/web-instance) for the current Dock destinations and export workflow.
-->

## नवीन सुरुवात कधी करावी {#when-to-start-fresh}

<!--
## When to start fresh
-->

पुढील वेळी नवीन प्लेग्राउंड सुरू करा:

<!--
Start a fresh Playground when:
-->

- आपल्याला फक्त सार्वजनिक प्लेग्राउंड साईट चालू आहे का हे तपासायचे असेल.
- URL जतन केलेल्या `site-slug` कडे निर्देश करतो, जो आता लोड होत नाही.
- त्रुटी प्लेग्राउंडमधूनच येत आहे की प्लगईन, थिम, ब्लूप्रिंट किंवा इम्पोर्ट केलेल्या साईटमधून, हे आपण डीबग करत असाल.
- ब्राउझर स्टोरेज किंवा लोकल डिरेक्टरी प्रवेश बिघडल्याचा संशय असेल.

<!--
- You only need to test whether the public Playground site is working.
- The URL points to a saved `site-slug` that no longer loads.
- You are debugging whether an error comes from Playground itself or from a plugin, theme, Blueprint, or imported site.
- Browser storage or local directory access is suspected to be broken.
-->

स्वच्छ साईटसाठी हा URL वापरा:

<!--
Use this URL for a clean site:
-->

```text
https://playground.wordpress.net/
```

## प्लेग्राउंड इश्यू नोंदवा {#report-a-playground-issue}

<!--
## Report a Playground issue
-->

नवीन प्लेग्राउंडवरही समस्या पुन्हा उद्भवत असेल, तर कृपया [इश्यू उघडा](https://github.com/WordPress/wordpress-playground/issues) आणि त्यात पुढील माहिती द्या:

<!--
If the problem reproduces on a fresh Playground, please
[open an issue](https://github.com/WordPress/wordpress-playground/issues) and
include:
-->

- संपूर्ण प्लेग्राउंड URL.
- ब्राउझर आणि ऑपरेटिंग सिस्टम.
- आपण जतन केलेली साईट, इम्पोर्ट केलेली ZIP, ब्लूप्रिंट, लोकल डिरेक्टरी किंवा CLI वापरले होते का.
- त्रुटीचे नेमके नाव आणि संदेश.
- ब्राउझर डेव्हलपर टूल्समधील Console आणि Network तपशील.

<!--
- The full Playground URL.
- The browser and operating system.
- Whether you used a saved site, imported ZIP, Blueprint, local directory, or CLI.
- The exact error name and message.
- Console and Network details from browser developer tools.
-->

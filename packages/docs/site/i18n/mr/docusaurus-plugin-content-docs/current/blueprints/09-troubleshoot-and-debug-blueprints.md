---
title: ट्रबलशूटिंग आणि डीबगिंग
slug: /blueprints/troubleshoot-and-debug
description: फेच अयशस्वी होणे, व्हॅलिडेशन एरर्स, PHP अपयश आणि प्लगईन कार्यान्वित करण्यातील अडचणी यांसह ब्लूप्रिंटच्या सामान्य एरर्ससाठी शोधता येणारे मार्गदर्शक.
---

# ब्लूप्रिंट्सचे ट्रबलशूटिंग आणि डीबगिंग {#troubleshoot-and-debug-blueprints}

<!--
# Troubleshoot and debug Blueprints
-->

ब्लूप्रिंट एरर्स सहसा तीनपैकी एका ठिकाणाकडे निर्देश करतात:

<!--
Blueprint errors usually point to one of three places:
-->

- ब्लूप्रिंट JSON अवैध आहे.
- प्लेग्राउंडला ब्लूप्रिंट किंवा त्याचे एखादे संसाधन फेच करता आले नाही.
- ब्लूप्रिंट स्टेप चालली, पण वर्डप्रेस, PHP, WP-CLI किंवा एखादे प्लगईन अयशस्वी झाले.

<!--
- The Blueprint JSON is invalid.
- Playground could not fetch the Blueprint or one of its resources.
- A Blueprint step ran, but WordPress, PHP, WP-CLI, or a plugin failed.
-->

प्लेग्राउंडने दाखवलेल्या एररच्या नेमक्या नावापासून सुरुवात करा आणि नंतर खालील संबंधित विभाग वापरा.

<!--
Start with the exact error name shown by Playground, then use the matching
section below.
-->

## झटपट तपासणी सूची {#quick-checklist}

<!--
## Quick checklist
-->

- JSON स्कीमा व्हॅलिडेट करण्यासाठी ब्लूप्रिंट [ब्लूप्रिंट्स एडिटर](https://playground.wordpress.net/builder/builder.html) मध्ये पेस्ट करा.
- ब्लूप्रिंट URL मधून लोड होत असल्यास, ती URL थेट प्रायव्हेट ब्राउझर विंडोमध्ये उघडा आणि ती वैध JSON किंवा ब्लूप्रिंट ZIP बंडल डाउनलोड करते याची खात्री करा.
- एखादी स्टेप अयशस्वी झाल्यास, `BlueprintStepExecutionError` मधील स्टेप क्रमांक नोंदवा. ब्लूप्रिंट शॉर्टहँड्स विस्तारित केल्यानंतर आणि प्लेग्राउंडने स्वतः जोडलेल्या स्टेप्स समाविष्ट केल्यानंतर तयार होणाऱ्या स्टेप्सच्या संकलित सूचीतील हे स्थान असते.
- ब्राउझर डेव्हलपर टूल्स उघडा आणि डाउनलोड, CORS, PHP किंवा प्लगईन कार्यान्वित करण्याच्या तपशीलांसाठी Console आणि Network टॅब्स तपासा.
- प्लगईन/थिम कार्यान्वित करण्यात अपयश आल्यास, PHP चेतावण्या आणि फेटल एरर्ससाठी प्लेग्राउंडचे **Logs** पॅनल किंवा ब्राउझर कन्सोल तपासा.

<!--
- Paste the Blueprint into the [Blueprints editor](https://playground.wordpress.net/builder/builder.html) to validate the JSON schema.
- If the Blueprint is loaded from a URL, open that URL directly in a private browser window and confirm it downloads valid JSON or a Blueprint ZIP bundle.
- If a step fails, note the step number in `BlueprintStepExecutionError`. It is the position in the compiled list of steps, after Blueprint shorthands have been expanded and any steps Playground adds itself have been inserted.
- Open browser developer tools and check the Console and Network tabs for download, CORS, PHP, or plugin activation details.
- For plugin/theme activation failures, check the Playground **Logs** panel or the browser console for PHP warnings and fatal errors.
-->

## InvalidBlueprintError

`InvalidBlueprintError` चा अर्थ ब्लूप्रिंट [ब्लूप्रिंट डेटा फॉरमॅटशी](/blueprints/data-format) जुळत नाही. एरर आउटपुटमध्ये सहसा `/steps/2/pluginData` किंवा `/preferredVersions` सारखे पाथ्स असतात.

<!--
`InvalidBlueprintError` means the Blueprint does not match the
[Blueprint data format](/blueprints/data-format). The error output usually
contains paths such as `/steps/2/pluginData` or `/preferredVersions`.
-->

### अनपेक्षित प्रॉपर्टी `activate` {#unexpected-property-activate}

<!--
### Unexpected property `activate`
-->

`activate` हे `options` च्या आत असायला हवे, थेट स्टेपवर किंवा `pluginData` च्या आत नव्हे.

<!--
`activate` belongs inside `options`, not directly on the step or inside
`pluginData`.
-->

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "woocommerce"
	},
	"options": {
		"activate": true
	}
}
```

### `preferredVersions` मध्ये अनपेक्षित प्रॉपर्टी `plugins` {#unexpected-property-plugins-in-preferredversions}

<!--
### Unexpected property `plugins` in `preferredVersions`
-->

`preferredVersions` फक्त `php` आणि `wp` स्वीकारते. टॉप-लेव्हल `plugins` शॉर्टहँडने किंवा स्पष्ट `installPlugin` स्टेपने प्लगईन्स इन्स्टॉल करा.

<!--
`preferredVersions` only accepts `php` and `wp`. Install plugins with the
top-level `plugins` shorthand or with an explicit `installPlugin` step.
-->

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["sqlite-database-integration"]
}
```

### `slug`, `url`, `path` किंवा `files` गहाळ आहे {#missing-slug-url-path-or-files}

<!--
### Missing `slug`, `url`, `path`, or `files`
-->

संसाधन ऑब्जेक्ट अपूर्ण आहे किंवा चुकीची रचना वापरतो. सामान्य उपाय:

<!--
The resource object is incomplete or uses the wrong shape. Common fixes:
-->

- WordPress.org प्लगईन: `{ "resource": "wordpress.org/plugins", "slug": "akismet" }`
- ZIP URL: `{ "resource": "url", "url": "https://example.com/plugin.zip" }`
- Git डिरेक्टरी: `{ "resource": "git:directory", "url": "https://github.com/org/repo", "ref": "trunk", "refType": "branch" }`

<!--
- WordPress.org plugin: `{ "resource": "wordpress.org/plugins", "slug": "akismet" }`
- ZIP URL: `{ "resource": "url", "url": "https://example.com/plugin.zip" }`
- Git directory: `{ "resource": "git:directory", "url": "https://github.com/org/repo", "ref": "trunk", "refType": "branch" }`
-->

सर्व समर्थित संसाधन रचनांसाठी [रिसोर्स रेफरन्सेस](/blueprints/steps/resources) पहा.

<!--
See [Resources References](/blueprints/steps/resources) for all supported
resource shapes.
-->

### प्लगईन इन्स्टॉल करण्याच्या प्रॉपर्टीजची सरमिसळ {#mixed-plugin-install-properties}

<!--
### Mixed plugin install properties
-->

`installPlugin` साठी `pluginData` वापरा. `pluginData` सोबतच जुनी उदाहरणे किंवा `pluginZipFile` सारखे कस्टम ऑब्जेक्ट्स देऊ नका.

<!--
Use `pluginData` for `installPlugin`. Do not provide both `pluginData` and
older examples or custom objects such as `pluginZipFile`.
-->

WordPress.org प्लगईन संसाधनाला स्वतंत्र `slug` देखील लागतो:

<!--
The WordPress.org plugin resource also needs a separate `slug`:
-->

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "woocommerce"
	}
}
```

`"resource": "wordpress.org/plugins/woocommerce"` असे लिहू नका.

<!--
Do not write `"resource": "wordpress.org/plugins/woocommerce"`.
-->

## BlueprintFetchError

`BlueprintFetchError` चा अर्थ `?blueprint-url=` ला दिलेली फाईल प्लेग्राउंडला लोड करता आली नाही.

<!--
`BlueprintFetchError` means Playground could not load the file passed to
`?blueprint-url=`.
-->

URL पुढील गोष्टी पूर्ण करते ते तपासा:

<!--
Check that the URL:
-->

- सार्वजनिक आहे आणि तिला कुकीज, लॉगिन, तात्पुरते सेशन किंवा VPN लागत नाही.
- थेट उघडल्यावर HTTP 200 परत देते.
- वैध JSON किंवा आत `blueprint.json` असलेला ZIP बंडल सर्व्ह करते.
- `Access-Control-Allow-Origin: *` किंवा `https://playground.wordpress.net` ला परवानगी देणारा दुसरा हेडर पाठवते.
- रिपॉझिटरीचे HTML पेज नव्हे, तर रॉ फाईल URL वापरते.

<!--
- Is public and does not require cookies, login, a temporary session, or a VPN.
- Returns HTTP 200 when opened directly.
- Serves valid JSON or a ZIP bundle with `blueprint.json` inside it.
- Sends `Access-Control-Allow-Origin: *` or another header that allows
  `https://playground.wordpress.net`.
- Uses a raw file URL, not a repository HTML page.
-->

GitHub साठी, `github.com/.../blob/...` ऐवजी `raw.githubusercontent.com` URL वापरा.
GitLab साठी, `/-/blob/` पेजऐवजी रॉ फाईल URL वापरा.

<!--
For GitHub, use `raw.githubusercontent.com` URLs instead of `github.com/.../blob/...`.
For GitLab, use the raw file URL instead of a `/-/blob/` page.
-->

```text
# Good
https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/welcome/blueprint.json

# Not a raw JSON response
https://github.com/WordPress/blueprints/blob/trunk/blueprints/welcome/blueprint.json
```

तात्पुरत्या टनेल URL, लोकल डेव्हलपमेंट URL आणि ड्राफ्ट रिलीझ ॲसेट्स बऱ्याचदा अयशस्वी होतात, कारण ब्राउझर त्यांच्यापर्यंत पोहोचू शकत नाही किंवा त्या क्रॉस-ओरिजिन रिक्वेस्ट्सना परवानगी देत नाहीत. CORS सक्षम असलेल्या सार्वजनिक होस्टवर ब्लूप्रिंट हलवा.

<!--
Temporary tunnel URLs, local development URLs, and draft release assets often
fail because the browser cannot reach them or because they do not allow
cross-origin requests. Move the Blueprint to a public host with CORS enabled.
-->

### ब्लूप्रिंट फाईल वैध JSON ही नाही आणि ZIP फाईलही नाही {#blueprint-file-is-neither-a-valid-json-nor-a-zip-file}

<!--
### Blueprint file is neither a valid JSON nor a ZIP file
-->

याचा अर्थ प्लेग्राउंडला प्रतिसाद मिळाला, पण तो प्रतिसाद ब्लूप्रिंट नव्हता. URL ने HTML पेज, 404 पेज, रिपॉझिटरी फाईल व्ह्यूअर, प्रॉक्सी चेतावणी, लॉगिन पेज किंवा खराब झालेले ZIP परत दिले असू शकते.

<!--
This means Playground received a response, but the response was not a Blueprint.
The URL may have returned an HTML page, 404 page, repository file viewer, proxy
warning, login page, or corrupted ZIP.
-->

URL थेट उघडा आणि पुढील गोष्टी तपासा:

<!--
Open the URL directly and check that:
-->

- JSON URL वैध ब्लूप्रिंट JSON परत देतात.
- ZIP बंडल URL खरेखुरे ZIP आर्काइव्ह डाउनलोड करतात.
- ब्लूप्रिंट बंडल्सच्या ZIP च्या रूटवर `blueprint.json` आहे.
- प्रतिसाद छोटे HTML किंवा टेक्स्ट एरर पेज नाही.

<!--
- JSON URLs return valid Blueprint JSON.
- ZIP bundle URLs download a real ZIP archive.
- Blueprint bundles contain `blueprint.json` at the root of the ZIP.
- The response is not a small HTML or text error page.
-->

### URIError: URI malformed {#urierror-uri-malformed}

<!--
### URIError: URI malformed
-->

`URIError: URI malformed` सहसा अयशस्वी ब्लूप्रिंट स्टेपकडे नव्हे, तर URL मधील बिघडलेल्या एन्कोड केलेल्या ब्लूप्रिंट फ्रॅगमेंटकडे निर्देश करतो. अवैध `%` एस्केप्स, दोनदा एन्कोड केलेले फ्रॅगमेंट्स किंवा `#` नंतर पेस्ट केलेले रॉ JSON तपासा. मूळ ब्लूप्रिंटमधून लिंक पुन्हा तयार करा आणि ती एकदाच एन्कोड करा, किंवा Base64 वापरा. [एन्कोड केलेले ब्लूप्रिंट फ्रॅगमेंट्स](/blueprints/using-blueprints) पहा.

<!--
`URIError: URI malformed` usually points to a broken encoded Blueprint fragment
in the URL, not to a failed Blueprint step. Check for invalid `%` escapes,
double-encoded fragments, or raw JSON pasted after `#`. Rebuild the link from
the original Blueprint and encode it once, or use Base64. See
[Encoded Blueprint fragments](/blueprints/using-blueprints).
-->

## ResourceDownloadError

`ResourceDownloadError` चा अर्थ ब्लूप्रिंट लोड झाला, पण एखाद्या स्टेपला प्लगईन ZIP, थिम ZIP, WXR फाईल किंवा इम्पोर्ट केलेले साईट आर्काइव्ह यांसारखे संसाधन डाउनलोड करता आले नाही.

<!--
`ResourceDownloadError` means the Blueprint loaded, but a step could not download
a resource such as a plugin ZIP, theme ZIP, WXR file, or imported site archive.
-->

संसाधनाची URL पुढील गोष्टी पूर्ण करते याची खात्री करा:

<!--
Confirm the resource URL:
-->

- HTML पेज, रिडायरेक्ट चेतावणी किंवा कालबाह्य आर्टिफॅक्ट नव्हे, तर प्रत्यक्ष फाईल डाउनलोड करते.
- सार्वजनिक आहे आणि तिला ऑथेंटिकेशन लागत नाही.
- क्रॉस-ओरिजिन रिक्वेस्ट्सना परवानगी देते.
- थेट फाईलची URL आहे. काही रिलीझ पेजेस आणि CI आर्टिफॅक्ट पेजेस माणसांसाठीची पेजेस असतात, थेट डाउनलोड्स नव्हे.
- अजूनही अस्तित्वात आहे. तात्पुरत्या लिंक्स आणि CI आर्टिफॅक्ट्स कालबाह्य होऊ शकतात.

<!--
- Downloads the actual file, not an HTML page, redirect warning, or expired artifact.
- Is public and does not require authentication.
- Allows cross-origin requests.
- Is the direct file URL. Some release pages and CI artifact pages are human pages, not direct downloads.
- Still exists. Temporary links and CI artifacts can expire.
-->

Git रिपॉझिटरीमधील सोर्स कोडसाठी, [`git:directory` संसाधनाला](/blueprints/steps/resources#gitdirectoryreference) प्राधान्य द्या. आधीच सार्वजनिकरित्या डाउनलोड करता येणाऱ्या बिल्ट ZIP आर्टिफॅक्ट्ससाठी `url` संसाधन वापरा.

<!--
For source code in a Git repository, prefer a
[`git:directory` resource](/blueprints/steps/resources#gitdirectoryreference).
Use a `url` resource for built ZIP artifacts that are already publicly
downloadable.
-->

## BlueprintStepExecutionError

`BlueprintStepExecutionError` चा अर्थ ब्लूप्रिंट चालू झाल्यानंतर एखादी विशिष्ट स्टेप अयशस्वी झाली. मेसेजमध्ये स्टेप क्रमांक असतो:

<!--
`BlueprintStepExecutionError` means a specific step failed after the Blueprint
started running. The message includes a step number:
-->

```text
BlueprintStepExecutionError: Error when executing the blueprint step #4
```

संबंधित स्टेप तपासण्यासाठी तो क्रमांक वापरा. आपला ब्लूप्रिंट `plugins`, `login`, `siteOptions` किंवा `constants` सारखे शॉर्टहँड्स वापरत असल्यास, ब्लूप्रिंट चालवण्यापूर्वी प्लेग्राउंड त्यांचे स्टेप्समध्ये विस्तारीकरण करते. क्रम महत्त्वाचा असेल तेव्हा स्पष्ट `steps` वापरा.

<!--
Use that number to inspect the matching step. If your Blueprint uses shorthands
such as `plugins`, `login`, `siteOptions`, or `constants`, Playground expands
them into steps before running the Blueprint. Use explicit `steps` when the
order matters.
-->

स्टेप क्रमांक म्हणजे स्टेप्सच्या संकलित सूचीतील स्थान, ज्यात प्लेग्राउंडने स्वतः जोडलेल्या स्टेप्सही असू शकतात. उदाहरणार्थ, घोषित केलेली एकमेव स्टेप `wp-cli` असल्यास, प्लेग्राउंड आधी WP-CLI इन्स्टॉल करणारी `writeFile` स्टेप समाविष्ट करते, त्यामुळे कमांडमधील अपयश स्टेप 2 म्हणून नोंदवले जाते. शॉर्टहँड्स नसलेल्या ब्लूप्रिंटमध्येही असे होऊ शकते.

<!--
The step number is the position in the compiled list of steps, which can include
steps that Playground adds itself. For example, if the only declared step is
`wp-cli`, Playground first inserts a `writeFile` step that installs WP-CLI, so a
failure in the command is reported as step 2. This can happen even in a
Blueprint without shorthands.
-->

`?plugin=...`, `?theme=...`, `?php=...`, `?wp=...` आणि `?networking=yes` यांसारखे URL क्वेरी पॅरामीटर्सही एक अप्रत्यक्ष ब्लूप्रिंट तयार करतात. त्या URL मधून येणाऱ्या एरर्सही ब्लूप्रिंट एक्झिक्युशन एरर्सच असतात आणि तयार झालेल्या स्टेप्सचा नोंदवलेल्या स्टेप क्रमांकावर परिणाम होतो.

<!--
URL query parameters such as `?plugin=...`, `?theme=...`, `?php=...`,
`?wp=...`, and `?networking=yes` also create an implicit Blueprint. Errors from
those URLs are still Blueprint execution errors, and the generated steps affect
the reported step number.
-->

## PHP.run() exit code 255 सह अयशस्वी झाले {#phprun-failed-with-exit-code-255}

<!--
## PHP.run() failed with exit code 255
-->

Exit code `255` चा अर्थ सहसा PHP ला फेटल एरर आली असा असतो. आउटपुटमधील पहिली `Fatal error`, `Uncaught` किंवा `TypeError` ओळ शोधा. तिच्या भोवतीचे मोठे HTML एरर पेज सहसा वर्डप्रेसची सामान्य क्रिटिकल एरर स्क्रीन असते.

<!--
Exit code `255` usually means PHP hit a fatal error. Look for the first
`Fatal error`, `Uncaught`, or `TypeError` line in the output. The large HTML
error page around it is usually WordPress's generic critical error screen.
-->

डीबगिंग करताना आउटपुट अधिक उपयुक्त करण्यासाठी, ब्लूप्रिंटच्या सुरुवातीजवळ वर्डप्रेस डीबग कॉन्स्टंट्स सक्षम करा:

<!--
To make the output more useful while debugging, enable WordPress debug constants
near the beginning of the Blueprint:
-->

```json
{
	"step": "defineWpConfigConsts",
	"consts": {
		"WP_DEBUG": true,
		"WP_DEBUG_LOG": true,
		"WP_DEBUG_DISPLAY": true,
		"WP_DISABLE_FATAL_ERROR_HANDLER": true
	}
}
```

त्यानंतर ब्लूप्रिंट पुन्हा चालवा आणि प्लेग्राउंडचे **Logs** पॅनल किंवा ब्राउझर कन्सोल तपासा.

<!--
Then rerun the Blueprint and check the Playground **Logs** panel or browser
console.
-->

## PHP.run() exit code 1 सह अयशस्वी झाले {#phprun-failed-with-exit-code-1}

<!--
## PHP.run() failed with exit code 1
-->

WP-CLI किंवा वर्डप्रेस ॲप्लिकेशन एरर परत देतात तेव्हा बऱ्याचदा exit code `1` दिसतो. आधी `Stderr` विभाग वाचा. त्यात सहसा असमर्थित आर्ग्युमेंट, गहाळ संसाधन किंवा कमांडशी संबंधित अपयशाचे नाव असते.

<!--
Exit code `1` often appears when WP-CLI or WordPress returns an application
error. Read the `Stderr` section first. It usually names the unsupported
argument, missing resource, or command-specific failure.
-->

काही WP-CLI कमांड्स प्लेग्राउंडमध्ये वेगळ्या प्रकारे वागतात, कारण वर्डप्रेस SQLite सह WebAssembly मध्ये चालते. कमांड्स छोट्या ठेवा आणि ब्लूप्रिंटमध्ये लांबलचक साखळी जोडण्यापूर्वी त्या एकेक करून तपासा.

<!--
Some WP-CLI commands behave differently in Playground because WordPress runs in
WebAssembly with SQLite. Keep commands small and test them individually before
adding a long chain to a Blueprint.
-->

## अपरिभाषित कॉन्स्टंट `ABSPATH` {#undefined-constant-abspath}

<!--
## Undefined constant `ABSPATH`
-->

हे सहसा आधी वर्डप्रेस लोड न करता वर्डप्रेस APIs कॉल करणाऱ्या `runPHP` स्टेपमध्ये घडते.

<!--
This usually happens in a `runPHP` step that calls WordPress APIs without first
loading WordPress.
-->

कोणतेही वर्डप्रेस फंक्शन, कॉन्स्टंट, ऑप्शन किंवा प्लगईन API वापरण्यापूर्वी `wp-load.php` जोडा:

<!--
Add `wp-load.php` before any WordPress function, constant, option, or plugin API:
-->

```json
{
	"step": "runPHP",
	"code": "<?php require '/wordpress/wp-load.php'; update_option('blogname', 'Demo site');"
}
```

## प्लगईन कार्यान्वित करता आले नाही {#plugin-could-not-be-activated}

<!--
## Plugin could not be activated
-->

प्लगईन कार्यान्वित करण्यातील एरर्स सहसा ब्लूप्रिंट रनरमधून नव्हे, तर प्लगईनमधूनच येतात. सामान्य कारणे:

<!--
Plugin activation errors usually come from the plugin itself, not from the
Blueprint runner. Common causes:
-->

- प्लगईनला PHP ची किंवा वर्डप्रेसची नवीन आवृत्ती लागते.
- कार्यान्वित करताना प्लगईनमध्ये फेटल एरर येते.
- प्लगईन इन्स्टॉल किंवा कार्यान्वित न केलेल्या दुसऱ्या प्लगईनवर अवलंबून आहे.
- कार्यान्वित करताना प्लगईन रिडायरेक्ट करते किंवा अनपेक्षित आउटपुट प्रिंट करते.
- प्लगईन ZIP, स्टेप कार्यान्वित करत असलेल्या पाथपेक्षा वेगळ्या फोल्डर किंवा मुख्य फाईल नावात एक्स्ट्रॅक्ट होते.

<!--
- The plugin requires a newer PHP version or WordPress version.
- The plugin has a fatal error on activation.
- The plugin depends on another plugin that is not installed or activated.
- The plugin performs a redirect or prints unexpected output during activation.
- The plugin ZIP extracts to a folder or main file name different from the path the step is activating.
-->

सध्याची PHP किंवा वर्डप्रेस आवृत्ती किमान आवश्यकता पूर्ण करत नाही असे एरर सांगत असल्यास, `preferredVersions` सेट करा:

<!--
If the error says the current PHP or WordPress version does not meet minimum
requirements, set `preferredVersions`:
-->

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	}
}
```

### वर्डप्रेस exit code 0 सह बाहेर पडले {#wordpress-exited-with-exit-code-0}

<!--
### WordPress exited with exit code 0
-->

वर्डप्रेस code `0` सह बाहेर पडले तरीही कार्यान्वित करणे अयशस्वी होऊ शकते. याचा अर्थ सहसा PHP प्रोसेस क्रॅश झाली असे नसून, वर्डप्रेसने कार्यान्वित करण्यातील एररचा प्रतिसाद परत दिला असा असतो. मेसेजमध्ये `Inspect the "debug" logs` असे असल्यास, प्लेग्राउंडचे **Logs** पॅनल, ब्राउझर कन्सोल किंवा CLI आउटपुट तपासा.

<!--
Activation can fail even when WordPress exits with code `0`. This usually means
WordPress returned an activation error response rather than a PHP process crash.
When the message says `Inspect the "debug" logs`, check the Playground **Logs**
panel, browser console, or CLI output.
-->

PHP चेतावण्या, कार्यान्वित करताना झालेले रिडायरेक्ट्स किंवा प्रिंट झालेले आउटपुट, गहाळ डिपेंडन्सी प्लगईन्स, किंवा प्लगईनच्या किमान PHP/वर्डप्रेस आवश्यकता शोधा.

<!--
Look for PHP warnings, redirects or output printed during activation, missing
dependency plugins, or plugin minimum PHP/WordPress requirements.
-->

### सध्याची PHP किंवा वर्डप्रेस आवृत्ती किमान आवश्यकता पूर्ण करत नाही {#current-php-or-wordpress-version-does-not-meet-minimum-requirements}

<!--
### Current PHP or WordPress version does not meet minimum requirements
-->

आवृत्ती न जुळण्याच्या एरर्समध्ये बऱ्याचदा असा मजकूर असतो:

<!--
Version mismatch errors often include text like:
-->

```text
Current PHP version (7.4.33) does not meet minimum requirements. The plugin requires PHP 8.0.
```

किंवा:

<!--
or:
-->

```text
Current WordPress version (6.9.4) does not meet minimum requirements. The plugin requires WordPress 7.0.
```

`preferredVersions` सुसंगत PHP आणि वर्डप्रेस आवृत्तीवर सेट करा, किंवा प्लेग्राउंडमध्ये उपलब्ध असलेल्या आवृत्त्यांना समर्थन देणारी प्लगईन/थिम रिलीझ वापरा.

<!--
Set `preferredVersions` to a compatible PHP and WordPress version, or use a
plugin/theme release that supports the versions available in Playground.
-->

एरर अशी असल्यास:

<!--
If the error is:
-->

```text
Failed to download WordPress 6.9.0 (HTTP 404)
```

तर विनंती केलेले वर्डप्रेस बिल्ड उपलब्ध नाही. `latest`, समर्थित रिलीझ झालेली आवृत्ती किंवा समर्थित beta/nightly मूल्य वापरा.

<!--
the requested WordPress build is not available. Use `latest`, a supported
released version, or a supported beta/nightly value.
-->

एरर `Plugin file does not exist` असे सांगत असल्यास, इन्स्टॉल झालेल्या फोल्डरचे नाव तपासा. असामान्य फोल्डर नावे असलेल्या ZIP URL साठी, `targetFolderName` सेट करा:

<!--
If the error says `Plugin file does not exist`, inspect the installed folder
name. For ZIP URLs with unusual folder names, set `targetFolderName`:
-->

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "url",
		"url": "https://example.com/my-plugin.zip"
	},
	"options": {
		"activate": true,
		"targetFolderName": "my-plugin"
	}
}
```

प्लगईनला डिपेंडन्सीज असल्यास, आधी त्या डिपेंडन्सीज स्पष्ट स्टेप्सद्वारे इन्स्टॉल आणि कार्यान्वित करा.

<!--
If the plugin has dependencies, install and activate those dependencies first
with explicit steps.
-->

## थिम कार्यान्वित करता आली नाही {#theme-could-not-be-activated}

<!--
## Theme could not be activated
-->

थिम कार्यान्वित करण्यातील अपयशाचा अर्थ सहसा थिम फोल्डरचे नाव चुकीचे आहे, थिम ZIP अनपेक्षित डिरेक्टरीत एक्स्ट्रॅक्ट झाले आहे, किंवा थिमच्या कोडमुळे वर्डप्रेस/PHP एरर आली आहे, असा असतो.

<!--
Theme activation failures usually mean the theme folder name is wrong, the
theme ZIP extracted to an unexpected directory, or the theme code caused a
WordPress/PHP error.
-->

थिम इन्स्टॉल करताना `options.activate` सह `installTheme` वापरा:

<!--
Use `installTheme` with `options.activate` when installing a theme:
-->

```json
{
	"step": "installTheme",
	"themeData": {
		"resource": "wordpress.org/themes",
		"slug": "twentytwentyfour"
	},
	"options": {
		"activate": true
	}
}
```

आपण स्वतंत्र `activateTheme` स्टेप वापरत असल्यास, पूर्ण URL किंवा ZIP फाईलनेम नव्हे, तर `wp-content/themes` मधील फोल्डरचे नाव द्या.

<!--
If you use a standalone `activateTheme` step, pass the folder name inside
`wp-content/themes`, not a full URL or ZIP filename.
-->

## फाईलमध्ये लिहिता आले नाही {#could-not-write-to-a-file}

<!--
## Could not write to a file
-->

अशा एरर्सचा अर्थ पॅरेंट डिरेक्टरी अस्तित्वात नाही:

<!--
Errors like this mean the parent directory does not exist:
-->

```text
Could not write to "/wordpress/wp-content/plugins/example/index.php":
There is no such file or directory OR the parent directory does not exist.
```

आधी `mkdir` ने डिरेक्टरी तयार करा, किंवा `literal:directory` संसाधनासह `writeFiles` वापरा.

<!--
Create the directory first with `mkdir`, or use `writeFiles` with a
`literal:directory` resource.
-->

```json
[
	{
		"step": "mkdir",
		"path": "/wordpress/wp-content/plugins/example"
	},
	{
		"step": "writeFile",
		"path": "/wordpress/wp-content/plugins/example/index.php",
		"data": "<?php /* Plugin Name: Example */"
	}
]
```

## फाईल अनझिप करता आली नाही {#could-not-unzip-file}

<!--
## Could not unzip file
-->

याचा अर्थ सहसा फाईल वैध ZIP आर्काइव्ह नाही. URL ने HTML पेज, एरर प्रतिसाद, लॉगिन पेज किंवा अपूर्ण फाईल परत दिली असू शकते.

<!--
This usually means the file is not a valid ZIP archive. The URL may have
returned an HTML page, an error response, a login page, or a truncated file.
-->

आउटपुटमध्ये `Could not unzip file. Error code: 19` असे असल्यास, डाउनलोड ZIP आर्काइव्ह आहे याची पडताळणी करा. फाईलचा आकार लहान असणे याचा अर्थ बऱ्याचदा सर्व्हरने आर्काइव्हऐवजी HTML एरर पेज परत दिले आहे.

<!--
If the output says `Could not unzip file. Error code: 19`, verify the download
is a ZIP archive. A small file size often means the server returned an HTML
error page instead of the archive.
-->

URL थेट उघडा आणि ब्राउझर ZIP डाउनलोड करतो याची खात्री करा. आपण GitHub किंवा CI आर्टिफॅक्ट वापरत असल्यास, थेट-डाउनलोड URL वापरा आणि रिलीझ किंवा आर्टिफॅक्ट सार्वजनिक असल्याची खात्री करा.

<!--
Open the URL directly and confirm the browser downloads a ZIP. If you are using
a GitHub or CI artifact, use a direct-download URL and make sure the release or
artifact is public.
-->

## WP-CLI कमांड्समधील अडचणी {#wp-cli-command-pitfalls}

<!--
## WP-CLI command pitfalls
-->

`wp-cli` स्टेप प्लेग्राउंडमध्ये WP-CLI चालवते. सेटअपच्या कामांसाठी ती उपयुक्त आहे, पण प्रत्येक कमांड किंवा शेल फीचर लोकल टर्मिनलसारखे वागत नाही.

<!--
The `wp-cli` step runs WP-CLI inside Playground. It is useful for setup tasks,
but not every command or shell feature behaves like a local terminal.
-->

सामान्य उपाय:

<!--
Common fixes:
-->

- स्टेपचे नाव `"wp-cli"` वापरा, `"wpcli"` किंवा `"cli"` नव्हे.
- कमांड्स केंद्रित ठेवा. एका गुंतागुंतीच्या शेल कमांडऐवजी अनेक `wp-cli` स्टेप्सना प्राधान्य द्या.
- शेअर केलेल्या ब्लूप्रिंट्समध्ये `$(...)` सारखी शेल सब्स्टिट्यूशन्स टाळा. वर्डप्रेस APIs लागणाऱ्या लॉजिकसाठी `runPHP` वापरा.
- आपण वापरत असलेल्या WP-CLI कमांडशी पॅरामीटर्सची नावे पडताळून पहा. उदाहरणार्थ, `wp post list`, `wp post delete` आणि प्लगईनने पुरवलेल्या कमांड्समध्ये कमांड-विशिष्ट पॅरामीटर्स वेगळे असू शकतात.
- प्लगईनने पुरवलेली WP-CLI कमांड प्लगईन स्टॅक ट्रेससह अयशस्वी झाल्यास, उपाय सहसा त्या प्लगईनमध्ये किंवा कमांडला दिलेल्या इनपुट डेटामध्ये करावा लागतो.
- कमांड `unknown --post_type parameter` किंवा `unknown --format parameter` सह अयशस्वी झाल्यास, ते फ्लॅग्स पाइपलाइनमधील दुसऱ्या कमांडचे आहेत का ते तपासा.
- प्लगईन कमांड `Unsupported argument type passed to WP_CLI::error_to_string(): 'NULL'` सह अयशस्वी झाल्यास, प्लगईन सक्रिय आहे, इम्पोर्ट केलेला डेटा अस्तित्वात आहे आणि कमांडचे इनपुट वैध संसाधनाकडे निर्देश करते याची खात्री करा.

<!--
- Use the step name `"wp-cli"`, not `"wpcli"` or `"cli"`.
- Keep commands focused. Prefer multiple `wp-cli` steps over one complex shell command.
- Avoid shell substitutions such as `$(...)` in shared Blueprints. Use `runPHP` for logic that needs WordPress APIs.
- Check parameter names against the WP-CLI command you are using. For example, command-specific parameters may differ between `wp post list`, `wp post delete`, and plugin-provided commands.
- If a plugin-provided WP-CLI command fails with a plugin stack trace, the fix usually belongs in that plugin or in the input data passed to the command.
- If a command fails with `unknown --post_type parameter` or `unknown --format parameter`, check whether the flags belong to a different command in the pipeline.
- If a plugin command fails with `Unsupported argument type passed to WP_CLI::error_to_string(): 'NULL'`, confirm the plugin is active, the imported data exists, and the command input points to a valid resource.
-->

## WP-CLI: माउंट केलेल्या साईट्सवर Error establishing a database connection {#wp-cli-error-establishing-a-database-connection-on-mounted-sites}

<!--
## WP-CLI: Error establishing a database connection on mounted sites
-->

माउंट केलेल्या प्लेग्राउंड साईटसोबत `wp-cli` वापरताना, उदाहरणार्थ `--mount-before-install` द्वारे, आपल्याला "Error establishing a database connection." दिसू शकते. याचे कारण, वर्डप्रेस प्लेग्राउंड डीफॉल्टनुसार SQLite डेटाबेस इंटिग्रेशन प्लगईन माउंट केलेल्या डिरेक्टरीतून नव्हे, तर त्याच्या अंतर्गत फाईल्समधून लोड करते.

<!--
When using `wp-cli` with a mounted Playground site, for example via
`--mount-before-install`, you might encounter an "Error establishing a database
connection." This happens because WordPress Playground loads the SQLite database
integration plugin from its internal files by default, not from the mounted
directory.
-->

माउंट केलेल्या डिरेक्टरीत आधीच `wp-content/db.php` असल्यास, प्लेग्राउंड त्याचे SQLite प्रीलोड वगळते आणि त्याऐवजी तो ड्रॉप-इन वापरते. बिघडलेला ड्रॉप-इन वर्डप्रेसला लोड होण्यापासून रोखतो, त्यामुळे खालील प्लगईन कार्यान्वित करण्याची स्टेप कधीच चालत नाही. ब्लूप्रिंट वापरून पाहण्यापूर्वी, आधीपासूनचा ड्रॉप-इन त्याच्या डेटाबेसशी कनेक्ट होऊ शकतो ते तपासा.

<!--
If the mounted directory already contains `wp-content/db.php`, Playground skips
its SQLite preload and uses that drop-in instead. A broken drop-in stops
WordPress from loading, so the plugin activation below never runs. Before you
try the Blueprint, check that the existing drop-in can connect to its database.
-->

माउंट केलेल्या वर्डप्रेस साईटमध्ये SQLite इंटिग्रेशन प्लगईन स्पष्टपणे जोडा:

<!--
Add the SQLite integration plugin to the mounted WordPress site explicitly:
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

त्यानंतर माउंट केलेल्या साईटसह ब्लूप्रिंट चालवा:

<!--
Then run the Blueprint with the mounted site:
-->

```bash
mkdir wordpress
npx @wp-playground/cli server --mount-before-install=wordpress:/wordpress --blueprint=./blueprint.json
```

## डीबगिंग साधने {#debugging-tools}

<!--
## Debugging tools
-->

### ब्लूप्रिंट्स एडिटर {#blueprints-editor}

<!--
### Blueprints editor
-->

ब्लूप्रिंट्स तयार करण्यासाठी, व्हॅलिडेट करण्यासाठी आणि त्यांचे पूर्वावलोकन करण्यासाठी ब्राउझरमधील [ब्लूप्रिंट्स एडिटर](https://playground.wordpress.net/builder/builder.html) वापरा.

<!--
Use the in-browser [Blueprints editor](https://playground.wordpress.net/builder/builder.html)
to build, validate, and preview Blueprints.
-->

<div class="callout callout-warning">

**सावधान**

<!--
**Caution**
-->

हा एडिटर अजून विकसित होत आहे आणि त्यात एम्बेड केलेले प्लेग्राउंड कधीकधी लोड होत नाही. यावर मात करण्यासाठी, पेज रिफ्रेश करा.

<!--
The editor is under development and the embedded Playground sometimes fails to
load. To get around it, refresh the page.
-->

</div>

### फाईलसिस्टम आणि डेटाबेसची तपासणी {#filesystem-and-database-inspection}

<!--
### Filesystem and database inspection
-->

[`writeFile`](/blueprints/steps) सारख्या काही ब्लूप्रिंट स्टेप्स अंतर्गत फाईलसिस्टम बदलतात. [`runSql`](/blueprints/steps) सारख्या इतर स्टेप्स डेटाबेस बदलतात.

<!--
Some Blueprint steps, such as [`writeFile`](/blueprints/steps),
alter the internal filesystem. Others, such as
[`runSql`](/blueprints/steps), alter the database.
-->

अंतिम स्थिती तपासण्यासाठी, डॉकमधील **Files**, **Database** आणि **Logs** वापरा.

<!--
To inspect the final state, use **Files**, **Database**, and **Logs** from the Dock.
-->

ब्लूप्रिंटने अपेक्षित फाईल्स तयार केल्या, हलवल्या किंवा संपादित केल्या याची खात्री करण्यासाठी **Files** वापरा.

<!--
Use **Files** to confirm the Blueprint created, moved, or edited the expected files.
-->

![निवडलेली वर्डप्रेस फाईल आणि तिचा मजकूर दाखवणारे Files पॅनल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)

<!--
![The Files pane showing a selected WordPress file and its contents](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/files.webp)
-->

SQL किंवा वर्डप्रेस स्टेप्सनी बदललेली टेबल्स आणि रेकॉर्ड्स तपासण्यासाठी **Database** वापरा.

<!--
Use **Database** to inspect tables and records changed by SQL or WordPress steps.
-->

![डेटाबेस तपासणी साधने दाखवणारे Database पॅनल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)

<!--
![The Database pane showing database inspection tools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/database.webp)
-->

आपण ब्राउझर कन्सोलमधून `window.playground` द्वारेही प्लेग्राउंड इन्स्टन्स तपासू शकता:

<!--
You can also inspect a Playground instance from the browser console through
`window.playground`:
-->

```js
await playground.isDir('/wordpress/wp-content/plugins');
await playground.listFiles('/wordpress/wp-content/plugins');
```

संपूर्ण [PlaygroundClient API](/api/client/interface/PlaygroundClient) पहा.

<!--
See the full [PlaygroundClient API](/api/client/interface/PlaygroundClient).
-->

### ब्राउझर कन्सोल आणि नेटवर्क रिक्वेस्ट्स {#browser-console-and-network-requests}

<!--
### Browser console and network requests
-->

JavaScript एरर्स, PHP डीबग लॉग्स आणि अयशस्वी नेटवर्क रिक्वेस्ट्स तपासण्यासाठी ब्राउझर डेव्हलपर टूल्स उघडा. Chrome, Firefox आणि Edge मध्ये, Windows/Linux वर `Ctrl + Shift + I` किंवा macOS वर `Cmd + Option + I` दाबा.

<!--
Open browser developer tools to check JavaScript errors, PHP debug logs, and
failed network requests. In Chrome, Firefox, and Edge, press
`Ctrl + Shift + I` on Windows/Linux or `Cmd + Option + I` on macOS.
-->

<div class="callout callout-warning">

**Safari**

<!--
**Safari**
-->

आपण Develop मेनू सक्षम केला नसल्यास, **Safari > Settings... > Advanced** वर जा आणि **Show features for web developers** तपासा.

<!--
If you have not enabled the Develop menu, go to **Safari > Settings... >
Advanced** and check **Show features for web developers**.
-->

</div>

### कस्टम एरर लॉगिंग {#custom-error-logging}

<!--
### Custom error logging
-->

आपण [`runPHP` स्टेपमध्ये](/blueprints/steps) `error_log()` वापरून स्वतःचे मेसेजेस लिहू शकता आणि नंतर प्लेग्राउंडचे **Logs** पॅनल किंवा ब्राउझर कन्सोल तपासू शकता.

<!--
You can write your own messages with `error_log()` in a
[`runPHP` step](/blueprints/steps), then check the Playground
**Logs** panel or the browser console.
-->

![PHP लॉग आउटपुट दाखवणारे PHP error log पॅनल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)

<!--
![The PHP error log pane showing PHP log output](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/logs.webp)
-->

<div class="callout callout-info">

**Export → Download as .zip** द्वारे आपण आपले प्लेग्राउंड ZIP म्हणून डाउनलोड करता, तेव्हा आर्काइव्हमध्ये `debug.log` देखील समाविष्ट असते.

<!--
When you download your Playground as a ZIP through **Export → Download as .zip**, the archive also includes `debug.log`.
-->

</div>

## मदत मागा {#ask-for-help}

<!--
## Ask for help
-->

आपल्याला मदत हवी असल्यास, [इश्यू उघडा](https://github.com/WordPress/wordpress-playground/issues) आणि त्यात पुढील गोष्टी समाविष्ट करा:

<!--
If you need help, [open an issue](https://github.com/WordPress/wordpress-playground/issues)
and include:
-->

- ब्लूप्रिंट JSON किंवा सार्वजनिक ब्लूप्रिंट URL.
- नेमका एरर मेसेज.
- दाखवला असल्यास, अयशस्वी स्टेपचा क्रमांक.
- ब्राउझर, ऑपरेटिंग सिस्टम आणि आपण वेबसाईट, JavaScript API किंवा CLI यापैकी काय वापरले.
- संबंधित कन्सोल, नेटवर्क किंवा CLI आउटपुट.

<!--
- The Blueprint JSON or the public Blueprint URL.
- The exact error message.
- The failing step number, if shown.
- Browser, operating system, and whether you used the website, JavaScript API, or CLI.
- Relevant console, network, or CLI output.
-->

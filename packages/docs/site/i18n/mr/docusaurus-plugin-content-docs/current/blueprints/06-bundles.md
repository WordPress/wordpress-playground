---
title: ब्लूप्रिंट बंडल्स
slug: /blueprints/bundles
description: ब्लूप्रिंट बंडल्सविषयी जाणून घ्या - blueprint.json फाईल आणि तिला आवश्यक असलेली सर्व संसाधने समाविष्ट असलेली स्वयंपूर्ण पॅकेजेस.
---

# ब्लूप्रिंट बंडल्स {#blueprint-bundles}

<!--
# Blueprint Bundles
-->

ब्लूप्रिंट बंडल्स ही स्वयंपूर्ण पॅकेजेस आहेत, ज्यात ब्लूप्रिंट डिक्लरेशन (`blueprint.json`) आणि ते कंपाईल करून चालवण्यासाठी आवश्यक असलेली सर्व अतिरिक्त संसाधने असतात. यामुळे संपूर्ण वर्डप्रेस प्लेग्राउंड सेटअप्स वितरित करणे आणि शेअर करणे सोपे होते.

<!--
Blueprint bundles are self-contained packages that include a Blueprint declaration (`blueprint.json`) along with all the additional resources required to compile and run it. This makes it easier to distribute and share complete WordPress Playground setups.
-->

## ब्लूप्रिंट बंडल्स म्हणजे काय? {#what-are-blueprint-bundles}

<!--
## What are Blueprint Bundles?
-->

ब्लूप्रिंट बंडल म्हणजे फाईल्सचा संग्रह, ज्यात पुढील गोष्टी असतात:

<!--
A Blueprint bundle is a collection of files that includes:
-->

1. ब्लूप्रिंट कॉन्फिगरेशन निश्चित करणारी `blueprint.json` फाईल
2. ब्लूप्रिंटमध्ये संदर्भ दिलेली इतर कोणतीही अतिरिक्त संसाधने (थिम्स, प्लगईन्स, कंटेंट फाईल्स इ.)

<!--
1. A `blueprint.json` file that defines the Blueprint configuration
2. Any additional resources referenced by the Blueprint (themes, plugins, content files, etc.)
-->

ब्लूप्रिंट बंडल्स विविध फॉरमॅट्समध्ये वितरित करता येतात:

<!--
Blueprint bundles can be distributed in various formats:
-->

- टॉप-लेव्हलवर `blueprint.json` फाईल आणि अतिरिक्त संसाधने असलेली ZIP फाईल
- Git रिपॉझिटरीमधील डिरेक्टरी, जिथे `blueprint.json` इतर संसाधनांसोबत असते
- आपल्या कॉम्प्युटरवरील लोकल डिरेक्टरी
- संबंधित फाईल्स इनलाइन केलेला इनलाइन JavaScript ऑब्जेक्ट

<!--
- A ZIP file with a top-level `blueprint.json` file and additional resources
- A directory inside a git repository where `blueprint.json` resides alongside other resources
- A local directory on your computer
- An inline JavaScript object with the relevant files inlined
-->

## ब्लूप्रिंट बंडल्स वापरणे {#using-blueprint-bundles}

<!--
## Using Blueprint Bundles
-->

### वेबसाईटवर {#on-the-website}

<!--
### On the Website
-->

वर्डप्रेस प्लेग्राउंड वेबसाईट डॉकमधील **New → From a URL** द्वारे किंवा `?blueprint-url=` क्वेरी पॅरामीटरद्वारे ब्लूप्रिंट बंडल्सना समर्थन देते. आपला ब्लूप्रिंट बंडल असलेल्या ZIP फाईलची URL आपण देऊ शकता:

<!--
The WordPress Playground website supports Blueprint bundles through **New → From a URL** in the Dock or through the `?blueprint-url=` query parameter. You can provide a URL to a ZIP file containing your Blueprint bundle:
-->

```
https://playground.wordpress.net/?blueprint-url=https://example.com/my-blueprint-bundle.zip
```

प्लेग्राउंड URL मध्ये `mcp-port` पॅरामीटर असल्यास, प्लेग्राउंड `blueprint-url` पॅरामीटर नाकारते. ह्या पद्धतीने बंडल लोड करण्यासाठी URL मधून `mcp-port` काढून टाका.

<!--
When the Playground URL includes the `mcp-port` parameter, Playground rejects the `blueprint-url` parameter. Remove `mcp-port` from the URL to load a bundle this way.
-->

ZIP फाईलच्या रूट लेव्हलवर `blueprint.json` फाईल आणि सोबत ब्लूप्रिंटमध्ये संदर्भ दिलेली इतर संसाधने असायला हवीत.

<!--
The ZIP file should contain a `blueprint.json` file at the root level, along with any additional resources referenced by the Blueprint.
-->

### CLI मध्ये {#in-the-cli}

<!--
### In the CLI
-->

प्लेग्राउंड CLI `--blueprint=` पर्यायाद्वारे ब्लूप्रिंट बंडल्सना समर्थन देते. आपण पुढीलपैकी काहीही देऊ शकता:

<!--
The Playground CLI supports Blueprint bundles through the `--blueprint=` option. You can provide:
-->

- ब्लूप्रिंट बंडल असलेल्या लोकल डिरेक्टरीचा पाथ
- ब्लूप्रिंट बंडल असलेल्या लोकल ZIP फाईलचा पाथ
- रिमोट ब्लूप्रिंट बंडलची URL (http:// किंवा https://)

<!--
- A path to a local directory containing a Blueprint bundle
- A path to a local ZIP file containing a Blueprint bundle
- A URL to a remote Blueprint bundle (http:// or https://)
-->

उदाहरणार्थ:

<!--
For example:
-->

```bash
# Using a local ZIP file
npx @wp-playground/cli --blueprint=./my-blueprint.zip server

# Using a remote URL
npx @wp-playground/cli --blueprint=https://example.com/my-blueprint.zip server

# Using a local directory
npx @wp-playground/cli server --blueprint=./my-blueprint-directory --blueprint-may-read-adjacent-files
```

सुरक्षेच्या कारणांमुळे CLI डीफॉल्टनुसार लोकल फाईल्सचा ॲक्सेस मर्यादित ठेवते. आपल्या ब्लूप्रिंटला त्याच पॅरेंट डिरेक्टरीतील फाईल्स ॲक्सेस करायच्या असल्यास, `--blueprint-may-read-adjacent-files` फ्लॅग वापरून आपल्याला स्पष्टपणे परवानगी द्यावी लागेल:

<!--
By default, the CLI restricts access to local files for security reasons. If your Blueprint needs to access files in the same parent directory, you need to explicitly grant permission using the `--blueprint-may-read-adjacent-files` flag:
-->

```bash
npx @wp-playground/cli server --blueprint=./my-blueprint.json --blueprint-may-read-adjacent-files
```

## ब्लूप्रिंट बंडल्स तयार करणे {#creating-blueprint-bundles}

<!--
## Creating Blueprint Bundles
-->

### मूलभूत रचना {#basic-structure}

<!--
### Basic Structure
-->

मूलभूत ब्लूप्रिंट बंडल साधारण असा दिसू शकतो:

<!--
A basic Blueprint bundle might look like this:
-->

```
my-blueprint-bundle/
├── blueprint.json
├── bundled-text-file.txt
├── theme.zip
├── plugin.zip
└── content/
    └── sample-content.wxr
```

### बंडल केलेल्या संसाधनांसह ब्लूप्रिंटचे उदाहरण {#example-blueprint-with-bundled-resources}

<!--
### Example Blueprint with Bundled Resources
-->

बंडल केलेल्या संसाधनांचा संदर्भ देणाऱ्या `blueprint.json` फाईलचे उदाहरण हे आहे:

<!--
Here's an example of a `blueprint.json` file that references bundled resources:
-->

```json
{
	"landingPage": "/my-file.txt",
	"steps": [
		{
			"step": "writeFile",
			"path": "/wordpress/my-file.txt",
			"data": {
				"resource": "bundled",
				"path": "/bundled-text-file.txt"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "bundled",
				"path": "/theme.zip"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "bundled",
				"path": "/plugin.zip"
			}
		},
		{
			"step": "importWxr",
			"file": {
				"resource": "bundled",
				"path": "/content/sample-content.wxr"
			}
		}
	]
}
```

ह्या उदाहरणात ब्लूप्रिंट बंडल केलेल्या अनेक संसाधनांचा संदर्भ देतो:

<!--
In this example, the Blueprint references several bundled resources:
-->

- `/bundled-text-file.txt` येथील टेक्स्ट फाईल
- `/theme.zip` येथील थिम ZIP फाईल
- `/plugin.zip` येथील प्लगईन ZIP फाईल
- `/content/sample-content.wxr` येथील WXR कंटेंट फाईल

<!--
- A text file at `/bundled-text-file.txt`
- A theme ZIP file at `/theme.zip`
- A plugin ZIP file at `/plugin.zip`
- A WXR content file at `/content/sample-content.wxr`
-->

### ZIP बंडल तयार करणे {#creating-a-zip-bundle}

<!--
### Creating a ZIP Bundle
-->

ZIP बंडल तयार करण्यासाठी, फक्त आपली `blueprint.json` आणि सर्व आवश्यक संसाधने असलेली डिरेक्टरी तयार करा आणि नंतर ती झिप करा:

<!--
To create a ZIP bundle, simply create a directory with your `blueprint.json` and all required resources, then zip it up:
-->

```bash
# Create a directory for your bundle
mkdir my-blueprint-bundle
cd my-blueprint-bundle

# Create your blueprint.json and add resources
# ...

# Zip it up
zip -r ../my-blueprint-bundle.zip .
```

## ZIP फाईलच्या रचनेतील लवचिकता {#zip-file-structure-flexibility}

<!--
## ZIP File Structure Flexibility
-->

प्लेग्राउंड ZIP फाईलमध्ये `blueprint.json` पुढील क्रमाने शोधते:

<!--
Playground looks for `blueprint.json` in a ZIP file in this order:
-->

1. **रूट लेव्हल** (स्टँडर्ड): `blueprint.json` थेट ZIP च्या रूटवर असल्यास, प्लेग्राउंड ती वापरते.
2. **एक डिरेक्टरी आत**: रूटवर `blueprint.json` नसल्यास, ZIP मध्ये `__MACOSX` वगळता नेमकी एकच टॉप-लेव्हल डिरेक्टरी असायला हवी आणि त्या डिरेक्टरीत `blueprint.json` असायला हवी.

<!--
1. **Root level** (standard): if `blueprint.json` sits directly at the ZIP root, Playground uses it.
2. **One directory deep**: if there is no `blueprint.json` at the root, the ZIP must contain exactly one top-level directory, not counting `__MACOSX`, and that directory must contain `blueprint.json`.
-->

याचा अर्थ macOS च्या राईट-क्लिक "Compress" फीचरने (जे मजकूर एका फोल्डरमध्ये गुंडाळते) तयार केलेल्या ZIP फाईल्स आपोआप काम करतात.

<!--
This means ZIP files created with macOS's right-click "Compress" feature (which wraps contents in a folder) work automatically.
-->

हा शोध URL मधून लोड केलेल्या ZIP फाईल्सना लागू होतो. CLI लोकल ZIP फाईल जशी आहे तशी वाचते, त्यामुळे लोकल ZIP फाईलच्या रूटवर `blueprint.json` असणे आवश्यक आहे.

<!--
This lookup applies to ZIP files loaded from a URL. The CLI reads a local ZIP file as it is, so a local ZIP file needs `blueprint.json` at its root.
-->

**उदाहरण: ZIP च्या ह्या दोन्ही रचना काम करतात:**

<!--
**Example: Both of these ZIP structures work:**
-->

```
# Structure A (root level)
my-bundle.zip/
├── blueprint.json
├── theme.zip
└── plugin.zip

# Structure B (one directory deep — macOS-style)
my-bundle.zip/
├── my-bundle/
│   ├── blueprint.json
│   ├── theme.zip
│   └── plugin.zip
└── __MACOSX/         ← ignored
```

रूटवर `blueprint.json` नसल्यास आणि ZIP मध्ये `__MACOSX` व्यतिरिक्त एकापेक्षा जास्त टॉप-लेव्हल डिरेक्टरीज असल्यास, त्यापैकी फक्त एकात `blueprint.json` असली तरी, प्लेग्राउंड एरर देते.

<!--
If there is no `blueprint.json` at the root and the ZIP contains more than one top-level directory other than `__MACOSX`, Playground returns an error, even if only one of them contains a `blueprint.json`.
-->

## ट्रबलशूटिंग {#troubleshooting}

<!--
## Troubleshooting
-->

ब्लूप्रिंट बंडल्ससोबत अडचणी आल्यास:

<!--
If you encounter issues with Blueprint bundles:
-->

1. आपली `blueprint.json` फाईल ZIP फाईलच्या रूट लेव्हलवर आहे, किंवा URL मधून लोड केलेल्या ZIP फाईलसाठी एकाच टॉप-लेव्हल डिरेक्टरीत आहे, याची खात्री करा
2. बंडल केलेल्या संसाधनांच्या संदर्भांमधील सर्व पाथ्स बरोबर आहेत ते तपासा
3. आपली ZIP फाईल योग्यरित्या फॉरमॅट केलेली आहे याची पडताळणी करा
4. CLI वापरताना, आपल्याला `--blueprint-may-read-adjacent-files` फ्लॅगची गरज आहे का ते तपासा
5. सर्व आवश्यक संसाधने बंडलमध्ये समाविष्ट आहेत याची खात्री करा

<!--
1. Ensure your `blueprint.json` file is at the root level of your ZIP file or, for a ZIP file loaded from a URL, inside a single top-level directory
2. Check that all paths in your bundled resource references are correct
3. Verify that your ZIP file is properly formatted
4. When using the CLI, check if you need the `--blueprint-may-read-adjacent-files` flag
5. Ensure all required resources are included in the bundle
-->

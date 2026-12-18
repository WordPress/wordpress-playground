---
title: Importing content into WordPress with Blueprints
slug: /guides/import-content-with-blueprints
description: Compare WXR, runPHP, and ZIP snapshots for importing content into a new WordPress Playground instance.
---

# Importing content into WordPress with Blueprints

A new WordPress Playground site starts with basic content. A Blueprint can help
fill that gap from a WordPress export file, generate content with WordPress APIs,
or restore a Playground ZIP snapshot.

This guide focuses on choosing a Blueprint content import method and presents a
small benchmark comparing three approaches. Importing data can be useful for
theme starter content, test fixtures, educational content, and other
demo-building strategies. For more options, see
[Providing content for your demo with Playground](/guides/providing-content-for-your-demo).

These approaches solve different problems:

| Method                                                                        | Best for                                                                             | What it moves                                                                                 |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [`importWxr`](#import-a-wordpress-xml-export-with-importwxr)                  | Portable content shared between WordPress sites without overwriting existing content | Posts, pages, custom post types, terms, authors, comments, and attachment references          |
| [`runPHP`](#generate-content-with-runphp)                                     | Small, deterministic fixtures and content that needs custom logic                    | Anything the PHP code creates through WordPress APIs                                          |
| [`importWordPressFiles`](#restore-a-playground-zip-with-importwordpressfiles) | Restoring a complete Playground demo                                                 | The database and any WordPress files present in the ZIP, such as plugins, themes, and uploads |

If you only need posts and terms, start with WXR. If the content is generated or
depends on setup logic, use `runPHP`. If the database, media, plugins, themes,
and settings must be restored together, use a ZIP snapshot.

## Import a WordPress XML export with `importWxr`

WordPress calls its XML export format WordPress eXtended RSS, or WXR. Create one
from **Tools > Export** in an existing WordPress site, then pass it to the
[`importWxr` step](/blueprints/steps).

This example expects `content.xml` next to `blueprint.json` in a
[Blueprint bundle](/blueprints/bundles):

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWxr",
			"file": {
				"resource": "bundled",
				"path": "/content.xml"
			},
			"fetchAttachments": false,
			"rewriteUrls": true,
			"importComments": false,
			"authorsMode": "default-author",
			"defaultAuthorUsername": "admin"
		}
	]
}
```

For a hosted file, replace the `bundled` resource with a
[`url` resource](/blueprints/steps/resources#urlreference). Set
`fetchAttachments` to `true` when the importer must download the media files
referenced by the WXR file. Network transfer can dominate the total setup time,
so the benchmark later in this guide disables attachment fetching.

`importWxr` can also map imported authors to local users, create users, and
apply explicit URL replacements. See the
[`importWxr` options](/blueprints/steps) before importing content from
another domain.

### Pros

- Uses WordPress's standard, portable content exchange format.
- Preserves post types, taxonomies, post meta, authors, comments, and content
  relationships represented in the export.
- Can fetch attachments and rewrite old content URLs for the new site.
- Keeps content separate from the destination's WordPress core, plugins,
  themes, and most site settings.
- Is easy to inspect, version, and edit manually in any text editor because the
  source is XML.

### Cons

- Does not clone the whole site. Plugins, themes, plugin tables, options, and
  files that are not represented in WXR need separate Blueprint steps.
- Attachment imports require network access and depend on the old media URLs
  remaining available.
- Large XML files use more parsing time and memory than restoring an existing
  SQLite database.
- Re-importing is additive, not a synchronization. The importer creates terms
  it cannot find and never removes existing content; it only skips a post when
  an existing one matches its title, author, and date.
- The Blueprint installs the WordPress Importer dependency automatically, which
  adds setup work before the WXR import starts.

## Generate content with `runPHP`

The [`runPHP` step](/blueprints/steps) can call WordPress APIs directly.
Always load `/wordpress/wp-load.php` before calling functions such as
`wp_insert_post()`.

The following example creates the 100 posts used by the benchmark:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire_once '/wordpress/wp-load.php';\n\nfor ( $index = 1; $index <= 100; $index++ ) {\n\t$result = wp_insert_post(\n\t\tarray(\n\t\t\t'post_title'   => 'Benchmark post ' . $index,\n\t\t\t'post_content' => '<!-- wp:paragraph --><p>Blueprint import benchmark content.</p><!-- /wp:paragraph -->',\n\t\t\t'post_status'  => 'publish',\n\t\t\t'post_type'    => 'post',\n\t\t),\n\t\ttrue\n\t);\n\tif ( is_wp_error( $result ) ) {\n\t\tthrow new RuntimeException( $result->get_error_message() );\n\t}\n}"
		}
	]
}
```

For larger programs, keep the code in a small plugin or split the setup across
focused steps instead of maintaining a very long JSON string. Use WordPress
APIs rather than writing directly to database tables so hooks, caches, and data
validation still run. Keep in mind that the code is not limited to content:
`runPHP` can do anything PHP can, including overwriting options or modifying
the database directly.

### Pros

- Provides complete control over the generated data and its relationships.
- Requires no content file and no network access.
- Can configure options, post meta, users, taxonomies, and plugin-specific data
  in the same operation.
- Works well for small test fixtures whose source of truth should remain code.
- Can be made idempotent by looking up existing records before creating them.

### Cons

- A Blueprint is trusted input. Only run PHP from a source you trust.
- The script must handle errors, reruns, dependencies, and partial failures.
- Code can become coupled to a plugin's APIs or database model.
- Creating many records one at a time still runs WordPress hooks and database
  writes for every record, so performance degrades as the dataset grows.
- Custom PHP is more verbose than exporting existing editorial content.

## Restore a Playground ZIP with `importWordPressFiles`

The [`importWordPressFiles` step](/blueprints/steps) is a
site restore, not a content-only import. It unpacks top-level WordPress files
from a ZIP and replaces the corresponding paths in the new instance. A ZIP
created with Playground's **Download as zip** option includes `wp-content`, its
SQLite database, uploads, and a manifest used to adjust Playground scope URLs.

Place the downloaded file next to `blueprint.json` and reference it as a bundled
resource:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWordPressFiles",
			"wordPressFilesZip": {
				"resource": "bundled",
				"path": "/site.zip"
			}
		}
	]
}
```

The ZIP may contain `wp-content` only, a complete WordPress directory, or a
WordPress directory nested inside a wrapper folder. Use `pathInZip` when the
archive contains several sites or when automatic root detection is not enough.

Keep the source and destination WordPress, PHP, theme, and plugin versions
compatible. The step upgrades the imported database and adjusts Playground
scope URLs, but it is not a general migration tool for arbitrary production
server configurations.

### Pros

- Restores the database, uploads, plugins, themes, and settings together.
- Preserves plugin-specific tables and options that WXR cannot represent.
- Avoids recreating every post through WordPress APIs, which can be efficient
  for a prepared, repeatable demo.
- Works offline when the snapshot is bundled with the Blueprint.
- Produces the closest copy of the source Playground instance.

### Cons

- Replaces any top-level paths present in the ZIP, so it can overwrite existing
  site state rather than merge content into it.
- Is larger, opaque, and harder to review or resolve in version-control merges.
- Couples the snapshot to its WordPress, PHP, theme, plugin, and database
  versions more tightly than WXR.
- Is unsuitable for importing selected posts into an existing site.
- Must only be restored from a trusted source; it can contain executable PHP
  and an entire database.

### Test results for the different methods

The following test results were measured on July 13, 2026, on an Apple M4 Pro with
24 GB of memory. It used Node.js 22.16, WordPress 7.0, PHP 8.3, 100 posts,
and five fresh-site rounds per method:

| Method                       |     Input size | Median | Minimum | Maximum | Relative to fastest |
| ---------------------------- | -------------: | -----: | ------: | ------: | ------------------: |
| XML / `importWxr`            |      106.0 KiB | 2.21 s |  2.16 s |  2.25 s |               6.90x |
| PHP / `runPHP`               | Generated code | 2.78 s |  2.76 s |  2.80 s |               8.68x |
| ZIP / `importWordPressFiles` |       50.5 KiB | 320 ms |  318 ms |  322 ms |               1.00x |

Treat these values as a reference from one machine, not a universal ranking.
The dataset shape matters: attachments favor a self-contained ZIP, complex
WordPress hooks can slow `runPHP`, and WXR's portability may be more important
than raw speed.

## Other content sources

Blueprints also support [`importThemeStarterContent`](/blueprints/steps)
for a theme's registered starter content and the
[`wp-cli` step](/blueprints/steps) for commands such as
`wp post generate`. They are useful when the theme or WP-CLI command is already
the canonical source of the demo data, but they are outside this content import
benchmark.



Marathi Translation

---
title: Blueprints वापरून WordPress मध्ये कंटेंट इम्पोर्ट करणे
slug: /guides/import-content-with-blueprints
description: नवीन WordPress Playground इन्स्टन्समध्ये कंटेंट इम्पोर्ट करण्यासाठी WXR, runPHP आणि ZIP स्नॅपशॉट्सची तुलना करा.
---

# Blueprints वापरून WordPress मध्ये कंटेंट इम्पोर्ट करणे

नवीन WordPress Playground साइट मूलभूत कंटेंटसह सुरू होते. ही कमतरता भरून काढण्यासाठी Blueprint मदत करू शकतो: WordPress export फाइलमधून कंटेंट आणणे, WordPress APIs वापरून कंटेंट तयार करणे किंवा Playground ZIP स्नॅपशॉट पुनर्संचयित (restore) करणे.

हे मार्गदर्शक Blueprint कंटेंट इम्पोर्ट पद्धत निवडण्यावर लक्ष केंद्रित करते आणि तीन पद्धतींची एक छोटी बेंचमार्क तुलना सादर करते. डेटा इम्पोर्ट करणे थीमचा स्टार्टर कंटेंट, टेस्ट फिक्स्चर्स, शैक्षणिक कंटेंट आणि इतर डेमो-बिल्डिंग धोरणांसाठी उपयुक्त ठरू शकते. अधिक पर्यायांसाठी [Playground सह तुमच्या डेमोसाठी कंटेंट पुरवणे {Providing content for your demo with Playground}](/guides/providing-content-for-your-demo) पहा.

या पद्धती वेगवेगळ्या समस्या सोडवतात:

| पद्धत                                                                         | कशासाठी सर्वोत्तम                                                                    | काय हलवते                                                                                              |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| [`importWxr`](#import-a-wordpress-xml-export-with-importwxr)                  | विद्यमान कंटेंट overwrite न करता WordPress साइट्समध्ये शेअर करता येणारा पोर्टेबल कंटेंट | पोस्ट्स, पेजेस, custom post types, terms, लेखक, कमेंट्स आणि attachment संदर्भ                            |
| [`runPHP`](#generate-content-with-runphp)                                     | लहान, निश्चित (deterministic) फिक्स्चर्स आणि custom लॉजिक लागणारा कंटेंट               | PHP कोड WordPress APIs द्वारे जे काही तयार करतो ते सर्व                                                |
| [`importWordPressFiles`](#restore-a-playground-zip-with-importwordpressfiles) | संपूर्ण Playground डेमो पुनर्संचयित करणे                                              | डेटाबेस आणि ZIP मध्ये असलेल्या कोणत्याही WordPress फाइल्स, जसे प्लगइन, थीम आणि अपलोड्स                  |

तुम्हाला फक्त पोस्ट्स आणि terms हवे असतील, तर WXR पासून सुरुवात करा. कंटेंट generate केलेला असेल किंवा सेटअप लॉजिकवर अवलंबून असेल, तर `runPHP` वापरा. डेटाबेस, मीडिया, प्लगइन, थीम आणि सेटिंग्ज एकत्र पुनर्संचयित करायची असतील, तर ZIP स्नॅपशॉट वापरा.

## `importWxr` सह WordPress XML export इम्पोर्ट करा {#import-a-wordpress-xml-export-with-importwxr}

WordPress त्याच्या XML export फॉरमॅटला WordPress eXtended RSS, म्हणजेच WXR म्हणते. विद्यमान WordPress साइटवर **Tools > Export** मधून तो तयार करा आणि नंतर [`importWxr` स्टेप {`importWxr` step}](/blueprints/steps) ला द्या.

या उदाहरणात `content.xml` ही फाइल [Blueprint बंडल {Blueprint bundle}](/blueprints/bundles) मध्ये `blueprint.json` च्या शेजारी असणे अपेक्षित आहे:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWxr",
			"file": {
				"resource": "bundled",
				"path": "/content.xml"
			},
			"fetchAttachments": false,
			"rewriteUrls": true,
			"importComments": false,
			"authorsMode": "default-author",
			"defaultAuthorUsername": "admin"
		}
	]
}
```

होस्ट केलेल्या फाइलसाठी `bundled` रिसोर्सच्या जागी [`url` रिसोर्स {`url` resource}](/blueprints/steps/resources#urlreference) वापरा. WXR फाइलमध्ये संदर्भित मीडिया फाइल्स इम्पोर्टरने डाउनलोड करणे आवश्यक असेल, तेव्हा `fetchAttachments` हे `true` करा. नेटवर्क ट्रान्सफरमुळे एकूण सेटअप वेळ बराच वाढू शकतो, म्हणून या मार्गदर्शकातील पुढील बेंचमार्कमध्ये attachment fetching बंद ठेवले आहे.

`importWxr` इम्पोर्ट केलेल्या लेखकांना स्थानिक युजर्सशी map करू शकते, युजर्स तयार करू शकते आणि स्पष्ट URL replacements लागू करू शकते. दुसऱ्या डोमेनवरून कंटेंट इम्पोर्ट करण्यापूर्वी [`importWxr` पर्याय {`importWxr` options}](/blueprints/steps) पहा.

### फायदे

- WordPress चा मानक, पोर्टेबल कंटेंट एक्सचेंज फॉरमॅट वापरते.
- Export मध्ये दर्शवलेले post types, taxonomies, post meta, लेखक, कमेंट्स आणि कंटेंटमधील परस्पर संबंध जतन करते.
- Attachments fetch करू शकते आणि जुने कंटेंट URL नव्या साइटसाठी बदलू (rewrite) शकते.
- कंटेंट हा destination च्या WordPress core, प्लगइन, थीम आणि बहुतेक साइट सेटिंग्जपासून वेगळा ठेवते.
- स्रोत XML असल्यामुळे कोणत्याही टेक्स्ट एडिटरमध्ये तपासणे, व्हर्जन करणे आणि हाताने संपादित करणे सोपे आहे.

### तोटे

- संपूर्ण साइट क्लोन करत नाही. प्लगइन, थीम, प्लगइन टेबल्स, options आणि WXR मध्ये न दर्शवलेल्या फाइल्ससाठी वेगळे Blueprint steps लागतात.
- Attachment इम्पोर्टसाठी नेटवर्क अ‍ॅक्सेस लागतो आणि जुने मीडिया URL उपलब्ध राहण्यावर ते अवलंबून असतात.
- मोठ्या XML फाइल्सना विद्यमान SQLite डेटाबेस पुनर्संचयित करण्यापेक्षा जास्त parsing वेळ आणि मेमरी लागते.
- पुन्हा इम्पोर्ट करणे हे भर घालणारे (additive) असते, सिंक्रोनायझेशन नाही. इम्पोर्टरला सापडत नसलेले terms तो तयार करतो आणि विद्यमान कंटेंट कधीही काढत नाही; विद्यमान पोस्टचे शीर्षक, लेखक आणि तारीख जुळत असेल तेव्हाच तो ती पोस्ट वगळतो.
- Blueprint WordPress Importer dependency आपोआप इंस्टॉल करतो, त्यामुळे WXR इम्पोर्ट सुरू होण्यापूर्वी अतिरिक्त सेटअप काम होते.

## `runPHP` सह कंटेंट generate करा {#generate-content-with-runphp}

[`runPHP` स्टेप {`runPHP` step}](/blueprints/steps) WordPress APIs थेट कॉल करू शकते. `wp_insert_post()` सारखी फंक्शन्स कॉल करण्यापूर्वी नेहमी `/wordpress/wp-load.php` लोड करा.

खालील उदाहरण बेंचमार्कमध्ये वापरलेल्या 100 पोस्ट्स तयार करते:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/wp-admin/edit.php",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire_once '/wordpress/wp-load.php';\n\nfor ( $index = 1; $index <= 100; $index++ ) {\n\t$result = wp_insert_post(\n\t\tarray(\n\t\t\t'post_title'   => 'Benchmark post ' . $index,\n\t\t\t'post_content' => '<!-- wp:paragraph --><p>Blueprint import benchmark content.</p><!-- /wp:paragraph -->',\n\t\t\t'post_status'  => 'publish',\n\t\t\t'post_type'    => 'post',\n\t\t),\n\t\ttrue\n\t);\n\tif ( is_wp_error( $result ) ) {\n\t\tthrow new RuntimeException( $result->get_error_message() );\n\t}\n}"
		}
	]
}
```

मोठ्या प्रोग्राम्ससाठी कोड एका छोट्या प्लगइनमध्ये ठेवा किंवा खूप लांब JSON string सांभाळण्याऐवजी सेटअप अनेक लहान, उद्देशपूर्ण steps मध्ये विभागा. Hooks, caches आणि डेटा validation चालत राहावेत म्हणून डेटाबेस टेबल्समध्ये थेट लिहिण्याऐवजी WordPress APIs वापरा. लक्षात ठेवा की हा कोड फक्त कंटेंटपुरता मर्यादित नाही: `runPHP` PHP जे काही करू शकते ते सर्व करू शकते, ज्यात options overwrite करणे किंवा डेटाबेस थेट बदलणे यांचाही समावेश आहे.

### फायदे

- Generate केलेल्या डेटावर आणि त्यातील संबंधांवर पूर्ण नियंत्रण देते.
- कंटेंट फाइल आणि नेटवर्क अ‍ॅक्सेस दोन्ही लागत नाहीत.
- Options, post meta, युजर्स, taxonomies आणि प्लगइन-विशिष्ट डेटा एकाच ऑपरेशनमध्ये कॉन्फिगर करू शकते.
- ज्या लहान टेस्ट फिक्स्चर्सचा source of truth कोडच राहायला हवा, त्यांच्यासाठी चांगले काम करते.
- रेकॉर्ड्स तयार करण्यापूर्वी विद्यमान रेकॉर्ड्स शोधून ते idempotent करता येते.

### तोटे

- Blueprint हा विश्वासार्ह (trusted) इनपुट मानला जातो. फक्त विश्वास असलेल्या स्रोतातील PHP चालवा.
- स्क्रिप्टला एरर, पुन्हा चालवणे (reruns), dependencies आणि अर्धवट अपयश हाताळावे लागतात.
- कोड प्लगइनच्या APIs किंवा डेटाबेस मॉडेलशी जोडला जाऊ शकतो.
- अनेक रेकॉर्ड्स एकेक करून तयार केल्यास प्रत्येक रेकॉर्डसाठी WordPress hooks आणि डेटाबेस writes चालतात, त्यामुळे डेटासेट वाढत जाईल तशी कामगिरी घसरते.
- विद्यमान संपादकीय कंटेंट export करण्यापेक्षा custom PHP अधिक शब्दबंबाळ असते.

## `importWordPressFiles` सह Playground ZIP पुनर्संचयित करा {#restore-a-playground-zip-with-importwordpressfiles}

[`importWordPressFiles` स्टेप {`importWordPressFiles` step}](/blueprints/steps) ही केवळ कंटेंट-इम्पोर्ट नसून संपूर्ण साइट पुनर्संचयित (restore) करणारी आहे. ती ZIP मधील टॉप-लेव्हल WordPress फाइल्स अनपॅक करते आणि नव्या इन्स्टन्समधील संबंधित पाथ्स बदलते (replace). Playground च्या **Download as zip** पर्यायाने तयार केलेल्या ZIP मध्ये `wp-content`, त्याचा SQLite डेटाबेस, अपलोड्स आणि Playground scope URLs जुळवण्यासाठी वापरला जाणारा manifest यांचा समावेश असतो.

डाउनलोड केलेली फाइल `blueprint.json` च्या शेजारी ठेवा आणि तिचा bundled रिसोर्स म्हणून संदर्भ द्या:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"landingPage": "/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"login": true,
	"steps": [
		{
			"step": "importWordPressFiles",
			"wordPressFilesZip": {
				"resource": "bundled",
				"path": "/site.zip"
			}
		}
	]
}
```

ZIP मध्ये फक्त `wp-content`, संपूर्ण WordPress डिरेक्टरी किंवा wrapper फोल्डरमध्ये असलेली WordPress डिरेक्टरी असू शकते. आर्काइव्हमध्ये अनेक साइट्स असतील किंवा रूट आपोआप ओळखणे पुरेसे नसेल, तेव्हा `pathInZip` वापरा.

स्रोत आणि destination चे WordPress, PHP, थीम आणि प्लगइन व्हर्जन्स सुसंगत ठेवा. ही स्टेप इम्पोर्ट केलेला डेटाबेस अपग्रेड करते आणि Playground scope URLs जुळवते, पण ती कोणत्याही प्रोडक्शन सर्व्हर कॉन्फिगरेशनसाठीचे सामान्य migration टूल नाही.

### फायदे

- डेटाबेस, अपलोड्स, प्लगइन, थीम आणि सेटिंग्ज एकत्र पुनर्संचयित करते.
- WXR ला दर्शवता न येणारे प्लगइन-विशिष्ट टेबल्स आणि options जतन करते.
- प्रत्येक पोस्ट WordPress APIs द्वारे पुन्हा तयार करण्याची गरज टाळते, जे तयार केलेल्या, पुनरावृत्त करता येणाऱ्या डेमोसाठी कार्यक्षम ठरू शकते.
- स्नॅपशॉट Blueprint सोबत bundle केलेला असेल तर ऑफलाइन चालते.
- स्रोत Playground इन्स्टन्सची सर्वात जवळची प्रत तयार करते.

### तोटे

- ZIP मध्ये असलेले टॉप-लेव्हल पाथ्स बदलते, त्यामुळे कंटेंट विलीन (merge) करण्याऐवजी विद्यमान साइट स्थिती overwrite होऊ शकते.
- आकाराने मोठी, अपारदर्शक (opaque) असते आणि तिचा आढावा घेणे किंवा version-control merges सोडवणे कठीण असते.
- WXR पेक्षा स्नॅपशॉट त्याच्या WordPress, PHP, थीम, प्लगइन आणि डेटाबेस व्हर्जन्सशी अधिक घट्ट जोडला जातो.
- विद्यमान साइटमध्ये निवडक पोस्ट्स इम्पोर्ट करण्यासाठी योग्य नाही.
- फक्त विश्वासार्ह स्रोतातूनच पुनर्संचयित करा; त्यात executable PHP आणि संपूर्ण डेटाबेस असू शकतो.

### वेगवेगळ्या पद्धतींचे चाचणी निकाल

खालील चाचणी निकाल 13 जुलै 2026 रोजी 24 GB मेमरी असलेल्या Apple M4 Pro वर मोजले होते. यात Node.js 22.16, WordPress 7.0, PHP 8.3, 100 पोस्ट्स आणि प्रत्येक पद्धतीसाठी नव्या साइटवर पाच फेऱ्या वापरल्या होत्या:

| पद्धत                        |    इनपुट आकार | मध्यगा (Median) | किमान | कमाल | सर्वात वेगवानाच्या तुलनेत |
| ---------------------------- | ------------: | --------------: | ----: | ---: | ------------------------: |
| XML / `importWxr`            |     106.0 KiB |          2.21 s |  2.16 s | 2.25 s |                     6.90x |
| PHP / `runPHP`               | Generate केलेला कोड |      2.78 s |  2.76 s | 2.80 s |                     8.68x |
| ZIP / `importWordPressFiles` |      50.5 KiB |          320 ms |  318 ms | 322 ms |                     1.00x |

हे आकडे एका मशीनवरील संदर्भ म्हणून समजा, सर्वत्र लागू होणारी क्रमवारी म्हणून नव्हे. डेटासेटचे स्वरूप महत्त्वाचे ठरते: attachments असल्यास स्वयंपूर्ण ZIP फायद्याचा ठरतो, गुंतागुंतीचे WordPress hooks `runPHP` ला धीमे करू शकतात, आणि WXR ची पोर्टेबिलिटी कच्च्या वेगापेक्षा जास्त महत्त्वाची असू शकते.

## कंटेंटचे इतर स्रोत

Blueprints थीमच्या नोंदणीकृत स्टार्टर कंटेंटसाठी [`importThemeStarterContent`](/blueprints/steps) आणि `wp post generate` सारख्या कमांड्ससाठी [`wp-cli` स्टेप {`wp-cli` step}](/blueprints/steps) यांनाही सपोर्ट करतात. थीम किंवा WP-CLI कमांड हाच डेमो डेटाचा मुख्य स्रोत असेल तेव्हा त्या उपयुक्त ठरतात, पण त्या या कंटेंट इम्पोर्ट बेंचमार्कच्या कक्षेबाहेर आहेत.

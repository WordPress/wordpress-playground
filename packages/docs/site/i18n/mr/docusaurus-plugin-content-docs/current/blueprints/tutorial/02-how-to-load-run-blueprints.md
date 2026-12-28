---
title: ब्लूप्रिंट्स कसे चालवायचे
slug: /blueprints/tutorial/how-to-load-run-blueprints
description: URL फ्रॅगमेंट किंवा blueprint-url पॅरामीटर वापरण्यासह, ब्लूप्रिंट्स लोड करून चालवण्याच्या विविध पद्धती जाणून घ्या.
---

# ब्लूप्रिंट्स लोड करून कसे चालवायचे {#how-to-load-and-run-blueprints}

<!--
# How to load and run Blueprints
-->

## प्लेग्राउंड डॉक {#playground-dock}

<!--
## Playground Dock
-->

वेबसाईटवरून ब्लूप्रिंट चालवण्याचा सर्वात सोपा मार्ग म्हणजे डॉक:

<!--
The easiest way to run a Blueprint from the website is through the Dock:
-->

- उदाहरण निवडण्यासाठी **New → Blueprint gallery** उघडा.
- सार्वजनिक ब्लूप्रिंट JSON किंवा ZIP बंडल URL चालवण्यासाठी **New → From a URL** उघडा.
- ब्राउझरमध्येच ब्लूप्रिंट लिहिण्यासाठी **New → Write a Blueprint** उघडा.
- सध्याच्या प्लेग्राउंडचा ब्लूप्रिंट पाहण्यासाठी किंवा संपादित करण्यासाठी **Blueprint** उघडा.

<!--
- Open **New → Blueprint gallery** to choose an example.
- Open **New → From a URL** to run a public Blueprint JSON or ZIP bundle URL.
- Open **New → Write a Blueprint** to write a Blueprint in the browser.
- Open **Blueprint** to inspect or edit the current Playground's Blueprint.
-->

UI मधील सर्व मार्गांच्या संपूर्ण सूचीसाठी [ब्लूप्रिंट्स वापरणे](/blueprints/using-blueprints) पहा.

<!--
See [Using Blueprints](/blueprints/using-blueprints) for the full list of UI paths.
-->

![ब्लूप्रिंट गॅलरी निवडलेले New Playground पॅनल](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)

<!--
![The New Playground pane with the Blueprint gallery selected](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/dock/dock-new-playground.webp)
-->

## URL फ्रॅगमेंट {#url-fragment}

<!--
## URL fragment
-->

लिंक्स आणि ऑटोमेशनसाठी, आपण वर्डप्रेस प्लेग्राउंड वेबसाईटच्या URL "फ्रॅगमेंट" मध्ये ब्लूप्रिंट पेस्ट करू शकता. फक्त `.net/` नंतर `#` जोडा.

<!--
For links and automation, you can paste a Blueprint into the URL "fragment" of a WordPress Playground website. Just add a `#` after the `.net/`.
-->

समजा, पुढील ब्लूप्रिंट वापरून आपल्याला वर्डप्रेस आणि PHP च्या विशिष्ट आवृत्त्यांसह प्लेग्राउंड तयार करायचे आहे:

<!--
Let's say you want to create a Playground with specific versions of WordPress and PHP using the following Blueprint:
-->

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.3",
		"wp": "5.9"
	}
}
```

तो चालवण्यासाठी, `https://playground.wordpress.net/#{"preferredVersions": {"php":"8.3", "wp":"5.9"}}` वर जा. आपण खालील बटणही वापरू शकता:

<!--
To run it, go to `https://playground.wordpress.net/#{"preferredVersions": {"php":"8.3", "wp":"5.9"}}`. You can also use the button below:
-->

[<kbd> &nbsp; ब्लूप्रिंट चालवा &nbsp; </kbd>](https://playground.wordpress.net/#{"preferredVersions":{"php":"8.3","wp":"5.9"}})

पुढच्या प्रकरणातील, [**आपला पहिला ब्लूप्रिंट तयार करा**](/blueprints/tutorial/build-your-first-blueprint), उदाहरण कोड चालवण्यासाठी ही पद्धत वापरा.

<!--
Use this method to run the example code in the next chapter, [**Build your first Blueprint**](/blueprints/tutorial/build-your-first-blueprint).
-->

### एन्कोड केलेले ब्लूप्रिंट फ्रॅगमेंट्स {#encoded-blueprint-fragments}

<!--
### Encoded Blueprint fragments
-->

JavaScript किंवा ऑटोमेशन साधनातून प्लेग्राउंड लिंक तयार करताना, ब्लूप्रिंट JSON `encodeURIComponent(JSON.stringify(blueprint))` ने एकदाच एन्कोड करा आणि ते `#` नंतर जोडा.

<!--
When you build a Playground link from JavaScript or an automation tool, encode the Blueprint JSON once with `encodeURIComponent(JSON.stringify(blueprint))` and append it after `#`.
-->

प्लेग्राउंड [Base64-एन्कोड केलेल्या ब्लूप्रिंट्सनाही](https://www.base64encode.org) समर्थन देते. एखादा प्लॅटफॉर्म JSON फ्रॅगमेंट्समध्ये बदल करत असल्यास किंवा आपल्याला संक्षिप्त, कॉपी करता येणारी लिंक हवी असल्यास ते उपयुक्त ठरतात. उदाहरणार्थ, वरील ब्लूप्रिंट Base64 फॉरमॅटमध्ये असा आहे: `eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19`.

<!--
Playground also supports [Base64-encoded Blueprints](https://www.base64encode.org), which are useful when a platform modifies JSON fragments or when you want a compact, copyable link. For example, that's the above Blueprint in Base64 format: `eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19`.
-->

तो चालवण्यासाठी, [https://playground.wordpress.net/#eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19](https://playground.wordpress.net/#eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19) वर जा

<!--
To run it, go to [https://playground.wordpress.net/#eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19](https://playground.wordpress.net/#eyJwcmVmZXJyZWRWZXJzaW9ucyI6IHsicGhwIjoiOC4zIiwgIndwIjoiNS45In19)
-->

### URL मधून ब्लूप्रिंट लोड करा {#load-blueprint-from-a-url}

<!--
### Load Blueprint from a URL
-->

आपला ब्लूप्रिंट हाताळायला फार मोठा झाल्यास, आपण तो URL मधील `?blueprint-url` क्वेरी पॅरामीटरद्वारे असा लोड करू शकता:

<!--
When your Blueprint gets too wieldy, you can load it via the `?blueprint-url` query parameter in the URL, like this:
-->

[https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/latest-gutenberg/blueprint.json)

लक्षात घ्या की ब्लूप्रिंट सार्वजनिकरित्या उपलब्ध असायला हवा आणि [योग्य `Access-Control-Allow-Origin` हेडरसह](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin) सर्व्ह केलेला असायला हवा:

<!--
Note that the Blueprint must be publicly accessible and served with [the correct `Access-Control-Allow-Origin` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Access-Control-Allow-Origin):
-->

```
Access-Control-Allow-Origin: *
```

प्लेग्राउंड URL मध्ये `mcp-port` पॅरामीटर असल्यास, URL फ्रॅगमेंट म्हणून किंवा `blueprint-url` पॅरामीटरद्वारे पाठवलेले ब्लूप्रिंट्स प्लेग्राउंड नाकारते. MCP सर्व्हर सक्रिय असताना प्रॉम्प्ट इंजेक्शन टाळण्यासाठी असे केले जाते. ह्या पद्धतीने ब्लूप्रिंट लोड करण्यासाठी URL मधून `mcp-port` काढून टाका.

<!--
When the Playground URL includes the `mcp-port` parameter, Playground rejects Blueprints passed as a URL fragment or through the `blueprint-url` parameter. This prevents prompt injection while the MCP server is active. Remove `mcp-port` from the URL to load a Blueprint this way.
-->

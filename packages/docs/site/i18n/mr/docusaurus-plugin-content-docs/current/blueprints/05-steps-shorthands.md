---
title: ब्लूप्रिंट स्टेप शॉर्टहँड्स
slug: /blueprints/steps/shorthands
description: अधिक संक्षिप्त कोडसाठी login, plugins आणि siteOptions यांसारख्या सामान्य ब्लूप्रिंट स्टेप्सच्या शॉर्टहँड सिंटॅक्सचे मार्गदर्शक.
---

# शॉर्टहँड्स {#shorthands}

<!--
# Shorthands
-->

आपण काही `steps` `shorthand` सिंटॅक्स वापरून निर्दिष्ट करू शकता. सध्या पुढील `steps` समर्थित आहेत:

<!--
You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported:
-->

### `login`

हे वापरा

<!--
Use
-->

```json
{
	"login": true
}
```

किंवा

<!--
Or
-->

```json
{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}
```

### `plugins`

(`installPlugin` स्टेपच्या जागी)

<!--
(replaces the `installPlugin` step)
-->

हे वापरा

<!--
Use
-->

```json
{
	"plugins": [
		"hello-dolly",
		"https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
	]
}
```

किंवा

<!--
Or
-->

```json
{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
			}
		}
	]
}
```

### `siteOptions`

हे वापरा

<!--
Use
-->

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

किंवा

<!--
Or
-->

```json
{
	"steps": [
		{
			"step": "setSiteOptions",
			"options": {
				"blogname": "My first Blueprint"
			}
		}
	]
}
```

### `defineWpConfigConsts`

(फक्त `constants`)

<!--
(`constants` only)
-->

हे वापरा

<!--
Use
-->

```json
{
	"constants": {
		"WP_DISABLE_FATAL_ERROR_HANDLER": true,
		"WP_DEBUG": true,
		"WP_DEBUG_DISPLAY": true
	}
}
```

किंवा

<!--
Or
-->

```json
{
	"steps": [
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DISABLE_FATAL_ERROR_HANDLER": true
			}
		},
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DEBUG": true
			}
		},
		{
			"step": "defineWpConfigConsts",
			"consts": {
				"WP_DEBUG_DISPLAY": true
			}
		}
	]
}
```

---

`shorthand` सिंटॅक्स आणि `step` सिंटॅक्स एकमेकांशी जुळतात. `shorthand` सिंटॅक्सने निर्दिष्ट केलेली प्रत्येक `step` कोणत्याही क्रमाने `steps` ॲरेच्या सुरुवातीला जोडली जाते.

<!--
The `shorthand` syntax and the `step` syntax correspond to each other. Every `step` specified with the `shorthand` syntax is added to the top of the `steps` array in arbitrary order.
-->

<div class="callout callout-info">

**कोणते निवडावे?**

<!--
**Which should you choose?**
-->

- **संक्षिप्तता** हा आपला मुख्य उद्देश असेल तेव्हा `shorthands` वापरा.
- **एक्झिक्युशनच्या क्रमावर** अधिक नियंत्रण हवे असेल तेव्हा स्पष्ट `steps` वापरा.

<!--
- Use `shorthands` when **brevity** is your main concern.
- Use explicit `steps` when you need more control over the **execution order**.
-->

</div>

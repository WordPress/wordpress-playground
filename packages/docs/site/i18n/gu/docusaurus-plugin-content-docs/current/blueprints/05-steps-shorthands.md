---
title: બ્લુપ્રિન્ટ સ્ટેપ શોર્ટહેન્ડ્સ
slug: /blueprints/steps/shorthands
description: login, plugins અને siteOptions જેવા સામાન્ય બ્લુપ્રિન્ટ સ્ટેપ્સ માટે શોર્ટહેન્ડ સિન્ટેક્સની માર્ગદર્શિકા, જેથી કોડ વધુ ટૂંકો બને.
---

<!-- # Shorthands -->

# શોર્ટહેન્ડ્સ

<!-- You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported: -->

તમે કેટલાક `steps` ને `shorthand` સિન્ટેક્સનો ઉપયોગ કરીને લખી શકો છો. હાલમાં નીચેના `steps` સમર્થિત છે:

<!-- ### `login` -->

### `login` {#login}

<!-- Use -->

આ લખો

```json
{
	"login": true
}
```

<!-- Or -->

અથવા આ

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

<!-- ### `plugins` -->

### `plugins` {#plugins}

<!-- (replaces the `installPlugin` step) -->

(`installPlugin` સ્ટેપની જગ્યા લે છે)

<!-- Use -->

આ લખો

```json
{
	"plugins": [
		"hello-dolly",
		"https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
	]
}
```

<!-- Or -->

અથવા આ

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

<!-- ### `siteOptions` -->

### `siteOptions` {#siteoptions}

<!-- Use -->

આ લખો

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

<!-- Or -->

અથવા આ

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

<!-- ### `defineWpConfigConsts` -->

### `defineWpConfigConsts` {#definewpconfigconsts}

<!-- (`constants` only) -->

(ફક્ત `constants`)

<!-- Use -->

આ લખો

```json
{
	"constants": {
		"WP_DISABLE_FATAL_ERROR_HANDLER": true,
		"WP_DEBUG": true,
		"WP_DEBUG_DISPLAY": true
	}
}
```

<!-- Or -->

અથવા આ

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

<!-- The `shorthand` syntax and the `step` syntax correspond to each other. Every `step` specified with the `shorthand` syntax is added to the top of the `steps` array in arbitrary order. -->

`shorthand` સિન્ટેક્સ અને `step` સિન્ટેક્સ એકબીજાને અનુરૂપ છે. `shorthand` સિન્ટેક્સથી લખેલું દરેક `step`, `steps` એરેની શરૂઆતમાં કોઈપણ ક્રમમાં ઉમેરાય છે.

<div class="callout callout-info">

<!--
**Which should you choose?**

- Use `shorthands` when **brevity** is your main concern.
- Use explicit `steps` when you need more control over the **execution order**.
-->

**તમારે કયું પસંદ કરવું જોઈએ?**

- જ્યારે **ટૂંકાણ** તમારી મુખ્ય જરૂરિયાત હોય, ત્યારે `shorthands` નો ઉપયોગ કરો.
- જ્યારે તમને **અમલના ક્રમ** પર વધુ નિયંત્રણ જોઈતું હોય, ત્યારે સ્પષ્ટ રીતે લખેલા `steps` નો ઉપયોગ કરો.

</div>

---
sidebar_position: 1
title: Blueprint Data Format
slug: /blueprints/data-format
description: Isang overview ng Blueprint data format. Matuto tungkol sa mga key properties tulad ng landingPage, preferredVersions, at steps.
---

# Blueprint data format

Ang isang Blueprint JSON file ay maaaring magkaroon ng maraming iba't ibang properties na gagamitin para i-define ang iyong Playground instance. Ang mga pinakamahalagang properties ay detalyado sa ibaba.

Narito ang isang halimbawa na gumagamit ng marami sa kanila:

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	},
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}} />

## JSON schema

Ang mga JSON file ay maaaring maging tedious na isulat at madaling magkamali. Para matulungan iyon, ang Playground ay nagbibigay ng [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file na maaari mong gamitin para makakuha ng auto-completion at validation sa iyong editor. I-set lang ang `$schema` property sa sumusunod:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

## Landing page

Ang `landingPage` property ay nagsasabi sa Playground kung aling URL ang dapat puntahan pagkatapos na ma-run ang Blueprint. Ito ay isang magandang tool, lalo na kapag gumagawa ng theme o plugin demos. Madalas, gusto mong simulan ang Playground sa Site Editor o magkaroon ng specific na post na bukas sa Post Editor. Siguraduhing gumamit ka ng relative path.

```json
{
	"landingPage": "/wp-admin/site-editor.php"
}
```

## Preferred versions

Kung itatakda mo ang `preferredVersions`, isama ang parehong `php` at `wp`.

- Para sa `php`, gumamit ng bersyon ng PHP gaya ng `8.3` nang walang patch number, o `latest` para sa pinakabagong suportadong bersyon. Sa browser, gamitin ang `next` para subukan ang development build ng PHP.
- Para sa `wp`, gumamit ng bersyon ng WordPress gaya ng `6.7`, `latest` para sa pinakabagong stable na bersyon, `beta` para sa pinakabagong beta o release candidate, o `trunk` (tinatawag ding `nightly`) para sa development build.
    - Kung walang beta o release candidate ang WordPress, hindi magsisimula ang CLI gamit ang `beta`. Gamitin ang `latest` o `trunk` sa halip.
    - Sa browser, itakda ang `wp` sa `false` sa isang inline na Blueprint v1 para patakbuhin ang PHP nang walang WordPress. Binabalewala ng browser ang setting na ito sa mga v1 bundle.
    - Para PHP lang ang patakbuhin, alisin ang mga step at property na nangangailangan ng WordPress, gaya ng `installPlugin` at `siteOptions`. Hindi magko-compile ang halimbawa sa itaas hangga’t hindi mo inaalis ang `login` na step.

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.7"
	}
}
```

## Mga Features

Maaari mong gamitin ang `features` property para i-on o i-off ang ilang features ng Playground instance. Maaari itong maglalaman ng sumusunod na properties:

- `networking`: Defaults sa `true`. Pinapagana o pinapatay ang networking support para sa Playground. Kung enabled, ang [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) at mga katulad na WordPress functions ay talagang gagamit ng `fetch()` para gumawa ng HTTP requests. Kung disabled, sila ay agad na magfa-fail. Kailangan mo ng property na ito na enabled kung gusto mong magkaroon ng kakayahan ang user na mag-install ng mga plugin o theme.
- Sa browser, itakda ang `intl` sa `true` para i-load ang internationalization extension ng PHP. Ang default ay `false`. Hindi magsisimula ang PHP `next` o ang mga legacy na bersyon ng PHP gaya ng `5.2` kapag naka-enable ang `intl`.
    - Bilang default, ine-enable ng CLI ang `intl` kahit nakatakda ito sa `false` sa Blueprint v1. Kung PHP `5.2` ang tinukoy sa Blueprint, idagdag din ang `--php 5.2` sa command. Kung wala ito, pipili ang CLI ng mga extension para sa default na bersyon nito ng PHP at hindi magsisimula ang PHP `5.2`.

```json
{
	"features": {
		"networking": false,
		"intl": true
	}
}
```

## Karagdagang mga libraries

Maaari mong i-preload ang mga extra libraries sa Playground instance. Ang sumusunod na libraries ay supported:

- `wp-cli`: Pinapagana ang WP-CLI support para sa Playground. Kung included, ang WP-CLI ay ma-i-install during boot. Kung hindi included, makakakuha ka ng error message kapag sinubukan mong patakbuhin ang WP-CLI commands gamit ang JS API. Ang WP-CLI ay ma-i-install by default kung ang blueprint ay naglalaman ng anumang `wp-cli` steps.

```json
{
	"extraLibraries": ["wp-cli"]
}
```

## Steps

Maaaring ang pinakamakapangyarihang property, ang `steps` ay nagpapahintulot sa iyo na i-configure ang Playground instance na may preinstalled themes, plugins, demo content, at marami pa. Ang sumusunod na halimbawa ay naglo-log sa user gamit ang dedicated username at password. Pagkatapos ay nag-i-install at nag-a-activate ng Gutenberg plugin. [Matuto pa tungkol sa mga steps](/blueprints/steps).

```json
{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "gutenberg"
			}
		}
	]
}
```

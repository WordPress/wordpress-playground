---
sidebar_position: 1
title: બ્લુપ્રિન્ટ ડેટા ફોર્મેટ
slug: /blueprints/data-format
description: બ્લુપ્રિન્ટ ડેટા ફોર્મેટનો પરિચય. landingPage, preferredVersions અને steps જેવી મુખ્ય પ્રોપર્ટીઝ વિશે જાણો.
---

<!-- # Blueprint data format -->

# બ્લુપ્રિન્ટ ડેટા ફોર્મેટ

<!-- A Blueprint JSON file can have many different properties that will be used to define your Playground instance. The most important properties are detailed below. -->

બ્લુપ્રિન્ટ JSON ફાઇલમાં ઘણી જુદી જુદી પ્રોપર્ટીઝ હોઈ શકે છે, જેનો ઉપયોગ તમારા પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સને વ્યાખ્યાયિત કરવા માટે થાય છે. સૌથી મહત્વની પ્રોપર્ટીઝની વિગતો નીચે આપેલી છે.

<!-- Here's an example that uses many of them: -->

તેમાંની ઘણી પ્રોપર્ટીઝનો ઉપયોગ કરતું એક ઉદાહરણ અહીં છે:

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

<!-- ## JSON schema -->

## JSON સ્કીમા {#json-schema}

<!-- JSON files can be tedious to write and easy to get wrong. To help with that, Playground provides a [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file that you can use to get auto-completion and validation in your editor. Just set the `$schema` property to the following: -->

JSON ફાઇલો લખવી કંટાળાજનક હોઈ શકે છે અને તેમાં ભૂલ થવી સહેલી છે. તેમાં મદદ કરવા માટે, પ્લેગ્રાઉન્ડ એક [JSON સ્કીમા](https://playground.wordpress.net/blueprint-schema.json) ફાઇલ આપે છે, જેનાથી તમને તમારા એડિટરમાં ઑટો-કમ્પ્લીશન અને વેલિડેશન મળે છે. ફક્ત `$schema` પ્રોપર્ટીને આ રીતે સેટ કરો:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

<!-- ## Landing page -->

## લેન્ડિંગ પેજ {#landing-page}

<!-- The `landingPage` property tells Playground which URL to navigate to after the Blueprint has been run. This is a great tool, especially when creating theme or plugin demos. Often, you will want to start Playground in the Site Editor or have a specific post open in the Post Editor. Make sure you use a relative path. -->

`landingPage` પ્રોપર્ટી પ્લેગ્રાઉન્ડને જણાવે છે કે બ્લુપ્રિન્ટ ચાલી ગયા પછી કઈ URL પર જવું. ખાસ કરીને થીમ અથવા પ્લગઇનના ડેમો બનાવતી વખતે આ ખૂબ ઉપયોગી છે. ઘણી વાર તમે પ્લેગ્રાઉન્ડને સાઇટ એડિટરમાં શરૂ કરવા અથવા પોસ્ટ એડિટરમાં કોઈ ચોક્કસ પોસ્ટ ખોલવા માંગશો. રિલેટિવ પાથનો જ ઉપયોગ કરવાનું ધ્યાન રાખો.

```json
{
	"landingPage": "/wp-admin/site-editor.php"
}
```

<!-- ## Preferred versions -->

## પસંદગીના વર્ઝન {#preferred-versions}

<!-- If you set `preferredVersions`, include both `php` and `wp`. -->

જો તમે `preferredVersions` સેટ કરો, તો `php` અને `wp` બંનેનો સમાવેશ કરો.

<!--
- Set `php` to a version string without a patch number, such as `7.4` or `8.3`. Use `latest` for the latest supported version or, in the browser, `next` to preview the PHP development build.
- Set `wp` to a WordPress version such as `6.7`, `latest` for the latest stable release, `beta` for the latest beta or release candidate, or `trunk` (also called `nightly`) for the development build.
    - If WordPress offers no beta or release candidate, the CLI can’t start with `beta`. Use `latest` or `trunk` instead.
    - In the browser, set `wp` to `false` in an inline Blueprint v1 to run PHP without WordPress. The browser ignores this setting in v1 bundles.
    - In PHP-only mode, remove steps and properties that require WordPress, such as `installPlugin` and `siteOptions`. The example above won’t compile until you remove the `login` step.
-->

- `php` ને પેચ નંબર વિનાના વર્ઝન પર સેટ કરો, જેમ કે `7.4` અથવા `8.3`. સપોર્ટેડ સૌથી નવા વર્ઝન માટે `latest` નો ઉપયોગ કરો અથવા, બ્રાઉઝરમાં, PHP ના ડેવલપમેન્ટ બિલ્ડને અજમાવવા માટે `next` નો ઉપયોગ કરો.
- `wp` ને `6.7` જેવા વર્ડપ્રેસ વર્ઝન પર, સૌથી નવી સ્થિર રિલીઝ માટે `latest` પર, સૌથી નવા બીટા અથવા રિલીઝ કેન્ડિડેટ માટે `beta` પર, અથવા ડેવલપમેન્ટ બિલ્ડ માટે `trunk` (જેને `nightly` પણ કહેવાય છે) પર સેટ કરો.
    - જો વર્ડપ્રેસનું કોઈ બીટા અથવા રિલીઝ કેન્ડિડેટ ઉપલબ્ધ ન હોય, તો CLI `beta` સાથે શરૂ થઈ શકતું નથી. તેના બદલે `latest` અથવા `trunk` નો ઉપયોગ કરો.
    - બ્રાઉઝરમાં, વર્ડપ્રેસ વિના PHP ચલાવવા માટે ઇનલાઇન બ્લુપ્રિન્ટ v1 માં `wp` ને `false` પર સેટ કરો. v1 બંડલ્સમાં બ્રાઉઝર આ સેટિંગને અવગણે છે.
    - ફક્ત PHP વાળા મોડમાં, `installPlugin` અને `siteOptions` જેવા સ્ટેપ્સ અને પ્રોપર્ટીઝ દૂર કરો, જેને વર્ડપ્રેસની જરૂર હોય છે. જ્યાં સુધી તમે `login` સ્ટેપ દૂર નહીં કરો, ત્યાં સુધી ઉપરનું ઉદાહરણ કમ્પાઇલ થશે નહીં.

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.7"
	}
}
```

<!-- ## Features -->

## સુવિધાઓ {#features}

<!-- You can use the `features` property to turn on or off certain features of the Playground instance. It can contain the following properties: -->

તમે `features` પ્રોપર્ટીનો ઉપયોગ કરીને પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સની કેટલીક સુવિધાઓ ચાલુ અથવા બંધ કરી શકો છો. તેમાં નીચેની પ્રોપર્ટીઝ હોઈ શકે છે:

<!--
- `networking`: Defaults to `true`. Enables or disables the networking support for Playground. If enabled, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) and similar WordPress functions will actually use `fetch()` to make HTTP requests. If disabled, they will immediately fail instead. You will need this property enabled if you want the user to be able to install plugins or themes.
- In the browser, set `intl` to `true` to load PHP’s internationalization extension. It defaults to `false`. PHP `next` and legacy PHP versions such as `5.2` can’t start with `intl` enabled.
    - The CLI enables `intl` by default, even if a v1 Blueprint sets it to `false`. If the Blueprint specifies PHP `5.2`, also pass `--php 5.2`. Otherwise, the CLI selects extensions for its default PHP version and PHP `5.2` fails to start.
-->

- `networking`: મૂળભૂત રીતે `true` હોય છે. પ્લેગ્રાઉન્ડ માટે નેટવર્કિંગ સપોર્ટ ચાલુ અથવા બંધ કરે છે. જો તે ચાલુ હોય, તો [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) અને તેના જેવા વર્ડપ્રેસ ફંક્શન્સ HTTP રિક્વેસ્ટ કરવા માટે ખરેખર `fetch()` નો ઉપયોગ કરશે. જો તે બંધ હોય, તો તે તરત જ નિષ્ફળ જશે. જો તમે ઇચ્છતા હો કે વપરાશકર્તા પ્લગઇન્સ અથવા થીમ્સ ઇન્સ્ટોલ કરી શકે, તો આ પ્રોપર્ટી ચાલુ હોવી જરૂરી છે.
- બ્રાઉઝરમાં, PHP નું ઇન્ટરનેશનલાઇઝેશન એક્સટેન્શન લોડ કરવા માટે `intl` ને `true` પર સેટ કરો. તે મૂળભૂત રીતે `false` હોય છે. `intl` ચાલુ હોય ત્યારે PHP `next` અને `5.2` જેવા જૂના PHP વર્ઝન શરૂ થઈ શકતા નથી.
    - CLI મૂળભૂત રીતે `intl` ચાલુ રાખે છે, ભલે v1 બ્લુપ્રિન્ટમાં તેને `false` પર સેટ કર્યું હોય. જો બ્લુપ્રિન્ટમાં PHP `5.2` જણાવેલું હોય, તો `--php 5.2` પણ આપો. નહીંતર, CLI તેના મૂળભૂત PHP વર્ઝન માટેના એક્સટેન્શન પસંદ કરે છે અને PHP `5.2` શરૂ થવામાં નિષ્ફળ જાય છે.

```json
{
	"features": {
		"networking": false,
		"intl": true
	}
}
```

<!-- ## Extra libraries -->

## વધારાની લાઇબ્રેરીઓ {#extra-libraries}

<!-- You can preload extra libraries into the Playground instance. The following libraries are supported: -->

તમે પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સમાં વધારાની લાઇબ્રેરીઓ પહેલેથી લોડ કરી શકો છો. નીચેની લાઇબ્રેરીઓ સપોર્ટેડ છે:

<!-- - `wp-cli`: Enables WP-CLI support for Playground. If included, WP-CLI will be installed during boot. If not included, you will get an error message when trying to run WP-CLI commands using the JS API. WP-CLI will be installed by default if the blueprint contains any `wp-cli` steps. -->

- `wp-cli`: પ્લેગ્રાઉન્ડ માટે WP-CLI સપોર્ટ ચાલુ કરે છે. જો તેનો સમાવેશ કરેલો હોય, તો બૂટ દરમિયાન WP-CLI ઇન્સ્ટોલ થશે. જો તેનો સમાવેશ ન કર્યો હોય, તો JS API વડે WP-CLI કમાન્ડ ચલાવવાનો પ્રયાસ કરતી વખતે તમને એરર મેસેજ મળશે. જો બ્લુપ્રિન્ટમાં કોઈ `wp-cli` સ્ટેપ હોય, તો WP-CLI મૂળભૂત રીતે ઇન્સ્ટોલ થશે.

```json
{
	"extraLibraries": ["wp-cli"]
}
```

<!-- ## Steps -->

## સ્ટેપ્સ {#steps}

<!-- Arguably the most powerful property, `steps` allows you to configure the Playground instance with preinstalled themes, plugins, demo content, and more. The following example logs the user in with a dedicated username and password. It then installs and activates the Gutenberg plugin. [Learn more about steps](/blueprints/steps). -->

કદાચ સૌથી શક્તિશાળી પ્રોપર્ટી `steps` છે. તેની મદદથી તમે પહેલેથી ઇન્સ્ટોલ કરેલી થીમ્સ, પ્લગઇન્સ, ડેમો સામગ્રી અને બીજા ઘણા સાથે પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સને ગોઠવી શકો છો. નીચેનું ઉદાહરણ ચોક્કસ વપરાશકર્તાનામ અને પાસવર્ડ વડે વપરાશકર્તાને લોગ ઇન કરે છે. ત્યાર બાદ તે ગુટેનબર્ગ પ્લગઇન ઇન્સ્ટોલ કરીને સક્રિય કરે છે. [સ્ટેપ્સ વિશે વધુ જાણો](/blueprints/steps).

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

<!-- ## Common property placement mistakes -->

## પ્રોપર્ટી ખોટી જગ્યાએ મૂકવાની સામાન્ય ભૂલો {#common-property-placement-mistakes}

<!--
Blueprint validation errors often come from putting a valid property in the
wrong object.
-->

બ્લુપ્રિન્ટ વેલિડેશન એરર ઘણી વાર માન્ય પ્રોપર્ટીને ખોટા ઑબ્જેક્ટમાં મૂકવાથી આવે છે.

<!-- ### Activate a plugin or theme -->

### પ્લગઇન અથવા થીમ સક્રિય કરો {#activate-a-plugin-or-theme}

<!--
`activate` belongs inside `options`, not inside `pluginData`, `themeData`, or
directly on the step.
-->

`activate` ની જગ્યા `options` ની અંદર છે, `pluginData` કે `themeData` ની અંદર અથવા સીધા સ્ટેપ પર નહીં.

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "gutenberg"
	},
	"options": {
		"activate": true
	}
}
```

<!-- ### Install plugins with the shorthand -->

### શોર્ટહેન્ડ વડે પ્લગઇન્સ ઇન્સ્ટોલ કરો {#install-plugins-with-the-shorthand}

<!--
The `plugins` shorthand is a top-level Blueprint property. Do not put it inside
`preferredVersions`.
-->

`plugins` શોર્ટહેન્ડ એ બ્લુપ્રિન્ટની ટોચના સ્તરની પ્રોપર્ટી છે. તેને `preferredVersions` ની અંદર ન મૂકો.

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["gutenberg"]
}
```

<!-- ### Use one plugin install shape -->

### પ્લગઇન ઇન્સ્ટોલ કરવા માટે એક જ સ્વરૂપનો ઉપયોગ કરો {#use-one-plugin-install-shape}

<!--
For an `installPlugin` step, use `pluginData`. Do not mix `pluginData` with
older examples or custom objects such as `pluginZipFile`.
-->

`installPlugin` સ્ટેપ માટે `pluginData` નો ઉપયોગ કરો. `pluginData` ને જૂના ઉદાહરણો અથવા `pluginZipFile` જેવા કસ્ટમ ઑબ્જેક્ટ્સ સાથે ભેળવશો નહીં.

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

<!--
The `wordpress.org/plugins` resource needs a separate `slug`. Do not write the
slug into the `resource` value, such as `"wordpress.org/plugins/woocommerce"`.
-->

`wordpress.org/plugins` સંસાધનને અલગ `slug` ની જરૂર હોય છે. સ્લગને `resource` ની વેલ્યૂમાં જ ન લખો, જેમ કે `"wordpress.org/plugins/woocommerce"`.

<!-- ### Keep `preferredVersions` limited to versions -->

### `preferredVersions` ને વર્ઝન પૂરતું મર્યાદિત રાખો {#keep-preferredversions-limited-to-versions}

<!--
`preferredVersions` only accepts `php` and `wp`. Use `features` for networking,
`plugins` or `installPlugin` for plugins, and `steps` for ordered setup tasks.
-->

`preferredVersions` ફક્ત `php` અને `wp` સ્વીકારે છે. નેટવર્કિંગ માટે `features`, પ્લગઇન્સ માટે `plugins` અથવા `installPlugin`, અને ક્રમમાં ચલાવવાના સેટઅપ કાર્યો માટે `steps` નો ઉપયોગ કરો.

<!-- ### Use explicit steps when order matters -->

### ક્રમ મહત્વનો હોય ત્યારે સ્પષ્ટ સ્ટેપ્સનો ઉપયોગ કરો {#use-explicit-steps-when-order-matters}

<!--
Shorthands such as `plugins`, `login`, `siteOptions`, and `constants` are
expanded before the `steps` array. If one action must happen before another,
write both actions as explicit steps in the order you need.
-->

`plugins`, `login`, `siteOptions` અને `constants` જેવા શોર્ટહેન્ડ્સ `steps` એરે પહેલાં વિસ્તૃત થાય છે. જો એક ક્રિયા બીજી ક્રિયા પહેલાં થવી જરૂરી હોય, તો બંને ક્રિયાઓને તમને જોઈતા ક્રમમાં સ્પષ્ટ સ્ટેપ્સ તરીકે લખો.

<!-- ## Installing WordPress in another language -->

## બીજી ભાષામાં વર્ડપ્રેસ ઇન્સ્ટોલ કરવું {#installing-wordpress-in-another-language}

<!--
In Blueprint v1, put `setSiteLanguage` before every other executable step to create a new
site with translated starter content:
-->

અનુવાદિત શરૂઆતની સામગ્રી સાથે નવી સાઇટ બનાવવા માટે, બ્લુપ્રિન્ટ v1 માં `setSiteLanguage` ને બીજા દરેક ચલાવી શકાય તેવા સ્ટેપ પહેલાં મૂકો:

```json
{
	"steps": [{ "step": "setSiteLanguage", "language": "de_DE" }]
}
```

<!--
Playground reads this initial step before booting WordPress and preloads core translations
for installation. The new site uses the translated WordPress default title, “My Site,”
and WordPress creates its sample post, page, comment, and category in that language.
The step still runs afterward to download translations for installed plugins and themes.
With PHP `5.2`, Playground skips this preload, so WordPress installs in US English with the title “My WordPress Website.”
A short code such as `es` selects an available WordPress locale. If the requested core translation is unavailable, the Blueprint continues. A new site starts in US English and an existing site keeps its current language.
Comments and disabled steps before `setSiteLanguage` are ignored.
-->

પ્લેગ્રાઉન્ડ વર્ડપ્રેસ બૂટ કરતાં પહેલાં આ શરૂઆતનું સ્ટેપ વાંચે છે અને ઇન્સ્ટોલેશન માટે કોર અનુવાદો પહેલેથી લોડ કરે છે. નવી સાઇટ વર્ડપ્રેસના અનુવાદિત મૂળભૂત શીર્ષક “My Site” નો ઉપયોગ કરે છે, અને વર્ડપ્રેસ તેની નમૂના પોસ્ટ, પેજ, કોમેન્ટ અને કેટેગરી તે ભાષામાં બનાવે છે. ઇન્સ્ટોલ કરેલા પ્લગઇન્સ અને થીમ્સના અનુવાદો ડાઉનલોડ કરવા માટે આ સ્ટેપ ત્યાર પછી પણ ચાલે છે. PHP `5.2` સાથે પ્લેગ્રાઉન્ડ આ પ્રી-લોડ છોડી દે છે, તેથી વર્ડપ્રેસ “My WordPress Website” શીર્ષક સાથે યુએસ અંગ્રેજીમાં ઇન્સ્ટોલ થાય છે. `es` જેવો ટૂંકો કોડ ઉપલબ્ધ વર્ડપ્રેસ લોકેલ પસંદ કરે છે. જો માંગેલો કોર અનુવાદ ઉપલબ્ધ ન હોય, તો પણ બ્લુપ્રિન્ટ ચાલુ રહે છે. નવી સાઇટ યુએસ અંગ્રેજીમાં શરૂ થાય છે અને હાલની સાઇટ તેની વર્તમાન ભાષા જાળવી રાખે છે. `setSiteLanguage` પહેલાંની કોમેન્ટ્સ અને નિષ્ક્રિય કરેલા સ્ટેપ્સને અવગણવામાં આવે છે.

<!--
A language step after another executable step changes the site language at its normal
position without translating existing content. Existing sites and custom site archives
keep their stored titles and content regardless of the step's position.
-->

બીજા ચલાવી શકાય તેવા સ્ટેપ પછી આવતું ભાષાનું સ્ટેપ તેના સામાન્ય ક્રમમાં સાઇટની ભાષા બદલે છે, પણ હાલની સામગ્રીનો અનુવાદ કરતું નથી. સ્ટેપ ગમે તે સ્થાને હોય, હાલની સાઇટ્સ અને કસ્ટમ સાઇટ આર્કાઇવ્સ તેમના સાચવેલા શીર્ષકો અને સામગ્રી જાળવી રાખે છે.

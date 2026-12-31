---
sidebar_position: 8
title: ઉદાહરણો
slug: /blueprints/examples
description: થીમ્સ ઇન્સ્ટોલ કરવી, PHP ચલાવવું અને સુવિધાઓ ચાલુ કરવી જેવા વિવિધ કાર્યો માટે બ્લુપ્રિન્ટના ઉપયોગી ઉદાહરણોની ગેલેરી.
---

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<!-- # Blueprints Examples -->

# બ્લુપ્રિન્ટ્સના ઉદાહરણો

<div class="callout callout-tip">

<!-- Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups. -->

વર્ડપ્રેસ પ્લેગ્રાઉન્ડ વડે વિવિધ સેટઅપ સાથે વર્ડપ્રેસ સાઇટ શરૂ કરવાના વાસ્તવિક કોડ ઉદાહરણો જોવા માટે [બ્લુપ્રિન્ટ્સ ગેલેરી](https://wordpress.github.io/blueprints/) જુઓ.

</div>

<!-- Let's see some cool things you can do with Blueprints. -->

ચાલો જોઈએ કે બ્લુપ્રિન્ટ્સ વડે તમે કઈ કઈ મજેદાર વસ્તુઓ કરી શકો છો.

<!-- ## Install a Theme and a Plugin -->

## થીમ અને પ્લગઇન ઇન્સ્ટોલ કરો {#install-a-theme-and-a-plugin}

<BlueprintExample blueprint={{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "coblocks"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "pendant"
			}
		}
	]
}} />

<!-- ## The `meta` object -->

## `meta` ઑબ્જેક્ટ {#the-meta-object}

<!-- The optional `meta` object provides descriptive information about your Blueprint. While it doesn't affect how the Blueprint executes, this information is crucial for display purposes in galleries, Blueprint selectors, and integrated tools like [WordPress Studio](https://wordpress.studio/) and [Blueprints Gallery](https://wordpress.github.io/blueprints/). -->

વૈકલ્પિક `meta` ઑબ્જેક્ટ તમારી બ્લુપ્રિન્ટ વિશે વર્ણનાત્મક માહિતી આપે છે. તે બ્લુપ્રિન્ટ કેવી રીતે ચાલે છે તેના પર અસર કરતું નથી, પરંતુ ગેલેરીઓ, બ્લુપ્રિન્ટ સિલેક્ટર્સ, અને [વર્ડપ્રેસ સ્ટુડિયો](https://wordpress.studio/) તથા [બ્લુપ્રિન્ટ્સ ગેલેરી](https://wordpress.github.io/blueprints/) જેવા સંકલિત ટૂલ્સમાં બતાવવા માટે આ માહિતી ખૂબ જ મહત્વની છે.

<!-- ### Properties -->

### પ્રોપર્ટીઝ {#properties}

<!--
| Field             | Type            | Description                                      |
| :---------------- | :-------------- | :----------------------------------------------- |
| **`title`**       | `string`        | A short, human-readable name for the Blueprint.  |
| **`description`** | `string`        | A brief summary explaining the setup.            |
| **`author`**      | `string`        | The name or handle of the creator.               |
| **`categories`**  | `array<string>` | Tags used for filtering and grouping Blueprints. |
-->

| ફીલ્ડ              | પ્રકાર           | વર્ણન                                           |
| :---------------- | :-------------- | :--------------------------------------------- |
| **`title`**       | `string`        | બ્લુપ્રિન્ટનું ટૂંકું, સહેલાઈથી વાંચી શકાય તેવું નામ.         |
| **`description`** | `string`        | સેટઅપ સમજાવતો ટૂંકો સારાંશ.                        |
| **`author`**      | `string`        | બનાવનારનું નામ અથવા હેન્ડલ.                        |
| **`categories`**  | `array<string>` | બ્લુપ્રિન્ટ્સને ફિલ્ટર કરવા અને જૂથમાં ગોઠવવા માટેના ટૅગ્સ. |

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"meta": {
		"title": "Default Playground Setup",
		"description": "A basic setup for a new WordPress site with the latest versions.",
		"author": "Playground Team",
		"categories": ["starter", "default"]
	},
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	}
}
```

<!-- ## Run custom PHP code -->

## કસ્ટમ PHP કોડ ચલાવો {#run-custom-php-code}

<BlueprintExample
display={`{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php require_once '/wordpress/wp-load.php'; wp_insert_post(array( 'post_title' => 'Post title', 'post_content' => 'Post content', 'post_status' => 'publish', 'post_author' => 1 )); "
		}
	]
}` }
blueprint={{
		"steps": [
			{
				"step": "runPHP",
				"code": `<?php
require_once '/wordpress/wp-load.php';
wp_insert_post(array(
'post_title' => 'Post title',
'post_content' => 'Post content',
'post_status' => 'publish',
'post_author' => 1
));
`
}
]
}} />

<!-- ## Run Symfony without WordPress -->

## વર્ડપ્રેસ વિના Symfony ચલાવો {#run-symfony-without-wordpress}

<!--
Blueprints can also skip the WordPress download and boot a standalone PHP app.
This example loads a bundled Symfony app with Composer dependencies already
installed, so it starts without cloning a Git repository or running a Node/Sass
build in the browser.
-->

બ્લુપ્રિન્ટ્સ વર્ડપ્રેસનું ડાઉનલોડ છોડીને સ્વતંત્ર PHP ઍપ પણ શરૂ કરી શકે છે. આ ઉદાહરણ બંડલ કરેલી Symfony ઍપ લોડ કરે છે, જેમાં Composer ડિપેન્ડન્સીઝ પહેલેથી ઇન્સ્ટોલ કરેલી છે. તેથી તે Git રિપોઝીટરી ક્લોન કર્યા વિના અથવા બ્રાઉઝરમાં Node/Sass બિલ્ડ ચલાવ્યા વિના શરૂ થાય છે.

<!--
The app demonstrates Symfony attribute routes, autowired services, Twig, and
HttpClient. Its landing page also explains where to open the Playground file
browser and Blueprint viewer.
-->

આ ઍપ Symfony ના એટ્રિબ્યુટ રૂટ્સ, ઑટોવાયર્ડ સર્વિસીસ, Twig અને HttpClient બતાવે છે. તેનું લેન્ડિંગ પેજ એ પણ સમજાવે છે કે પ્લેગ્રાઉન્ડનું ફાઇલ બ્રાઉઝર અને બ્લુપ્રિન્ટ વ્યૂઅર ક્યાંથી ખોલવા.

<BlueprintExample
	title="Blueprint URL"
	blueprintUrl="https://raw.githubusercontent.com/WordPress/blueprints/trunk/blueprints/symfony-package-radar/blueprint.json"
/>

<!-- ## Enable an option on the Gutenberg Experiments page -->

## ગુટેનબર્ગ Experiments પેજ પરનો વિકલ્પ ચાલુ કરો {#enable-an-option-on-the-gutenberg-experiments-page}

<!-- Here: Switch on the "new admin views" feature. -->

અહીં: "new admin views" સુવિધા ચાલુ કરો.

<BlueprintExample
display={`{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php require '/wordpress/wp-load.php'; update_option( 'gutenberg-experiments', array( 'gutenberg-dataviews' => true ) );"
		}
	]
}`}
blueprint={{
		"steps": [
			{
				"step": "runPHP",
				"code": "<?php require '/wordpress/wp-load.php'; update_option( 'gutenberg-experiments', array( 'gutenberg-dataviews' => true ) );"
			}
		]
}} />

<!-- ## How to work with WP-CLI from the terminal and Playground -->

## ટર્મિનલ અને પ્લેગ્રાઉન્ડમાંથી WP-CLI સાથે કેવી રીતે કામ કરવું {#how-to-work-with-wp-cli-from-the-terminal-and-playground}

<!-- You can run WP-CLI commands on a Playground instance either from your terminal or directly within a Blueprint. -->

તમે પ્લેગ્રાઉન્ડ ઇન્સ્ટન્સ પર WP-CLI કમાન્ડ તમારા ટર્મિનલમાંથી અથવા સીધા બ્લુપ્રિન્ટની અંદર ચલાવી શકો છો.

<!-- To use your terminal, you must first mount the `/wordpress/` directory and ensure the SQLite database integration is configured. This is because Playground's internal database doesn't persist on a mounted site, so you must explicitly install the database plugin via a Blueprint. This allows WP-CLI to recognize the WordPress installation and connect to its database. -->

તમારા ટર્મિનલનો ઉપયોગ કરવા માટે, તમારે પહેલાં `/wordpress/` ડિરેક્ટરી માઉન્ટ કરવી પડશે અને ખાતરી કરવી પડશે કે SQLite ડેટાબેઝ ઇન્ટિગ્રેશન ગોઠવેલું છે. આનું કારણ એ છે કે પ્લેગ્રાઉન્ડનો આંતરિક ડેટાબેઝ માઉન્ટ કરેલી સાઇટ પર જળવાઈ રહેતો નથી, તેથી તમારે બ્લુપ્રિન્ટ દ્વારા ડેટાબેઝ પ્લગઇન સ્પષ્ટપણે ઇન્સ્ટોલ કરવું પડશે. આનાથી WP-CLI વર્ડપ્રેસ ઇન્સ્ટોલેશનને ઓળખી શકે છે અને તેના ડેટાબેઝ સાથે જોડાઈ શકે છે.

<div class="callout callout-info">

<!-- If you run WP-CLI commands as steps within your Blueprint file, this manual setup is not needed. -->

જો તમે તમારી બ્લુપ્રિન્ટ ફાઇલમાં સ્ટેપ્સ તરીકે WP-CLI કમાન્ડ ચલાવતા હો, તો આ મેન્યુઅલ સેટઅપની જરૂર નથી.

</div>

<!-- The following Blueprint snippet handles this setup: -->

નીચેની બ્લુપ્રિન્ટ આ સેટઅપ સંભાળે છે:

<BlueprintExample blueprint={{
    "plugins": [ "sqlite-database-integration" ]
}} />

<!-- For a detailed explanation of why this is needed, refer to the [Troubleshoot and Debug Blueprints](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) section. -->

આની જરૂર શા માટે છે તેની વિગતવાર સમજૂતી માટે, [બ્લુપ્રિન્ટ્સને ટ્રબલશૂટ અને ડિબગ કરો](/blueprints/troubleshoot-and-debug#wp-cli-error-establishing-a-database-connection-on-mounted-sites) વિભાગ જુઓ.

<!-- ## Showcase a product demo -->

## પ્રોડક્ટનો ડેમો બતાવો {#showcase-a-product-demo}

<BlueprintExample noButton blueprint={{
	"steps": [
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://your-site.com/your-plugin.zip"
			}
		},
		{
			"step": "installTheme",
			"themeData": {
				"resource": "url",
				"url": "https://your-site.com/your-theme.zip"
			}
		},
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://your-site.com/starter-content.wxr"
			}
		},
		{
			"step": "setSiteOptions",
			"options": {
				"some_required_option_1": "your_favorite_values",
				"some_required_option_2": "your_favorite_values"
			}
		}
	]
}} />

<!-- ## Enable networking -->

## નેટવર્કિંગ ચાલુ કરો {#enable-networking}

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/plugin-install.php",
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "login"
		}
	]
}} />

<!-- ## Load PHP code on every request (mu-plugin) -->

## દરેક રિક્વેસ્ટ પર PHP કોડ લોડ કરો (mu-plugin) {#load-php-code-on-every-request-mu-plugin}

<!-- Use the `writeFile` step to add code to `mu-plugins`, where it runs on every request. -->

`mu-plugins` માં કોડ ઉમેરવા માટે `writeFile` સ્ટેપનો ઉપયોગ કરો, જ્યાં તે દરેક રિક્વેસ્ટ પર ચાલે છે.

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"steps": [
		{
			"step": "login"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/mu-plugins/demo-footer.php",
			"data": "<?php add_filter( 'admin_footer_text', function () { return 'Added by mu-plugin code.'; } );"
		}
	]
}} />

<!-- ## Code editor (as a Gutenberg block) -->

## કોડ એડિટર (ગુટેનબર્ગ બ્લોક તરીકે) {#code-editor-as-a-gutenberg-block}

<BlueprintExample blueprint={{
  "landingPage": "/wp-admin/post.php?post=4&action=edit",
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
        "slug": "interactive-code-block"
      }
    },
    {
      "step": "runPHP",
      "code": "<?php require '/wordpress/wp-load.php'; wp_insert_post(['post_title' => 'WordPress Playground block demo!','post_content' => '<!-- wp:wordpress-playground/playground /-->', 'post_status' => 'publish', 'post_type' => 'post',]);"
    }
  ]
}} />

<!-- You can share your own Blueprint examples in [this dedicated wiki](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples). -->

તમે તમારા પોતાના બ્લુપ્રિન્ટ ઉદાહરણો [આ ખાસ વિકિ](https://github.com/WordPress/wordpress-playground/wiki/Blueprint-examples) પર શેર કરી શકો છો.

<!-- ## Load an older WordPress version -->

## વર્ડપ્રેસનું જૂનું વર્ઝન લોડ કરો {#load-an-older-wordpress-version}

<!-- Playground only ships with a few recent WordPress releases. If you need to use an older version, this Blueprint can help you: change the version number in `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"` from `6.2.1` to the release you want to load. -->

પ્લેગ્રાઉન્ડ ફક્ત વર્ડપ્રેસની કેટલીક તાજેતરની રિલીઝ સાથે આવે છે. જો તમારે જૂના વર્ઝનનો ઉપયોગ કરવો હોય, તો આ બ્લુપ્રિન્ટ તમને મદદ કરી શકે છે: `"url": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip"` માં વર્ઝન નંબર `6.2.1` ને બદલે તમે જે રિલીઝ લોડ કરવા માંગો છો તે મૂકો.

<!-- **Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin. -->

**નોંધ:** SQLite ઇન્ટિગ્રેશન પ્લગઇન મુજબ, વર્ડપ્રેસનું સપોર્ટેડ સૌથી જૂનું વર્ઝન `6.2.1` છે.

<BlueprintExample blueprint={{
  "landingPage": "/wp-admin",
  "preferredVersions": {
    "wp": "https://playground.wordpress.net/plugin-proxy.php?url=https://wordpress.org/wordpress-6.2.1.zip",
    "php": "8.3"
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

<!-- ## Run WordPress from trunk or a specific commit. -->

## trunk અથવા ચોક્કસ કમિટમાંથી વર્ડપ્રેસ ચલાવો {#run-wordpress-from-trunk-or-a-specific-commit}

<!-- WordPress Playground can run `trunk` (the latest commit), the HEAD of a specific branch or a specific commit from the [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub repository. -->

વર્ડપ્રેસ પ્લેગ્રાઉન્ડ [WordPress/WordPress](https://github.com/WordPress/WordPress) GitHub રિપોઝીટરીમાંથી `trunk` (સૌથી નવી કમિટ), કોઈ ચોક્કસ બ્રાન્ચનું HEAD અથવા કોઈ ચોક્કસ કમિટ ચલાવી શકે છે.

<!-- You can specify the reference in `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"`. -->

તમે `"url": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"` માં આ રેફરન્સ જણાવી શકો છો.

<!-- To specify the latest commit of a particular branch, you can change the reference to the branch version number, eg `6.6`. To run a specific commit, you can use the commit hash from [WordPress/WordPress](https://github.com/WordPress/WordPress), eg `7d7a52367dee9925337e7d901886c2e9b21f70b6`. -->

કોઈ ચોક્કસ બ્રાન્ચની સૌથી નવી કમિટ જણાવવા માટે, તમે રેફરન્સને બદલીને બ્રાન્ચનો વર્ઝન નંબર મૂકી શકો છો, દા.ત. `6.6`. ચોક્કસ કમિટ ચલાવવા માટે, તમે [WordPress/WordPress](https://github.com/WordPress/WordPress) માંથી કમિટ હેશનો ઉપયોગ કરી શકો છો, દા.ત. `7d7a52367dee9925337e7d901886c2e9b21f70b6`.

<!-- **Note:** the oldest supported WordPress version is `6.2.1`, following the SQLite integration plugin. -->

**નોંધ:** SQLite ઇન્ટિગ્રેશન પ્લગઇન મુજબ, વર્ડપ્રેસનું સપોર્ટેડ સૌથી જૂનું વર્ઝન `6.2.1` છે.

<BlueprintExample blueprint={{
    "landingPage": "/wp-admin",
	"login" : true,
	"preferredVersions" : {
		"php": "8.3",
		"wp": "https://playground.wordpress.net/plugin-proxy.php?build-ref=trunk"
	}
}} />

<!-- ## Using Blueprint Bundles -->

## બ્લુપ્રિન્ટ બંડલ્સનો ઉપયોગ {#using-blueprint-bundles}

<!-- Here's an example of a Blueprint that uses bundled resources from a Blueprint bundle: -->

બ્લુપ્રિન્ટ બંડલમાંના સંસાધનોનો ઉપયોગ કરતી બ્લુપ્રિન્ટનું એક ઉદાહરણ અહીં છે:

```json
{
	"landingPage": "/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "bundled",
				"path": "/my-theme.zip"
			},
			"options": {
				"activate": true
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "bundled",
				"path": "/my-plugin.zip"
			},
			"options": {
				"activate": true
			}
		},
		{
			"step": "writeFile",
			"path": "/wordpress/custom-page.html",
			"data": {
				"resource": "bundled",
				"path": "/assets/custom-page.html"
			}
		}
	]
}
```

<!-- This Blueprint bundle would be zip file containing the following files: -->

આ બ્લુપ્રિન્ટ બંડલ નીચેની ફાઇલો ધરાવતી ZIP ફાઇલ હશે:

<!--
- `/blueprint.json` - The blueprint declaration outlined above
- `/my-theme.zip` - A theme package
- `/my-plugin.zip` - A plugin package
- `/assets/custom-page.html` - A custom HTML file
-->

- `/blueprint.json` - ઉપર આપેલી બ્લુપ્રિન્ટ ઘોષણા
- `/my-theme.zip` - થીમનું પેકેજ
- `/my-plugin.zip` - પ્લગઇનનું પેકેજ
- `/assets/custom-page.html` - કસ્ટમ HTML ફાઇલ

<!-- You can use this Blueprint bundle by: -->

તમે આ બ્લુપ્રિન્ટ બંડલનો ઉપયોગ આ રીતે કરી શકો છો:

<!--
1. Creating a ZIP file with these files and the blueprint.json
2. Hosting the ZIP file on a server
3. Loading it with `?blueprint-url=https://example.com/my-blueprint-bundle.zip`
-->

1. આ ફાઇલો અને blueprint.json સાથે ZIP ફાઇલ બનાવો
2. ZIP ફાઇલને સર્વર પર હોસ્ટ કરો
3. તેને `?blueprint-url=https://example.com/my-blueprint-bundle.zip` વડે લોડ કરો

<!-- For more information on Blueprint bundles, see the [Blueprint Bundles](/blueprints/bundles) documentation. -->

બ્લુપ્રિન્ટ બંડલ્સ વિશે વધુ માહિતી માટે, [બ્લુપ્રિન્ટ બંડલ્સ](/blueprints/bundles) દસ્તાવેજ જુઓ.

---
title: Raccourcis des étapes de Blueprint
slug: /blueprints/steps/shorthands
description: Un guide de la syntaxe abrégée des étapes de Blueprint courantes, comme login, plugins et siteOptions, pour un code plus concis.
---

<!-- title: Blueprint step shorthands -->

<!-- # Shorthands -->

# Raccourcis

<!-- You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported: -->

Vous pouvez définir certaines `steps` avec une syntaxe `shorthand`. Les `steps` suivantes sont actuellement prises en charge :

### `login`

<!-- Use -->

Utilisez

```json
{
	"login": true
}
```

<!-- Or -->

Ou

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

<!-- (replaces the `installPlugin` step) -->

(remplace l’étape `installPlugin`)

<!-- Use -->

Utilisez

```json
{
	"plugins": [
		"hello-dolly",
		"https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
	]
}
```

<!-- Or -->

Ou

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

<!-- Use -->

Utilisez

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

<!-- Or -->

Ou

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

<!-- (`constants` only) -->

(`constants` uniquement)

<!-- Use -->

Utilisez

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

Ou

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

La syntaxe `shorthand` et la syntaxe `step` se correspondent. Chaque `step` définie avec la syntaxe `shorthand` est ajoutée au début du tableau `steps`, dans un ordre arbitraire.

<div class="callout callout-info">

<!-- **Which should you choose?** -->

**Laquelle choisir ?**

<!--
- Use `shorthands` when **brevity** is your main concern.
- Use explicit `steps` when you need more control over the **execution order**.
-->

- Utilisez les `shorthands` lorsque la **concision** est votre priorité.
- Utilisez des `steps` explicites lorsque vous avez besoin de mieux contrôler l’**ordre d’exécution**.

</div>

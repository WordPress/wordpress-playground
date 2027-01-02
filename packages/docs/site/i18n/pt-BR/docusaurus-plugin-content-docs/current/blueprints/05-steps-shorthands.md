---
title: Abreviações de etapas de Blueprints
slug: /blueprints/steps/shorthands
description: Um guia para a sintaxe abreviada para etapas comuns do Blueprint, como login, plugins e siteOptions para um código mais conciso.
---

<!--
# Shorthands

You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported:
-->

# Abreviações

<!--
You can specify some `steps` using a `shorthand` syntax. The following `steps` are currently supported:
-->

Você pode usar a sintaxe abreviada (`shorthand`) para definir algumas etapas (`steps`). Veja as opções disponíveis.

### `login`

Use

```json
{
	"login": true
}
```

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

<!--
(replaces the `installPlugin` step)
-->

(substitui a etapa `installPlugin`)

Use

```json
{
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"]
}
```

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

Use

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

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

(apenas `constants`)

Use

```json
{
	"constants": {
		"WP_DISABLE_FATAL_ERROR_HANDLER": true,
		"WP_DEBUG": true,
		"WP_DEBUG_DISPLAY": true
	}
}
```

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

<!--
The `shorthand` syntax and the `step` syntax correspond to each other. Every `step` specified with the `shorthand` syntax is added to the top of the `steps` array in arbitrary order.
-->

Cada abreviação corresponde a uma etapa (`step`). O Playground adiciona essas etapas ao início do array `steps` em ordem arbitrária.

<div class="callout callout-info">

**Qual você deve escolher?**

<!--
- Use `shorthands` when **brevity** is your main concern.
- Use explicit `steps` when you need more control over the **execution order**.
-->

- Use abreviações (`shorthands`) para **simplificar a escrita**.
- Defina as etapas explicitamente em `steps` para controlar a **ordem de execução**.

</div>

---
title: Cohérence des API
slug: /blueprints/steps/api-consistency
description: Découvrez le lien entre le format JSON des Blueprints et l’API de fonctions JavaScript sous-jacente qui exécute les étapes.
---

<!-- title: API Consistency -->

<!-- # JSON API and Function API -->

# API JSON et API de fonctions

<!-- Blueprints are defined in JSON format, but the underlying implementation uses JavaScript functions to execute the steps. While JSON is the most convenient way of interacting with Blueprints, you can also use the underlying functions directly. -->

Les Blueprints sont définis au format JSON, mais leur implémentation utilise des fonctions JavaScript pour exécuter les étapes. JSON est le moyen le plus pratique d’interagir avec les Blueprints, mais vous pouvez aussi utiliser directement les fonctions sous-jacentes.

<!-- JSON is merely a wrapper around the functions. Whether you use the JSON steps or the exported functions, you pass the same step parameters (without the `step` property in the function call), except that a direct function call takes the Playground client as its first argument and the step options object as its second. For example, the following JSON step and function call are equivalent: -->

JSON n’est qu’une couche au-dessus des fonctions. Que vous utilisiez les étapes JSON ou les fonctions exportées, vous transmettez les mêmes paramètres d’étape (sans la propriété `step` dans l’appel de fonction). La seule différence est qu’un appel direct prend le client Playground comme premier argument et l’objet d’options de l’étape comme second. Par exemple, l’étape JSON et l’appel de fonction suivants sont équivalents :

```json
{
	"step": "writeFile",
	"path": "/wordpress/example.txt",
	"data": "hello"
}
```

```ts
await writeFile(playground, {
	path: '/wordpress/example.txt',
	data: 'hello',
});
```

<!-- You can use Blueprints both with the web and the node.js versions of WordPress Playground. -->

Vous pouvez utiliser les Blueprints avec la version web comme avec la version Node.js de WordPress Playground.

<div class="callout callout-info">

**Blueprints version 2**

<!-- The team is exploring ways to transition Blueprints from a TypeScript library to a PHP library. This would allow people to run Blueprints in any WordPress environment: Playground, a hosted site, or a local setup. -->

L’équipe étudie des moyens de faire passer les Blueprints d’une bibliothèque TypeScript à une bibliothèque PHP. Cela permettrait d’exécuter des Blueprints dans n’importe quel environnement WordPress : Playground, un site hébergé ou une installation locale.

<!-- The proposed [new specification](https://github.com/WordPress/blueprints-library/issues/6) is discussed on a separate [GitHub repository](https://github.com/WordPress/blueprints-library/), and you’re more than welcome to join (there or on the [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K) Slack channel) and help shape the next generation of Playground. -->

La [nouvelle spécification](https://github.com/WordPress/blueprints-library/issues/6) proposée est discutée dans un [dépôt GitHub](https://github.com/WordPress/blueprints-library/) séparé. N’hésitez pas à y participer (dans ce dépôt ou sur le canal Slack [#playground](https://wordpress.slack.com/archives/C04EWKGDJ0K)) et à contribuer à façonner la prochaine génération de Playground.

</div>

<!-- ## Differences between JSON and Function APIs -->

## Différences entre l’API JSON et l’API de fonctions {#differences-between-json-and-function-apis}

<!-- There are two main differences between the JSON and Function APIs: -->

Il existe deux différences principales entre l’API JSON et l’API de fonctions :

<!--
1. Blueprints handle the progress bar and error reporting for you. The function API requires you to handle these yourself.
2. The function API requires importing the API client library while Blueprints may be just pasted into the URL fragment.
-->

1. Les Blueprints gèrent pour vous la barre de progression et le signalement des erreurs. Avec l’API de fonctions, vous devez les gérer vous-même.
2. L’API de fonctions nécessite d’importer la bibliothèque du client API, alors que les Blueprints peuvent simplement être collés dans le fragment de l’URL.

<div class="callout callout-info">

<!-- Check the [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) issue at [wordpress-playground](https://github.com/WordPress/wordpress-playground) repo for more detailed info about this topic. -->

Consultez [Use the same structure for Blueprint JSON definitions and step handlers](https://github.com/WordPress/wordpress-playground/pull/215) (en anglais) dans le dépôt [wordpress-playground](https://github.com/WordPress/wordpress-playground) pour en savoir plus sur ce sujet.

</div>

---
title: Utiliser les fonctions des étapes de Blueprint avec le client API
description: Appelez les fonctions des étapes de Blueprint en JavaScript pour vous connecter à WordPress Playground et installer une extension à partir de son archive ZIP.
slug: /developers/apis/javascript-api/blueprint-functions-in-api-client
---

<!-- title: Using Blueprint step functions with the API client -->

<!-- # Blueprints Functions and the API Client -->

# Fonctions des Blueprints et client API

<!-- Every Blueprint step you can declare in the JSON object also provides a handler function that can be used directly. -->

Chaque étape de Blueprint que vous pouvez déclarer dans l’objet JSON fournit aussi une fonction de traitement que vous pouvez utiliser directement.

<!-- For example: -->

Par exemple :

```ts
import { startPlaygroundWeb, login, installPlugin } from 'https://playground.wordpress.net/client/index.js';

const client = await startPlaygroundWeb({
	iframe: document.getElementById('wp'),
	remoteUrl: `https://playground.wordpress.net/remote.html`,
});
await client.isReady();

await login(client, {
	username: 'admin',
});

// The URL of your plugin's ZIP file.
const pluginUrl = 'https://example.com/my-plugin.zip';
const response = await fetch(pluginUrl);
await installPlugin(client, {
	// Resources can only be used with JSON Blueprints.
	// If you use functions, you must provide the resolved
	// file.
	pluginData: new File([await response.blob()], 'my-plugin.zip'),
});
```

<!-- For more information and live examples visit the [Blueprints Steps page](/blueprints/steps). -->

Pour plus d’informations et des exemples interactifs, consultez la [page des étapes des Blueprints](/blueprints/steps).

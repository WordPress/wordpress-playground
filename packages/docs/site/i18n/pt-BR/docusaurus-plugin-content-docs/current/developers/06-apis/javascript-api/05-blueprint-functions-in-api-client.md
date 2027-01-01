---
title: Como usar funções de etapas de Blueprints com o cliente da API
slug: /developers/apis/javascript-api/blueprint-functions-in-api-client
description: Use funções de Blueprint em JavaScript para fazer login e instalar um plugin a partir de um ZIP no WordPress Playground.
---

<!-- # Blueprints Functions and the API Client -->

# Funções de Blueprints e o cliente da API

<!-- Every Blueprint step you can declare in the JSON object also provides a handler function that can be used directly. -->

Cada etapa de Blueprint que você pode declarar no objeto JSON também oferece uma função que pode ser chamada diretamente.

<!-- For example: -->

Por exemplo:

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

Para mais informações e exemplos interativos, consulte a [página de etapas de Blueprints](/blueprints/steps).

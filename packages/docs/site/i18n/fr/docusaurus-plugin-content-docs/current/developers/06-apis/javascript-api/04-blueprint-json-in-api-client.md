---
title: Utiliser des Blueprints JSON avec le client API
description: Configurez WordPress Playground avec un Blueprint JSON. Fixez les versions de PHP et de WordPress, connectez-vous et installez une extension au démarrage.
slug: /developers/apis/javascript-api/blueprint-json-in-api-client
---

<!-- title: Using JSON Blueprints with the API client -->

<!-- # Blueprints JSON and the API Client -->

# Blueprints JSON et client API

<!-- The Playground API client can be initialized with a [JSON Blueprint](/blueprints). This is a convenient way of preconfiguring it in any way you like without worrying about progress bars and fetching remote files. -->

Le client API de Playground peut être initialisé avec un [Blueprint JSON](/blueprints). C’est un moyen pratique de le préconfigurer comme vous le souhaitez, sans vous soucier des barres de progression ni du téléchargement de fichiers distants.

<!-- Add an iframe with the `wp` ID to your page: -->

Ajoutez à votre page un iframe avec l’ID `wp` :

```html
<iframe id="wp"></iframe>
```

```ts
import { startPlaygroundWeb } from 'https://playground.wordpress.net/client/index.js';

const iframe = document.querySelector<HTMLIFrameElement>('iframe#wp');
if (!iframe) {
	throw new Error('Could not find <iframe id="wp"> on the page.');
}

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://playground.wordpress.net/remote.html`,
	blueprint: {
		preferredVersions: {
			wp: 'latest',
			php: '8.3',
		},
		steps: [
			{ step: 'login' },
			{
				step: 'installPlugin',
				pluginData: {
					resource: 'wordpress.org/plugins',
					slug: 'gutenberg',
				},
			},
		],
	},
});
await client.isReady();
```

<!-- To run a JSON Blueprint during initialization, pass it in the `blueprint` option of `startPlaygroundWeb()`. -->

Pour exécuter un Blueprint JSON pendant l’initialisation, transmettez-le dans l’option `blueprint` de `startPlaygroundWeb()`.

<!-- If this is sufficient for your needs, read more about [JSON Blueprints](/blueprints). -->

Si cela suffit à vos besoins, découvrez-en plus sur les [Blueprints JSON](/blueprints).

<!-- If you need to work with an already initialized client, you should look into [Blueprint functions](/developers/apis/javascript-api/blueprint-functions-in-api-client). -->

Si vous devez travailler avec un client déjà initialisé, consultez plutôt les [fonctions des Blueprints](/developers/apis/javascript-api/blueprint-functions-in-api-client).

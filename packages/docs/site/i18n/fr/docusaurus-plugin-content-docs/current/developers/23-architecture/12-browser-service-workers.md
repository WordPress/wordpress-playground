---
title: Acheminer les requêtes HTTP avec des service workers
description: Découvrez comment un service worker intercepte les requêtes HTTP des iframes de WordPress Playground et les transmet à PHP pour le rendu.
slug: /developers/architecture/browser-service-workers
---

<!-- title: Routing HTTP requests with service workers -->

# Service Workers

<!-- [A Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) is used to handle the HTTP traffic using the in-browser [`PHPRequestHandler`](/developers/architecture/browser-concepts). -->

[Un Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) sert à gérer le trafic HTTP à l’aide du [`PHPRequestHandler`](/developers/architecture/browser-concepts) qui s’exécute dans le navigateur.

<!-- Imagine your PHP script renders the following page [in the iframe viewport](/developers/architecture/browser-iframe-rendering): -->

Imaginez que votre script PHP affiche la page suivante [dans la zone d’affichage de l’iframe](/developers/architecture/browser-iframe-rendering) :

```html
<html>
	<head>
		<title>John's Website</title>
	</head>
	<body>
		<a href="/">Homepage</a>
		<a href="/blog">Blog</a>
		<a href="/contact">Contact</a>
	</body>
</html>
```

<!-- When the user clicks, say, the `Blog` link, the browser would normally send an HTTP request to the remote server to fetch the `/blog` page and then display it instead of the current iframe contents. However, our app isn't running on the remote server. The browser would just display a 404 page. -->

Lorsque quelqu’un clique, par exemple, sur le lien `Blog`, le navigateur enverrait normalement une requête HTTP au serveur distant pour récupérer la page `/blog`, puis l’afficherait à la place du contenu actuel de l’iframe. Cependant, notre application ne s’exécute pas sur le serveur distant. Le navigateur afficherait simplement une page 404.

<!-- Enter [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers): a tool to intercept the HTTP requests and handle them inside the browser: -->

C’est là qu’interviennent les [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) : un outil qui permet d’intercepter les requêtes HTTP et de les traiter dans le navigateur :

<!-- ![Service worker data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp) -->

![Flux de données du service worker](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)

<!-- ### Service Worker setup -->

### Configuration du Service Worker {#service-worker-setup}

<!-- The main application living in `/index.html` is responsible for registering the service worker. -->

L’application principale, située dans `/index.html`, se charge d’enregistrer le service worker.

<!-- Here's a simplified sketch of the setup: -->

Voici une version simplifiée de la configuration :

**/app.js:**

```js
async function main() {
	// Must point to a valid Service Worker implementation:
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	// Wait until the Service Worker is active:
	await navigator.serviceWorker.ready;
}
main();
```

<!-- You will also need a separate `/service-worker.js` file that actually intercepts and routes the HTTP requests. Here's a simplified sketch of one: -->

Vous aurez aussi besoin d’un fichier `/service-worker.js` distinct, qui intercepte et achemine réellement les requêtes HTTP. En voici une version simplifiée :

**/service-worker.js**:

```js
import { getURLScope, isURLScoped, setURLScope } from '@php-wasm/scopes';
import { convertFetchEventToPHPRequest } from '@php-wasm/web-service-worker';

self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);
	if (url.origin !== self.location.origin) {
		return;
	}

	// Passes the HTTP requests to scoped URLs to the browser tab,
	// which forwards them to the Worker Thread.
	if (isURLScoped(url)) {
		event.respondWith(convertFetchEventToPHPRequest(event));
		return;
	}

	// A same-origin link on a scoped page, such as /blog, loses the
	// scope. Redirect it to the scoped URL so the next click keeps it.
	const referrer = event.request.referrer
		? new URL(event.request.referrer)
		: null;
	if (referrer && referrer.origin === url.origin && isURLScoped(referrer)) {
		event.respondWith(
			Response.redirect(setURLScope(url, getURLScope(referrer)), 307)
		);
	}
});
```

<!-- Playground's own Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), handles many more cases, such as caching, redirects and offline mode. -->

Le Service Worker de Playground, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), gère bien d’autres cas, comme la mise en cache, les redirections et le mode hors ligne.

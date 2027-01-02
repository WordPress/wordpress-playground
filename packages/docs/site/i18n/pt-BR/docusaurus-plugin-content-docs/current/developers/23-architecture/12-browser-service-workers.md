---
slug: /developers/architecture/browser-service-workers
title: Como encaminhar requisições HTTP com service workers
description: Como um Service Worker intercepta as requisições do iframe e as encaminha para o PHP no WordPress Playground.
---

<!--
# Service Workers
-->

# Service workers

<!--
[A Service Worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) is used to handle the HTTP traffic using the in-browser [`PHPRequestHandler`](/developers/architecture/browser-concepts).
-->

Um [service worker](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) gerencia o tráfego HTTP com o [`PHPRequestHandler`](/developers/architecture/browser-concepts) no navegador.

<!--
Imagine your PHP script renders the following page [in the iframe viewport](/developers/architecture/browser-iframe-rendering):
-->

Imagine que seu script PHP exiba a seguinte página [na área visível do iframe](/developers/architecture/browser-iframe-rendering).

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

<!--
When the user clicks, say, the `Blog` link, the browser would normally send an HTTP request to the remote server to fetch the `/blog` page and then display it instead of the current iframe contents. However, our app isn't running on the remote server. The browser would just display a 404 page.
-->

Ao clicar no link `Blog`, por exemplo, o navegador normalmente enviaria uma requisição HTTP ao servidor remoto para buscar a página `/blog` e substituir o conteúdo do iframe. Como o aplicativo não está nesse servidor, o navegador exibiria uma página de erro 404.

<!--
Enter [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers): a tool to intercept the HTTP requests and handle them inside the browser:
-->

Os [service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers) permitem interceptar essas requisições HTTP e processá-las no próprio navegador.

<!--
![Service worker data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)
-->

![Fluxo de dados do service worker](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/workers-diagram.webp)

<!--
### Service Worker setup
-->

## Configuração do service worker {#service-worker-setup}

<!--
The main application living in `/index.html` is responsible for registering the service worker.
-->

O aplicativo principal em `/index.html` registra o service worker.

<!--
Here's a simplified sketch of the setup:
-->

Veja uma versão simplificada da configuração.

**/app.js:**

```js
async function main() {
	// Use a URL do script do service worker.
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	// Aguarde a ativação do service worker.
	await navigator.serviceWorker.ready;
}
main();
```

<!--
You will also need a separate `/service-worker.js` file that actually intercepts and routes the HTTP requests. Here's a simplified sketch of one:
-->

Você também precisa de um arquivo `/service-worker.js` separado para interceptar e encaminhar as requisições HTTP. Veja um exemplo simplificado.

**/service-worker.js**:

```js
import { getURLScope, isURLScoped, setURLScope } from '@php-wasm/scopes';
import { convertFetchEventToPHPRequest } from '@php-wasm/web-service-worker';

self.addEventListener('fetch', (event) => {
	const url = new URL(event.request.url);
	if (url.origin !== self.location.origin) {
		return;
	}

	// Envie as requisições HTTP de URLs com escopo para a aba do navegador.
	// A aba as encaminha para a thread do worker.
	if (isURLScoped(url)) {
		event.respondWith(convertFetchEventToPHPRequest(event));
		return;
	}

	// Um link da mesma origem, como /blog, perde o escopo da página.
	// Redirecione para a URL com escopo para preservá-lo no próximo clique.
	const referrer = event.request.referrer ? new URL(event.request.referrer) : null;
	if (referrer && referrer.origin === url.origin && isURLScoped(referrer)) {
		event.respondWith(Response.redirect(setURLScope(url, getURLScope(referrer)), 307));
	}
});
```

<!--
Playground's own Service Worker, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), handles many more cases, such as caching, redirects and offline mode.
-->

O service worker do Playground, [`service-worker.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/service-worker.ts), também cuida de outros casos, como cache, redirecionamentos e modo off-line.

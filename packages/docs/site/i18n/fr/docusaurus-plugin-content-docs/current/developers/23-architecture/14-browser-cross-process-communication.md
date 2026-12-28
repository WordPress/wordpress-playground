---
title: Communication interprocessus avec Comlink
description: Découvrez comment WordPress Playground utilise Comlink et postMessage pour appeler les méthodes du worker PHP et attendre leurs résultats en JavaScript.
---

<!-- title: Cross-process communication with Comlink -->

<!-- # Cross-process communication -->

# Communication interprocessus

<!-- `@php-wasm/web` uses the [Comlink](https://github.com/GoogleChromeLabs/comlink) library to turn the one-way `postMessage` available in JavaScript into a two-way communication channel. -->

`@php-wasm/web` utilise la bibliothèque [Comlink](https://github.com/GoogleChromeLabs/comlink) pour transformer `postMessage`, qui n’offre en JavaScript qu’une communication à sens unique, en un canal de communication bidirectionnel.

<!-- If `postMessage` sounds unfamiliar, it's what JavaScript threads use to communicate. Please review the [MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) before continuing. -->

Si `postMessage` ne vous dit rien, c’est le mécanisme qu’utilisent les threads JavaScript pour communiquer entre eux. Consultez la [documentation MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) avant de continuer.

<!-- By default, `postMessage` does not offer any request/response mechanics. You may send messages to another thread and you may independently receive messages from it, but you can't send a message and await a response to that specific message. -->

Par défaut, `postMessage` ne propose aucun mécanisme de requête et de réponse. Vous pouvez envoyer des messages à un autre thread et, indépendamment, recevoir des messages de sa part, mais vous ne pouvez pas envoyer un message et attendre la réponse à ce message précis.

<!-- To quote the [Comlink](https://github.com/GoogleChromeLabs/comlink) library documentation: -->

Pour citer la documentation de la bibliothèque [Comlink](https://github.com/GoogleChromeLabs/comlink) :

**main.js**

```js
import * as Comlink from 'https://unpkg.com/comlink/dist/esm/comlink.mjs';
async function init() {
	const worker = new Worker('worker.js');
	// WebWorkers use `postMessage` and therefore work with Comlink.
	const obj = Comlink.wrap(worker);
	alert(`Counter: ${await obj.counter}`);
	await obj.inc();
	alert(`Counter: ${await obj.counter}`);
}
init();
```

**worker.js**

```js
importScripts('https://unpkg.com/comlink/dist/umd/comlink.js');

const obj = {
	counter: 0,
	inc() {
		this.counter++;
	},
};

Comlink.expose(obj);
```

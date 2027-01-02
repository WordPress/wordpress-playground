---
slug: /developers/architecture/browser-tab-orchestrates-execution
title: Como a aba do navegador inicia o WordPress Playground
description: Como o index.html principal inicia os processos concorrentes do WordPress Playground e exibe as respostas do PHP.
---

<!--
# Browser tab orchestrates the execution
-->

# Como a aba do navegador coordena a execução

<!--
The main `index.html` ties the entire application together. It starts all the concurrent processes and displays the PHP responses. The app only lives as long as the main `index.html`.
-->

O arquivo `index.html` principal conecta as partes do aplicativo. Ele inicia os processos simultâneos e exibe as respostas do PHP. O aplicativo só existe enquanto esse `index.html` estiver aberto.

<!--
Keep this point in mind as you read through the rest of the docs. At this point it may seem obvious, but the lines may get blurry later on. This package runs code outside of the browser tab using Web Workers, Service Workers, and Shared Workers (Personal WP already runs PHP in a Shared Worker). Some of these workers may keep running even after the browser tab with `index.html` is closed.
-->

Tenha isso em mente ao continuar a leitura. A distinção pode parecer óbvia agora, mas fica menos clara adiante. O pacote executa código fora da aba do navegador com web workers, service workers e shared workers. O Personal WP já executa o PHP em um shared worker. Alguns desses workers podem continuar em execução mesmo depois que você fecha a aba com o `index.html`.

<!--
## Boot sequence
-->

## Sequência de inicialização {#boot-sequence}

<!--
Here's what a boot sequence for a minimal app looks like:
-->

Veja como um aplicativo mínimo é iniciado.

<!--
![The boot sequence](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)
-->

![Sequência de inicialização](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/boot-sequence.webp)

<!--
The main app initiates the Iframe, the Service Worker, and the Worker Thread. Note how the main app doesn't use the PHP stack directly: it's all handled in the Worker Thread.
-->

O aplicativo principal inicia o iframe, o service worker e a thread do worker. Essa thread cuida de toda a interação com o PHP.

<!--
Here's a simplified sketch of that boot sequence in code. It leaves out how the browser tab passes the Service Worker's requests to the Worker Thread. Playground's full version is in [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts).
-->

O exemplo simplificado a seguir omite a etapa em que a aba repassa as requisições do service worker à thread do worker. Veja a implementação completa do Playground em [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts).

**/index.html**:

```html
<script type="module" src="/app.js"></script>
<iframe id="my-app"></iframe>
```

<!--
`app.ts` and both worker scripts import npm packages such as `@php-wasm/web`, which the browser cannot load by name. Build each of them as its own entry with a bundler such as Vite, then load the built `/app.js` and point the worker URLs at the built worker files.
-->

O arquivo `app.ts` e os dois scripts de worker importam pacotes npm que o navegador não consegue carregar pelo nome. Configure o empacotador para compilar cada script como um ponto de entrada separado e gerar módulos ES. Carregue o arquivo `/app.js` gerado e use as URLs dos arquivos compilados para iniciar os workers.

Se usar o Vite, siga as [instruções de empacotamento de `@php-wasm/web`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers). Inclua `@php-wasm/web` em `optimizeDeps.exclude` para que o carregador encontre o arquivo `.wasm` durante o desenvolvimento. Configure `assetsInclude` para os arquivos `.dat`, `.so` e `.la`.

**/app.ts**:

```ts
import { consumeAPI, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';

const workerUrl = '/worker-thread.js';

export async function startApp() {
	// Use a URL do script compilado do service worker.
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	await navigator.serviceWorker.ready;

	const phpClient = consumeAPI<PHPWorker>(
		await spawnPHPWorkerThread(
			workerUrl // URL do worker. Consulte a página sobre escopos.
		)
	);

	// Aguarde a abertura do canal de comunicação bidirecional.
	await phpClient.isReady();

	// Crie dois arquivos PHP para testar a navegação.
	await phpClient.writeFile('/index.php', '<a href="page.php">Go to page.php</a>');
	await phpClient.writeFile('/page.php', '<?php echo "Hello from PHP!"; ?>');

	// Abra o arquivo index.php no iframe.
	const frame = document.getElementById('my-app');
	if (!(frame instanceof HTMLIFrameElement)) {
		throw new Error('Expected an iframe with id="my-app".');
	}
	frame.src = await phpClient.pathToInternalUrl('/index.php');
}
startApp();
```

<!--
Keep reading to learn how all these pieces fit together.
-->

Continue a leitura para entender como essas partes se encaixam.

<!--
### Data flow
-->

### Fluxo de dados {#data-flow}

<!--
Here's what happens whenever the iframe issues a same-domain request:
-->

Veja o que acontece quando o iframe envia uma requisição para o mesmo domínio.

<!--
![The data flow](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)
-->

![Fluxo de dados](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/data-flow.webp)

<!--
A step-by-step breakdown:
-->

Acompanhe cada etapa.

<!--
1.  The request is intercepted by the Service Worker
2.  The Service Worker passes it to the Worker Thread
3.  The Worker Thread calls `PHP.request` to convert that request to a response
4.  The Worker Thread passes the response to the Service Worker
5.  The Service Worker provides the browser with a response
-->

1. O service worker intercepta a requisição.
2. O service worker repassa a requisição à thread do worker.
3. A thread do worker chama `PHP.request` para gerar uma resposta.
4. A thread do worker devolve a resposta ao service worker.
5. O service worker entrega a resposta ao navegador.

<!--
At this point, if the request was triggered by user clicking on a link, the browser will render PHPRequestHandler's response inside the iframe.
-->

Se um clique em um link originou a requisição, o navegador exibe a resposta do PHPRequestHandler no iframe.

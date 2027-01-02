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

O exemplo a seguir usa o [worker do PHP](/developers/architecture/browser-php-worker-threads#initiating-web-workers) e o [service worker](/developers/architecture/browser-service-workers#service-worker-setup) das próximas seções. A aba encaminha as requisições do iframe ao worker do PHP e devolve as respostas ao service worker. Para ver como o Playground faz isso com respostas em streaming, consulte [`boot-playground-remote.ts`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/src/lib/boot-playground-remote.ts).

Em um diretório vazio, inicialize o projeto e instale as dependências. O exemplo usa Node.js 24.21, npm 11.19 e Vite 8.

```bash
npm init -y
npm pkg set type=module
npm install --save-dev vite@8
npm install @php-wasm/scopes @php-wasm/universal @php-wasm/web @php-wasm/web-service-worker
```

Crie o diretório `public` e salve o HTML a seguir em `public/index.html`.

```html
<script type="module" src="/app.js"></script>
<iframe id="my-app"></iframe>
```

<!--
`app.ts` and both worker scripts import npm packages such as `@php-wasm/web`, which the browser cannot load by name. Build each of them as its own entry with a bundler such as Vite, then load the built `/app.js` and point the worker URLs at the built worker files.
-->

Salve os três scripts na raiz do projeto. Use `app.ts` para o código da aba, `worker-thread.ts` para o worker com `PHPRequestHandler` e `service-worker.js` para o service worker. Como o navegador não carrega pacotes npm pelo nome, compile cada script como um módulo ES separado.

Esta configuração segue as [instruções de empacotamento de `@php-wasm/web`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers). A opção `entryFileNames` mantém os nomes usados no exemplo. A opção `modulePreload: false` evita que o código de pré-carregamento tente acessar `document` no worker. Se o seu projeto ainda usa o Vite 5, substitua `rolldownOptions` por `rollupOptions`.

**vite.config.ts**

```ts
import { defineConfig } from 'vite';

export default defineConfig({
	assetsInclude: [/\.dat$/, /\.so$/, /\.la$/],
	optimizeDeps: { exclude: ['@php-wasm/web'] },
	build: {
		modulePreload: false,
		rolldownOptions: {
			input: {
				app: 'app.ts',
				'worker-thread': 'worker-thread.ts',
				'service-worker': 'service-worker.js',
			},
			output: { format: 'es', entryFileNames: '[name].js' },
		},
	},
});
```

**app.ts**

```ts
import { getURLScope } from '@php-wasm/scopes';
import { consumeAPI, PHPResponse, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';
import { responseTo } from '@php-wasm/web-service-worker';

const workerUrl = '/worker-thread.js';

export async function startApp() {
	// Use a URL do script compilado do service worker.
	await navigator.serviceWorker.register('/service-worker.js', {
		type: 'module',
	});
	const registration = await navigator.serviceWorker.ready;

	const phpClient = consumeAPI<PHPWorker>(await spawnPHPWorkerThread(workerUrl));

	// Aguarde a abertura do canal de comunicação bidirecional.
	await phpClient.isReady();

	// O PHPRequestHandler serve os arquivos do diretório /www/.
	await phpClient.writeFile('/www/index.php', '<a href="page.php">Go to page.php</a>');
	await phpClient.writeFile('/www/page.php', '<?php echo "Hello from PHP!"; ?>');

	const indexUrl = await phpClient.pathToInternalUrl('/index.php');
	const scope = getURLScope(new URL(indexUrl));

	// Só responda às requisições do service worker destinadas a esta aba.
	navigator.serviceWorker.addEventListener('message', async ({ source, data }) => {
		if (!source || source !== registration.active) {
			return;
		}
		if (!scope || data?.scope !== scope || data.method !== 'request') {
			return;
		}
		const response = await phpClient.request(data.args[0]).catch((error) => {
			console.error(error);
			return PHPResponse.forHttpCode(500);
		});
		source.postMessage(responseTo(data.requestId, response));
	});
	navigator.serviceWorker.startMessages();

	// Abra o arquivo index.php no iframe.
	const frame = document.getElementById('my-app');
	if (!(frame instanceof HTMLIFrameElement)) {
		throw new Error('Expected an iframe with id="my-app".');
	}
	frame.src = indexUrl;
}
startApp();
```

Depois de salvar os três scripts e o arquivo de configuração, execute `npx vite build`. O Vite copia `public/index.html` e gera `app.js`, `worker-thread.js` e `service-worker.js` na raiz de `dist/`. Use `npx vite preview` em `localhost` ou sirva o conteúdo de `dist/` na raiz de um site com HTTPS.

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
2. O service worker envia a requisição às abas. Só a aba com o escopo da URL a encaminha ao worker do PHP.
3. O `PHPRequestHandler` executa o arquivo PHP solicitado e gera a resposta.
4. A aba devolve a resposta do worker ao service worker com o identificador da requisição.
5. O service worker entrega a resposta ao navegador.

<!--
At this point, if the request was triggered by user clicking on a link, the browser will render PHPRequestHandler's response inside the iframe.
-->

Se um clique em um link originou a requisição, o navegador exibe a resposta do PHPRequestHandler no iframe.

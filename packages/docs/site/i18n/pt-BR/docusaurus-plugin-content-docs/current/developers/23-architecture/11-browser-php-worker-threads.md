---
slug: /developers/architecture/browser-php-worker-threads
title: Como executar PHP em um web worker
description: Como o WordPress Playground executa o PHP em um web worker para não deixar lenta a interface do site principal.
---

<!--
# PHP Worker Threads
-->

# Execução do PHP em um web worker

<!--
PHP always runs in a [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) to ensure the PHP runtime doesn't slow down the user interface of the main website.
-->

O PHP sempre é executado em um [web worker](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) para manter a interface do site principal responsiva.

<!--
Imagine the following code:
-->

Considere o código a seguir.

```html
<button onclick="for(let i=0;i<100000000;i++) {}">Freeze the page</button> <input type="text" />
```

<!--
As soon as you click that button the browser will freeze and you won't be able to type in the input. That's just how browsers work. Whether it's a for loop or a PHP server, running intensive tasks slows down the user interface.
-->

Assim que você clicar no botão, o navegador vai travar e você não conseguirá digitar no campo. É assim que os navegadores funcionam. Tarefas intensivas, como um laço `for` ou a execução de um servidor PHP, deixam a interface mais lenta.

<!--
### Initiating web workers
-->

## Como iniciar web workers {#initiating-web-workers}

<!--
Web workers are separate programs that can process heavy tasks outside of the main application. They must be initiated by the main JavaScript program living in the browser tab. Here's how:
-->

Web workers são programas independentes que podem executar tarefas pesadas fora do aplicativo principal. O programa JavaScript principal na aba do navegador precisa iniciá-los. Veja como fazer isso.

```ts
import { consumeAPI, type PHPWorker } from '@php-wasm/universal';
import { spawnPHPWorkerThread } from '@php-wasm/web';

const phpClient = consumeAPI<PHPWorker>(
	await spawnPHPWorkerThread(
		'/worker-thread.js' // URL do arquivo compilado do worker
	)
);
await phpClient.isReady();
await phpClient.run({ code: `<?php echo "Hello from the thread!";` });
```

<!--
The worker script has two jobs. `spawnPHPWorkerThread()` resolves only after the script posts the `worker-script-started` message, and `phpClient.isReady()` resolves only after the script calls the ready callback that `exposeAPI()` returns. Here is a minimal `/worker-thread.js`, written in TypeScript like the [worker in Playground's tests](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts):
-->

O navegador não consegue carregar pacotes npm como `@php-wasm/web` pelo nome. Configure o empacotador para compilar o worker como um ponto de entrada separado do aplicativo e gerar um módulo ES. O carregador do PHP usa `import.meta.url` para localizar o arquivo `.wasm`. Em `spawnPHPWorkerThread()`, informe a URL do arquivo JavaScript gerado para o worker, neste caso `/worker-thread.js`.

Se usar o Vite, siga as [instruções de empacotamento de `@php-wasm/web`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers). Inclua `@php-wasm/web` em `optimizeDeps.exclude` para que o carregador encontre o arquivo `.wasm` durante o desenvolvimento. Configure `assetsInclude` para os arquivos `.dat`, `.so` e `.la`.

Para atender às requisições do [iframe do exemplo de inicialização](/developers/architecture/browser-tab-orchestrates-execution#boot-sequence), o worker precisa de um `PHPRequestHandler`. Ele associa uma URL com [escopo](/developers/architecture/browser-scopes) próprio a cada aba e serve os arquivos de `/www/`. Com `maxPhpInstances: 1`, as requisições usam a mesma instância do PHP que recebeu os arquivos.

O exemplo em TypeScript a seguir usa os mesmos dois sinais do [worker dos testes do Playground](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/web/src/test/playwright/sendmail-worker.ts). A chamada a `spawnPHPWorkerThread()` aguarda a mensagem `worker-script-started`. Já `phpClient.isReady()` aguarda o worker chamar a função `setApiReady` retornada por `exposeAPI()`.

```ts
import { setURLScope } from '@php-wasm/scopes';
import { exposeAPI, PHP, PHPRequestHandler, PHPWorker } from '@php-wasm/universal';
import { loadWebRuntime } from '@php-wasm/web';

const requestHandler = new PHPRequestHandler({
	phpFactory: async () => new PHP(await loadWebRuntime('8.4')),
	documentRoot: '/www/',
	absoluteUrl: setURLScope(self.location.origin, crypto.randomUUID()).href,
	maxPhpInstances: 1,
});
const endpoint = new PHPWorker(requestHandler);
const [setApiReady, setAPIError] = exposeAPI(endpoint);
self.postMessage('worker-script-started');

// Quando o PHP terminar de carregar, sinalize que a API está pronta.
requestHandler
	.getPrimaryPhp()
	.then((php) => endpoint.setPrimaryPHP(php))
	.then(setApiReady, setAPIError);
```

<!--
### Controlling web workers
-->

## Como controlar web workers {#controlling-web-workers}

<!--
Exchanging messages is the only way to control web workers. The main application has no access to functions or variables inside of a web worker. It can only send and receive messages using `worker.postMessage` and `worker.onmessage = function(msg) { }`.
-->

A troca de mensagens é a única forma de controlar web workers. O aplicativo principal não tem acesso às funções ou variáveis do worker. Ele só pode enviar e receber mensagens com `worker.postMessage` e `worker.onmessage = function(msg) { }`.

<!--
This can be tedious, which is why Playground provides a convenient [consumeAPI](/api/universal/function/consumeAPI) function that abstracts the message exchange and exposes specific functions from the web worker. This is why we can call `phpClient.run` in the example above.
-->

Para simplificar essa tarefa, o Playground oferece a função [consumeAPI](/api/universal/function/consumeAPI), que cuida da troca de mensagens e expõe funções específicas do web worker. É isso que permite chamar `phpClient.run` no exemplo anterior.

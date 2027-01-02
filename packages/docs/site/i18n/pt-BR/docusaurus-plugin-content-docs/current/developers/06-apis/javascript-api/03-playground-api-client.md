---
title: Cliente da API do Playground
slug: /developers/apis/javascript-api/playground-api-client
description: Use o cliente da API do WordPress Playground para executar PHP, editar o php.ini e gerenciar arquivos usando JavaScript.
---

<!-- # Playground API Client -->

# Cliente da API do Playground

<!-- The `PlaygroundClient` object implements the `UniversalPHP` interface. All the methods from that interface are also available in Node.js and same-process PHP instances (Playground runs PHP in a web worker). -->

O objeto `PlaygroundClient` implementa a interface `UniversalPHP`. Todos os métodos dessa interface também estão disponíveis em Node.js e em instâncias PHP no mesmo processo (o Playground executa o PHP em um web worker).

<!-- Broadly speaking, you can use the client to perform three types of operations: -->

De modo geral, você pode usar o cliente para realizar três tipos de operações:

- Executar código PHP
- Personalizar o `PHP.ini`
- Gerenciar arquivos e diretórios

<!--
## SharedWorker runtime
-->

## Ambiente de execução com SharedWorker

<!--
`startPlaygroundWeb()` uses a dedicated worker by default. Applications can opt into
sharing one PHP runtime across tabs on the same origin and browser storage partition.
Serve the matching client and remote runtime from the application's own deployment:
-->

Por padrão, `startPlaygroundWeb()` usa um worker dedicado. Seu aplicativo pode compartilhar um ambiente de execução do PHP entre abas da mesma origem e da mesma partição de armazenamento do navegador. Sirva as versões correspondentes do cliente e do ambiente remoto na própria implantação do aplicativo.

```js
const client = await startPlaygroundWeb({
	iframe: document.getElementById('wp'),
	remoteUrl: new URL('/remote.html', window.location.href).href,
	workerMode: 'shared',
	scope: 'my-site',
});
```

<!--
Shared mode requires browser SharedWorker support and an explicit `scope`. Tabs using
the same scope and build share the initialized site; use different scopes for independent
runtimes. Only the initializing connection runs its startup Blueprint. Closing its tab
once initialization finishes does not interrupt the other tabs. The main Playground
website continues to use dedicated workers.
-->

O modo compartilhado requer suporte a SharedWorker no navegador e um `scope` explícito. Abas com o mesmo escopo e a mesma compilação compartilham o site inicializado. Para ter ambientes independentes, use escopos diferentes. Só a conexão que inicializa o ambiente executa o Blueprint de inicialização. Depois que essa etapa termina, fechar a aba não interrompe as demais. O site principal do Playground continua usando workers dedicados.

<!--
By default, both version options use the remote runtime's build version. Applications
that check deployments themselves can pass `sharedWorkerVersion` for the current deployment
and `sharedWorkerClientVersion` for the build loaded by the connecting application. If they
differ, the tab must reload before connecting. A new deployment discovers the previous
worker through localStorage and waits for its shutdown confirmation before replacement.
If that identity is lost or the worker cannot be reached, a replacement may start while
the previous runtime is still running; there is no ownership lock.
-->

Por padrão, as duas opções de versão usam a versão da compilação do ambiente remoto. Aplicativos que verificam as próprias implantações podem passar `sharedWorkerVersion` para a implantação atual e `sharedWorkerClientVersion` para a compilação carregada pelo aplicativo que está se conectando. Se as versões forem diferentes, a aba precisa ser recarregada antes da conexão. Uma nova implantação identifica o worker anterior pelo localStorage e aguarda a confirmação de encerramento antes de substituí-lo. Se essa identificação se perder ou o worker ficar inacessível, o substituto poderá iniciar enquanto o ambiente anterior ainda estiver em execução, pois não há bloqueio de uso exclusivo.

<!--
The embedding application must handle same-origin `playground-reload-required` messages
from its remote iframe and offer a tab reload. The message's `ready` field indicates
whether shutdown is complete; otherwise wait for `playground-runtime-closed` before
allowing reload. A `shared-runtime-retirement-error` message reports a retirement failure.
Validate the message origin and source against the embedded remote iframe.
-->

Antes de tratar qualquer mensagem do iframe remoto, verifique se `event.origin` corresponde à origem do aplicativo e se `event.source` é o `contentWindow` do iframe. Ao receber `playground-reload-required` com `ready: true`, ofereça a opção de recarregar a aba.

Se a mensagem indicar `ready: false`, a próxima ação depende do estado da conexão.

- **A aba já estava conectada.** Mantenha o iframe aberto e aguarde `playground-runtime-closed` antes de liberar a recarga.
- **A aba tentou se conectar durante o encerramento.** A tentativa falha e o iframe fecha o canal de comunicação antes de receber `playground-runtime-closed`. Ofereça a opção de recarregar a aba manualmente para tentar de novo mais tarde, sem depender dessa mensagem.

Se receber `shared-runtime-retirement-error`, informe que houve uma falha no encerramento.

<!--
`await client.shutdownSharedRuntime()` explicitly retires the runtime for all connected
tabs: it rejects new work, drains active operations, flushes OPFS, and disposes PHP. It
rejects if retirement fails and is a no-op in dedicated mode. The
`shouldRunStartupBlueprint()` and `finishSharedRuntimeInitialization()` methods are
internal startup coordination hooks; applications should let `startPlaygroundWeb()` call them.
-->

O comando `await client.shutdownSharedRuntime()` encerra explicitamente o ambiente para todas as abas conectadas. Ele recusa novas tarefas, aguarda o fim das operações em andamento, grava os dados pendentes no OPFS e libera o PHP. Se o encerramento falhar, a promessa será rejeitada. No modo dedicado, o comando não tem efeito. Os métodos `shouldRunStartupBlueprint()` e `finishSharedRuntimeInitialization()` coordenam a inicialização internamente. Deixe que `startPlaygroundWeb()` chame esses métodos.

<!-- ## Running PHP code -->

## Executando código PHP

<!-- The two methods you can use to run PHP code are: -->

Os dois métodos que você pode usar para executar código PHP são:

- [`run()`](#the-run-method) – executa código PHP e retorna a saída
- [`request()`](#the-request-method) – faz uma requisição HTTP para o site

<!-- In Node.js, you can also use the [`cli()`](#the-cli-method) method to run PHP in a CLI mode. -->

No Node.js, você também pode usar o método [`cli()`](#the-cli-method) para executar o PHP no modo CLI.

<!-- ### The run() method -->

<a id="o-método-run"></a>

### O método `run()` {#the-run-method}

import TSDocstring from '@site/src/components/TSDocstring';

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "run" ]} />

<!-- ### The request() method -->

<a id="o-método-request"></a>

### O método `request()` {#the-request-method}

<TSDocstring path={[ "@wp-playground/client", "PlaygroundClient", "request" ]} />

<!-- ## Customizing PHP.ini -->

## Personalizando o `PHP.ini`

<!-- The API client also allows you to change the php.ini file: -->

O cliente da API também permite alterar o arquivo `php.ini`:

```ts
await setPhpIniEntries(client, {
	display_errors: 'On',
	error_reporting: 'E_ALL',
});
```

<!-- ## Managing files and directories -->

## Gerenciando arquivos e diretórios

<!-- The `client` object provides you with a low-level API for managing files and directories in the PHP filesystem: -->

O objeto `client` oferece uma API de baixo nível para gerenciar arquivos e diretórios no sistema de arquivos do PHP:

```ts
await client.mkdirTree('/wordpress/test');
// Crie um arquivo PHP.
await client.writeFile(
	'/wordpress/test/index.php',
	`<?php
     echo "Hello, world!<br/>";
     // Liste os arquivos do diretório atual.
     print_r(glob(__DIR__ . '/*'));
  `
);
// Crie os arquivos 1, 2 e 3.
await client.writeFile('/wordpress/test/1', '');
await client.writeFile('/wordpress/test/2', '');
await client.writeFile('/wordpress/test/3', '');
// Exclua o arquivo 1.
await client.unlink('/wordpress/test/1');
// Abra o arquivo PHP.
await client.goTo('/test/index.php');
```

<!-- For a full list of these methods, consult the PlaygroundClient interface. -->

Para uma lista completa desses métodos, consulte a interface `PlaygroundClient`.

<!-- ## Sending messages to JavaScript -->

## Enviando mensagens para o JavaScript

<!-- You can pass messages from PHP to JavaScript using the `post_message_to_js()` function. It accepts one argument: -->

Você pode enviar mensagens do PHP para o JavaScript usando a função `post_message_to_js()`. Ela aceita um argumento:

<!-- -   `$data` (string) – Data to pass to JavaScript. -->

- `$data` (string) – Dados a serem enviados para o JavaScript.

<!-- For example, here's how you would send a message with a JSON-encoded post ID and title: -->

Por exemplo, veja como enviar uma mensagem com um ID e título de post codificados em JSON:

```TypeScript
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.3'));

php.onMessage(
	// Os dados sempre chegam como uma string.
	function (data: string) {
		// Decodifique o JSON e exiba os dados no console.
		console.log(JSON.parse(data));
	}
);

// Com o listener registrado, envie uma mensagem do PHP para o JavaScript.
await php.runStream({
	code: `<?php
        post_message_to_js(
            json_encode([
                'post_id' => '15',
                'post_title' => 'This is a blog post!'
            ])
        );
    `,
});

// O console exibirá a seguinte mensagem.
// { post_id: '15', post_title: 'This is a blog post!' }
```

<!-- ## The cli() method -->

<a id="o-método-cli"></a>

## O método `cli()` {#the-cli-method}

<!-- In Node.js, you also have access to the `cli()` method that runs PHP in a CLI mode: -->

No Node.js, você também tem acesso ao método `cli()`, que executa o PHP no modo CLI:

```ts
// Execute o PHP no modo CLI.
const response = await client.cli(['php', '-r', 'echo "Hello, world!";']);
console.log(await response.stdoutText);
// O console exibe "Hello, world!"
```

<!-- Once cli() method finishes running, the PHP instance is no* longer usable and should be discarded. This is because PHP internally cleans up all the resources and calls exit(). -->

Depois que o método `cli()` termina de rodar, a instância do PHP não pode mais ser usada e deve ser descartada. Isso ocorre porque o PHP limpa todos os recursos internamente e chama `exit()`.

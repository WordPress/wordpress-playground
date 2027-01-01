---
title: Pacotes universais
slug: /developers/architecture/universal-packages
description: Entenda o que são os pacotes universais no WordPress Playground, por que são importantes e como evitar dependências exclusivas do navegador ou do Node.js.
---

<!--
# Universal packages
-->

# Pacotes universais

<!--
Many WordPress Playground packages are designed to be universal, also known as isomorphic. In this context, a universal package can run in more than one JavaScript environment, most commonly the browser and Node.js, without changing its public API.
-->

Muitos pacotes do WordPress Playground são universais, também chamados de isomórficos. Isso significa que o mesmo pacote pode ser executado em mais de um ambiente JavaScript, geralmente no navegador e no Node.js, sem alterações na API pública.

<!--
This matters because Playground is used in many places:
-->

Essa característica é importante porque o Playground funciona em vários contextos.

<!--
- In the browser at [playground.wordpress.net](https://playground.wordpress.net/).
- In embedded iframes controlled through the JavaScript API.
- In Node.js tools such as `@wp-playground/cli`.
- In build, test, and automation workflows.
-->

- No navegador, em [playground.wordpress.net](https://playground.wordpress.net/).
- Em iframes incorporados e controlados pela API JavaScript.
- Em ferramentas para Node.js, como `@wp-playground/cli`.
- Em fluxos de trabalho de compilação, testes e automação.

<!--
When a package stays universal, the same feature can be reused across those environments. For example, code that prepares a Blueprint, validates a PHP version, or runs PHP through `UniversalPHP` can be shared by browser apps, CLI tools, tests, and documentation examples.
-->

Com um pacote universal, você pode reutilizar a mesma funcionalidade em todos esses ambientes. Por exemplo, aplicativos web, ferramentas de linha de comando, testes e exemplos da documentação podem compartilhar o código que prepara um Blueprint, valida uma versão do PHP ou executa PHP com `UniversalPHP`.

<!--
## Tradeoffs
-->

## Vantagens e limitações

<!--
Universal code is more portable, but it also has to avoid APIs that only exist in one runtime.
-->

O código universal é mais portátil, mas precisa evitar APIs exclusivas de um ambiente de execução.

<!--
Browser-only APIs include:
-->

Veja alguns exemplos de APIs específicas do navegador.

<!--
- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker APIs
-->

- `window`
- `document`
- `DOMParser`
- `localStorage`
- APIs de service workers

<!--
Node.js-only APIs include:
-->

Veja alguns exemplos de APIs específicas do Node.js.

<!--
- `fs`
- `path`
- `process`
- `Buffer`
- Native Node.js streams
-->

- `fs`
- `path`
- `process`
- `Buffer`
- Streams nativos do Node.js

<!--
Using these APIs directly can make a package harder to reuse. A browser app that imports `fs`, or a Node.js script that references `document`, will fail unless a bundler, polyfill, or adapter fills the gap.
-->

Usar essas APIs diretamente pode dificultar a reutilização do pacote. Um aplicativo web que importa `fs` ou um script do Node.js que acessa `document` só funciona se um empacotador, um polyfill ou um adaptador fornecer a funcionalidade que falta.

<!--
## Patterns for universal code
-->

## Padrões para código universal

<!--
Prefer platform-neutral APIs when possible:
-->

Sempre que possível, prefira APIs independentes da plataforma.

<!--
- Use `fetch`, `URL`, `URLSearchParams`, `TextEncoder`, and `TextDecoder` when they fit the task.
- Accept data as arguments instead of reading it from the DOM or file system inside shared code.
- Put browser-specific or Node.js-specific code behind a small adapter.
- Keep environment detection near the edge of the package, not scattered through shared logic.
-->

- Use `fetch`, `URL`, `URLSearchParams`, `TextEncoder` e `TextDecoder` quando forem adequados à tarefa.
- Passe os dados como argumentos para que o código compartilhado não precise lê-los do DOM ou do sistema de arquivos.
- Isole o código específico do navegador ou do Node.js em um pequeno adaptador.
- Concentre a detecção do ambiente nos pontos de entrada do pacote para evitar que ela se espalhe pela lógica compartilhada.

<!--
For example, a shared package can accept a file-like object or a URL instead of reading directly from `document.querySelector()` or `fs.readFileSync()`. The browser entry point can collect the file from an input element, while the Node.js entry point can read it from disk and pass the same kind of data to the shared function.
-->

Por exemplo, um pacote compartilhado pode receber um objeto que representa um arquivo ou uma URL, sem precisar chamar `document.querySelector()` ou `fs.readFileSync()` diretamente. No navegador, o ponto de entrada pode obter o arquivo de um campo de formulário. No Node.js, pode ler o arquivo do disco e passar o mesmo tipo de dado para a função compartilhada.

<!--
For a concrete example of how Playground splits shared APIs from platform adapters, see [PHP.wasm packages](/developers/architecture/php-wasm-packages).
-->

Para ver como o Playground separa as APIs compartilhadas dos adaptadores de plataforma, consulte [Pacotes PHP.wasm](/developers/architecture/php-wasm-packages).

<!--
## Examples
-->

## Exemplos

<!--
A universal helper can build a Playground URL from a Blueprint object because it only needs JavaScript objects and URL APIs:
-->

Uma função auxiliar universal pode criar uma URL do Playground a partir de um objeto Blueprint, pois só precisa de objetos JavaScript e das APIs de URL.

```ts
export function blueprintToUrl(blueprint: Record<string, unknown>): string {
	const url = new URL('https://playground.wordpress.net/');
	url.hash = encodeURIComponent(JSON.stringify(blueprint));
	return url.toString();
}
```

<!--
A browser-specific helper is not universal because it reads from the DOM:
-->

A função a seguir depende do navegador porque lê os dados do DOM.

```ts
export function getBlueprintFromTextarea() {
	return JSON.parse(document.querySelector('textarea')?.value || '{}');
}
```

<!--
A Node.js-specific helper is not universal because it reads from the local file system:
-->

Esta outra função depende do Node.js porque lê os dados do sistema de arquivos local.

```ts
import { readFileSync } from 'fs';

export function getBlueprintFromFile(filePath: string) {
	return JSON.parse(readFileSync(filePath, 'utf8'));
}
```

<!--
Both non-universal examples can still be useful. The key is to keep them in browser or Node.js entry points, and keep the core package logic portable where reuse across Playground environments is expected.
-->

As duas funções específicas de cada ambiente também são úteis. Mantenha cada uma no ponto de entrada do navegador ou do Node.js. Assim, a lógica central do pacote continua portátil e pode ser reutilizada nos diferentes ambientes do Playground.

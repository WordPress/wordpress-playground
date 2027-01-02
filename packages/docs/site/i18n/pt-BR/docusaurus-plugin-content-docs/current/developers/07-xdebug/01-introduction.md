---
title: Usando Xdebug com PHP WASM - Introdução
slug: /developers/xdebug/introduction
description: Depure código PHP executando em WebAssembly no WordPress Playground usando Xdebug, Chrome DevTools e integração com IDE.
---

# Usando Xdebug com PHP WASM

<!--
Xdebug is a debugging extension for PHP that lets you set breakpoints, inspect variables, and step through your code. WordPress Playground includes Xdebug in the WebAssembly-compiled PHP that Playground CLI runs, so you can debug WordPress code with Chrome DevTools or your IDE.
-->

O Xdebug é uma extensão do PHP que permite definir pontos de interrupção, inspecionar variáveis e percorrer o código passo a passo. A CLI do Playground usa uma versão do PHP compilada para WebAssembly que inclui o Xdebug. Assim, você pode depurar o código do WordPress com o Chrome DevTools ou sua IDE.

## Por que Xdebug é importante para PHP WASM

<!--
Debugging PHP code in WebAssembly is different from debugging traditional PHP. Without Xdebug, you can inspect values using functions such as `var_dump()` and `error_log()`. Xdebug gives you a proper debugger with breakpoints, variable inspection, and call stack navigation. These are the same tools you'd use when debugging PHP on a regular server.
-->

A depuração do PHP no WebAssembly tem algumas particularidades. Sem o Xdebug, você pode inspecionar valores com funções como `var_dump()` e `error_log()`. Com ele, você tem acesso aos mesmos recursos de depuração de um servidor convencional, como pontos de interrupção, inspeção de variáveis e navegação pela pilha de chamadas.

## Xdebug no WordPress Playground

Para um início rápido, confira o [guia de primeiros passos com Xdebug](/developers/xdebug/xdebug-getting-started) es

Veja o que você vai aprender.

<!--
- Start Playground CLI with Xdebug enabled
- Debug a WordPress hook in a sample plugin with VS Code or PhpStorm
- Try the experimental Chrome DevTools debugger
-->

- Iniciar a CLI do Playground com o Xdebug ativado.
- Depurar um gancho do WordPress em um plugin de exemplo com o VS Code ou o PhpStorm.
- Experimentar o depurador do Chrome DevTools.

## Duas abordagens de depuração

O WordPress Playground suporta duas maneiras de depurar com Xdebug:

<!--
**Chrome DevTools** (experimental): Debug directly in your browser without any IDE setup. Great for quick debugging sessions or when you want to see everything in one place.
-->

**Chrome DevTools** (experimental) — Depure diretamente no navegador sem configurar uma IDE. Essa opção é útil para sessões rápidas ou para ver tudo em um só lugar.

<!--
**IDE integration**: Use VS Code or PhpStorm with full IDE features, including code navigation, project-wide search, and advanced breakpoint conditions. Better for complex debugging scenarios.
-->

**Integração com a IDE** — Use o VS Code ou o PhpStorm para navegar pelo código, pesquisar em todo o projeto e definir condições avançadas nos pontos de interrupção. Essa opção é indicada para casos mais complexos.

## O que você precisará

- Node.js instalado
- Navegador Chrome ou Chromium (para depuração DevTools)
- Visual Studio Code ou PhpStorm (para depuração IDE, opcional)
- Familiaridade básica com desenvolvimento de plugins WordPress

**Próximo**: [Primeiros Passos com Xdebug →](/developers/xdebug/xdebug-getting-started)

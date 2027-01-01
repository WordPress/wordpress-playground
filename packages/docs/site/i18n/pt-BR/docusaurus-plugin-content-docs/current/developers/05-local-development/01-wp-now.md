---
title: wp-now
description: Migre do wp-now para a CLI do WordPress Playground e veja os comandos equivalentes para escolher a versão do PHP, executar Blueprints e redefinir o site.
slug: /developers/local-development/wp-now
orphan: true
---

<div class="callout callout-warning">

<!--
**Package deprecated**
-->

**Pacote descontinuado**

<!--
The NPM package @wp-now/wp-now is deprecated and won't receive updates in the future. To use a command-line tool in your developer workflow, use the NPM package `@wp-playground/cli`.
-->

O pacote npm @wp-now/wp-now foi descontinuado e não receberá mais atualizações. Para trabalhar com a linha de comando durante o desenvolvimento, use o pacote npm `@wp-playground/cli`.

</div>

<!--
# wp-now NPM package
-->

# Pacote npm wp-now

<!--
[`@wp-now/wp-now`](https://www.npmjs.com/package/@wp-now/wp-now) is deprecated.
Use [Playground CLI](/developers/local-development/wp-playground-cli) instead.
It uses the same WordPress Playground runtime and is maintained in the main
WordPress Playground repository.
-->

O pacote [`@wp-now/wp-now`](https://www.npmjs.com/package/@wp-now/wp-now) foi descontinuado. Migre para a [CLI do Playground](/developers/local-development/wp-playground-cli), que usa o mesmo ambiente de execução do WordPress Playground e é mantida no repositório principal do projeto.

<!--
## Migrate to Playground CLI
-->

## Como migrar para a CLI do Playground

<!--
The familiar wp-now workflow maps to the Playground CLI `start` command:
-->

Veja como executar as tarefas do wp-now com o comando `start` da CLI do Playground.

| wp-now                                                  | Playground CLI                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |

<!--
`@wp-playground/cli start` automatically detects whether the selected directory
is a plugin, theme, `wp-content` directory, or WordPress installation. When it
manages the WordPress root directory, it persists the site in
`~/.wordpress-playground/sites/<path-hash>/`. If the selected directory is a full
WordPress installation, that directory becomes the persistent store instead.
-->

O comando `@wp-playground/cli start` detecta automaticamente se o diretório selecionado contém um plugin, um tema, um diretório `wp-content` ou uma instalação do WordPress. Quando a CLI gerencia o diretório raiz do WordPress, ela salva o site em `~/.wordpress-playground/sites/<path-hash>/`. Se o diretório selecionado já contém uma instalação completa do WordPress, a CLI salva os dados nesse próprio diretório.

<!--
For manual mounts, automation, or CI workflows, use the lower-level
`@wp-playground/cli server` command. See the
[Playground CLI documentation](/developers/local-development/wp-playground-cli)
for details.
-->

Para montagens manuais, automações ou fluxos de integração contínua, use o comando de baixo nível `@wp-playground/cli server`. Veja mais detalhes na [documentação da CLI do Playground](/developers/local-development/wp-playground-cli).

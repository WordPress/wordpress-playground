---
title: Usando a Skill de Agente do WordPress Playground
slug: /guides/agent-skill-wp-playground
description: Instale e use a skill wp-playground para automatizar fluxos de trabalho do WordPress Playground com seu agente de codificação.
---

<!--
# Using the WordPress Playground Agent Skill
-->

# Usando a Skill de Agente do WordPress Playground

<!--
Want an AI assistant that already knows how to spin up WordPress instances, run Blueprints, and debug plugins? The **wp-playground** agent skill teaches coding agents the WordPress Playground CLI and browser workflows. You describe what you need in plain language. The agent handles the commands.
-->

Quer um assistente de IA que já saiba como iniciar instâncias do WordPress, executar Blueprints e depurar plugins? A skill de agente **wp-playground** ensina aos agentes de codificação os fluxos de trabalho do CLI e navegador do WordPress Playground. Você descreve o que precisa em linguagem natural. O agente cuida dos comandos.

<!--
Your coding agent reads the skill reference — a document with CLI flags, procedures, and troubleshooting steps — before responding. This ensures Playground commands run correctly.
-->

Seu agente de codificação lê a referência da skill — um documento com flags do CLI, procedimentos e etapas de solução de problemas — antes de responder. Isso garante que os comandos do Playground sejam executados corretamente.

<!--
## Prerequisites
-->

## Pré-requisitos

<!--
Before installing the skill, confirm you have:

| Requirement | Minimum version       | Check command   |
| ----------- | --------------------- | --------------- |
| Node.js     | 20.18                 | `node -v`       |
| npm / npx   | Included with Node.js | `npx --version` |
-->

Antes de instalar a skill, confirme que você tem:

| Requisito | Versão mínima        | Comando de verificação |
| --------- | -------------------- | ---------------------- |
| Node.js   | 22.20                | `node -v`              |
| npm / npx | Incluído com Node.js | `npx --version`        |

<!--
The `npx skills` CLI needs Node.js 22.20 or later. The Playground CLI itself runs on Node.js 20.18 or later.
-->

A CLI `npx skills` requer Node.js 22.20 ou posterior. Para executar também a CLI do Playground, confira os [requisitos da versão atual](/developers/local-development/wp-playground-cli).

<!--
You also need a coding agent that supports agent skills: Antigravity, Claude Code, Codex, Copilot, Cursor, or Gemini CLI. Make sure your CLI or IDE runs the latest version. Output quality depends on your chosen model.
-->

Você também precisa de um agente de codificação que suporte skills de agente: Antigravity, Claude Code, Codex, Copilot, Cursor ou Gemini CLI. Certifique-se de que seu CLI ou IDE execute a versão mais recente. A qualidade da saída depende do modelo escolhido.

<!--
## Installation
-->

## Instalação

<!--
### 1. Install via terminal
-->

### 1. Instalar via terminal

<!--
Install the skill using the `npx skills` CLI. Add the `blueprint` skill too: the wp-playground skill hands Blueprint authoring to it.
-->

Instale a skill com a CLI `npx skills`. Inclua também a skill `blueprint`, que a wp-playground usa para criar Blueprints.

```bash
npx skills add wordpress/agent-skills --skill wp-playground blueprint
```

<!--
The CLI asks which coding agents to install to, and whether to install in the project or globally. In a project install, Claude Code skills go into `.claude/skills/`. Codex, Cursor, GitHub Copilot, Gemini CLI, and Antigravity share `.agents/skills/`.
-->

A CLI pergunta quais agentes de programação você usa e se deseja instalar as skills no projeto ou globalmente. No projeto, o Claude Code usa `.claude/skills/`. Codex, Cursor, GitHub Copilot, Gemini CLI e Antigravity compartilham `.agents/skills/`.

<!--
### 2. Install manually
-->

### 2. Instalação manual

<!--
Without `--skills`, the install command installs all skills. It replaces each matching skill folder, so back up any local changes in those folders first. To install only `wp-playground` and `blueprint`, add `--skills=wp-playground,blueprint` to the install command.
-->

Sem `--skills`, o comando instala todas as skills e substitui as pastas correspondentes. Faça antes uma cópia de segurança das alterações locais nessas pastas. Para instalar apenas `wp-playground` e `blueprint`, acrescente `--skills=wp-playground,blueprint` ao comando de instalação.

```bash
# Clone agent-skills
git clone https://github.com/WordPress/agent-skills.git
cd agent-skills

# Build the distribution
node shared/scripts/skillpack-build.mjs --clean --targets=codex,vscode,claude,cursor,antigravity

# Install into your WordPress project
node shared/scripts/skillpack-install.mjs --dest=../your-wp-project --targets=codex,vscode,claude,cursor,antigravity

# Go to your WordPress project
cd ../your-wp-project
```

<!--
This copies all skills, including `blueprint`, into:
-->

Esse procedimento copia todas as skills, inclusive `blueprint`, para os diretórios a seguir.

<!--
- `.github/skills/` for VS Code / GitHub Copilot
- `.claude/skills/` for Claude Code
- `.cursor/skills/` for Cursor
- `.agents/skills/` for Antigravity and Gemini CLI
- `.codex/skills/` for Codex
-->

- `.github/skills/` para VS Code e GitHub Copilot
- `.claude/skills/` para Claude Code
- `.cursor/skills/` para Cursor
- `.agents/skills/` para Antigravity e Gemini CLI
- `.codex/skills/` para Codex

<!--
After a manual install, verify that the skill directory exists for your agent:
-->

Após a instalação manual, verifique se o diretório da skill existe para seu agente.

<!--
| Agent          | Skill directory                 |
| -------------- | ------------------------------- |
| Claude Code    | `.claude/skills/wp-playground/` |
| Gemini CLI     | `.agents/skills/wp-playground/` |
| GitHub Copilot | `.github/skills/wp-playground/` |
| Cursor         | `.cursor/skills/wp-playground/` |
| Antigravity    | `.agents/skills/wp-playground/` |
| Codex          | `.codex/skills/wp-playground/`  |
-->

| Agente         | Diretório da skill              |
| -------------- | ------------------------------- |
| Claude Code    | `.claude/skills/wp-playground/` |
| Gemini CLI     | `.agents/skills/wp-playground/` |
| GitHub Copilot | `.github/skills/wp-playground/` |
| Cursor         | `.cursor/skills/wp-playground/` |
| Antigravity    | `.agents/skills/wp-playground/` |
| Codex          | `.codex/skills/wp-playground/`  |

<!--
After a project install with `npx skills`, check `.claude/skills/wp-playground/` for Claude Code and `.agents/skills/wp-playground/` for the other agents. A global install puts skills in your home directory instead. Run `npx skills list`, or `npx skills ls -g` for a global install, to see what is installed.
-->

Se você usou `npx skills` no projeto, confira `.claude/skills/wp-playground/` para o Claude Code e `.agents/skills/wp-playground/` para os demais agentes. A instalação global usa seu diretório pessoal. Execute `npx skills list` para listar as skills do projeto ou `npx skills ls -g` para as globais.

<!--
Some agents also support listing skills directly:

```bash
# Claude Code
claude /skills

# Gemini CLI
gemini /skills list
```
-->

Alguns agentes também suportam listar skills diretamente:

```bash
# Claude Code
claude /skills

# Gemini CLI
gemini /skills list
```

<!--
## Use the skill in the terminal
-->

## Usar a skill no terminal

<!--
With the skill installed, describe your WordPress environment to your coding agent. The agent builds the Blueprint, runs the CLI commands, and starts the server.
-->

Com a skill instalada, descreva seu ambiente WordPress para seu agente de codificação. O agente constrói o Blueprint, executa os comandos do CLI e inicia o servidor.

<!--
Open your coding agent in the terminal and type your request:

```
> Run a WordPress instance with my plugin mounted
```
-->

Abra seu agente de codificação no terminal e digite sua solicitação:

```
> Execute uma instância WordPress com meu plugin montado
```

<!--
The agent reads the skill reference, detects your project layout, and runs `server --auto-mount`. The instance starts at `http://localhost:9400`.
-->

O agente lê a referência da skill, detecta o layout do seu projeto e executa `server --auto-mount`. A instância inicia em `http://localhost:9400`.

<!--
### Generating content on the fly
-->

### Gerando conteúdo dinamicamente

<!--
Need sample data for testing or a demo? Describe the content structure you want:

```
> Run a WordPress with 10 published posts
```
-->

Precisa de dados de exemplo para testes ou demonstração? Descreva a estrutura de conteúdo que você quer:

```
> Execute um WordPress com 10 posts publicados
```

<!--
The agent creates a Blueprint with a `runPHP` step that generates the posts using `wp_insert_post()`.
-->

O agente cria um Blueprint com um passo `runPHP` que gera os posts usando `wp_insert_post()`.

<!--
More examples:

```
> Run a WordPress with 3 users where each user has 3 posts
```

```
> Start a WordPress instance with 5 pages and a custom menu linking to all of them
```

```
> Create a WordPress site with 20 posts across 4 categories
```
-->

Mais exemplos:

```
> Execute um WordPress com 3 usuários onde cada usuário tem 3 posts
```

```
> Inicie uma instância WordPress com 5 páginas e um menu personalizado linkando todas elas
```

```
> Crie um site WordPress com 20 posts em 4 categorias
```

<!--
Each prompt produces a complete Blueprint that runs locally, handling user creation, role assignment, post generation, and taxonomy setup through Blueprint steps.
-->

Cada prompt produz um Blueprint completo que roda localmente, gerenciando criação de usuários, atribuição de funções, geração de posts e configuração de taxonomias através dos passos do Blueprint.

<!--
### Version compatibility testing
-->

### Testes de compatibilidade de versão

<!--
Does your plugin work on older PHP versions? Ask directly:

```
> Test my plugin on WordPress 6.3 with PHP 7.4
```

```
> Run my theme on the latest WordPress nightly with PHP 8.5
```
-->

Seu plugin funciona em versões mais antigas do PHP? Pergunte diretamente:

```
> Teste meu plugin no WordPress 6.3 com PHP 7.4
```

```
> Execute meu tema no último WordPress nightly com PHP 8.5
```

<!--
The agent adds `--wp` and `--php` flags to match your request. Common combinations:

| Scenario          | What to ask                                                 |
| ----------------- | ----------------------------------------------------------- |
| Latest stable     | "Run a WordPress instance" (defaults to latest WP, PHP 8.3) |
| Minimum supported | "Test my plugin on WordPress 6.3 with PHP 7.4"              |
| Upcoming release  | "Run the WordPress nightly build"                           |
| Legacy PHP        | "Start WordPress with PHP 7.4"                              |
-->

O agente adiciona as flags `--wp` e `--php` para corresponder à sua solicitação. Combinações comuns:

| Cenário            | O que pedir                                                    |
| ------------------ | -------------------------------------------------------------- |
| Última estável     | "Execute uma instância WordPress" (padrão: último WP, PHP 8.3) |
| Mínima suportada   | "Teste meu plugin no WordPress 6.3 com PHP 7.4"                |
| Próximo lançamento | "Execute o WordPress nightly build"                            |
| PHP legado         | "Inicie WordPress com PHP 7.4"                                 |

<!--
### Complex scenarios
-->

### Cenários complexos

<!--
Combine multiple requirements in a single prompt:

```
> Create a WordPress site with WooCommerce, 3 product categories,
  10 sample products, and 2 customer accounts — running on PHP 8.2
```

```
> Run a WordPress instance with my plugin mounted, debug mode enabled,
  and 5 test posts that include featured images
```
-->

Combine múltiplos requisitos em um único prompt:

```
> Crie um site WordPress com WooCommerce, 3 categorias de produtos,
  10 produtos de exemplo e 2 contas de clientes — rodando no PHP 8.2
```

```
> Execute uma instância WordPress com meu plugin montado, modo debug habilitado
  e 5 posts de teste que incluam imagens destacadas
```

<!--
The agent breaks these into the right sequence of Blueprint steps and CLI flags. Each request produces a fully configured, running instance.
-->

O agente divide isso na sequência correta de passos do Blueprint e flags do CLI. Cada solicitação produz uma instância totalmente configurada e em execução.

<!--
## How the skill works
-->

## Como a skill funciona

<!--
The wp-playground skill is a set of Markdown files that your coding agent loads into its context when your request matches Playground-related patterns. The skill includes:
-->

A skill wp-playground reúne arquivos Markdown que o agente de programação carrega no contexto quando você pede algo relacionado ao Playground. Conheça os principais arquivos.

<!--
- **SKILL.md** — The routing procedure: it identifies the workflow you need and loads only the matching reference, plus guardrails, verification checks, and failure modes.
- **references/cli.md** — Local runs with `@wp-playground/cli`: server, mounts, Blueprint execution, snapshots, and version switching.
- **references/debugging.md** — Xdebug setup, path mapping, logs, and stuck CLI runs.
- **references/website.md** — Browser-only workflows on playground.wordpress.net, such as Blueprint URLs and share links.
-->

- **SKILL.md** — Identifica o fluxo de trabalho e carrega apenas a referência necessária, com precauções, verificações e possíveis falhas.
- **references/cli.md** — Explica como usar `@wp-playground/cli` localmente para iniciar o servidor, montar diretórios, executar Blueprints, criar cópias do site e alternar versões.
- **references/debugging.md** — Explica a configuração do Xdebug, o mapeamento de caminhos, os registros e como resolver travamentos da CLI.
- **references/website.md** — Descreve tarefas no navegador em playground.wordpress.net, como criar URLs de Blueprints e links de compartilhamento.

<!--
The `references/webmcp.md`, `references/mcp.md`, and `references/sites-api.md` files cover the ways an agent can work with an open Playground site. Blueprint structure, steps, and authoring live in the separate `blueprint` skill, which the wp-playground skill uses for any Blueprint work.
-->

Os arquivos `references/webmcp.md`, `references/mcp.md` e `references/sites-api.md` explicam como um agente pode trabalhar com um site aberto no Playground. A skill `blueprint` trata da estrutura, das etapas e da criação de Blueprints. A wp-playground recorre a ela para todas as tarefas relacionadas a Blueprints.

<!--
Your coding agent reads the files it needs before generating commands, ensuring correct flags and warning you about common pitfalls.
-->

Antes de gerar os comandos, o agente lê os arquivos necessários para escolher as opções corretas e avisar sobre problemas comuns.

<!--
## Next steps
-->

## Próximos passos

<!--
- [WordPress Playground for Plugin Developers](/guides/for-plugin-developers) — Showcase and develop plugins with Playground
- [WordPress Playground for Theme Developers](/guides/for-theme-developers) — Build and demo themes using Playground
- [Playground documentation](/) — Full reference for APIs, architecture, and advanced configuration
-->

- [WordPress Playground para quem desenvolve plugins](/guides/for-plugin-developers) — Desenvolva e apresente plugins com o Playground.
- [WordPress Playground para quem desenvolve temas](/guides/for-theme-developers) — Crie e demonstre temas com o Playground.
- [Documentação do Playground](/) — Consulte as APIs, a arquitetura e as configurações avançadas.

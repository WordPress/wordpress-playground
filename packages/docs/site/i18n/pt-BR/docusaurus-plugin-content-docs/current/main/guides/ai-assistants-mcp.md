---
title: Use o WordPress Playground com assistentes de IA através do MCP
slug: /guides/ai-assistants-mcp
description: Saiba quando usar o servidor MCP do WordPress Playground, como ele difere da Playground CLI e como executar demonstrações do WordPress no navegador com um assistente de IA.
---

<!--
# Use WordPress Playground with AI assistants through MCP
-->

# Use o WordPress Playground com assistentes de IA através do MCP

<!--
The WordPress Playground MCP server lets an AI assistant connect to a real Playground site running in your browser. After the connection is open, you can ask the assistant to navigate WordPress, inspect pages, reproduce issues, and explain what it finds.
-->

O servidor MCP do WordPress Playground permite que um assistente de IA se conecte a um site real do Playground em execução no seu navegador. Depois que a conexão é estabelecida, você pode pedir ao assistente para navegar pelo WordPress, inspecionar páginas, reproduzir problemas e explicar o que encontra.

<!--
Use this guide to configure the MCP server and work with Playground through natural language. For background on the architecture, see [Connect AI coding agents to WordPress Playground with MCP](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/).
-->

Use este guia para configurar o servidor MCP e trabalhar com o Playground usando linguagem natural. Para saber mais sobre a arquitetura, consulte [Connect AI coding agents to WordPress Playground with MCP](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/).

<!--
MCP is most useful when the site itself matters: a saved Playground, a persistent browser-backed site, a My WordPress-style site, or a demo where you want the assistant to act like a remote control for the browser. If you are working from a terminal-based coding agent and you mainly need local automation, the Playground CLI is usually simpler and less ambiguous.
-->

O MCP é mais útil quando o próprio site importa: um Playground salvo, um site persistente baseado no navegador, um site no estilo My WordPress ou uma demonstração em que você quer que o assistente atue como um controle remoto do navegador. Se você estiver trabalhando a partir de um agente de código baseado em terminal e precisar principalmente de automação local, a Playground CLI costuma ser mais simples e menos ambígua.

<!--
## What MCP adds to Playground
-->

## O que o MCP adiciona ao Playground

<!--
MCP, or Model Context Protocol, gives your AI assistant control over the Playground site that is open in your browser. Instead of only describing a task, the assistant can act on the site:
-->

O MCP, ou Model Context Protocol, dá ao seu assistente de IA controle sobre o site do Playground aberto no seu navegador. Em vez de apenas descrever uma tarefa, o assistente pode agir sobre o site:

<!--
- Get the exact Playground URL to open in your browser
- List your available Playground sites
- Open, rename, or save a Playground site
- Open another browser-managed Playground site in a new tab
- Navigate to WordPress admin and front-end URLs
- Follow redirects and report the final URL
- Make authenticated WordPress REST API requests
- Read and write files inside the Playground filesystem
- Run PHP inside the Playground site
- Request pages and inspect the response
- List the emails the site has sent
-->

- Obter a URL exata do Playground para abrir no navegador.
- Listar os sites disponíveis no Playground.
- Abrir, renomear ou salvar um site.
- Abrir outro site gerenciado pelo navegador em uma nova aba.
- Acessar a área administrativa e as páginas públicas do WordPress.
- Seguir redirecionamentos e informar a URL final.
- Fazer requisições autenticadas à API REST do WordPress.
- Ler e gravar arquivos no sistema de arquivos do Playground.
- Executar PHP no site.
- Solicitar páginas e examinar a resposta.
- Listar os e-mails enviados pelo site.

<!--
This is especially useful when the task depends on the browser state: logged-in admin screens, settings pages, REST API requests, and redirects.
-->

Isso é especialmente útil quando a tarefa depende do estado do navegador: telas administrativas com sessão iniciada, páginas de configurações, solicitações à API REST e redirecionamentos.

<!--
## Good use cases for MCP
-->

## Bons casos de uso para o MCP

<!--
Use MCP when you want an assistant to work with a visible, browser-managed WordPress site:
-->

Use o MCP quando você quiser que um assistente trabalhe com um site WordPress visível e gerenciado pelo navegador:

<!--
- Guide you through a settings screen: "Show me how to configure this WooCommerce option."
- Create a browser-based demo: "Build a simple recipe page and show me the result."
- Build a block theme: "Create a block theme with a custom header and front-page template, activate it, and show me the result."
- Work with a persistent site: "Use my saved Playground site" or "Use my site on My WordPress."
- Reproduce a bug: "Follow these steps and summarize the error."
- Test a redirect or URL: "Open this page and tell me where the browser ends up."
- Inspect a running site: "Find the admin screen that matches this plugin feature."
-->

- Orientar você por uma tela de configurações: "Mostre-me como configurar esta opção do WooCommerce."
- Criar uma demonstração baseada no navegador: "Crie uma página de receita simples e mostre-me o resultado."
- Criar um tema de blocos: "Crie um tema de blocos com um cabeçalho personalizado e um modelo de página inicial, ative-o e mostre o resultado."
- Trabalhar com um site persistente: "Use o meu site do Playground salvo" ou "Use meu site no My WordPress."
- Reproduzir um bug: "Siga estes passos e resuma o erro."
- Testar um redirecionamento ou uma URL: "Abra esta página e diga-me onde o navegador termina."
- Inspecionar um site em execução: "Encontre a tela administrativa correspondente a este recurso do plugin."

<!--
MCP is less useful when the job is mostly local automation, such as running the same Blueprint repeatedly, mounting a plugin from your filesystem, or testing a version matrix. Use the Playground CLI for those workflows or [write tests using `runCLI`](/guides/e2e-testing-with-playwright#first-test-file).
-->

O MCP é menos útil para automações locais, como executar o mesmo Blueprint várias vezes, montar um plugin do sistema de arquivos ou testar uma matriz de versões. Para essas tarefas, use a CLI do Playground ou [escreva testes com `runCLI`](/guides/e2e-testing-with-playwright#first-test-file).

<!--
## Before you start
-->

## Antes de começar

<!--
You need:
-->

Você precisa de:

<!--
- Node.js and npm installed on the same computer as your browser, with `npx` available to your AI assistant
- An AI assistant or coding agent that supports local stdio MCP servers, configured using the [setup instructions below](#set-up-the-mcp-server)
-->

- Node.js e npm instalados no mesmo computador que o seu navegador, com `npx` disponível para o seu assistente de IA
- Um assistente de IA ou agente de código compatível com servidores MCP locais via stdio, configurado conforme as [instruções abaixo](#set-up-the-mcp-server)

<!--
You do not need to open Playground or create a site beforehand. During connection, your assistant provides the Playground URL to open in your browser. The default URL starts a temporary site you can use for testing.
-->

Você não precisa abrir o Playground nem criar um site antes de começar. Durante a conexão, seu assistente fornece a URL do Playground para abrir no navegador. A URL padrão inicia um site temporário que você pode usar para testes.

<!--
<div class="callout callout-tip">

**Save important demos first**

If you are preparing a demo, ask your assistant to save the current Playground site to browser storage before making many changes. Saved Playgrounds can be reopened from the Playground Launch Panel.

</div>
-->

<div class="callout callout-tip">

**Salve as demonstrações importantes primeiro**

<!--
If you are preparing a demo, ask your assistant to save the current Playground site to browser storage before making many changes. Saved Playgrounds can be reopened from **Your Playgrounds** in the Dock.
-->

Se estiver preparando uma demonstração, peça ao assistente que salve o site no navegador antes de fazer muitas alterações. Para reabrir um site salvo, acesse **Your Playgrounds** no Dock.

</div>

<!--
<div class="callout callout-warning">

**Confirm which site the assistant is using**

You can have multiple Playground sites and multiple connected browser tabs. You can also connect more than one server or browser automation tool to the same assistant. That flexibility is useful, but it can get confusing. Before making changes, ask the assistant to list the connected sites and confirm the active site name.

</div>
-->

<div class="callout callout-warning">

**Confirme qual site o assistente está usando**

Você pode ter vários sites do Playground e várias abas de navegador conectadas. Você também pode conectar mais de um servidor ou ferramenta de automação de navegador ao mesmo assistente. Essa flexibilidade é útil, mas pode gerar confusão. Antes de fazer alterações, peça ao assistente para listar os sites conectados e confirmar o nome do site ativo.

</div>

<!--
## Set up the MCP server
-->

## Configure o servidor MCP {#set-up-the-mcp-server}

<!--
Choose the configuration for your AI assistant. The assistant starts `@wp-playground/mcp` as a local process and communicates with it over stdio.
-->

Escolha a configuração para o seu assistente de IA. O assistente inicia `@wp-playground/mcp` como um processo local e se comunica com ele via stdio.

<!--
By default, the MCP server works with the Playground website at `playground.wordpress.net` and does not connect to My WordPress. To use a My WordPress site, add `--url=https://my.wordpress.net/` after `@wp-playground/mcp`, in the command or in the `args` list.
-->

Por padrão, o servidor MCP usa o site do Playground em `playground.wordpress.net` e não se conecta ao My WordPress. Para usar um site do My WordPress, adicione `--url=https://my.wordpress.net/` após `@wp-playground/mcp` no comando ou na lista `args`.

<!--
### Claude Code
-->

### Claude Code

<!--
Run this command in your terminal:
-->

Execute este comando no terminal:

<!--
```bash
claude mcp add --transport stdio --scope user wordpress-playground -- npx -y @wp-playground/mcp
```
-->

```bash
claude mcp add --transport stdio --scope user wordpress-playground -- npx -y @wp-playground/mcp
```

<!--
Use `--scope user` to make the server available across your projects, or `--scope local` for the current project only.
-->

Use `--scope user` para disponibilizar o servidor em todos os seus projetos ou `--scope local` apenas no projeto atual.

<!--
### Codex
-->

### Codex

<!--
Run this command in your terminal:
-->

Execute este comando no terminal:

<!--
```bash
codex mcp add wordpress-playground -- npx -y @wp-playground/mcp
```
-->

```bash
codex mcp add wordpress-playground -- npx -y @wp-playground/mcp
```

<!--
### JSON configuration
-->

### Configuração JSON

<!--
For Claude Code, add the following to `.mcp.json` in your project. For Claude Desktop, add it to `claude_desktop_config.json`. If the file already has an `mcpServers` object, add the `wordpress-playground` entry to it.
-->

Para o Claude Code, adicione o conteúdo abaixo ao arquivo `.mcp.json` do seu projeto. Para o Claude Desktop, adicione-o ao arquivo `claude_desktop_config.json`. Se o arquivo já tiver um objeto `mcpServers`, adicione a entrada `wordpress-playground` a ele.

<!--
```json
{
    "mcpServers": {
        "wordpress-playground": {
            "command": "npx",
            "args": ["-y", "@wp-playground/mcp"]
        }
    }
}
```
-->

```json
{
	"mcpServers": {
		"wordpress-playground": {
			"command": "npx",
			"args": ["-y", "@wp-playground/mcp"]
		}
	}
}
```

<!--
After saving the configuration, restart your assistant if needed to load the server, then follow the connection steps below. You do not need to start the MCP server separately.
-->

Depois de salvar a configuração, reinicie o assistente, se necessário, para carregar o servidor e siga as etapas de conexão abaixo. Você não precisa iniciar o servidor MCP separadamente.

<!--
## Connect an AI assistant to the Playground MCP
-->

## Conecte um assistente de IA ao MCP do Playground

<!--
1. Open your AI assistant.
2. Ask it to connect to WordPress Playground:

   ```text
   Open WordPress Playground and connect it to the MCP server.
   ```

3. The assistant should provide or open a Playground URL that includes an `mcp-port` parameter.
4. Open that URL in your browser if the assistant does not open it automatically.
5. Ask the assistant to list the available Playground sites:

   ```text
   List my available Playground sites and tell me which one is active.
   ```

6. Choose the Playground site you want to use:

   ```text
   Use my saved WooCommerce demo site and open the WordPress admin dashboard.
   ```
-->

1. Abra o seu assistente de IA.
2. Peça a ele para se conectar ao WordPress Playground:

    ```text
    Abra o WordPress Playground e conecte-o ao servidor MCP.
    ```

3. O assistente deve fornecer ou abrir uma URL do Playground que inclui um parâmetro `mcp-port`.
4. Abra essa URL no seu navegador caso o assistente não a abra automaticamente.
5. Peça ao assistente para listar os sites do Playground disponíveis:

    ```text
    Liste os meus sites do Playground disponíveis e diga-me qual está ativo.
    ```

6. Escolha o site do Playground que você quer usar:

    ```text
    Use o meu site de demonstração do WooCommerce salvo e abra o painel administrativo do WordPress.
    ```

<!--
If the assistant says no browser tab is connected, open the MCP Playground URL it provides and try again.
-->

Se o assistente disser que nenhuma aba do navegador está conectada, abra a URL do Playground MCP que ele fornece e tente novamente.

<!--
## MCP vs CLI
-->

## MCP vs CLI

<!--
WordPress Playground has two complementary products: the Playground website and the Playground CLI. The website is the browser experience at [playground.wordpress.net](https://playground.wordpress.net/). The CLI is the local environment for development, scripting, and CI workflows.
-->

O WordPress Playground tem dois produtos complementares: o site do Playground e a Playground CLI. O site é a experiência no navegador em [playground.wordpress.net](https://playground.wordpress.net/). A CLI é o ambiente local para fluxos de trabalho de desenvolvimento, scripts e CI.

<!--
The choice depends on what you want the AI assistant to control.
-->

A escolha depende do que você quer que o assistente de IA controle.

<!--
With MCP, the assistant can make authenticated WordPress REST API requests to the connected site without manually configuring authentication. It can also use the `playground_navigate` tool to change the page displayed in the browser and report the final URL after redirects.
-->

Com o MCP, o assistente pode fazer solicitações autenticadas à API REST do WordPress no site conectado sem configurar a autenticação manualmente. Ele também pode usar a ferramenta `playground_navigate` para alterar a página exibida no navegador e informar a URL final após os redirecionamentos.

<!--
From the CLI, comparable HTTP requests usually require a tool such as `curl` and are unauthenticated unless you configure authentication yourself. The CLI also does not control the page displayed in a user's browser.
-->

Na CLI, solicitações HTTP equivalentes normalmente exigem uma ferramenta como `curl` e não são autenticadas, a menos que você configure a autenticação. A CLI também não controla a página exibida no navegador do usuário.

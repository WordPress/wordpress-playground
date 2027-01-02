---
slug: /contributing/code
title: Contribuições de código
description: Um guia para contribuições de código, cobrindo como fazer um fork do repositório, configurar um ambiente local e enviar um pull request.
---

<!--
# Code contributions
-->

# Contribuições de código

<!--
Like all WordPress projects, Playground uses GitHub to manage code and track issues. The main repository is at [https://github.com/WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) and the Playground Tools repository is at [https://github.com/WordPress/playground-tools/](https://github.com/WordPress/playground-tools/).
-->

Como todos os projetos WordPress, o Playground usa o GitHub para gerenciar o código e rastrear problemas. O repositório principal está em [https://github.com/WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) e o repositório de Ferramentas do Playground está em [https://github.com/WordPress/playground-tools/](https://github.com/WordPress/playground-tools/).

<!--
<div class="callout callout-info">

**Contribute to Playground Tools**

This guide includes links to the main repository, but all the steps and options apply for both. If you're interested in the plugins or local development tools—start there.

</div>
-->

<div class="callout callout-info">

**Contribua para as ferramentas do Playground**

<!--
This guide includes links to the main repository, but all the steps and options apply for both. If you're interested in the plugins or [local development](/developers/local-development/) tools—start there.
-->

Este guia traz links para o repositório principal, mas as etapas e opções se aplicam aos dois repositórios. Se você tem interesse nos plugins ou nas ferramentas de [desenvolvimento local](/developers/local-development/), comece por lá.

</div>

<!--
Browse [the list of open issues](https://github.com/wordpress/wordpress-playground/issues) to find what to work on. The [`Good First Issue`](https://github.com/wordpress/wordpress-playground/issues?q=is%3Aopen+is%3Aissue+label%3A%22Good+First+Issue%22) label is a recommended starting point for first-time contributors.
-->

Navegue pela [lista de issues abertas](https://github.com/wordpress/wordpress-playground/issues) para encontrar no que trabalhar. A etiqueta [`Good First Issue`](https://github.com/wordpress/wordpress-playground/issues?q=is%3Aopen+is%3Aissue+label%3A%22Good+First+Issue%22) é um ponto de partida recomendado para contribuidores de primeira viagem.

<!--
Be sure to review the following resources before you begin:
-->

Certifique-se de revisar os seguintes recursos antes de começar:

<!--
-   [Coding principles](/contributing/coding-standards)
-   [Architecture](/developers/architecture)
-   [Vision and Philosophy](https://github.com/WordPress/wordpress-playground/issues/472)
-   [WordPress Playground Roadmap](https://github.com/WordPress/wordpress-playground/issues/525)
-->

- [Princípios de codificação](/contributing/coding-standards)
- [Arquitetura](/developers/architecture)
- [Visão e Filosofia](https://github.com/WordPress/wordpress-playground/issues/472)
- [Roteiro do WordPress Playground](https://github.com/WordPress/wordpress-playground/issues/525)

<!--
## Contribute Pull Requests
-->

## Contribuir com Pull Requests

<!--
[Fork the Playground repository](https://github.com/WordPress/wordpress-playground/fork) and clone it to your local machine. To do that, copy and paste these commands into your terminal:
-->

[Faça um fork do repositório do Playground](https://github.com/WordPress/wordpress-playground/fork) e clone-o para sua máquina local. Para fazer isso, copie e cole estes comandos em seu terminal:

```bash
# Substitua YOUR-GITHUB-USERNAME pelo seu nome de usuário no GitHub.
git clone -b trunk --single-branch --depth 1 --recurse-submodules git@github.com:YOUR-GITHUB-USERNAME/wordpress-playground.git
cd wordpress-playground
npm install
```

<!--
Create a branch, make changes, and test it locally by running the following command:
-->

Crie uma branch, faça as alterações e teste-a localmente executando o seguinte comando:

```bash
npm run dev
```

<!--
Playground will open in a new browser tab and refresh automatically with each change.
-->

O Playground será aberto em uma nova aba do navegador e será atualizado automaticamente a cada alteração.

<div class="callout callout-tip">

<!--
**Troubleshooting: File watcher limit on Linux**
-->

**Como resolver o limite de monitoramento de arquivos no Linux**

<!--
On Linux, you might see an error like `ENOSPC: System limit for number of file watchers reached` when running `npm run dev`. This happens because the Playground repository has more files than the default system limit allows to watch.
-->

No Linux, o comando `npm run dev` pode gerar o erro `ENOSPC: System limit for number of file watchers reached`. Isso acontece quando a quantidade de arquivos no repositório do Playground ultrapassa o limite padrão de monitoramento do sistema.

<!--
To fix this, first check your current limit:
-->

Primeiro, verifique o limite atual.

```bash
cat /proc/sys/fs/inotify/max_user_watches
```

<!--
If it's around 65,536 or lower, increase it by running:
-->

Se o limite for de aproximadamente 65.536 ou menos, aumente-o com o comando a seguir.

```bash
sudo sysctl fs.inotify.max_user_watches=131070
```

<!--
Then try `npm run dev` again. This is a common issue on Debian, Ubuntu, and other Linux distributions.
-->

Tente executar `npm run dev` novamente. Esse problema é comum no Debian, no Ubuntu e em outras distribuições Linux.

</div>

<!--
When your'e ready, commit the changes and submit a Pull Request.
-->

Quando estiver pronto, faça o commit das alterações e envie um Pull Request.

<!--
<div class="callout callout-info">

**Formatting**

We handle code formatting and linting automatically. Relax, type away, and let the machines do the work.

</div>
-->

<div class="callout callout-info">

**Formatação**

Nós lidamos com a formatação de código e o linting automaticamente. Relaxe, digite e deixe as máquinas fazerem o trabalho.

</div>

<!--
### Running a local Multisite
-->

### Executando um Multisite local

<!--
WordPress Multisite has a few [restrictions when run locally](https://developer.wordpress.org/advanced-administration/multisite/prepare-network/#restrictions). If you plan to test a Multisite network using Playground's `enableMultisite` step, make sure you either change Playground CLI's default port or set a local test domain running via HTTPS.
-->

O WordPress Multisite tem algumas [restrições na execução local](https://developer.wordpress.org/advanced-administration/multisite/prepare-network/#restrictions). Para testar uma rede Multisite com a etapa `enableMultisite` do Playground, altere a porta padrão da CLI do Playground ou configure um domínio de teste local com HTTPS.

<!--
To change Playground CLI's default port to the one supported by WordPress
Multisite, run it using the `--port=80` flag:
-->

Para usar a porta compatível com o WordPress Multisite, execute a CLI do Playground com a opção `--port=80`.

```bash
npx @wp-playground/cli@latest start --port=80
```

<!--
There are a few ways to set up a local test domain, including editing your `hosts` file. If you're unsure how to do that, we suggest installing [Laravel Valet](https://laravel.com/docs/11.x/valet) and then running the following command:
-->

Existem algumas maneiras de configurar um domínio de teste local, incluindo a edição do seu arquivo `hosts`. Se você não tiver certeza de como fazer isso, sugerimos instalar o [Laravel Valet](https://laravel.com/docs/11.x/valet) e, em seguida, executar o seguinte comando:

```bash
valet proxy playground.test http://127.0.0.1:5400 --secure
```

<!--
Your dev server is now available on https://playground.test.
-->

Seu servidor de desenvolvimento agora está disponível em https://playground.test.

<!--
## Debugging
-->

## Depuração

<!--
### Use VS Code and Chrome
-->

### Use o VS Code e o Chrome

<!--
If you're using VS Code and have Chrome installed, you can debug Playground in the code editor:
-->

Se você estiver usando o VS Code e tiver o Chrome instalado, poderá depurar o Playground no editor de código:

<!--
-   Open the project folder in VS Code.
-   Select Run > Start Debugging from the main menu or press `F5`/`fn`+`F5`.
-->

- Abra a pasta do projeto no VS Code.
- Selecione Executar > Iniciar Depuração no menu principal ou pressione `F5`/`fn`+`F5`.

<!--
### Debugging PHP
-->

### Depurando o PHP

<!--
Playground logs PHP errors in the browser console after every PHP request.
-->

O Playground registra os erros do PHP no console do navegador após cada solicitação PHP.

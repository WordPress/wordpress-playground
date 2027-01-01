---
title: Playground CLI
slug: /developers/local-development/wp-playground-cli
description: Crie um site local com o Playground CLI. Defina as versões do WordPress e do PHP, carregue um plugin e use um Blueprint.
---

<!--
# Playground CLI
-->

# Playground CLI

<!--
[@wp-playground/cli](https://www.npmjs.com/package/@wp-playground/cli) is a command-line tool that simplifies the WordPress development and testing flow.
Playground CLI supports auto-mounting a directory with a plugin, theme, or WordPress installation. But if you need flexibility, the CLI supports mounting commands to personalize your local environment.
-->

[@wp-playground/cli](https://www.npmjs.com/package/@wp-playground/cli) é uma ferramenta de linha de comando que simplifica o fluxo de desenvolvimento e teste do WordPress.
O Playground CLI suporta a montagem automática de um diretório com um plugin, tema ou instalação WordPress. Mas se você precisa de flexibilidade, o CLI suporta comandos de montagem para personalizar seu ambiente local.

<!--
**Key features:**
-->

**Principais recursos:**

<!--
- **Quick Setup**: Set up a local WordPress environment in seconds.
- **Flexibility**: Allows for configuration to adapt to different scenarios.
- **Simple Environment**: No extra configuration, just a compatible Node version, and you are ready to use it.
-->

- **Configuração rápida**: Configure um ambiente WordPress local em segundos.
- **Flexibilidade**: Permite configuração para se adaptar a diferentes cenários.
- **Ambiente simples**: Sem configuração extra, apenas uma versão Node compatível e você está pronto para usar.

<!--
The Playground CLI includes two main commands for running WordPress locally:

- **`start`** (Simplified): Auto-detects your project type, persists sites between sessions, and opens a browser automatically.
- **`server`** (Advanced): Provides full manual control over configuration. Best for custom setups, CI/CD pipelines, or when you need fine-grained control.
-->

O Playground CLI inclui dois comandos principais para executar WordPress localmente:

- **`start`** (Simplificado): Detecta automaticamente o tipo do seu projeto, persiste sites entre sessões e abre o navegador automaticamente.
- **`server`** (Avançado): Oferece controle manual completo sobre a configuração. Ideal para setups personalizados, pipelines de CI/CD ou quando você precisa de controle refinado.

<!--
## Requirements
-->

## Requisitos

<!--
The Playground CLI requires Node.js 24.18 or higher. You can download it from the [Node.js website](https://nodejs.org/en/download).
-->

A CLI do Playground requer o Node.js 24.18 ou posterior. Baixe uma versão compatível no [site do Node.js](https://nodejs.org/en/download).

<!--
## Quickstart
-->

## Início rápido

<!--
To run the Playground CLI, open a command line and use one of the following commands:
-->

Para executar o Playground CLI, abra uma linha de comando e use um dos seguintes comandos:

<!--
### Using `start` (Simplified)
-->

### Usando `start` (Simplificado)

<!--
The `start` command is the easiest way to get started. It automatically detects your project type, persists your site, and opens the browser:
-->

O comando `start` é a forma mais fácil de começar. Ele detecta automaticamente o tipo do seu projeto, persiste seu site e abre o navegador:

```bash
npx @wp-playground/cli@latest start
```

<!--
When run inside a plugin or theme directory, `start` automatically mounts your project:
-->

Quando executado dentro de um diretório de plugin ou tema, `start` monta seu projeto automaticamente:

```bash
cd my-plugin
npx @wp-playground/cli@latest start
```

<!--
**Key differences from `server`:**

- Auto-login is enabled by default
- Opens browser automatically
- Auto-mounts the project by default
-->

**Principais diferenças em relação ao `server`:**

- Login automático habilitado por padrão
- Abre o navegador automaticamente
- Monta o projeto automaticamente por padrão

<!--
### Using `server` (Advanced)
-->

### Usando `server` (Avançado)

<!--
The `server` command provides full control over configuration:
-->

O comando `server` oferece controle total sobre a configuração:

```bash
npx @wp-playground/cli@latest server
```

![Playground CLI em ação](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/npx-wp-playground-server.gif)

<!--
### Choosing a WordPress and PHP Version
-->

### Escolhendo uma versão do WordPress e do PHP

<!--
By default, the CLI loads the latest stable version of WordPress and PHP 8.3. To specify your preferred versions, use the `--wp=<version>` and `--php=<version>` flags:
-->

Por padrão, a CLI carrega a versão estável mais recente do WordPress e o PHP 8.3. Para escolher as versões, use `--wp=<version>` e `--php=<version>`.

```bash
npx @wp-playground/cli@latest server --wp=6.8 --php=8.4
```

<!--
### Loading Blueprints
-->

### Carregando blueprints

<!--
One way to take your Playground CLI development experience to the next level is to integrate with [Blueprints](/blueprints/getting-started/). For those unfamiliar with this technology, it allows developers to configure the initial state for their WordPress Playground instances.
-->

Uma forma de levar sua experiência de desenvolvimento com o Playground CLI ao próximo nível é integrar com [Blueprints](/blueprints/getting-started/). Para quem não conhece essa tecnologia, ela permite que desenvolvedores configurem o estado inicial de suas instâncias WordPress Playground.

<!--
Using the `--blueprint=<blueprint-address>` flag, developers can run a Playground with a custom initial state. We'll use the example below to do this.
-->

Usando a flag `--blueprint=<blueprint-address>`, desenvolvedores podem executar um Playground com um estado inicial personalizado. Usaremos o exemplo abaixo para isso.

**(my-blueprint.json)**

```json
{
	"landingPage": "/wp-admin/",
	"login": true,
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"]
}
```

<!--
CLI command loading a blueprint:
-->

Comando CLI carregando um blueprint:

```bash
npx @wp-playground/cli@latest server --blueprint=my-blueprint.json
```

<!--
#### Missing constants after a login step in CLI 3.1.64 and 3.1.65
-->

#### Constantes ausentes após a etapa de login na CLI 3.1.64 e 3.1.65

<!--
In CLI 3.1.64 and 3.1.65, running `login` followed by `defineWpConfigConsts` with multiple workers can lose constants, including `SQLITE_JOURNAL_MODE`. CLI 3.1.66 fixes this, so upgrade if you can. On an older version, run the `server` command with `--workers=1`. If you need multiple workers, set `"method": "rewrite-wp-config"` on the `defineWpConfigConsts` step to write those constants to `wp-config.php`. See the [SQLite corruption report](https://github.com/WordPress/wordpress-playground/issues/4615) for details.
-->

Nas versões 3.1.64 e 3.1.65 da CLI, executar `login` seguido de `defineWpConfigConsts` com vários workers pode causar a perda de constantes, inclusive `SQLITE_JOURNAL_MODE`. A versão 3.1.66 corrige o problema. Atualize a CLI se possível. Em uma versão anterior, execute `server` com `--workers=1`. Se precisar de vários workers, defina `"method": "rewrite-wp-config"` na etapa `defineWpConfigConsts` para gravar as constantes em `wp-config.php`. Consulte o [relato de corrupção do banco SQLite](https://github.com/WordPress/wordpress-playground/issues/4615).

<!--
### Mounting folders manually
-->

### Montando pastas manualmente

<!--
Some projects have a specific structure that requires a custom configuration; for example, your repository contains all the files in the `/wp-content/` folder. So in this scenario, you can specify to the Playground CLI that it will mount your project from that folder using the `--mount` flag.
-->

Alguns projetos têm uma estrutura específica que exige configuração personalizada; por exemplo, seu repositório contém todos os arquivos na pasta `/wp-content/`. Nesse cenário, você pode indicar ao Playground CLI que ele montará seu projeto a partir dessa pasta usando a flag `--mount`.

```bash
npx @wp-playground/cli@latest server --mount=.:/wordpress/wp-content/plugins/MY-PLUGIN-DIRECTORY
```

<!--
### Mounting before WordPress installation
-->

### Montando antes da instalação do WordPress

<!--
Consider mounting your WordPress project files before the WordPress installation begins. This approach is beneficial if you want to override the Playground boot process, as it can help connect Playground with `WP-CLI`. The `--mount-before-install` flag supports this process.
-->

Considere montar os arquivos do seu projeto WordPress antes do início da instalação do WordPress. Essa abordagem é útil se você quiser sobrescrever o processo de inicialização do Playground, pois pode ajudar a conectar o Playground ao `WP-CLI`. A flag `--mount-before-install` suporta esse processo.

```bash
npx @wp-playground/cli@latest server --mount-before-install=.:/wordpress/
```

<!--
<div class="callout callout-info">

On Windows, the path format `/host/path:/vfs/path` can cause issues. To resolve this, use the flags `--mount-dir` and `--mount-dir-before-install`. These flags let you specify host and virtual file system paths in an alternative format: `"/host/path"` `"/vfs/path"`.

</div>
-->

<div class="callout callout-info">

No Windows, o formato de caminho `/host/path:/vfs/path` pode causar problemas. Para resolver, use as flags `--mount-dir` e `--mount-dir-before-install`. Essas flags permitem especificar os caminhos do host e do sistema de arquivos virtual em um formato alternativo: `"/host/path"` `"/vfs/path"`.

</div>

<!--
### Understanding Data Persistence and SQLite Location in `server` mode
-->

### Entendendo persistência de dados e local do SQLite no modo `server`

<!--
By default, Playground CLI stores WordPress files and the SQLite database in **temporary directories on your operating system**:
-->

Por padrão, o Playground CLI armazena os arquivos do WordPress e o banco SQLite em **diretórios temporários do seu sistema operacional**:

```
<OS-TEMP-DIR>/node-playground-cli-site-<id>/
├── wordpress/         # WordPress installation
├── internal/          # Playground runtime config
├── tools/             # Playground tools
├── tmp/               # Temporary PHP files
└── home/              # Home directory for the PHP runtime
```

<!--
**Finding Your Temp Directory:**

The actual location depends on your OS (these are examples or common possibilities):

- **macOS/Linux**: May be under `/tmp/` or `/private/var/folders/` (varies by system)
- **Windows**: `C:\Users\<username>\AppData\Local\Temp\`

To see the exact temp directory path being used, run the CLI with the `--verbosity=debug` flag:
-->

**Encontrando seu diretório temporário:**

A localização real depende do seu SO (estes são exemplos ou possibilidades comuns):

- **macOS/Linux**: Pode estar em `/tmp/` ou `/private/var/folders/` (varia conforme o sistema)
- **Windows**: `C:\Users\<username>\AppData\Local\Temp\`

Para ver o caminho exato do diretório temporário em uso, execute o CLI com a flag `--verbosity=debug`:

```bash
npx @wp-playground/cli@latest server --verbosity=debug
```

<!--
This will output something like:
-->

Isso exibirá algo como:

```
Native temp dir for VFS root:
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC
Mount before WP install: /home ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/home
Mount before WP install: /tmp ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/tmp
Mount before WP install: /tools ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/tools
Mount before WP install: /wordpress ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/wordpress
```

<!--
**Where is the SQLite Database Stored?**

The database location depends on what you mount:

- **Auto-mounting wp-content or full WordPress**:
    - Database: `<your-local-project>/wp-content/database/.ht.sqlite`
    - ✅ **Persisted locally** in your project folder

- **Auto-mounting plugin/theme only**:
    - Database: `<OS-TEMP-DIR>/playground-<id>/wordpress/wp-content/database/.ht.sqlite`
    - ⚠️ **Lost when server stops** (temp directories are cleaned up)

- **Custom mounts**: Database location follows your mount configuration

**Automatic Cleanup:**
Playground CLI automatically removes temp directories that are:

- Older than 2 days
- No longer associated with a running process

**Recommendation:** To persist both your code and database when developing plugins or themes, mount the entire `wp-content` directory instead of just the plugin/theme folder.
-->

**Onde fica o banco de dados SQLite?**

A localização do banco depende do que você monta:

<!--
- **Auto-mounting a full WordPress directory**:
    - Database directory: `<your-local-project>/wp-content/database/`
    - ✅ **Persisted locally** in your project folder
-->

- **Montagem automática de uma instalação completa do WordPress**
    - O banco de dados fica em `<your-local-project>/wp-content/database/`.
    - ✅ Os dados **permanecem na pasta do projeto**.

<!--
- **Auto-mounting a wp-content directory**:
    - Auto-mount mounts each item inside `wp-content` separately, so the database persists in `<your-local-project>/wp-content/database/` only if that folder already exists
    - ⚠️ Otherwise, the database is created in the temporary directory and is **lost when the server stops**
-->

- **Montagem automática de um diretório wp-content**
    - Cada item de `wp-content` é montado separadamente. Os dados só permanecem em `<your-local-project>/wp-content/database/` se essa pasta já existir.
    - ⚠️ Caso contrário, o banco de dados fica no diretório temporário e **é perdido quando o servidor para**.

<!--
- **Auto-mounting plugin/theme only**:
    - Database directory: `<OS-TEMP-DIR>/node-playground-cli-site-<id>/wordpress/wp-content/database/`
    - ⚠️ **Lost when server stops** (temp directories are cleaned up)
-->

- **Montagem automática apenas de um plugin ou tema**
    - O banco de dados fica em `<OS-TEMP-DIR>/node-playground-cli-site-<id>/wordpress/wp-content/database/`.
    - ⚠️ Os dados **são perdidos quando o servidor para** e os diretórios temporários são removidos.

<!--
- **Custom mounts**: Database location follows your mount configuration
-->

- **Montagens personalizadas** — A localização do banco de dados depende da configuração de montagem.

<!--
**Automatic Cleanup:**
Playground CLI automatically removes temp directories that are:
-->

**Limpeza automática**
A CLI do Playground remove automaticamente os diretórios temporários que atendem às duas condições a seguir.

<!--
- Older than 2 days
- No longer associated with a running process
-->

- Têm mais de dois dias.
- Não estão mais associados a um processo em execução.

<!--
**Recommendation:** To persist both your code and database when developing plugins or themes, mount the entire `wp-content` directory before installation with `--mount-before-install`, instead of mounting only the plugin or theme directory.
-->

**Recomendação** — Para preservar o código e o banco de dados ao desenvolver plugins ou temas, monte todo o diretório `wp-content` antes da instalação com `--mount-before-install`. Montar apenas a pasta do plugin ou tema não preserva o banco.

<!--
**Example: Mounting wp-content for persistence**
-->

**Exemplo de montagem de wp-content para manter os dados**

```bash
# Mount wp-content before installation so the database is written there
cd my-wordpress-project
npx @wp-playground/cli@latest server --mount-before-install=./wp-content:/wordpress/wp-content
```

<!--
### Data Persistence in `start` mode
-->

### Persistência de dados no modo `start`

<!--
When `start` manages the WordPress root directory, Playground CLI
**automatically persists** your WordPress site in a dedicated directory:
-->

Quando `start` gerencia o diretório raiz do WordPress, a CLI do Playground **salva automaticamente** o site em um diretório próprio.

```
~/.wordpress-playground/sites/<path-hash>/
├── wp-admin/
├── wp-content/
├── wp-includes/
└── wp-config.php
```

<!--
The `<path-hash>` is derived from the command's current working directory.
This ensures isolation between different projects when you run `start` from each
project directory.
-->

O valor de `<path-hash>` é calculado a partir do diretório de trabalho atual. Execute `start` no diretório de cada projeto para manter os sites separados.

<!--
#### Persistence behavior
-->

#### Como os dados são armazenados

<!--
- **Default (no WordPress root mount)**: WordPress files and database persist in `~/.wordpress-playground/sites/<path-hash>/`, except content mounted from your project, including an existing auto-mounted `wp-content/database/` folder (see the database list below). Changes survive between CLI restarts.
- **Full WordPress directory or explicit `/wordpress` mount**: Automatic persistence in `~/.wordpress-playground/sites/<path-hash>/` is skipped. The mounted WordPress directory is the persistent store.
-->

- **Padrão, sem montar a raiz do WordPress** — Os arquivos e o banco de dados ficam em `~/.wordpress-playground/sites/<path-hash>/`, com exceção do conteúdo montado a partir do projeto, inclusive uma pasta `wp-content/database/` já existente montada automaticamente. As alterações permanecem entre reinicializações da CLI.
- **Diretório completo do WordPress ou montagem explícita em `/wordpress`** — A CLI grava os dados no próprio diretório montado e dispensa o armazenamento automático em `~/.wordpress-playground/sites/<path-hash>/`.

<!--
The database location depends on your configuration:
-->

A localização do banco de dados depende da configuração.

<!--
- **Default (automatic persistence)**:
    - Database directory: `~/.wordpress-playground/sites/<path-hash>/wp-content/database/`
    - **Persisted automatically** between sessions
- **Auto-mounting a `wp-content` directory that already has a `database/` folder**:
    - Database directory: `<your-local-project>/wp-content/database/`
    - **Persisted in your project folder**, not in `~/.wordpress-playground/sites/<path-hash>/`
- **Full WordPress directory or explicit `/wordpress` mount**:
    - Database: Follows the mounted WordPress directory
    - **Persisted in that mounted directory**
-->

- **Armazenamento automático padrão**
    - O banco fica em `~/.wordpress-playground/sites/<path-hash>/wp-content/database/`.
    - **Os dados permanecem entre sessões.**
- **Montagem automática de `wp-content` com uma pasta `database/` existente**
    - O banco fica em `<your-local-project>/wp-content/database/`.
    - **Os dados permanecem na pasta do projeto**, fora de `~/.wordpress-playground/sites/<path-hash>/`.
- **Diretório completo do WordPress ou montagem explícita em `/wordpress`**
    - O banco acompanha a instalação do WordPress.
    - **Os dados permanecem no diretório montado.**

<!--
#### Resetting a persisted site
-->

#### Redefinindo um site persistido

<!--
To start fresh, use the `--reset` flag with the `start` command:
-->

Para começar do zero, use a flag `--reset` com o comando `start`:

```bash
npx @wp-playground/cli@latest start --reset
```

<!--
Use `--reset` when:
-->

Use `--reset` nas seguintes situações.

<!--
- You want a clean WordPress installation
- You are testing fresh installation scenarios
- Your site data became corrupted or inconsistent
-->

- Você quer começar com uma instalação limpa do WordPress.
- Você está testando cenários de primeira instalação.
- Os dados do site estão corrompidos ou inconsistentes.

<div class="callout callout-info">

<!--
The `--reset` flag works only with `start`. The `server` command keeps the site in a temporary directory that is removed after the server stops. If you mount your own `/wordpress` directory, delete or restore that directory manually. `--reset` removes only the site directory in `~/.wordpress-playground/sites/<path-hash>/`. A `wp-content/database/` folder auto-mounted from your project is not reset.
-->

A opção `--reset` só funciona com `start`. O comando `server` mantém o site em um diretório temporário removido após o encerramento do servidor. Se você montar seu próprio diretório `/wordpress`, exclua-o ou restaure-o manualmente. A opção `--reset` remove apenas o diretório do site em `~/.wordpress-playground/sites/<path-hash>/`. A pasta `wp-content/database/` montada automaticamente a partir do projeto permanece intacta.

</div>

<!--
## Migrating from wp-now
-->

## Como migrar do wp-now

<!--
The deprecated `@wp-now/wp-now` package maps most directly to the `start`
command:
-->

O comando `start` é o equivalente mais próximo do pacote descontinuado `@wp-now/wp-now`.

| wp-now                                                  | Playground CLI                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |

<!--
The main workflow change is where the saved site lives:
-->

A principal mudança é onde o site fica salvo.

<!--
- With `wp-now`, `--path=./plugin` picked the project and the saved site.
- With Playground CLI, `start` saves the site for the current directory. For
  the closest match, `cd` into the project first, then run `start`.
- When Playground CLI creates WordPress for you, it keeps the WordPress files
  in `~/.wordpress-playground/sites/<path-hash>/`.
- If you run it on a full WordPress directory, or mount a directory at
  `/wordpress`, that directory is the WordPress site. Changes are written
  there.
- `start --path=./plugin` still mounts that folder, but it does not make
  `./plugin` the saved site. The saved site still belongs to the directory
  where you ran the command.
-->

- No `wp-now`, a opção `--path=./plugin` selecionava o projeto e o site salvo.
- Na CLI do Playground, `start` salva o site associado ao diretório atual. Para obter o mesmo resultado, entre primeiro no projeto com `cd` e execute `start`.
- Quando a CLI cria a instalação do WordPress, ela salva os arquivos em `~/.wordpress-playground/sites/<path-hash>/`.
- Se você executar o comando em uma instalação completa do WordPress ou montar um diretório em `/wordpress`, as alterações serão gravadas diretamente nesse diretório.
- O comando `start --path=./plugin` monta a pasta `./plugin`, mas o site salvo continua associado ao diretório em que você executou o comando.

<!--
Use `start` for the familiar wp-now-style flow. Use `server` only when you want
to spell out mounts, storage, or automation yourself.
-->

Use `start` para trabalhar como no wp-now. Use `server` quando quiser configurar manualmente as montagens, o armazenamento ou a automação.

<!--
## Command and Arguments
-->

<a id="comando-e-argumentos"></a>

## Comando e argumentos {#command-and-arguments}

<!--
Playground CLI is simple, configurable, and unopinionated. You can set it up according
to your unique WordPress setup. With the Playground CLI, you can use the following top-level commands:

- **`start`**: (Simplified) Starts a local WordPress server with automatic project detection, site persistence, and browser opening.
- **`server`**: (Advanced) Starts a local WordPress server with full manual control over configuration.
- **`run-blueprint`**: Executes a Blueprint file without starting a web server.
- **`build-snapshot`**: Builds a ZIP snapshot of a WordPress site based on a Blueprint.

The `start` command has a dedicated argument:

- `--reset`: Delete the stored site and start fresh. Defaults to false.

The `server` command supports the following optional arguments:
-->

O Playground CLI é simples, configurável e sem opiniões rígidas. Você pode configurá-lo de acordo com seu ambiente WordPress. Com o Playground CLI, você pode usar os seguintes comandos de nível superior:

- **`start`**: (Simplificado) Inicia um servidor WordPress local com detecção automática de projeto, persistência de site e abertura do navegador.
- **`server`**: (Avançado) Inicia um servidor WordPress local com controle manual completo da configuração.
- **`run-blueprint`**: Executa um arquivo Blueprint sem iniciar um servidor web.
- **`build-snapshot`**: Cria um snapshot ZIP de um site WordPress com base em um Blueprint.
- **`php`** — Executa um script ou comando PHP no ambiente do Playground.

<!--
The `start` command supports these common optional arguments. Run
`npx @wp-playground/cli@latest start --help` for the full list:
-->

Veja algumas opções de `start`. Para ver a lista completa, execute `npx @wp-playground/cli@latest start --help`.

<!--
- `--path=<path>`: Path to the project directory. Defaults to the current working directory.
- `--wp=<version>`: WordPress version to use. Defaults to the latest.
- `--php=<version>`: PHP version to use. Defaults to PHP 8.3.
- `--port=<port>`: The port number for the server to listen on. Defaults to 9400 when available.
- `--blueprint=<path>`: The Blueprint to execute: a local `.json` file, a `.zip` bundle, a directory that contains `blueprint.json`, or an http(s) URL.
- `--login`: Automatically log the user in as an administrator. Defaults to true.
- `--skip-browser`: Do not open the site in your default browser.
- `--reset`: Delete the stored site and start fresh. Defaults to false.
- `--no-auto-mount`: Disable automatic project detection.
- `--codespaces-public-port`: In GitHub Codespaces, make the forwarded port public so anyone with the URL can open the site without signing in to GitHub. Ports stay private by default. Turns off the default auto-login unless you also pass `--login`.
- `--follow-symlinks`: Allow Playground to follow symlinks. Required to auto-mount a `wp-content` directory that has a symlink as a direct child.
-->

- `--path=<path>` — Caminho do projeto. O padrão é o diretório atual.
- `--wp=<version>` — Versão do WordPress. O padrão é a mais recente.
- `--php=<version>` — Versão do PHP. O padrão é o PHP 8.3.
- `--port=<port>` — Porta do servidor. A CLI usa 9400 se estiver disponível.
- `--blueprint=<path>` — Blueprint a executar. Aceita um arquivo local `.json`, um pacote `.zip`, um diretório com `blueprint.json` ou uma URL HTTP(S).
- `--login` — Entra automaticamente como administrador. Ativado por padrão.
- `--skip-browser` — Impede a abertura do navegador padrão.
- `--reset` — Exclui o site armazenado e começa do zero. Desativado por padrão.
- `--no-auto-mount` — Desativa a detecção automática do projeto.
- `--codespaces-public-port` — No GitHub Codespaces, torna pública a porta encaminhada. Qualquer pessoa com a URL pode acessar o site sem entrar no GitHub. Por padrão, as portas são privadas. Desativa o login automático, a menos que você também passe `--login`.
- `--follow-symlinks` — Permite seguir links simbólicos. É necessário para montar automaticamente um diretório `wp-content` que contenha um link simbólico diretamente na raiz.

<!--
The `server` command supports these common optional arguments. Run `npx @wp-playground/cli@latest server --help` for the full list:
-->

Veja algumas opções de `server`. Para ver a lista completa, execute `npx @wp-playground/cli@latest server --help`.

<!--
- `--port=<port>`: The port number for the server to listen on. Defaults to 9400 when available.
- `--codespaces-public-port`: In GitHub Codespaces, make the forwarded port public so anyone with the URL can open the site without signing in to GitHub. Ports stay private by default. ⚠️ Combined with `--login`, every visitor is signed in as an administrator and can change mounted files.
- `--version`: Show version number.
- `--site-url=<url>`: Site URL to use for WordPress. Defaults to `http://127.0.0.1:{port}`.
- `--wp=<version>`: The version of WordPress to use. Defaults to the latest.
- `--php=<version>`: PHP version to use. Choices: `8.5`, `8.4`, `8.3`, `8.2`, `8.1`, `8.0`, `7.4`, `5.2`. Defaults to `8.3`.
- `--auto-mount[=<path>]`: Automatically mount a directory. If no path is provided, mounts the current working directory. You can mount a WordPress directory, a plugin directory, a theme directory, a wp-content directory, or any directory containing PHP and HTML files.
- `--mount=<mapping>`: Manually mount a directory (can be used multiple times). Format: `"/host/path:/vfs/path"`.
- `--mount-before-install`: Mount a directory to the PHP runtime before WordPress installation (can be used multiple times). Format: `"/host/path:/vfs/path"`.
- `--mount-dir`: Mount a directory to the PHP runtime (can be used multiple times). Format: `"/host/path"` `"/vfs/path"`.
- `--mount-dir-before-install`: Mount a directory before WordPress installation (can be used multiple times). Format: `"/host/path"` `"/vfs/path"`.
- `--blueprint=<path>`: The Blueprint to execute: a local `.json` file, a `.zip` bundle, a directory that contains `blueprint.json`, or an http(s) URL.
- `--blueprint-may-read-adjacent-files`: Consent flag: Allow "bundled" resources in a local blueprint to read files in the same directory as the blueprint file.
- `--login`: Automatically log the user in as an administrator.
- `--wordpress-install-mode=<mode>`: Control how Playground prepares WordPress before booting. Defaults to `download-and-install`. Other options: `install-from-existing-files` (install using files you've mounted), `install-from-existing-files-if-needed` (skip setup when an existing site is detected), and `do-not-attempt-installing` (never download or install WordPress).
- `--skip-sqlite-setup`: Do not set up the SQLite database integration.
- `--verbosity=<level>`: Output logs and progress messages. Choices: `quiet`, `normal`, `debug`. Defaults to `normal`.
- `--debug`: Deprecated. Use `--verbosity=debug` instead.
- `--follow-symlinks`: Allow Playground to follow symlinks by automatically mounting symlinked directories and files encountered in mounted directories.
- `--internal-cookie-store`: Enable internal cookie handling. When enabled, Playground will manage cookies internally using an HttpCookieStore that persists cookies across requests. When disabled, cookies are handled externally (e.g., by a browser in Node.js environments). Defaults to false.
- `--phpmyadmin[=<path>]`: Install phpMyAdmin for database management. The phpMyAdmin URL will be printed after boot. Optionally specify a custom URL path (default: `/phpmyadmin`).
- `--xdebug`: Enable Xdebug. Defaults to false.
- `--php-extension=<manifest>`: Load a PHP.wasm extension manifest before PHP starts. Accepts local paths, `file:` URLs, and HTTP(S) URLs. Can be used multiple times.
- `--experimental-devtools`: Enable experimental browser development tools. Defaults to false.
- `--experimental-unsafe-ide-integration=<ide>`: Set up the Xdebug integration on VS Code (`vscode`) and PhpStorm (`phpstorm`). Pass no value to set up both. Works only with `--xdebug` on PHP versions below 8.5, and cannot be combined with `--experimental-devtools`. It edits your IDE config files, so back them up first.
- `--workers=<n|auto>`: Number of request-handling worker threads. Pass a positive integer, or `auto` to use one worker per CPU core (minus one). Defaults to `min(6, cpus-1)`. Useful for multi-client workloads (e.g. parallel e2e suites) that need more than 6 in-flight requests.
- `--experimental-multi-worker=<number>`: Deprecated. Use `--workers=<n|auto>` instead. The value of this flag is ignored.
-->

- `--port=<port>` — Porta do servidor. A CLI usa 9400 se estiver disponível.
- `--codespaces-public-port` — No GitHub Codespaces, torna pública a porta encaminhada. Qualquer pessoa com a URL pode acessar o site sem entrar no GitHub. Por padrão, as portas são privadas. ⚠️ Com `--login`, todos os visitantes entram como administradores e podem alterar os arquivos montados.
- `--version`: Exibe o número da versão.
- `--site-url=<url>`: URL do site para o WordPress. Padrão: `http://127.0.0.1:{port}`.
- `--wp=<version>`: Versão do WordPress a usar. Padrão: a mais recente.
- `--php=<version>` — Versão do PHP. Escolha entre `8.5`, `8.4`, `8.3`, `8.2`, `8.1`, `8.0`, `7.4` e `5.2`. O padrão é `8.3`.
- `--auto-mount[=<path>]`: Monta um diretório automaticamente. Sem path, monta o diretório de trabalho atual. Você pode montar um diretório WordPress, de plugin, de tema, wp-content ou qualquer diretório com arquivos PHP e HTML.
- `--mount=<mapping>`: Monta um diretório manualmente (pode ser usado várias vezes). Formato: `"/host/path:/vfs/path"`.
- `--mount-before-install`: Monta um diretório no runtime PHP antes da instalação do WordPress (pode ser usado várias vezes). Formato: `"/host/path:/vfs/path"`.
- `--mount-dir`: Monta um diretório no runtime PHP (pode ser usado várias vezes). Formato: `"/host/path"` `"/vfs/path"`.
- `--mount-dir-before-install`: Monta um diretório antes da instalação do WordPress (pode ser usado várias vezes). Formato: `"/host/path"` `"/vfs/path"`.
- `--blueprint=<path>` — Blueprint a executar. Aceita um arquivo local `.json`, um pacote `.zip`, um diretório com `blueprint.json` ou uma URL HTTP(S).
- `--blueprint-may-read-adjacent-files`: Flag de consentimento: permite que recursos "empacotados" em um blueprint local leiam arquivos no mesmo diretório do blueprint.
- `--login`: Faz login automático do usuário como administrador.
- `--wordpress-install-mode=<mode>` — Define como preparar o WordPress antes da inicialização. O padrão é `download-and-install`. Use `install-from-existing-files` para instalar a partir dos arquivos montados, `install-from-existing-files-if-needed` para pular a instalação se já houver um site ou `do-not-attempt-installing` para nunca baixar nem instalar o WordPress.
- `--skip-sqlite-setup`: Não configurar a integração do banco SQLite.
- `--verbosity=<level>`: Saída de logs e mensagens de progresso. Opções: `quiet`, `normal`, `debug`. Padrão: `normal`.
- `--debug` — Opção obsoleta. Use `--verbosity=debug`.
- `--follow-symlinks`: Permite que o Playground siga symlinks montando automaticamente diretórios e arquivos com symlink encontrados nos diretórios montados.
- `--internal-cookie-store`: Habilita o gerenciamento interno de cookies. Quando habilitado, o Playground gerencia cookies internamente com HttpCookieStore que persiste cookies entre requisições. Quando desabilitado, os cookies são tratados externamente (ex.: pelo navegador em ambientes Node.js). Padrão: false.
- `--phpmyadmin[=<path>]`: Instala phpMyAdmin para gerenciamento do banco. A URL do phpMyAdmin será exibida após a inicialização. Opcionalmente especifique um caminho de URL customizado (padrão: `/phpmyadmin`).
- `--xdebug`: Habilita Xdebug. Padrão: false.
- `--php-extension=<manifest>`: Carrega o manifesto de uma extensão PHP.wasm antes de iniciar o PHP. Aceita caminhos locais e URLs com `file:`, `http:` ou `https:`. Você pode usar essa opção mais de uma vez.
- `--experimental-devtools`: Habilita ferramentas de desenvolvimento experimentais no navegador. Padrão: false.
- `--experimental-unsafe-ide-integration=<ide>`: Configura a integração Xdebug no VS Code (`vscode`) e PhpStorm (`phpstorm`). Omita o valor para configurar ambos. Funciona apenas com `--xdebug` em versões do PHP anteriores à 8.5 e é incompatível com `--experimental-devtools`. Faça uma cópia de segurança dos arquivos de configuração da IDE antes de usar a opção, pois ela modifica esses arquivos.
- `--workers=<n|auto>` — Número de threads para processar requisições. Passe um inteiro positivo ou `auto` para usar o número de núcleos da CPU menos um. O padrão é `min(6, cpus-1)`. Útil quando vários clientes precisam de mais de seis requisições simultâneas, como em testes de ponta a ponta em paralelo.
- `--experimental-multi-worker=<number>` — Opção obsoleta. A CLI ignora o valor. Use `--workers=<n|auto>`.

<!--
<div class="callout callout-warning">

With the flag `--follow-symlinks`, the following symlinks will expose files outside mounted directories to Playground and could be a security risk.

</div>
-->

<div class="callout callout-warning">

Com a flag `--follow-symlinks`, symlinks podem expor arquivos fora dos diretórios montados ao Playground e podem representar risco de segurança.

</div>

<!--
### Loading PHP.wasm extensions
-->

### Como carregar extensões PHP.wasm {#loading-phpwasm-extensions}

<!--
Playground CLI can load external PHP.wasm extensions before PHP starts. Pass a
manifest produced by `@php-wasm/compile-extension`, or a published manifest such
as the SQLite Database Integration native parser:
-->

A CLI do Playground pode carregar extensões PHP.wasm externas antes de iniciar
o PHP. Informe o caminho de um manifesto gerado pelo `@php-wasm/compile-extension`
ou a URL de um manifesto publicado, como o do analisador nativo do plugin
SQLite Database Integration.

```bash
npx @wp-playground/cli@latest server \
	--php=8.5 \
	--php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json \
	--blueprint=https://wordpress.github.io/sqlite-database-integration/blueprint.json
```

<!--
For local development, point the flag at a local manifest:
-->

Para desenvolver localmente, indique o caminho do manifesto no seu computador.

```bash
npx @wp-playground/cli@latest server \
	--php=8.4 \
	--php-extension=./dist/wp_mysql_parser/manifest.json
```

<!--
`--php-extension` is repeatable. The manifest selects the `.so` artifact
matching the active PHP version and can also stage sidecar files, `.ini`
settings, and environment variables before startup.
-->

Para carregar várias extensões, repita a opção `--php-extension`. O manifesto
indica qual arquivo `.so` corresponde à versão ativa do PHP. Ele também pode
especificar arquivos auxiliares, configurações `.ini` e variáveis de ambiente
que a CLI prepara antes de iniciar o PHP.

<!--
External extensions are JSPI side modules. If your Node.js build does not expose
JSPI, the CLI rejects the extension request during startup. Use a Node.js build
with JSPI support when testing custom extensions locally.
-->

As extensões externas são módulos auxiliares que dependem de JSPI. Se a sua
instalação do Node.js não oferecer suporte a JSPI, a CLI rejeitará a solicitação
de carregamento da extensão durante a inicialização. Para testar extensões
personalizadas localmente, use uma versão do Node.js com suporte a JSPI.

<!--
See [Loading PHP extensions](/developers/apis/javascript-api/php-extensions)
and
[Building PHP extensions](/developers/apis/javascript-api/build-php-extensions)
for manifest format, compiler helpers, and dependency notes.
-->

Consulte [Como carregar extensões PHP](/developers/apis/javascript-api/php-extensions)
e [Como compilar extensões PHP](/developers/apis/javascript-api/build-php-extensions)
para conhecer o formato do manifesto, as ferramentas de compilação e as dependências.

<!--
## Need some help with the CLI?
-->

## Precisa de ajuda com o CLI?

<!--
With the Playground CLI, you can use the `--help` flag to get the full list of available commands and arguments.
-->

Com o Playground CLI, você pode usar a flag `--help` para ver a lista completa de comandos e argumentos disponíveis.

```bash
npx @wp-playground/cli@latest --help
```

<!--
To see the options of a single command, add `--help` after the command name:
-->

Para ver as opções de um comando, adicione `--help` após o nome dele.

```bash
npx @wp-playground/cli@latest server --help
```

<!--
## Programmatic usage
-->

## Uso programático

<!--
The Playground CLI can also be controlled programmatically from JavaScript/TypeScript
using the `runCLI` function. See the [Programmatic Usage guide](/guides/programmatic-playground-cli)
for details on automation and testing.
-->

O Playground CLI também pode ser controlado de forma programática a partir de JavaScript/TypeScript usando a função `runCLI`. Consulte o [guia de uso programático](/guides/programmatic-playground-cli) para detalhes sobre automação e testes.

---
sidebar_position: 1
title: Formato de dados do Blueprint
slug: /blueprints/data-format
description: Uma visão geral do formato de dados do Blueprint. Aprenda sobre propriedades importantes como landingPage, preferredVersions e steps.
---

<!-- title: Blueprint data Format -->

<!-- description: An overview of the Blueprint data format. Learn about key properties like landingPage, preferredVersions, and steps. -->

<!-- # Blueprint data format -->

# Formato de dados do Blueprint

<!-- A Blueprint JSON file can have many different properties that will be used to define your Playground instance. The most important properties are detailed below. -->

Um arquivo JSON de Blueprint pode ter várias propriedades diferentes que serão
usadas para definir sua instância do Playground. As propriedades mais
importantes são detalhadas abaixo.

<!-- Here's an example that uses many of them: -->

Este é um exemplo que usa várias delas:

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<BlueprintExample blueprint={{
	"landingPage": "/wp-admin/",
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.5"
	},
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		}
	]
}} />

<!-- ## JSON schema -->

## Esquema JSON

<!-- JSON files can be tedious to write and easy to get wrong. To help with that, Playground provides a [JSON schema](https://playground.wordpress.net/blueprint-schema.json) file that you can use to get auto-completion and validation in your editor. Just set the `$schema` property to the following: -->

Arquivos JSON podem ser tediosos de escrever e fáceis de errar. Para ajudar
com isso, o Playground fornece um arquivo de
[esquema JSON](https://playground.wordpress.net/blueprint-schema.json) que você
pode usar para ter preenchimento automático e validação no editor. Basta definir
a propriedade `$schema` assim:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

<!-- ## Landing page -->

## Página inicial

<!-- The `landingPage` property tells Playground which URL to navigate to after the Blueprint has been run. This is a great tool, especially when creating theme or plugin demos. Often, you will want to start Playground in the Site Editor or have a specific post open in the Post Editor. Make sure you use a relative path. -->

A propriedade `landingPage` informa ao Playground para qual URL navegar depois
que o Blueprint for executado. Ela é uma ótima ferramenta, especialmente ao
criar demonstrações de temas ou plugins. Muitas vezes, você vai querer iniciar
o Playground no Editor do site ou abrir um post específico no Editor de posts.
Use sempre um caminho relativo.

```json
{
	"landingPage": "/wp-admin/site-editor.php"
}
```

<!-- ## Preferred versions -->

## Versões preferenciais

<!-- If you set `preferredVersions`, include both `php` and `wp`. -->

Se você definir `preferredVersions`, inclua tanto `php` quanto `wp`.

<!--
- Set `php` to a version string without a patch number, such as `7.4` or `8.3`. Use `latest` for the latest supported version or, in the browser, `next` to preview the PHP development build.
- Set `wp` to a WordPress version such as `6.7`, `latest` for the latest stable release, `beta` for the latest beta or release candidate, or `trunk` (also called `nightly`) for the development build.
    - If WordPress offers no beta or release candidate, the CLI can’t start with `beta`. Use `latest` or `trunk` instead.
    - In the browser, set `wp` to `false` in an inline Blueprint v1 to run PHP without WordPress. The browser ignores this setting in v1 bundles.
    - In PHP-only mode, remove steps and properties that require WordPress, such as `installPlugin` and `siteOptions`. The example above won’t compile until you remove the `login` step.
-->

- Defina `php` como uma versão sem o número de correção, como `7.4` ou `8.3`. Use `latest` para a versão mais recente compatível ou, no navegador, `next` para testar a versão de desenvolvimento do PHP.
- Defina `wp` como uma versão do WordPress como `6.7`, `latest` para a versão estável mais recente, `beta` para a versão beta ou candidata a lançamento mais recente ou `trunk` (também chamada de `nightly`) para a versão de desenvolvimento.
    - Se o WordPress não oferecer uma versão beta ou candidata a lançamento, a CLI não iniciará com `beta`. Use `latest` ou `trunk`.
    - No navegador, defina `wp` como `false` em um Blueprint v1 inline para executar o PHP sem o WordPress. O navegador ignora essa opção em pacotes de Blueprints v1.
    - Para executar apenas o PHP, remova as etapas e propriedades que dependem do WordPress, como `installPlugin` e `siteOptions`. O exemplo acima só será compilado se você remover a etapa `login`.

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "6.7"
	}
}
```

<!-- ## Features -->

## Recursos

<!-- You can use the `features` property to turn on or off certain features of the Playground instance. It can contain the following properties: -->

Você pode usar a propriedade `features` para ativar ou desativar determinados
recursos da instância do Playground. Ela pode conter as seguintes propriedades:

<!--
- `networking`: Defaults to `true`. Enables or disables the networking support for Playground. If enabled, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) and similar WordPress functions will actually use `fetch()` to make HTTP requests. If disabled, they will immediately fail instead. You will need this property enabled if you want the user to be able to install plugins or themes.
- In the browser, set `intl` to `true` to load PHP’s internationalization extension. It defaults to `false`. PHP `next` and legacy PHP versions such as `5.2` can’t start with `intl` enabled.
    - The CLI enables `intl` by default, even if a v1 Blueprint sets it to `false`. If the Blueprint specifies PHP `5.2`, also pass `--php 5.2`. Otherwise, the CLI selects extensions for its default PHP version and PHP `5.2` fails to start.
-->

- `networking`: O padrão é `true`. Ativa ou desativa o suporte a rede no Playground. Se ativado, [`wp_safe_remote_get`](https://developer.wordpress.org/reference/functions/wp_safe_remote_get/) e funções semelhantes do WordPress usarão `fetch()` para fazer requisições HTTP. Se desativado, elas falharão imediatamente. Você precisará ativar essa propriedade se quiser que a pessoa usuária possa instalar plugins ou temas.
- No navegador, defina `intl` como `true` para carregar a extensão de internacionalização do PHP. O valor padrão é `false`. O PHP `next` e as versões legadas do PHP, como a `5.2`, não iniciam com `intl` ativada.
    - A CLI ativa `intl` por padrão, mesmo que um Blueprint v1 defina essa opção como `false`. Se o Blueprint especificar o PHP `5.2`, passe também `--php 5.2` na linha de comando. Caso contrário, a CLI seleciona as extensões para a versão padrão do PHP e o PHP `5.2` não inicia.

```json
{
	"features": {
		"networking": false,
		"intl": true
	}
}
```

<!-- ## Extra libraries -->

## Bibliotecas extras

<!-- You can preload extra libraries into the Playground instance. The following libraries are supported: -->

Você pode pré-carregar bibliotecas extras na instância do Playground. As
seguintes bibliotecas são compatíveis:

<!-- - `wp-cli`: Enables WP-CLI support for Playground. If included, WP-CLI will be installed during boot. If not included, you will get an error message when trying to run WP-CLI commands using the JS API. WP-CLI will be installed by default if the blueprint contains any `wp-cli` steps. -->

- `wp-cli`: Ativa o suporte a WP-CLI no Playground. Se incluída, a WP-CLI será instalada durante a inicialização. Se não for incluída, você receberá uma mensagem de erro ao tentar executar comandos WP-CLI usando a API JS. A WP-CLI será instalada por padrão se o Blueprint contiver qualquer etapa `wp-cli`.

```json
{
	"extraLibraries": ["wp-cli"]
}
```

<!-- ## Steps -->

## Etapas

<!-- Arguably the most powerful property, `steps` allows you to configure the Playground instance with preinstalled themes, plugins, demo content, and more. The following example logs the user in with a dedicated username and password. It then installs and activates the Gutenberg plugin. [Learn more about steps](/blueprints/steps). -->

Provavelmente a propriedade mais poderosa, `steps` permite configurar a
instância do Playground com temas, plugins, conteúdo de demonstração e muito
mais pré-instalados. O exemplo a seguir autentica o usuário com um nome de
usuário e senha dedicados. Em seguida, instala e ativa o plugin Gutenberg.
[Saiba mais sobre etapas](/blueprints/steps).

```json
{
	"steps": [
		{
			"step": "login",
			"username": "admin",
			"password": "password"
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "gutenberg"
			}
		}
	]
}
```

<!-- ## Common property placement mistakes -->

## Erros comuns de posicionamento de propriedades

<!--
Blueprint validation errors often come from putting a valid property in the
wrong object.
-->

Erros de validação de Blueprint geralmente acontecem quando uma propriedade
válida é colocada no objeto errado.

<!-- ### Activate a plugin or theme -->

### Ativar um plugin ou tema

<!--
`activate` belongs inside `options`, not inside `pluginData`, `themeData`, or
directly on the step.
-->

`activate` deve ficar dentro de `options`, não dentro de `pluginData`,
`themeData` nem diretamente na etapa.

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "gutenberg"
	},
	"options": {
		"activate": true
	}
}
```

<!-- ### Install plugins with the shorthand -->

### Instalar plugins com o atalho

<!--
The `plugins` shorthand is a top-level Blueprint property. Do not put it inside
`preferredVersions`.
-->

O atalho `plugins` é uma propriedade de nível superior do Blueprint. Não o
coloque dentro de `preferredVersions`.

```json
{
	"preferredVersions": {
		"php": "8.3",
		"wp": "latest"
	},
	"plugins": ["gutenberg"]
}
```

<!-- ### Use one plugin install shape -->

### Usar um único formato de instalação de plugin

<!--
For an `installPlugin` step, use `pluginData`. Do not mix `pluginData` with
older examples or custom objects such as `pluginZipFile`.
-->

Para uma etapa `installPlugin`, use `pluginData`. Não misture `pluginData` com
exemplos antigos ou objetos personalizados como `pluginZipFile`.

```json
{
	"step": "installPlugin",
	"pluginData": {
		"resource": "wordpress.org/plugins",
		"slug": "woocommerce"
	},
	"options": {
		"activate": true
	}
}
```

<!--
The `wordpress.org/plugins` resource needs a separate `slug`. Do not write the
slug into the `resource` value, such as `"wordpress.org/plugins/woocommerce"`.
-->

O recurso `wordpress.org/plugins` precisa de um `slug` separado. Não escreva o
slug no valor de `resource`, como `"wordpress.org/plugins/woocommerce"`.

<!-- ### Keep `preferredVersions` limited to versions -->

### Manter `preferredVersions` limitado a versões

<!--
`preferredVersions` only accepts `php` and `wp`. Use `features` for networking,
`plugins` or `installPlugin` for plugins, and `steps` for ordered setup tasks.
-->

`preferredVersions` aceita somente `php` e `wp`. Use `features` para rede,
`plugins` ou `installPlugin` para plugins, e `steps` para tarefas de
configuração ordenadas.

<!-- ### Use explicit steps when order matters -->

### Usar etapas explícitas quando a ordem importa

<!--
Shorthands such as `plugins`, `login`, `siteOptions`, and `constants` are
expanded before the `steps` array. If one action must happen before another,
write both actions as explicit steps in the order you need.
-->

Atalhos como `plugins`, `login`, `siteOptions` e `constants` são expandidos
antes do array `steps`. Se uma ação precisa acontecer antes de outra, escreva
ambas como etapas explícitas na ordem necessária.

<!--
## Installing WordPress in another language
-->

## Como instalar o WordPress em outro idioma

<!--
In Blueprint v1, put `setSiteLanguage` before every other executable step to create a new
site with translated starter content:
-->

No Blueprint v1, coloque `setSiteLanguage` antes de qualquer outra etapa executável para criar um site com o conteúdo inicial traduzido.

```json
{
	"steps": [{ "step": "setSiteLanguage", "language": "de_DE" }]
}
```

<!--
Playground reads this initial step before booting WordPress and preloads core translations
for installation. The new site uses the translated WordPress default title, “My Site,”
and WordPress creates its sample post, page, comment, and category in that language.
The step still runs afterward to download translations for installed plugins and themes.
With PHP `5.2`, Playground skips this preload, so WordPress installs in US English with the title “My WordPress Website.”
A short code such as `es` selects an available WordPress locale. If the requested core translation is unavailable, the Blueprint continues. A new site starts in US English and an existing site keeps its current language.
Comments and disabled steps before `setSiteLanguage` are ignored.
-->

O Playground lê essa etapa antes de iniciar o WordPress e carrega as traduções do núcleo para a instalação. O novo site recebe a tradução do título padrão “My Site”. O WordPress cria o post, a página, o comentário e a categoria de exemplo nesse idioma. A etapa também é executada após a instalação para baixar as traduções dos plugins e temas instalados.
Com o PHP `5.2`, o Playground pula o carregamento prévio e instala o WordPress em inglês dos Estados Unidos com o título “My WordPress Website”.
Um código curto como `es` seleciona uma localidade disponível do WordPress. Se a tradução solicitada para o núcleo não estiver disponível, o Blueprint continua. Um site novo começa em inglês dos Estados Unidos e um site existente mantém o idioma atual.
O Playground ignora comentários e etapas desativadas antes de `setSiteLanguage`.

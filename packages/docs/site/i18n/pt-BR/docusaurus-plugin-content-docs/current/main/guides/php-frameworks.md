---
title: Executando frameworks PHP no Playground
slug: /guides/php-frameworks
description: Use o WordPress Playground como um ambiente de execução PHP no navegador para frameworks e aplicações que não são WordPress.
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

<!-- # Run PHP frameworks in Playground -->

# Executando frameworks PHP no Playground

<!--
WordPress Playground is also a browser-based PHP runtime. WordPress is the
most common app it boots, but a Blueprint can skip the WordPress download,
write any PHP files into the virtual filesystem, and run a framework such as
Symfony.
-->

O WordPress Playground também é um ambiente de execução PHP no navegador. O WordPress é a
aplicação mais comum que ele inicializa, mas um Blueprint pode pular o download do WordPress,
gravar quaisquer arquivos PHP no sistema de arquivos virtual e executar um framework como o
Symfony.

<!--
This guide shows the shape of that setup. Use it when you want a shareable demo,
a docs example, or a quick compatibility check for a PHP app that does not need
a server, database, Node.js, Sass, or a local Composer install.
-->

Este guia mostra como essa configuração funciona. Use-o quando quiser uma demonstração
compartilhável, um exemplo para documentação ou uma verificação rápida de compatibilidade de uma
aplicação PHP que não precisa de servidor, banco de dados, Node.js, Sass ou de uma instalação local
do Composer.

<!-- ## What changes when you skip WordPress -->

## O que muda quando você pula o WordPress {#what-changes-when-you-skip-wordpress}

<!--
Set `preferredVersions.wp` to `false` in an inline Blueprint v1 (such as a URL
`#` hash fragment or a `startPlaygroundWeb()` call), or `wp="none"` on a
`<php-snippet>`. Playground still downloads PHP, mounts a writable filesystem,
runs Blueprint steps, and supports networking when `features.networking` is
`true`. In `<php-snippet>` embeds and inline Blueprint v1 browser sessions
(excluding JSON loaded via `blueprint-url`, which is wrapped as a bundle and
still installs WordPress), it skips downloading and booting WordPress.
-->

Defina `preferredVersions.wp` como `false` em um Blueprint v1 fornecido diretamente, por exemplo, no fragmento `#` da URL ou em uma chamada a `startPlaygroundWeb()`. Em um `<php-snippet>`, use `wp="none"`. O Playground baixa o PHP, monta um sistema de arquivos com permissão de gravação, executa as etapas do Blueprint e permite acesso à rede se `features.networking` for `true`. Nos exemplos incorporados com `<php-snippet>` e nos Blueprints v1 fornecidos diretamente no navegador, o Playground pula o download e a inicialização do WordPress. A exceção é o JSON carregado por `blueprint-url`, que é tratado como um pacote e ainda instala o WordPress.

<!--
In Playground CLI, plain `run-blueprint` still installs WordPress even when the
Blueprint sets `preferredVersions.wp` to `false`. Pass
`--wordpress-install-mode=do-not-attempt-installing` to skip WordPress there as
well:
-->

Na CLI do Playground, o comando `run-blueprint` também instala o WordPress mesmo com `preferredVersions.wp` definido como `false`. Para pular a instalação, passe `--wordpress-install-mode=do-not-attempt-installing`.

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

<!-- That makes Playground useful for generic PHP examples: -->

Isso torna o Playground útil para exemplos genéricos de PHP:

<!--
- PHP libraries that need a real filesystem.
- Framework demos that can run behind `public/index.php`.
- Documentation snippets that should execute in the browser.
- Reproducible bug reports for PHP code that is not WordPress-specific.
-->

- Bibliotecas PHP que precisam de um sistema de arquivos real.
- Demonstrações de frameworks que podem ser executadas a partir de `public/index.php`.
- Trechos de código da documentação que devem ser executados no navegador.
- Relatórios de bugs reproduzíveis para código PHP que não é específico do WordPress.

<!-- ## Try a Symfony app -->

## Experimente uma aplicação Symfony {#try-a-symfony-app}

<!--
The example below uses a Blueprint to download and unzip a bundled Symfony app
into `/app`. Then a `<php-snippet>` boots the Symfony kernel and renders the
dashboard route. The app's Composer dependencies include the WordPress HTML API,
so the snippet can read the `<h1>` with `WP_HTML_Processor` without installing or
booting WordPress.
-->

O exemplo abaixo usa um Blueprint para baixar e descompactar uma aplicação Symfony empacotada
em `/app`. Em seguida, um `<php-snippet>` inicializa o kernel do Symfony e renderiza a rota do
painel. As dependências do Composer da aplicação incluem a HTML API do WordPress, então o trecho
de código consegue ler o `<h1>` com `WP_HTML_Processor` sem instalar nem inicializar o WordPress.

<PhpCodeSnippetExample name="symfonyBlueprint" />

<!-- Here is the complete embed: -->

Aqui está o código de incorporação completo:

<!-- prettier-ignore-start -->

```html
<script type="module" src="https://playground.wordpress.net/php-code-snippet.js"></script>

<script id="symfony-blueprint" type="application/json">
{
  "features": {
    "networking": true
  },
  "steps": [
    {
      "step": "unzip",
      "zipFile": {
        "resource": "url",
        "url": "https://wordpress.github.io/blueprints/blueprints/symfony-package-radar/symfony-package-radar.zip?v=wp-php-toolkit-html-2026-06-09"
      },
      "extractToPath": "/app"
    }
  ]
}
</script>

<php-snippet name="run-symfony.php" wp="none" blueprint="symfony-blueprint">
  <script type="application/x-php">
<?php
require '/app/symfony-package-radar/vendor/autoload.php';

use App\Kernel;
use Symfony\Component\HttpFoundation\Request;

$kernel = new Kernel( 'prod', false );
$request = Request::create( '/' );
$response = $kernel->handle( $request );

$page_title = get_first_h1_text( $response->getContent() );

echo 'HTTP ' . $response->getStatusCode() . PHP_EOL;
echo 'Symfony page: ' . $page_title . PHP_EOL;
echo 'WordPress installed: ';
echo file_exists( '/wordpress/wp-load.php' ) ? 'yes' : 'no';

$kernel->terminate( $request, $response );

/**
 * The app's Composer dependencies include the WordPress HTML API, so the
 * snippet can read the <h1> with WP_HTML_Processor without installing or
 * booting WordPress.
 */
function get_first_h1_text( string $html ): string {
	$processor = WP_HTML_Processor::create_fragment( $html );
	if ( ! $processor->next_tag( 'H1' ) ) {
		return 'unknown';
	}

	$text = '';
	while ( $processor->next_token() ) {
		if ( 'H1' === $processor->get_tag() && $processor->is_tag_closer() ) {
			break;
		}
		if ( '#text' === $processor->get_token_type() ) {
			$text .= $processor->get_modifiable_text();
		}
	}

	return trim( $text );
}
  </script>
  <script type="text/expected-output">
HTTP 200
Symfony page: Symfony Playground
WordPress installed: no
  </script>
</php-snippet>
```

<!-- prettier-ignore-end -->

<!--
The same Symfony app is also available in the Blueprints gallery as a full-page
Playground demo. Unlike the verified PHP-only `<php-snippet>` embed above,
that gallery bundle still includes a WordPress installation in the session:
-->

O mesmo aplicativo Symfony está disponível na galeria de Blueprints como demonstração em página inteira. O exemplo incorporado acima com `<php-snippet>` executa apenas PHP. Já o pacote da galeria inclui uma instalação do WordPress na sessão.

<!-- [Open the Symfony Package Radar demo](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json) -->

[Abrir a demonstração Symfony Package Radar](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

<!-- ## Package the app as a ZIP -->

## Empacote a aplicação como um ZIP {#package-the-app-as-a-zip}

<!--
For framework demos, prefer a ZIP that already contains `vendor/`. That keeps
the Playground startup path short and avoids asking every visitor to wait for
Composer, Git, and package registry downloads. The Symfony demo uses that path to
bundle both Symfony and a Composer-installed copy of the WordPress HTML API; it
still does not include a WordPress install.
-->

Para demonstrações de frameworks, prefira um ZIP que já contenha a pasta `vendor/`. Isso mantém a
inicialização do Playground rápida e evita que cada visitante precise esperar por downloads do
Composer, do Git e de registros de pacotes. A demonstração do Symfony usa essa abordagem para
empacotar tanto o Symfony quanto uma cópia da HTML API do WordPress instalada via Composer; ainda
assim, ela não inclui uma instalação do WordPress.

<!--
For inline snippets, a small Blueprint can install the app into `/app` with one
step (for CLI runs that append a `runPHP` step, extract into `/wordpress/app` or
mount `/app` as noted below):
-->

Nos trechos incorporados, um Blueprint pode instalar o aplicativo em `/app` em uma única etapa. Se você acrescentar uma etapa `runPHP` na CLI, extraia o pacote em `/wordpress/app` ou monte `/app` conforme explicado abaixo.

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"preferredVersions": {
		"php": "8.4",
		"wp": false
	},
	"features": {
		"networking": true
	},
	"steps": [
		{
			"step": "unzip",
			"zipFile": {
				"resource": "url",
				"url": "https://wordpress.github.io/blueprints/blueprints/symfony-package-radar/symfony-package-radar.zip?v=wp-php-toolkit-html-2026-06-09"
			},
			"extractToPath": "/app"
		}
	]
}
```

<!--
An inline `<php-snippet>` fetches the ZIP from the URL in the Blueprint. If you
distribute the ZIP alongside `blueprint.json` in a [Blueprint bundle](/blueprints/bundles),
use a `bundled` resource with the relative `path` to the ZIP.
-->

Um `<php-snippet>` incorporado busca o ZIP na URL do Blueprint. Se você distribuir o ZIP junto com `blueprint.json` em um [pacote de Blueprint](/blueprints/bundles), use um recurso `bundled` com o `path` relativo ao ZIP.

<!--
For a full-page Playground website, use a Blueprint like the gallery demo. It
adds a tiny router at the Playground document root so the Symfony `public/`
directory can respond to browser requests.
-->

Para ocupar a página inteira, use um Blueprint como o da demonstração da galeria. Ele adiciona um pequeno roteador à raiz de documentos do Playground para que o diretório `public/` do Symfony responda às requisições do navegador.

<!--
Because Blueprints loaded via `blueprint-url` (including that gallery demo) are
resolved as Blueprint bundles rather than inline Blueprint v1 declarations, the
browser runtime still installs WordPress alongside the Symfony app even though
`preferredVersions.wp` is `false`. For CLI runs with `run-blueprint`, pass
`--wordpress-install-mode=do-not-attempt-installing` to keep the session
PHP-only. If the CLI Blueprint appends a `runPHP` step, set
`"extractToPath": "/wordpress/app"` and require
`/wordpress/app/symfony-package-radar/vendor/autoload.php` instead of `/app`,
because Playground CLI shares `/wordpress` across steps while an unmounted
`/app` directory is not visible to later PHP steps (if you prefer to keep `/app`,
create a local directory and pass
`--mount-before-install="$PWD/cli-app-mount:/app"`).
-->

O navegador trata os Blueprints carregados via `blueprint-url`, inclusive a demonstração da galeria, como pacotes. Por isso, instala o WordPress junto com o Symfony mesmo quando `preferredVersions.wp` é `false`. Na CLI, passe `--wordpress-install-mode=do-not-attempt-installing` a `run-blueprint` para executar apenas PHP. Se o Blueprint incluir uma etapa `runPHP` após a extração, defina `"extractToPath": "/wordpress/app"` e use `require` com `/wordpress/app/symfony-package-radar/vendor/autoload.php`. A CLI compartilha `/wordpress` entre etapas. As etapas posteriores não enxergam `/app` sem uma montagem. Se preferir manter `/app`, crie o diretório local e passe `--mount-before-install="$PWD/cli-app-mount:/app"`.

<!-- ## Keep the demo browser-friendly -->

## Mantenha a demonstração compatível com o navegador {#keep-the-demo-browser-friendly}

<!-- A Playground-hosted framework demo works best when it: -->

Uma demonstração de framework hospedada no Playground funciona melhor quando:

<!--
- Does not require a long-running background process.
- Stores generated files under the virtual filesystem.
- Avoids native extensions that are not compiled into PHP.wasm.
- Avoids frontend build steps at runtime.
- Keeps network calls optional or resilient, because browsers may require CORS
  proxying for third-party services.
-->

- Não exige um processo em segundo plano de longa duração.
- Armazena os arquivos gerados no sistema de arquivos virtual.
- Evita extensões nativas que não estão compiladas no PHP.wasm.
- Evita etapas de build do frontend em tempo de execução.
- Mantém as chamadas de rede opcionais ou resilientes, pois os navegadores podem exigir um proxy
  CORS para serviços de terceiros.

<!--
Those constraints still leave plenty of room for real framework behavior:
controllers, routing, dependency injection, templates, forms, HTTP clients, and
plain PHP libraries all work when their PHP dependencies are available.
-->

Essas restrições ainda deixam bastante espaço para o comportamento real de um framework:
controllers, roteamento, injeção de dependências, templates, formulários, clientes HTTP e
bibliotecas PHP comuns funcionam quando suas dependências PHP estão disponíveis.

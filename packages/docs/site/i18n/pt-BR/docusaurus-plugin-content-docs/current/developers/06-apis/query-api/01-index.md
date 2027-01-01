---
title: Configure o WordPress Playground com uma URL (Query API)
sidebar_position: 5
slug: /developers/apis/query-api
description: Use a Query API para compartilhar uma URL do WordPress Playground que define as versões do WordPress e do PHP, instala plugins ou temas ou carrega um Blueprint.
---

<!--
# Configure WordPress Playground with a URL (Query API)
-->

# Configure o WordPress Playground com uma URL (Query API)

<!--
Use a URL to open WordPress Playground with a specific setup. Add query parameters to choose a WordPress or PHP version, install a plugin or theme, or load a Blueprint. Share that URL so someone else can start with the same configuration.
-->

Use uma URL para abrir o WordPress Playground com uma configuração específica. Adicione parâmetros de consulta à URL para escolher a versão do WordPress ou do PHP, instalar um plugin ou tema ou carregar um Blueprint. Compartilhe a URL para que outras pessoas possam começar com a mesma configuração.

<!--
When you open [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant), Playground installs and activates the Pendant theme and logs you in as an administrator.
-->

Quando você abre [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant), o Playground instala e ativa o tema Pendant e dá a você acesso automático ao WordPress como administrador.

<!--
You can also embed Playground on your website using the same URL in an `<iframe>`.
-->

Você também pode usar a mesma URL em um `<iframe>` para incorporar o Playground ao seu site.

```html
<iframe src="https://playground.wordpress.net/?theme=pendant"></iframe>
```

<!--
## Available options
-->

<a id="opções-disponíveis"></a>

## Opções disponíveis {#available-options}

<!--
| `storage`          |                       | Controls the storage lifecycle. Use `storage=temp` to create a genuinely temporary Playground that is discarded when the page is refreshed or closed. Without it, Playground may autosave the new Playground when browser storage and saving are available.                                                                                                                                                                                                                 |
| `can-save`         |                       | Controls whether the Playground shell offers automatic browser saving. Use `can-save=no` to start a temporary Playground and hide the Dock save status/persistence prompt.                                                                                                                                                                                                                                                                                                  |
| `overlay`          |                       | Opens a Playground tool on page load. Supports `new` for the Dock's **New** pane. For example, `?overlay=new`. `blueprints` is kept as a compatibility alias that opens the same **New** pane, so `?overlay=blueprints` still works. The parameter is removed from the URL when the pane is closed.                                                                                                                                                                         |
| `filebrowser`      |                       | Opens the Dock’s **Files** pane. Accepts an optional file path relative to the WordPress document root, and an optional `:<line>` suffix to place the editor cursor on a 1-based line. Ignored inside embedded iframes and when `mode=seamless`.                                                                                                                                                                                                                            |
| `dock`             |                       | Sets the initial Dock state. Accepts `minimized`, `collapsed`, `expanded`, `full-width`, or `full-width-collapsed`. Overrides the saved width preference for this visit. Ignored in seamless mode. Minimized and collapsed states are ignored on small screens. Opening a pane restores the Dock as needed.                                                                                                                                                                 |
-->

| Opção              | Valor padrão          | Descrição                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------ | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `php`              | `8.5`                 | Carrega a versão especificada do PHP. Aceita `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest` ou `next`. Use `next` para experimentar a próxima versão do PHP a partir do branch de desenvolvimento do php-src; no momento, isso só é suportado pelo runtime web.                                                                                                                                                                                   |
| `php-extension`    |                       | Carrega um manifesto de extensão PHP.wasm personalizado antes de o PHP iniciar. Aceita URLs HTTP(S) absolutas, relativas à raiz ou relativas à página. Pode ser usado várias vezes.                                                                                                                                                                                                                                                                          |
| `wp`               | `latest`              | Carrega a versão especificada do WordPress. Aceita as três últimas versões principais do WordPress. A partir de 1º de junho de 2024, isso significa `6.3`, `6.4` ou `6.5`. Você também pode usar os valores genéricos `latest`, `nightly` ou `beta`.                                                                                                                                                                                                         |
| `blueprint-url`    |                       | A URL do Blueprint usada para configurar esta instância do Playground.                                                                                                                                                                                                                                                                                                                                                                                       |
| `networking`       | `yes`                 | Ativa ou desativa o suporte a rede no Playground. Aceita `yes` ou `no`.                                                                                                                                                                                                                                                                                                                                                                                      |
| `plugin`           |                       | Instala o plugin especificado. Use o nome do plugin conforme aparece na URL do Diretório de Plugins do WordPress. Por exemplo, se a URL for `https://wordpress.org/plugins/wp-lazy-loading/`, o nome do plugin seria `wp-lazy-loading`. Você pode pré-instalar vários plugins com `plugin=coblocks&plugin=wp-lazy-loading&…`. Instalar um plugin faz login automático como admin. Mais de um plugin pode ser instalado repetindo o atributo `plugin` na URL. |
| `theme`            |                       | Instala o tema especificado. Use o nome do tema conforme aparece na URL do Diretório de Temas do WordPress. Por exemplo, se a URL for `https://wordpress.org/themes/disco/`, o nome do tema seria `disco`. Instalar um tema faz login automático como admin. Vários temas podem ser instalados repetindo o atributo `theme` na URL.                                                                                                                          |
| `url`              | `/wp-admin/`          | Carrega a página inicial do WordPress especificada nesta instância do Playground.                                                                                                                                                                                                                                                                                                                                                                            |
| `mode`             | `browser-full-screen` | Determina como a instância do WordPress é exibida: envolta em uma interface de navegador ou em largura total para uma experiência contínua. Aceita `browser-full-screen` ou `seamless`.                                                                                                                                                                                                                                                                      |
| `lazy`             |                       | Adia o carregamento dos assets do Playground até alguém clicar no botão "Executar". Não aceita valores. Se `lazy` for adicionado como parâmetro de URL, o carregamento será adiado.                                                                                                                                                                                                                                                                          |
| `login`            | `yes`                 | Faz login do usuário como admin. Aceita `yes` ou `no`.                                                                                                                                                                                                                                                                                                                                                                                                       |
| `multisite`        | `no`                  | Ativa o modo multisite do WordPress. Aceita `yes` ou `no`.                                                                                                                                                                                                                                                                                                                                                                                                   |
| `import-site`      |                       | Importa arquivos do site e banco de dados a partir de um arquivo ZIP especificado por uma URL.                                                                                                                                                                                                                                                                                                                                                               |
| `import-wxr`       |                       | Importa conteúdo do site a partir de um arquivo WXR especificado por uma URL. Usa o plugin WordPress Importer, então o usuário admin padrão deve estar logado.                                                                                                                                                                                                                                                                                               |
| `site-slug`        |                       | Seleciona qual site carregar do armazenamento do navegador. Se o site especificado não existir, o Playground cria um novo site salvo no navegador com o slug especificado, a menos que o armazenamento temporário seja solicitado.                                                                                                                                                                                                                           |
| `storage`          |                       | Controla o ciclo de vida do armazenamento. Use `storage=temp` para criar um Playground realmente temporário, que será descartado quando a página for atualizada ou fechada. Sem esse parâmetro, o Playground poderá salvar automaticamente o novo Playground quando o armazenamento do navegador e o salvamento estiverem disponíveis.                                                                                                                       |
| `language`         | `en_US`               | Define o idioma da instância do WordPress e da interface do site do Playground. Use um código de idioma do WordPress, como `de_DE`, ou escolha `browser`. Consulte [Idioma](#language).                                                                                                                                                                                                                                                                      |
| `core-pr`          |                       | Instala um PR específico do core em https://github.com/WordPress/wordpress-develop. Aceita o número do PR. Por exemplo, `core-pr=6883`.                                                                                                                                                                                                                                                                                                                      |
| `gutenberg-pr`     |                       | Instala um PR específico do Gutenberg em https://github.com/WordPress/gutenberg. Aceita o número do PR. Por exemplo, `gutenberg-pr=65337`.                                                                                                                                                                                                                                                                                                                   |
| `gutenberg-branch` |                       | Instala um branch específico de https://github.com/WordPress/gutenberg. Aceita o nome do branch. Por exemplo, `gutenberg-branch=trunk`.                                                                                                                                                                                                                                                                                                                      |
| `page-title`       |                       | Personaliza o título da aba do navegador. Útil para identificar diferentes instâncias do Playground ao trabalhar com várias abas. O parâmetro é preservado ao navegar entre sites.                                                                                                                                                                                                                                                                           |
| `can-save`         |                       | Controla se a interface do Playground oferece salvamento automático no navegador. Use `can-save=no` para iniciar um Playground temporário e ocultar o status de salvamento e a solicitação de persistência do Dock.                                                                                                                                                                                                                                          |
| `mcp-port`         | `7999`                | Define a porta WebSocket usada pelo bridge MCP para comunicar com o servidor MCP. Por exemplo, `mcp-port=8080`.                                                                                                                                                                                                                                                                                                                                              |
| `overlay`          |                       | Abre uma ferramenta do Playground ao carregar a página. Aceita `new` para o painel **New** do Dock. Por exemplo, `?overlay=new`. `blueprints` é mantido como um alias de compatibilidade que abre o mesmo painel **New**, portanto `?overlay=blueprints` continua funcionando. O parâmetro é removido da URL quando o painel é fechado.                                                                                                                      |
| `filebrowser`      |                       | Abre o painel **Files** do Dock. Aceita um caminho de arquivo opcional relativo à raiz de documentos do WordPress e um sufixo opcional `:<line>` para posicionar o cursor do editor em uma linha (contagem iniciada em 1). Ignorado dentro de iframes incorporados e quando `mode=seamless`.                                                                                                                                                                 |
| `dock`             |                       | Define o estado inicial do Dock. Aceita `minimized`, `collapsed`, `expanded`, `full-width` ou `full-width-collapsed`. Substitui a preferência de largura salva para esta visita. Ignorado no modo seamless. Os estados minimizado e recolhido são ignorados em telas pequenas. Abrir um painel restaura o Dock conforme necessário.                                                                                                                          |

<!--
For example, the following code embeds a Playground with a preinstalled Gutenberg plugin and opens the post editor:
-->

Por exemplo, o código a seguir incorpora um Playground com o plugin Gutenberg pré-instalado e abre o editor de posts:

```html
<iframe src="https://playground.wordpress.net/?plugin=gutenberg&url=/wp-admin/post-new.php&mode=seamless"> </iframe>
```

<!--
To open the Dock’s **Files** pane, use:
-->

Para abrir o painel **Files** do Dock, use:

```text
https://playground.wordpress.net/?filebrowser
```

<!--
To open the Dock’s **Files** pane with a specific file, use a path relative to the WordPress document root:
-->

Para abrir o painel **Files** do Dock com um arquivo específico, use um caminho relativo à raiz de documentos do WordPress:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php
```

<!--
To place the cursor on a specific 1-based line number, append `:<line>` to the path:
-->

Para posicionar o cursor em um número de linha específico (contagem iniciada em 1), adicione `:<line>` ao final do caminho:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php:20
```

<!--
## Language

The `language` parameter sets the locale for both the Playground website interface and the WordPress instance.
The website uses translation catalogs bundled at build time, even with `networking=no`.
If the requested catalog is unavailable, the interface falls back to US English (`en_US`).

When `language` sets the locale for a fresh WordPress site, Playground downloads the WordPress core translations in the browser before installation, even with `networking=no`.
Translation downloads that WordPress makes through PHP after installation need `networking=yes`. For example, WordPress uses PHP to install a language from **Settings → General → Site Language**.

With `language=browser`, the Playground website checks `navigator.languages` in preference order against its bundled catalogs.
For each preference, it tries an exact locale match before looking for a catalog for the same language.
WordPress resolves the browser's preferences independently against its own available translations.
Both use US English if no translation matches.

[Open Playground in your browser's language](https://playground.wordpress.net/?language=browser).
-->

## Idioma {#language}

O parâmetro `language` define o idioma da interface do site do Playground e da instância do WordPress.
O site usa catálogos de tradução incluídos durante a compilação, mesmo com `networking=no`.
Se o catálogo solicitado estiver indisponível, a interface usa o inglês dos Estados Unidos (`en_US`).

Quando `language` define o idioma de um novo site WordPress, o Playground baixa as traduções do núcleo do WordPress pelo navegador antes da instalação, mesmo com `networking=no`.
O WordPress precisa de `networking=yes` para baixar traduções via PHP após a instalação. Por exemplo, o WordPress usa PHP para instalar um idioma em **Configurações → Geral → Idioma do site**.

<!--
You can also use a language code such as `es`, `hi`, or `ru`. WordPress first looks for an exact match, then for a regional translation. Use a full locale such as `es_MX` to select a specific region.
If the code is unknown or the core translation cannot be downloaded, a new site starts in US English and an existing site keeps its current language.
-->

Você também pode usar um código de idioma, como `es`, `hi` ou `ru`. O WordPress procura primeiro uma correspondência exata e depois uma tradução regional. Para escolher uma região específica, use uma localidade completa, como `es_MX`. Se o código for desconhecido ou o download da tradução do núcleo falhar, um site novo inicia em inglês dos Estados Unidos e um site existente mantém o idioma atual.

Com `language=browser`, o site do Playground consulta `navigator.languages` na ordem de preferência e compara cada opção com os catálogos incluídos no site.
Para cada opção, ele procura primeiro a variante exata e depois um catálogo para o mesmo idioma.
O WordPress verifica as preferências do navegador separadamente, usando suas próprias traduções disponíveis.
Se nenhuma tradução corresponder, ambos usam o inglês dos Estados Unidos.

[Abra o Playground no idioma do seu navegador](https://playground.wordpress.net/?language=browser).

<!--
## Loading PHP.wasm extensions
-->

## Carregando extensões PHP.wasm

<!--
Use `php-extension` to load an external PHP.wasm extension manifest before PHP
starts. This is useful for demos that need native extension performance, such
as the SQLite Database Integration plugin's `wp_mysql_parser` extension. You do
not need custom JavaScript for this — the Query API turns each parameter into a
runtime extension request before Playground boots.
-->

Use `php-extension` para carregar um manifesto externo de extensão PHP.wasm
antes de o PHP iniciar. Isso é útil para demonstrações que precisam do
desempenho de uma extensão nativa, como a extensão `wp_mysql_parser` do plugin
SQLite Database Integration. Você não precisa de JavaScript personalizado para
isso — a Query API transforma cada parâmetro em uma solicitação de extensão em
tempo de execução antes de o Playground iniciar.

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

<!--
A PHP extension is native code that runs inside the PHP runtime, so Playground
asks the visitor for permission before it downloads the manifest. If the visitor
declines, Playground starts without the extension. A Playground embedded in an
iframe does not ask and does not load the extension; embedders can pass
`extensions` to `startPlaygroundWeb()` instead.
-->

Uma extensão PHP contém código nativo executado no ambiente do PHP. Por isso, o Playground pede permissão ao visitante antes de baixar o manifesto. Se o visitante recusar, o Playground inicia sem a extensão. Quando incorporado em um iframe, o Playground não pede permissão nem carrega essa extensão. Quem faz a incorporação pode passar `extensions` a `startPlaygroundWeb()`.

<!--
Playground loads the extensions published by the
[SQLite Database Integration](https://wordpress.github.io/sqlite-database-integration/native-extension/)
and [PHP Toolkit](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension)
projects without asking, including inside an iframe.
-->

O Playground carrega as extensões publicadas pelos projetos [SQLite Database Integration](https://wordpress.github.io/sqlite-database-integration/native-extension/) e [PHP Toolkit](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension) sem pedir permissão, inclusive em um iframe.

<!--
Use `/latest/manifest.json` for a quick demo. Use a pinned manifest from the
extension release page when you need a stable URL for tests or documentation.
-->

Use `/latest/manifest.json` para uma demonstração rápida. Use um manifesto com
versão fixa da página de releases da extensão quando precisar de uma URL
estável para testes ou documentação.

<!--
You can repeat `php-extension` to load multiple manifests:
-->

Você pode repetir `php-extension` para carregar vários manifestos:

```text
https://playground.wordpress.net/?php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

<!--
The parameter accepts absolute, root-relative, and page-relative manifest URLs:
-->

O parâmetro aceita URLs de manifesto absolutas, relativas à raiz e relativas à página:

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

<!--
Relative values are resolved against the current Playground page URL. The
manifest URL must use HTTP(S) once resolved. `file:` URLs are rejected in the
browser. For local CLI workflows, use
the [`--php-extension` flag](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions)
instead.
-->

Valores relativos são resolvidos em relação à URL da página atual do
Playground. Depois de resolvida, a URL do manifesto deve usar HTTP(S). URLs
`file:` são rejeitadas no navegador. Para fluxos de trabalho locais com a CLI,
use a [flag `--php-extension`](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions).

<div class="callout callout-info">

**Política de CORS**

<!--
When Playground imports a file from another origin, such as a site ZIP, PHP
extension manifest, or `.so` artifact, the server must send an
`Access-Control-Allow-Origin` header that allows the Playground origin. See
[Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers).
-->

Quando o Playground importa um arquivo de outra origem, como um ZIP de site,
um manifesto de extensão PHP ou um artefato `.so`, o servidor precisa enviar um
cabeçalho `Access-Control-Allow-Origin` que permita a origem do Playground.
Consulte [Compartilhamento de recursos entre origens (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers).

</div>

<!--
## GitHub Export Options
-->

## Opções de exportação para o GitHub

<!--
The following additional query parameters may be used to pre-configure the GitHub export form:
-->

Os seguintes parâmetros de consulta adicionais podem ser usados para pré-configurar o formulário de exportação para o GitHub:

- `gh-ensure-auth`: Se definido como `yes`, o Playground exibirá um modal para garantir que o usuário esteja autenticado com o GitHub antes de prosseguir.
- `ghexport-repo-url`: A URL do repositório GitHub para exportação.
- `ghexport-pr-action`: A ação a ser tomada ao exportar (criar ou atualizar).
- `ghexport-playground-root`: O diretório raiz no Playground de onde exportar.
- `ghexport-repo-root`: O diretório raiz no repositório para onde exportar.
- `ghexport-content-type`: O tipo de conteúdo da exportação (plugin, theme, wp-content, custom-paths).
- `ghexport-plugin`: Caminho do plugin. Quando o tipo de conteúdo for `plugin`, pré-seleciona o plugin a ser exportado.
- `ghexport-theme`: Nome do diretório do tema. Quando o tipo de conteúdo for `theme`, pré-seleciona o tema a ser exportado.
- `ghexport-path`: Um caminho relativo a `ghexport-playground-root`. Pode ser fornecido múltiplas vezes. Quando o tipo de conteúdo for `custom-paths`, pré-preenche a lista de caminhos a exportar.
- `ghexport-commit-message`: A mensagem de commit a ser usada na exportação.
- `ghexport-allow-include-zip`: Se deve oferecer uma opção para incluir um arquivo zip na exportação para o GitHub (`yes`, `no`). Opcional. O padrão é `yes`.

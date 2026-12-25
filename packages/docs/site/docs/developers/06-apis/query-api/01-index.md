---
title: Configure WordPress Playground with a URL (Query API)
sidebar_position: 5
slug: /developers/apis/query-api
description: Use the Query API to share a WordPress Playground URL that sets WordPress and PHP versions, installs plugins or themes, or loads a Blueprint.
---

# Configure WordPress Playground with a URL (Query API)

Use a URL to open WordPress Playground with a specific setup. Add query parameters to choose a WordPress or PHP version, install a plugin or theme, or load a Blueprint. Share that URL so someone else can start with the same configuration.

When you open [https://playground.wordpress.net/?theme=pendant](https://playground.wordpress.net/?theme=pendant), Playground installs and activates the Pendant theme and logs you in as an administrator.

You can also embed Playground on your website using the same URL in an `<iframe>`.

```html
<iframe src="https://playground.wordpress.net/?theme=pendant"></iframe>
```

## Available options

| Option             | Default Value         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------ | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `php`              | `8.5`                 | Loads the specified PHP version. Accepts `7.4`, `8.0`, `8.1`, `8.2`, `8.3`, `8.4`, `8.5`, `latest`, or `next`. Use `next` to preview the next PHP version from the php-src development branch; it is currently supported by the web runtime only.                                                                                                                                                                                                                           |
| `php-extension`    |                       | Loads a custom PHP.wasm extension manifest before PHP starts. Accepts absolute, root-relative, or page-relative HTTP(S) URLs. Can be used multiple times.                                                                                                                                                                                                                                                                                                                   |
| `wp`               | `latest`              | Loads the specified WordPress version. Accepts the last three major WordPress versions. As of June 1, 2024, that's `6.3`, `6.4`, or `6.5`. You can also use the generic values `latest`, `nightly`, or `beta`.                                                                                                                                                                                                                                                              |
| `blueprint-url`    |                       | The URL of the Blueprint that will be used to configure this Playground instance.                                                                                                                                                                                                                                                                                                                                                                                           |
| `networking`       | `yes`                 | Enables or disables the networking support for Playground. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                           |
| `plugin`           |                       | Installs the specified plugin. Use the plugin name from the WordPress Plugins Directory URL. For example, if the URL is `https://wordpress.org/plugins/wp-lazy-loading/`, the plugin name would be `wp-lazy-loading`. You can pre-install multiple plugins by saying `plugin=coblocks&plugin=wp-lazy-loading&…`. Installing a plugin automatically logs the user in as an admin. More than one plugin could be installed, just repeating the `plugin` attribute on the URL. |
| `theme`            |                       | Installs the specified theme. Use the theme name from the WordPress Themes Directory URL. For example, if the URL is `https://wordpress.org/themes/disco/`, the theme name would be `disco`. Installing a theme automatically logs the user in as an admin. Multiples themes could be installed just repeating the `theme` attribute on the URL.                                                                                                                            |
| `url`              | `/wp-admin/`          | Load the specified initial WordPress page in this Playground instance.                                                                                                                                                                                                                                                                                                                                                                                                      |
| `mode`             | `browser-full-screen` | Determines how the WordPress instance is displayed. Either wrapped in a browser UI or full width as a seamless experience. Accepts `browser-full-screen`, or `seamless`.                                                                                                                                                                                                                                                                                                    |
| `lazy`             |                       | Defer loading the Playground assets until someone clicks on the "Run" button. Does not accept any values. If `lazy` is added as a URL parameter, loading will be deferred.                                                                                                                                                                                                                                                                                                  |
| `login`            | `yes`                 | Log the user in as an admin. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `multisite`        | `no`                  | Enables the WordPress multisite mode. Accepts `yes` or `no`.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `import-site`      |                       | Imports site files and database from a ZIP file specified by a URL.                                                                                                                                                                                                                                                                                                                                                                                                         |
| `import-wxr`       |                       | Imports site content from a WXR file specified by a URL. It uses the WordPress Importer plugin, so the default admin user must be logged in.                                                                                                                                                                                                                                                                                                                                |
| `site-slug`        |                       | Selects which site to load from browser storage. If the specified site does not exist, Playground creates a new browser-saved site with the specified slug unless temporary storage is requested.                                                                                                                                                                                                                                                                           |
| `storage`          |                       | Controls the storage lifecycle. Use `storage=temp` to create a genuinely temporary Playground that is discarded when the page is refreshed or closed. Without it, Playground may autosave the new Playground when browser storage and saving are available.                                                                                                                                                                                                                 |
| `language`         | `en_US`               | Sets the locale for the WordPress instance and the Playground website interface. Use a WordPress locale such as `de_DE` or choose `browser`. See [Language](#language).                                                                                                                                                                                                                                                                                                     |
| `core-pr`          |                       | Installs a specific https://github.com/WordPress/wordpress-develop core PR. Accepts the PR number. For example, `core-pr=6883`.                                                                                                                                                                                                                                                                                                                                             |
| `gutenberg-pr`     |                       | Installs a specific https://github.com/WordPress/gutenberg PR. Accepts the PR number. For example, `gutenberg-pr=65337`.                                                                                                                                                                                                                                                                                                                                                    |
| `gutenberg-branch` |                       | Installs a specific branch from https://github.com/WordPress/gutenberg. Accepts the branch name. For example, `gutenberg-branch=trunk`.                                                                                                                                                                                                                                                                                                                                     |
| `page-title`       |                       | Customizes the browser tab title. Useful for identifying different Playground instances when working with multiple tabs. The parameter is preserved when navigating between sites.                                                                                                                                                                                                                                                                                          |
| `can-save`         |                       | Controls whether the Playground shell offers automatic browser saving. Use `can-save=no` to start a temporary Playground and hide the Dock save status/persistence prompt.                                                                                                                                                                                                                                                                                                  |
| `mcp-port`         | `7999`                | Sets the WebSocket port used by the MCP bridge to communicate with the MCP server. For example, `mcp-port=8080`.                                                                                                                                                                                                                                                                                                                                                            |
| `overlay`          |                       | Opens a Dock pane on page load. Use `new`, `playgrounds`, `settings`, `export`, `blueprint`, `database`, `terminal`, `files`, `logs`, `mail`, `transfer` (Clone site), `updates` (What’s new), or `save` (Store permanently, when saving is available). For example, `?overlay=files` opens Files. The legacy `blueprints` value opens New Playground. Closing the pane or switching to another pane clears `overlay` from the URL.                                         |
| `filebrowser`      |                       | Opens the Dock’s **Files** pane. Accepts an optional file path relative to the WordPress document root, and an optional `:<line>` suffix to place the editor cursor on a 1-based line. Ignored inside embedded iframes and when `mode=seamless`.                                                                                                                                                                                                                            |
| `dock`             |                       | Sets the initial Dock state. Accepts `minimized`, `collapsed`, `expanded`, `full-width`, or `full-width-collapsed`. Overrides the saved width preference for this visit. Ignored in seamless mode. Minimized and collapsed states are ignored on small screens. Opening a pane restores the Dock as needed.                                                                                                                                                                 |

For example, the following code embeds a Playground with a preinstalled Gutenberg plugin and opens the post editor:

```html
<iframe src="https://playground.wordpress.net/?plugin=gutenberg&url=/wp-admin/post-new.php&mode=seamless"> </iframe>
```

To edit a remote Blueprint, combine `blueprint-url` with `overlay=blueprint`.
For example, [open Coffee Shop in the Blueprint editor](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fraw.githubusercontent.com%2Fwordpress%2Fblueprints%2Ftrunk%2Fblueprints%2Fbrewcommerce%2Fblueprint.json&overlay=blueprint).
Playground resolves bundled files such as `./theme.zip` relative to the URL of `blueprint.json`.
Closing the editor removes `overlay` and keeps `blueprint-url` in the address bar.

To open the Dock’s **Files** pane, use:

```text
https://playground.wordpress.net/?filebrowser
```

To open the Dock’s **Files** pane with a specific file, use a path relative to the WordPress document root:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php
```

To place the cursor on a specific 1-based line number, append `:<line>` to the path:

```text
https://playground.wordpress.net/?filebrowser=wp-content/plugins/my-plugin/index.php:20
```

## Language

The `language` parameter sets the locale for both the Playground website interface and the WordPress instance.
The website uses translation catalogs bundled at build time, even with `networking=no`.
If the requested catalog is unavailable, the interface falls back to US English (`en_US`).

You can also use a language code such as `es`, `hi`, or `ru`. WordPress first looks for an exact match, then for a regional translation. Use a full locale such as `es_MX` to select a specific region.
If the code is unknown or the core translation cannot be downloaded, a new site starts in US English and an existing site keeps its current language.

When `language` sets the locale for a fresh WordPress site, Playground downloads the WordPress core translations in the browser before installation, even with `networking=no`.
Translation downloads that WordPress makes through PHP after installation need `networking=yes`. For example, WordPress uses PHP to install a language from **Settings → General → Site Language**.

With `language=browser`, the Playground website checks `navigator.languages` in preference order against its bundled catalogs.
For each preference, it tries an exact locale match before looking for a catalog for the same language.
WordPress resolves the browser's preferences independently against its own available translations.
Both use US English if no translation matches.

[Open Playground in your browser's language](https://playground.wordpress.net/?language=browser).

## Loading PHP.wasm extensions

Use `php-extension` to load an external PHP.wasm extension manifest before PHP
starts. This is useful for demos that need native extension performance, such
as the SQLite Database Integration plugin's `wp_mysql_parser` extension. You do
not need custom JavaScript for this — the Query API turns each parameter into a
runtime extension request before Playground boots.

```text
https://playground.wordpress.net/?php=8.5&php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json
```

A PHP extension is native code that runs inside the PHP runtime, so Playground
asks the visitor for permission before it downloads the manifest. If the visitor
declines, Playground starts without the extension. A Playground embedded in an
iframe does not ask and does not load the extension; embedders can pass
`extensions` to `startPlaygroundWeb()` instead.

Playground loads the extensions published by the
[SQLite Database Integration](https://wordpress.github.io/sqlite-database-integration/native-extension/)
and [PHP Toolkit](https://github.com/WordPress/php-toolkit/tree/gh-pages/wp_native_apis-wasm-extension)
projects without asking, including inside an iframe.

Use `/latest/manifest.json` for a quick demo. Use a pinned manifest from the
extension release page when you need a stable URL for tests or documentation.

You can repeat `php-extension` to load multiple manifests:

```text
https://playground.wordpress.net/?php-extension=https://example.com/one/manifest.json&php-extension=https://example.com/two/manifest.json
```

The parameter accepts absolute, root-relative, and page-relative manifest URLs:

```text
?php-extension=https://cdn.example.com/wp_mysql_parser/manifest.json
?php-extension=/extensions/wp_mysql_parser/manifest.json
?php-extension=./extensions/wp_mysql_parser/manifest.json
```

Relative values are resolved against the current Playground page URL. The
manifest URL must use HTTP(S) once resolved. `file:` URLs are rejected in the
browser. For local CLI workflows, use
the [`--php-extension` flag](/developers/local-development/wp-playground-cli#loading-phpwasm-extensions)
instead.

<div class="callout callout-info">

**CORS policy**

When Playground imports a file from another origin, such as a site ZIP, PHP
extension manifest, or `.so` artifact, the server must send an
`Access-Control-Allow-Origin` header that allows the Playground origin. See
[Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#the_http_response_headers).

</div>

## GitHub Export Options

The following additional query parameters may be used to pre-configure the GitHub export form:

- `gh-ensure-auth`: If set to `yes`, Playground will display a modal to ensure the
  user is authenticated with GitHub before proceeding.
- `ghexport-repo-url`: The URL of the GitHub repository to export to.
- `ghexport-pr-action`: The action to take when exporting (create or update).
- `ghexport-playground-root`: The root directory in the Playground to export from.
- `ghexport-repo-root`: The root directory in the repository to export to.
- `ghexport-content-type`: The content type of the export (plugin, theme, wp-content, custom-paths).
- `ghexport-plugin`: Plugin path. When the content type is `plugin`, pre-select the plugin to export.
- `ghexport-theme`: Theme directory name. When the content type is `theme`, pre-select the theme to export.
- `ghexport-path`: A path relative to `ghexport-playground-root`. Can be provided multiple times. When the
  content type is `custom-paths`, it pre-populates the list of paths to export.
- `ghexport-commit-message`: The commit message to use when exporting.
- `ghexport-allow-include-zip`: Whether to offer an option to include a zip file in the GitHub
  export (yes, no). Optional. Defaults to `yes`.

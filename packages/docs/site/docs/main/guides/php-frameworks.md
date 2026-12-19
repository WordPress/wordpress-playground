---
title: Run PHP frameworks in Playground
slug: /guides/php-frameworks
description: Use WordPress Playground as a browser-based PHP runtime for frameworks and apps that are not WordPress.
sidebar_class_name: navbar-build-item
---

import { PhpCodeSnippetExample } from '@site/src/components/PhpCodeSnippetLiveExample';

# Run PHP frameworks in Playground

WordPress Playground is also a browser-based PHP runtime. WordPress is the
most common app it boots, but a Blueprint can skip the WordPress download,
write any PHP files into the virtual filesystem, and run a framework such as
Symfony.

This guide shows the shape of that setup. Use it when you want a shareable demo,
a docs example, or a quick compatibility check for a PHP app that does not need
a server, database, Node.js, Sass, or a local Composer install.

## What changes when you skip WordPress

Set `preferredVersions.wp` to `false` in an inline Blueprint v1 (such as a URL
`#` hash fragment or a `startPlaygroundWeb()` call), or `wp="none"` on a
`<php-snippet>`. Playground still downloads PHP, mounts a writable filesystem,
runs Blueprint steps, and supports networking when `features.networking` is
`true`. In `<php-snippet>` embeds and inline Blueprint v1 browser sessions
(excluding JSON loaded via `blueprint-url`, which is wrapped as a bundle and
still installs WordPress), it skips downloading and booting WordPress.

In Playground CLI, plain `run-blueprint` still installs WordPress even when the
Blueprint sets `preferredVersions.wp` to `false`. Pass
`--wordpress-install-mode=do-not-attempt-installing` to skip WordPress there as
well:

```bash
npx @wp-playground/cli run-blueprint --blueprint=blueprint.json --wordpress-install-mode=do-not-attempt-installing
```

That makes Playground useful for generic PHP examples:

- PHP libraries that need a real filesystem.
- Framework demos that can run behind `public/index.php`.
- Documentation snippets that should execute in the browser.
- Reproducible bug reports for PHP code that is not WordPress-specific.

## Try a Symfony app

The example below uses a Blueprint to download and unzip a bundled Symfony app
into `/app`. Then a `<php-snippet>` boots the Symfony kernel and renders the
dashboard route. The app's Composer dependencies include the WordPress HTML API,
so the snippet can read the `<h1>` with `WP_HTML_Processor` without installing or
booting WordPress.

<PhpCodeSnippetExample name="symfonyBlueprint" />

Here is the complete embed:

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

The same Symfony app is also available in the Blueprints gallery as a full-page
Playground demo. Unlike the verified PHP-only `<php-snippet>` embed above,
that gallery bundle still includes a WordPress installation in the session:

[Open the Symfony Package Radar gallery demo](https://playground.wordpress.net/?blueprint-url=https%3A%2F%2Fwordpress.github.io%2Fblueprints%2Fblueprints%2Fsymfony-package-radar%2Fblueprint.json)

## Package the app as a ZIP

For framework demos, prefer a ZIP that already contains `vendor/`. That keeps
the Playground startup path short and avoids asking every visitor to wait for
Composer, Git, and package registry downloads. The Symfony demo uses that path to
bundle both Symfony and a Composer-installed copy of the WordPress HTML API; it
still does not include a WordPress install.

For inline snippets, a small Blueprint can install the app into `/app` with one
step (for CLI runs that append a `runPHP` step, extract into `/wordpress/app` or
mount `/app` as noted below):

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

An inline `<php-snippet>` fetches the ZIP from the URL in the Blueprint. If you
distribute the ZIP alongside `blueprint.json` in a [Blueprint bundle](/blueprints/bundles),
use a `bundled` resource with the relative `path` to the ZIP.

For a full-page Playground website, use a Blueprint like the gallery demo. It
adds a tiny router at the Playground document root so the Symfony `public/`
directory can respond to browser requests.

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

## Keep the demo browser-friendly

A Playground-hosted framework demo works best when it:

- Does not require a long-running background process.
- Stores generated files under the virtual filesystem.
- Avoids native extensions that are not compiled into PHP.wasm.
- Avoids frontend build steps at runtime.
- Keeps network calls optional or resilient, because browsers may require CORS
  proxying for third-party services.

Those constraints still leave plenty of room for real framework behavior:
controllers, routing, dependency injection, templates, forms, HTTP clients, and
plain PHP libraries all work when their PHP dependencies are available.

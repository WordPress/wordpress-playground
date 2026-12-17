---
title: PHP.wasm packages
slug: /developers/architecture/php-wasm-packages
description: Learn how the shared API, platform adapters, and version-specific PHP.wasm packages fit together.
---

# PHP.wasm packages

The PHP.wasm npm packages separate the shared JavaScript API, platform-specific
setup, and compiled PHP binaries. Most applications should use a platform
adapter. Applications that prioritize a smaller installation can instead load
one version-specific package through the lower-level API.

## Package layers

| Package                                      | Responsibility                                                                                                                                               |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@php-wasm/universal`                        | Provides the environment-independent `PHP` class, `loadPHPRuntime()`, and shared request and filesystem APIs. It does not select a Node.js or browser build. |
| `@php-wasm/node`                             | Provides `loadNodeRuntime(version)` and Node.js-specific runtime setup, including networking, file locking, and filesystem helpers.                          |
| `@php-wasm/web`                              | Provides `loadWebRuntime(version)` and browser-specific runtime, networking, storage, and worker helpers.                                                    |
| `@php-wasm/node-X-Y` and `@php-wasm/web-X-Y` | Contain the WebAssembly binaries and loaders for one PHP minor version, plus version-matched extension artifacts where available.                            |

An application creates the `PHP` object from `@php-wasm/universal`. The Node.js
or web adapter configures the environment, selects a PHP version, and imports
the corresponding version package. For example, `loadNodeRuntime('8.4')`
selects `@php-wasm/node-8-4`.

The API uses dotted versions such as `8.4`, while npm package names use a
hyphenated suffix such as `8-4`.

## Convenient platform loaders

Use a platform adapter when you need its runtime integrations or may select
different PHP versions at runtime. For Node.js:

```bash
npm install @php-wasm/universal @php-wasm/node
```

```js
import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const php = new PHP(await loadNodeRuntime('8.4'));
```

In a browser, use `@php-wasm/web` and `loadWebRuntime('8.4')` instead.

The platform adapters can dispatch to every supported PHP version, and their
published dependency graph includes the corresponding version packages. This
is convenient, but it is not the smallest installation when an application
only needs one PHP version.

## Load one PHP version directly

For the smallest dependency footprint, omit the platform adapter and install
`@php-wasm/universal` with one version-specific package:

```bash
npm install @php-wasm/universal @php-wasm/node-8-4
```

These packages are published together. Keep their npm release versions
aligned.

Then load its compiled module through the low-level API:

```js
import { PHP, loadPHPRuntime } from '@php-wasm/universal';
import { getPHPLoaderModule } from '@php-wasm/node-8-4';

const loaderModule = await getPHPLoaderModule();
const runtimeId = await loadPHPRuntime(loaderModule);
const php = new PHP(runtimeId);

const response = await php.runStream({
	code: '<?php echo "Hello from PHP " . PHP_VERSION;',
});
console.log(await response.stdoutText);
```

For a browser build, use the corresponding package, such as
`@php-wasm/web-8-4`, with the same `getPHPLoaderModule()` and
`loadPHPRuntime()` flow. The loader resolves its `.wasm` file with
`new URL(..., import.meta.url)`, so the browser bundle must be an ES module.
Configure the browser bundler to emit imported `.so` files as assets, as
described in the
[`@php-wasm/web` bundler guidance](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/php-wasm/web#usage-with-bundlers).
Adapt package references in that configuration to the version-specific name;
for example, exclude `@php-wasm/web-8-4` instead of `@php-wasm/web`.

Here, a smaller footprint means installing one PHP minor version instead of
the full supported matrix. Each version package still includes the compiled
variants and version-matched artifacts required for that PHP version.

This direct approach is intentionally lower-level. It bypasses the setup
performed by `loadNodeRuntime()` or `loadWebRuntime()`, including platform
networking, Node.js file locking, extension loading, and other
environment-specific integrations. Use it when the shared `PHP` API and
in-memory filesystem are sufficient, or when your application supplies the
required Emscripten configuration itself.

See the [supported PHP versions](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts)
to choose the matching package suffix.

## Which approach should you choose?

- Use `@php-wasm/node` or `@php-wasm/web` for platform-specific runtime setup,
  helpers, and the simplest version-selection API.
- Load `@php-wasm/node-X-Y` or `@php-wasm/web-X-Y` directly when installation
  size matters more than the platform adapter's conveniences.

## Migrating from Playground 3.x to 4.x

:::warning Potentially breaking change in Playground 4.x

Playground 3.x overrides PHP's SAPI name to `cli` for web requests and
`php.run()` calls. Playground 4.x removes that override and reports `wasm`.
This affects both browser and Node.js integrations. PHP code that checks
`PHP_SAPI` or `php_sapi_name()` may behave differently after upgrading from
3.x to 4.x, even when the JavaScript API calls remain unchanged.

:::

The versions here refer to Playground's npm packages, not the PHP version.
The SAPI identifies the interface through which PHP executes code. With
Playground's default configuration:

| Execution method                                 | Playground 3.x | Playground 4.x |
| ------------------------------------------------ | -------------- | -------------- |
| `php.run()`, including Playground's web requests | `cli`          | `wasm`         |
| `php.cli()`                                      | `cli`          | `cli`          |

The built-in name remains `wasm`. Direct users of `@php-wasm/node` or
`@php-wasm/web` who did not override the name already saw `wasm` and keep that
value. Running inside Node.js does not automatically select the CLI SAPI.
Also, a standalone `php.run()` call does not necessarily represent an HTTP
request.

### Running command-line programs

Use `php.cli()` for command-line programs such as WP-CLI. A program that
requires the `cli` SAPI may refuse to start when loaded through `php.run()`.
For WordPress Blueprints, use the `wp-cli` step, which handles CLI execution.

A CLI session shuts PHP down when it finishes. If you create a `PHP` instance
directly and want to reuse it after a CLI session, enable runtime rotation.
Rotation replaces the underlying WebAssembly runtime while preserving its
filesystem. In this Node.js example, the factory also gives each new runtime
a process ID for file locking:

```js
import { PHP, ProcessIdAllocator } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';

const processIds = new ProcessIdAllocator();
const createRuntime = () =>
	loadNodeRuntime('8.4', {
		emscriptenOptions: { processId: processIds.claim() },
	});
const php = new PHP(await createRuntime());
php.enableRuntimeRotation({ recreateRuntime: createRuntime });

php.writeFile('/task.php', '<?php echo PHP_SAPI;');
const cliResponse = await php.cli(['php', '/task.php']);
console.log(await cliResponse.stdoutText); // cli

const response = await php.run({ code: '<?php echo PHP_SAPI;' });
console.log(response.text); // wasm
```

For browsers, use `loadWebRuntime()` from `@php-wasm/web` in the runtime
factory instead. Playground's standard WordPress boot configures rotation
when supplied with a runtime factory.

Runtime replacement adds execution cost. Only the PHP instance used for the
CLI session needs replacement; other instances in a pool are not restarted.
The next execution assigned to that instance pays the replacement cost.

### Existing overrides and hosted clients

In Playground 4.x, the `sapiName` option and `setSapiName()` still work but
are deprecated.
Applications explicitly selecting `cli` retain their current behavior while
they migrate command-line programs to `php.cli()`. `setSapiName()` must be
called before the runtime first executes PHP code.

Applications using a 3.x npm client with the hosted Playground remote can
receive the 4.x behavior when that remote is deployed, even without updating
their client package. The remote temporarily supports older clients that execute
WP-CLI through the generated `run-cli.php` script. This fallback does not
cover arbitrary custom wrappers. Update the client package before the
fallback is removed; it is scheduled for removal together with
`setSapiName()`.

Playground still defines `QM_TESTS` for compatibility with applications that
explicitly select `cli`, allowing Query Monitor to load. The default `wasm`
SAPI no longer needs that workaround. Playground's automatic definition will
be removed together with the SAPI override.

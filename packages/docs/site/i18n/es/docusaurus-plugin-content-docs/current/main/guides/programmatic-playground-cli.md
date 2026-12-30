---
title: Uso programático del Playground CLI
slug: /guides/programmatic-playground-cli
description: Aprende a usar la función runCLI para controlar WordPress Playground de forma programática desde JavaScript/TypeScript para automatización y pruebas.
---

<!--
# Programmatic Usage of Playground CLI
-->

# Uso programático del Playground CLI

<!--
The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments).
-->

El Playground CLI también puede controlarse de forma programática desde tu código JavaScript/TypeScript usando la función `runCLI`. Esto te da acceso directo a todas las funcionalidades del CLI en tu código, lo cual es útil para automatizar pruebas de extremo a extremo. Las opciones que pasas a `runCLI` se corresponden directamente con las [opciones del CLI](/developers/local-development/wp-playground-cli#command-and-arguments).

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Running WordPress Directly from the JavaScript Code with runCLI"></iframe>

<!--
## Running a WordPress instance with a specific version
-->

## Ejecutar una instancia de WordPress con una versión específica

<!--
Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type.
-->

Con la función `runCLI` puedes especificar opciones como las versiones de PHP y WordPress. En el ejemplo siguiente solicitamos PHP 8.3, la última versión de WordPress y el inicio de sesión automático. Todos los argumentos soportados están definidos en el tipo `RunCLIArgs`.

```TypeScript
import { runCLI } from "@wp-playground/cli";

const cliServer = await runCLI({
  command: 'server',
  php: '8.3',
  wp: 'latest',
  login: true,
  internalCookieStore: true,
});

try {
	const response = await fetch(cliServer.serverUrl);
	console.log(response.status);
} finally {
	await cliServer[Symbol.asyncDispose]();
}
```

<!--
Save the code above as `my-script.mts` to use ECMAScript modules, then run it with `tsx`:
-->

Guarda el código anterior como `my-script.mts` para usar módulos ECMAScript y ejecútalo con `tsx`:

```sh
npx tsx my-script.mts
```

<!--
The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.
-->

El ejemplo solicita la página de inicio del sitio, imprime su código de estado HTTP y detiene el servidor. Deberías ver `200` en la terminal. Si el servidor debe seguir en ejecución, llama a `cliServer[Symbol.asyncDispose]()` solo cuando tu aplicación ya no lo necesite. El bloque `finally` garantiza que el servidor se detenga aunque la solicitud falle.

<!--
Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.
-->

Usa `internalCookieStore: true` en scripts con un solo cliente, como en estos ejemplos. Para un servidor compartido por varios clientes, deja `internalCookieStore` desactivado y permite que cada cliente gestione sus propias cookies. El almacén interno de cookies se comparte entre las solicitudes y puede sustituir las cookies enviadas por los clientes, por lo que el inicio o cierre de sesión de un cliente puede afectar a la sesión de otro.

<!--
On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.
-->

En servidores compartidos, restringe el acceso a clientes de confianza y configura `login: false` en `runCLI`. Si usas un blueprint, elimina la opción `login` y todos los pasos `login`. La opción `login` del blueprint tiene prioridad sobre la de la CLI, por lo que `login: true` puede hacer que los nuevos clientes inicien sesión automáticamente como administradores.

<!--
## Setting a blueprint
-->

## Definir un blueprint

<!--
You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file.
-->

Puedes proporcionar un blueprint de dos formas: como un objeto literal pasado directamente a la propiedad `blueprint`, o como una cadena con la ruta a un archivo `.json` externo.

```TypeScript
import { runCLI } from "@wp-playground/cli";
import type { RunCLIServer } from "@wp-playground/cli";

const cliServer: RunCLIServer = await runCLI({
  command: 'server',
  wp: 'latest',
  blueprint: {
    steps: [
        {
          "step": "setSiteOptions",
          "options": {
              "blogname": "Blueprint Title",
              "blogdescription": "A great blog description"
          }
        }
    ],
  },
});

try {
	const response = await fetch(cliServer.serverUrl);
	console.log(response.status);
} finally {
	await cliServer[Symbol.asyncDispose]();
}
```

<!--
For full type-safety when defining your blueprint object, you can import and use the `BlueprintDeclaration` type from the `@wp-playground/blueprints` package:
-->

Para tener seguridad de tipos completa al definir tu objeto blueprint, puedes importar y usar el tipo `BlueprintDeclaration` del paquete `@wp-playground/blueprints`:

```TypeScript
import type { BlueprintDeclaration } from '@wp-playground/blueprints';

const myBlueprint: BlueprintDeclaration = {
  landingPage: "/wp-admin/",
  steps: [
    {
      "step": "installTheme",
      "themeData": {
        "resource": "wordpress.org/themes",
        "slug": "twentytwentyone"
      },
      "options": {
        "activate": true
      }
    }
  ]
};
```

<!--
## Mounting a plugin programmatically
-->

## Montar un plugin de forma programática

<!--
You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. This path should be relative to where your script is being executed.
-->

Puedes montar directorios locales de forma programática con `runCLI`. Las opciones `mount` y `mount-before-install` están disponibles. La propiedad `hostPath` espera una ruta a un directorio en tu máquina local. Esta ruta debe ser relativa al lugar desde el que se ejecuta tu script.

```TypeScript
import { runCLI } from "@wp-playground/cli";

const cliServer = await runCLI({
  command: 'server',
  login: true,
  internalCookieStore: true,
  'mount-before-install': [
    {
      hostPath: './[my-plugin-local-path]',
      vfsPath: '/wordpress/wp-content/plugins/my-plugin',
    },
  ],
});

try {
	const response = await fetch(cliServer.serverUrl);
	console.log(response.status);
} finally {
	await cliServer[Symbol.asyncDispose]();
}
```

<!--
## Combining mounts with blueprints
-->

## Combinar montajes con blueprints

<!--
You can combine mounting parts of the project with blueprints, for example:
-->

Puedes combinar el montaje de partes del proyecto con blueprints, por ejemplo:

```TypeScript
import { runCLI } from "@wp-playground/cli";
import type { RunCLIServer } from "@wp-playground/cli";

const cliServer: RunCLIServer = await runCLI({
    command: 'server',
    php: '8.3',
    wp: 'latest',
    login: true,
    internalCookieStore: true,
    mount: [
        {
            "hostPath": "./plugin/",
            "vfsPath": "/wordpress/wp-content/plugins/playwright-test"
        }
    ],
    blueprint: {
        steps: [
            {
                "step": "activatePlugin",
                "pluginPath": "/wordpress/wp-content/plugins/playwright-test/plugin-playwright.php"
            }
        ]
    }
});

try {
	const response = await fetch(cliServer.serverUrl);
	console.log(response.status);
} finally {
	await cliServer[Symbol.asyncDispose]();
}
```

<!--
## Automated testing
-->

## Pruebas automatizadas

<!--
### Integration testing with Vitest
-->

### Pruebas de integración con Vitest

<!--
The programmatic API is excellent for automated testing. Here's a complete example using Vitest:
-->

La API programática es excelente para pruebas automatizadas. Aquí tienes un ejemplo completo con Vitest:

```TypeScript
import { describe, test, expect, afterEach } from 'vitest';
import { runCLI } from "@wp-playground/cli";
import type { RunCLIServer } from "@wp-playground/cli";

describe('My Plugin Tests', () => {
  let cliServer: RunCLIServer | undefined;

  afterEach(async () => {
    if (cliServer) {
      await cliServer[Symbol.asyncDispose]();
      cliServer = undefined;
    }
  });

  test('plugin activates successfully', async () => {
    cliServer = await runCLI({
      command: 'server',
      mount: [
        {
          hostPath: './my-plugin',
          vfsPath: '/wordpress/wp-content/plugins/my-plugin'
        }
      ],
      blueprint: {
        steps: [
          {
            step: 'activatePlugin',
            pluginPath: '/wordpress/wp-content/plugins/my-plugin/plugin.php'
          }
        ]
      }
    });

    const homeUrl = new URL('/', cliServer.serverUrl);
    const response = await fetch(homeUrl);

    expect(response.status).toBe(200);
    const html = await response.text();
    expect(html).toContain('My Plugin');
  }, 30_000);

  test('plugin settings page loads', async () => {
    cliServer = await runCLI({
      command: 'server',
      login: true, // Auto-login as admin
      internalCookieStore: true, // Preserve login cookies across Node.js fetch requests.
      mount: [
        {
          hostPath: './my-plugin',
          vfsPath: '/wordpress/wp-content/plugins/my-plugin'
        }
      ],
      blueprint: {
        steps: [
          {
            step: 'activatePlugin',
            pluginPath: '/wordpress/wp-content/plugins/my-plugin/plugin.php'
          }
        ]
      }
    });

    const settingsUrl = new URL(
      '/wp-admin/options-general.php?page=my-plugin',
      cliServer.serverUrl
    );
    const response = await fetch(settingsUrl);

    expect(response.status).toBe(200);
    expect(response.url).toBe(settingsUrl.href);
    const html = await response.text();
    expect(html).toContain('My Plugin');
  }, 30_000);
});
```

<!--
### Testing with different WordPress/PHP versions
-->

### Probar con distintas versiones de WordPress/PHP

```TypeScript
import { test, expect } from 'vitest';
import { runCLI } from "@wp-playground/cli";

test('plugin works with WordPress 6.4 and PHP 8.3', async () => {
  const cliServer = await runCLI({
    command: 'server',
    php: '8.3',
    wp: '6.4',
    mount: [
      {
        hostPath: './my-plugin',
        vfsPath: '/wordpress/wp-content/plugins/my-plugin'
      }
    ],
    blueprint: {
      steps: [
        {
          step: 'activatePlugin',
          pluginPath: '/wordpress/wp-content/plugins/my-plugin/plugin.php'
        }
      ]
    }
  });

  try {
    const homeUrl = new URL('/', cliServer.serverUrl);
    const response = await fetch(homeUrl);

    expect(response.status).toBe(200);
  } finally {
    await cliServer[Symbol.asyncDispose]();
  }
}, 30_000);
```

<!--
## Advanced configuration
-->

## Configuración avanzada

<!--
### Skip WordPress and SQLite setup
-->

### Omitir la configuración de WordPress y SQLite

<!--
When you only need to test PHP code without WordPress, you can skip the setup for faster testing:
-->

Cuando solo necesitas probar código PHP sin WordPress, puedes omitir la configuración para pruebas más rápidas:

```TypeScript
import { runCLI } from "@wp-playground/cli";

const cliServer = await runCLI({
    command: 'server',
    php: '8.3',
    wordpressInstallMode: 'do-not-attempt-installing',
    skipSqliteSetup: true,
});

// Test PHP version
await cliServer.playground.writeFile(
  '/wordpress/version.php',
  '<?php echo phpversion(); ?>'
);

const versionUrl = new URL('/version.php', cliServer.serverUrl);
const response = await fetch(versionUrl);
const version = await response.text();
console.log('PHP Version:', version); // Outputs: 8.3.x
```

<!--
### Error handling
-->

### Manejo de errores

```TypeScript
import { runCLI } from "@wp-playground/cli";

try {
  const cliServer = await runCLI({
    command: 'server',
    debug: true // Enable PHP error logging
  });

  // Your test code here

} catch (error) {
  console.error('Server failed to start:', error);
}
```

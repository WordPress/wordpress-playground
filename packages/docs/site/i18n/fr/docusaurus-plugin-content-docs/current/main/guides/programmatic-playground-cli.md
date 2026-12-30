---
title: Utilisation programmatique du Playground CLI
slug: /guides/programmatic-playground-cli
description: Apprenez à utiliser la fonction runCLI pour contrôler WordPress Playground de manière programmatique depuis JavaScript/TypeScript pour l'automatisation et les tests.
---

<!--
# Programmatic Usage of Playground CLI
-->

# Utilisation programmatique du Playground CLI

<!--
The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments).
-->

Le Playground CLI peut également être contrôlé de manière programmatique depuis votre code JavaScript/TypeScript grâce à la fonction `runCLI`. Cela vous donne un accès direct à toutes les fonctionnalités du CLI dans votre code, ce qui est utile pour automatiser les tests de bout en bout. Les options que vous passez à `runCLI` correspondent directement aux [options du CLI](/developers/local-development/wp-playground-cli#command-and-arguments).

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Running WordPress Directly from the JavaScript Code with runCLI"></iframe>

<!--
## Running a WordPress instance with a specific version
-->

## Lancer une instance WordPress avec une version spécifique

<!--
Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type.
-->

Avec la fonction `runCLI`, vous pouvez préciser des options comme les versions de PHP et de WordPress. Dans l'exemple ci-dessous, nous demandons la version PHP 8.3, la dernière version de WordPress et une connexion automatique. Tous les arguments pris en charge sont définis dans le type `RunCLIArgs`.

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

Enregistrez le code ci-dessus dans `my-script.mts` pour utiliser les modules ECMAScript, puis exécutez-le avec `tsx` :

```sh
npx tsx my-script.mts
```

<!--
The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.
-->

L'exemple demande la page d'accueil du site, affiche son code de statut HTTP et arrête le serveur. Vous devriez voir `200` dans le terminal. Si le serveur doit rester en cours d'exécution, appelez `cliServer[Symbol.asyncDispose]()` uniquement lorsque votre application n'en a plus besoin. Le bloc `finally` garantit l'arrêt du serveur même si la requête échoue.

<!--
Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.
-->

Utilisez `internalCookieStore: true` pour les scripts à client unique, comme dans ces exemples. Pour un serveur partagé par plusieurs clients, laissez `internalCookieStore` désactivé et laissez chaque client gérer ses propres cookies. Le stockage interne des cookies est partagé entre les requêtes et peut remplacer les cookies envoyés par les clients. La connexion ou la déconnexion d'un client peut donc affecter la session d'un autre.

<!--
On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.
-->

Sur un serveur partagé, limitez l’accès aux clients de confiance et définissez `login: false` dans `runCLI`. Si vous utilisez un blueprint, supprimez son option `login` et toutes les étapes `login`. L’option `login` du blueprint est prioritaire sur celle de la CLI. Avec `login: true` dans le blueprint, les nouveaux clients peuvent donc toujours être connectés automatiquement en tant qu’administrateurs.

<!--
## Setting a blueprint
-->

## Définir un blueprint

<!--
You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file.
-->

Vous pouvez fournir un blueprint de deux façons : soit comme un objet littéral passé directement à la propriété `blueprint`, soit comme une chaîne contenant le chemin vers un fichier `.json` externe.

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

Pour une sécurité de typage complète lors de la définition de votre objet blueprint, vous pouvez importer et utiliser le type `BlueprintDeclaration` du paquet `@wp-playground/blueprints` :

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

## Monter une extension de manière programmatique

<!--
You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. This path should be relative to where your script is being executed.
-->

Vous pouvez monter des répertoires locaux de manière programmatique avec `runCLI`. Les options `mount` et `mount-before-install` sont disponibles. La propriété `hostPath` attend un chemin vers un répertoire sur votre machine locale. Ce chemin doit être relatif à l’endroit d’où votre script est exécuté.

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

## Combiner les montages avec les blueprints

<!--
You can combine mounting parts of the project with blueprints, for example:
-->

Vous pouvez combiner le montage de parties du projet avec des blueprints, par exemple :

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

## Tests automatisés

<!--
### Integration testing with Vitest
-->

### Tests d’intégration avec Vitest

<!--
The programmatic API is excellent for automated testing. Here's a complete example using Vitest:
-->

L’API programmatique est idéale pour les tests automatisés. Voici un exemple complet avec Vitest :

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

### Tester avec différentes versions WordPress/PHP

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

## Configuration avancée

<!--
### Skip WordPress and SQLite setup
-->

### Ignorer la configuration WordPress et SQLite

<!--
When you only need to test PHP code without WordPress, you can skip the setup for faster testing:
-->

Lorsque vous n’avez besoin de tester que du code PHP sans WordPress, vous pouvez ignorer la configuration pour des tests plus rapides :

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

### Gestion des erreurs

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

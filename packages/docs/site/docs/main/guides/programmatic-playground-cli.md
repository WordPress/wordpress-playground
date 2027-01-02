---
title: Programmatic Usage of Playground CLI
slug: /guides/programmatic-playground-cli
description: Learn how to use the runCLI function to control WordPress Playground programmatically from JavaScript/TypeScript for automation and testing.
---

# Programmatic Usage of Playground CLI

The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments).

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Running WordPress Directly from the JavaScript Code with runCLI"></iframe>

## Running a WordPress instance with a specific version

Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type.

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

Save the code above as `my-script.mts` to use ECMAScript modules, then run it with `tsx`:

```sh
npx tsx my-script.mts
```

The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.

Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.

On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.

## Setting a blueprint

You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file. The string form works at runtime, but the exported `RunCLIArgs` type does not include it, so TypeScript reports a type error for it.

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

For full type-safety when defining your blueprint object, you can import and use the `BlueprintDeclaration` type from the `@wp-playground/blueprints` package:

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

## Mounting a plugin programmatically

You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. A relative path is resolved from the current working directory, the directory you run the script from.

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

## Combining mounts with blueprints

You can combine mounting parts of the project with blueprints, for example:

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

## Automated testing

### Integration testing with Vitest

The programmatic API is excellent for automated testing. Here's a complete example using Vitest:

```TypeScript
import { describe, test, expect } from 'vitest';
import { runCLI } from "@wp-playground/cli";

describe('My Plugin Tests', () => {
  test('plugin activates successfully', async () => {
    const cliServer = await runCLI({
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

    try {
      const homeUrl = new URL('/', cliServer.serverUrl);
      const response = await fetch(homeUrl);

      expect(response.status).toBe(200);
      const html = await response.text();
      expect(html).toContain('My Plugin');
    } finally {
      // RunCLIServer exposes Symbol.asyncDispose as its public async cleanup API.
      await cliServer[Symbol.asyncDispose]();
    }
  }, 30_000);

  test('plugin settings page loads', async () => {
    const cliServer = await runCLI({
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

    try {
      const settingsUrl = new URL(
        '/wp-admin/options-general.php?page=my-plugin',
        cliServer.serverUrl
      );
      const response = await fetch(settingsUrl);

      expect(response.status).toBe(200);
      expect(response.url).toBe(settingsUrl.href);
      const html = await response.text();
      expect(html).toContain('My Plugin');
    } finally {
      await cliServer[Symbol.asyncDispose]();
    }
  }, 30_000);
});
```

### Testing with different WordPress/PHP versions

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

## Advanced configuration

### Skip WordPress and SQLite setup

When you only need to test PHP code without WordPress, you can skip the setup for faster testing:

```TypeScript
import { runCLI } from "@wp-playground/cli";

const cliServer = await runCLI({
    command: 'server',
    php: '8.3',
    wordpressInstallMode: 'do-not-attempt-installing',
    skipSqliteSetup: true,
});

try {
  // Test PHP version
  await cliServer.playground.writeFile(
    '/wordpress/version.php',
    '<?php echo phpversion(); ?>'
  );

  const versionUrl = new URL('/version.php', cliServer.serverUrl);
  const response = await fetch(versionUrl);
  const version = await response.text();
  console.log('PHP Version:', version); // Outputs: 8.3.x
} finally {
  await cliServer[Symbol.asyncDispose]();
}
```

### Error handling

```TypeScript
import { runCLI } from "@wp-playground/cli";

try {
  const cliServer = await runCLI({
    command: 'server',
    verbosity: 'debug', // If boot fails, the thrown error includes the PHP error log.
  });

  try {
    // Your test code here
  } finally {
    await cliServer[Symbol.asyncDispose]();
  }
} catch (error) {
  console.error('Server failed to start:', error);
}
```

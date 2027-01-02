---
title: Playground CLI-এর প্রোগ্রামেটিক ব্যবহার
slug: /guides/programmatic-playground-cli
description: অটোমেশন এবং টেস্টিংয়ের জন্য JavaScript/TypeScript থেকে প্রোগ্রামেটিকভাবে WordPress Playground নিয়ন্ত্রণ করতে runCLI ফাংশন কীভাবে ব্যবহার করবেন তা শিখুন।
---

<!--
# Programmatic Usage of Playground CLI
-->

# Playground CLI-এর প্রোগ্রামেটিক ব্যবহার {#programmatic-usage-of-playground-cli}

<!--
The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments).
-->

`runCLI` ফাংশন ব্যবহার করে আপনার JavaScript/TypeScript কোড থেকে প্রোগ্রামেটিকভাবেও Playground CLI নিয়ন্ত্রণ করা যায়। এর মাধ্যমে আপনি কোডের ভেতর থেকেই CLI-এর সব সুবিধায় সরাসরি অ্যাক্সেস পাবেন, যা এন্ড-টু-এন্ড টেস্ট অটোমেট করার জন্য বিশেষভাবে উপযোগী। `runCLI`-এ পাস করা অপশনগুলো সরাসরি [CLI ফ্ল্যাগগুলোর](/developers/local-development/wp-playground-cli#command-and-arguments) সাথে সামঞ্জস্যপূর্ণ।

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Running WordPress Directly from the JavaScript Code with runCLI"></iframe>

<!--
## Running a WordPress instance with a specific version
-->

## নির্দিষ্ট ভার্সনের সাথে একটি WordPress ইনস্ট্যান্স চালানো {#running-a-wordpress-instance-with-a-specific-version}

<!--
Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type.
-->

`runCLI` ফাংশন ব্যবহার করে আপনি PHP এবং WordPress ভার্সনের মতো অপশনগুলো নির্দিষ্ট করতে পারেন। নিচের উদাহরণে আমরা PHP 8.3, WordPress-এর সর্বশেষ ভার্সন এবং স্বয়ংক্রিয়ভাবে লগ-ইন করার অনুরোধ করছি। সমর্থিত সব আর্গুমেন্ট `RunCLIArgs` টাইপে সংজ্ঞায়িত আছে।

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

ECMAScript মডিউল ব্যবহার করতে উপরের কোডটি `my-script.mts` নামে সেভ করুন, তারপর `tsx` দিয়ে চালান:

```sh
npx tsx my-script.mts
```

<!--
The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.
-->

উদাহরণটি সাইটের হোম পেজের জন্য রিকোয়েস্ট করে, এর HTTP স্ট্যাটাস কোড প্রিন্ট করে এবং সার্ভার বন্ধ করে। আপনার টার্মিনালে `200` দেখা উচিত। সার্ভারটি চালু রাখতে হলে আপনার অ্যাপ্লিকেশনে আর প্রয়োজন না হলেই কেবল `cliServer[Symbol.asyncDispose]()` কল করুন। `finally` ব্লক রিকোয়েস্ট ব্যর্থ হলেও সার্ভার বন্ধ হওয়া নিশ্চিত করে।

<!--
Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.
-->

এই উদাহরণগুলোর মতো একটি মাত্র ক্লায়েন্টের স্ক্রিপ্টে `internalCookieStore: true` ব্যবহার করুন। একাধিক ক্লায়েন্টের ব্যবহৃত সার্ভারের জন্য `internalCookieStore` নিষ্ক্রিয় রাখুন এবং প্রতিটি ক্লায়েন্টকে নিজস্ব কুকি পরিচালনা করতে দিন। অভ্যন্তরীণ কুকি স্টোর সব রিকোয়েস্টের মধ্যে শেয়ার করা হয় এবং ক্লায়েন্টদের পাঠানো কুকি প্রতিস্থাপন করতে পারে। ফলে একটি ক্লায়েন্টের লগইন বা লগআউট অন্য ক্লায়েন্টের সেশনকে প্রভাবিত করতে পারে।

<!--
On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.
-->

শেয়ার করা সার্ভারে শুধু বিশ্বস্ত ক্লায়েন্টদের অ্যাক্সেস দিন এবং `runCLI`-এ `login: false` সেট করুন। ব্লুপ্রিন্ট ব্যবহার করলে সেখান থেকে `login` অপশন এবং সব `login` ধাপ সরিয়ে দিন। ব্লুপ্রিন্টের `login` অপশনটি CLI-এর সেটিংসের চেয়ে অগ্রাধিকার পায়। তাই ব্লুপ্রিন্টে `login: true` থাকলে নতুন ক্লায়েন্টরা এখনও স্বয়ংক্রিয়ভাবে অ্যাডমিনিস্ট্রেটর হিসেবে লগইন করতে পারে।

<!--
## Setting a blueprint
-->

## একটি ব্লুপ্রিন্ট সেট করা {#setting-a-blueprint}

<!--
You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file. The string form works at runtime, but the exported `RunCLIArgs` type does not include it, so TypeScript reports a type error for it.
-->

আপনি দুইভাবে ব্লুপ্রিন্ট দিতে পারেন: সরাসরি `blueprint` প্রোপার্টিতে একটি অবজেক্ট লিটারেল পাস করে, অথবা বাইরের কোনো `.json` ফাইলের পাথ সংবলিত স্ট্রিং হিসেবে। স্ট্রিং রূপটি রানটাইমে কাজ করে, তবে এক্সপোর্ট করা `RunCLIArgs` টাইপে এটি অন্তর্ভুক্ত না থাকায় TypeScript এর জন্য একটি টাইপ ত্রুটি দেখায়।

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

ব্লুপ্রিন্ট অবজেক্ট সংজ্ঞায়িত করার সময় পূর্ণ টাইপ-সেফটি পেতে আপনি `@wp-playground/blueprints` প্যাকেজ থেকে `BlueprintDeclaration` টাইপ ইমপোর্ট করে ব্যবহার করতে পারেন:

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

## প্রোগ্রামেটিকভাবে একটি প্লাগইন মাউন্ট করা {#mounting-a-plugin-programmatically}

<!--
You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. A relative path is resolved from the current working directory, the directory you run the script from.
-->

`runCLI` ব্যবহার করে আপনি প্রোগ্রামেটিকভাবে লোকাল ডিরেক্টরি মাউন্ট করতে পারেন। এর জন্য `mount` এবং `mount-before-install` অপশনগুলো উপলব্ধ রয়েছে। `hostPath` প্রোপার্টিতে আপনার লোকাল মেশিনের একটি ডিরেক্টরির পাথ দিতে হয়। রিলেটিভ পাথ বর্তমান ওয়ার্কিং ডিরেক্টরি—অর্থাৎ আপনি যে ডিরেক্টরি থেকে স্ক্রিপ্টটি চালাচ্ছেন—সেখান থেকে নির্ধারিত হয়।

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

## ব্লুপ্রিন্টের সাথে মাউন্ট একত্র করা {#combining-mounts-with-blueprints}

<!--
You can combine mounting parts of the project with blueprints, for example:
-->

আপনি প্রজেক্টের বিভিন্ন অংশ মাউন্ট করার সাথে ব্লুপ্রিন্টও একত্র করতে পারেন, উদাহরণস্বরূপ:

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

## স্বয়ংক্রিয় টেস্টিং {#automated-testing}

<!--
### Integration testing with Vitest
-->

### Vitest দিয়ে ইন্টিগ্রেশন টেস্টিং {#integration-testing-with-vitest}

<!--
The programmatic API is excellent for automated testing. Here's a complete example using Vitest:
-->

স্বয়ংক্রিয় টেস্টিংয়ের জন্য প্রোগ্রামেটিক API অত্যন্ত কার্যকর। নিচে Vitest ব্যবহার করে একটি পূর্ণাঙ্গ উদাহরণ দেওয়া হলো:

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

<!--
### Testing with different WordPress/PHP versions
-->

### বিভিন্ন WordPress/PHP ভার্সনের সাথে টেস্টিং {#testing-with-different-wordpressphp-versions}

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

## উন্নত কনফিগারেশন {#advanced-configuration}

<!--
### Skip WordPress and SQLite setup
-->

### WordPress এবং SQLite সেটআপ এড়িয়ে যাওয়া {#skip-wordpress-and-sqlite-setup}

<!--
When you only need to test PHP code without WordPress, you can skip the setup for faster testing:
-->

যখন আপনার WordPress ছাড়াই শুধু PHP কোড পরীক্ষা করার প্রয়োজন হয়, তখন দ্রুততর টেস্টিংয়ের জন্য সেটআপটি এড়িয়ে যেতে পারেন:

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

<!--
### Error handling
-->

### এরর হ্যান্ডলিং {#error-handling}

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

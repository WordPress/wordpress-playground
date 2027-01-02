---
title: प्लेग्राउंड CLI चा प्रोग्रामॅटिक वापर
slug: /guides/programmatic-playground-cli
description: ऑटोमेशन आणि चाचणीसाठी JavaScript/TypeScript मधून वर्डप्रेस प्लेग्राउंड प्रोग्रामॅटिकरीत्या नियंत्रित करण्यासाठी runCLI फंक्शन कसे वापरायचे ते शिका.
---

# प्लेग्राउंड CLI चा प्रोग्रामॅटिक वापर

<!--
# Programmatic Usage of Playground CLI
-->

`runCLI` फंक्शन वापरून तुम्ही तुमच्या JavaScript/TypeScript कोडमधूनही प्लेग्राउंड CLI प्रोग्रामॅटिकरीत्या नियंत्रित करू शकता. यामुळे CLI ची सर्व कार्यक्षमता थेट तुमच्या कोडमध्ये उपलब्ध होते, जी एंड-टू-एंड चाचण्या स्वयंचलित करण्यासाठी उपयुक्त आहे. तुम्ही `runCLI` ला देता ते पर्याय थेट [CLI फ्लॅग्स](/developers/local-development/wp-playground-cli#command-and-arguments) शी जुळतात.

<!--
The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments).
-->

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="Running WordPress Directly from the JavaScript Code with runCLI"></iframe>

## विशिष्ट आवृत्तीसह वर्डप्रेस इन्स्टन्स चालवणे {#running-a-wordpress-instance-with-a-specific-version}

<!--
## Running a WordPress instance with a specific version
-->

`runCLI` फंक्शन वापरताना तुम्ही PHP आणि वर्डप्रेस आवृत्त्यांसारखे पर्याय निर्दिष्ट करू शकता. खालील उदाहरणात आम्ही PHP 8.3, वर्डप्रेसची नवीनतम आवृत्ती आणि आपोआप लॉग इन होण्याची मागणी करतो. सर्व समर्थित आर्ग्युमेंट्स `RunCLIArgs` टाइपमध्ये परिभाषित केलेली आहेत.

<!--
Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type.
-->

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

ECMAScript मॉड्यूल वापरण्यासाठी वरील कोड `my-script.mts` म्हणून सेव्ह करा, नंतर `tsx` ने चालवा:

<!--
Save the code above as `my-script.mts` to use ECMAScript modules, then run it with `tsx`:
-->

```sh
npx tsx my-script.mts
```

हे उदाहरण साइटच्या होम पेजसाठी विनंती करते, त्याचा HTTP स्टेटस कोड प्रिंट करते आणि सर्व्हर बंद करते. तुमच्या टर्मिनलमध्ये `200` दिसायला हवा. सर्व्हर चालू ठेवायचा असल्यास तुमच्या ॲप्लिकेशनला त्याची गरज संपल्यावरच `cliServer[Symbol.asyncDispose]()` कॉल करा. विनंती अयशस्वी झाली तरी `finally` ब्लॉक सर्व्हर बंद होईल याची खात्री करतो.

<!--
The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.
-->

या उदाहरणांप्रमाणे एकाच क्लायंटसाठी असलेल्या स्क्रिप्टमध्ये `internalCookieStore: true` वापरा. अनेक क्लायंट वापरत असलेल्या सर्व्हरसाठी `internalCookieStore` बंद ठेवा आणि प्रत्येक क्लायंटला स्वतःच्या कुकीज व्यवस्थापित करू द्या. अंतर्गत कुकी स्टोअर सर्व विनंत्यांमध्ये सामायिक असतो आणि क्लायंटने पाठवलेल्या कुकीज बदलू शकतो. त्यामुळे एका क्लायंटचे लॉग इन किंवा लॉग आउट दुसऱ्या क्लायंटच्या सेशनवर परिणाम करू शकते.

<!--
Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.
-->

सामायिक सर्व्हरवर फक्त विश्वासू क्लायंटना प्रवेश द्या आणि `runCLI` मध्ये `login: false` सेट करा. तुम्ही Blueprint वापरत असल्यास त्यातील `login` पर्याय आणि सर्व `login` स्टेप्स काढून टाका. Blueprint मधील `login` पर्यायाला CLI मधील सेटिंगपेक्षा प्राधान्य मिळते. त्यामुळे Blueprint मध्ये `login: true` असल्यास नवीन क्लायंट अजूनही प्रशासक म्हणून आपोआप लॉग इन होऊ शकतात.

<!--
On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.
-->

## Blueprint सेट करणे {#setting-a-blueprint}

<!--
## Setting a blueprint
-->

तुम्ही Blueprint दोन प्रकारे देऊ शकता: `blueprint` प्रॉपर्टीला थेट ऑब्जेक्ट लिटरल म्हणून, किंवा बाह्य `.json` फाइलचा पाथ असलेली स्ट्रिंग म्हणून. स्ट्रिंगचा प्रकार रनटाइमला चालतो, पण एक्सपोर्ट केलेल्या `RunCLIArgs` टाइपमध्ये त्याचा समावेश नाही, त्यामुळे TypeScript त्यासाठी टाइप एरर दाखवते.

<!--
You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file. The string form works at runtime, but the exported `RunCLIArgs` type does not include it, so TypeScript reports a type error for it.
-->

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

तुमचा Blueprint ऑब्जेक्ट परिभाषित करताना संपूर्ण टाइप-सेफ्टी मिळवण्यासाठी, तुम्ही `@wp-playground/blueprints` पॅकेजमधून `BlueprintDeclaration` टाइप इम्पोर्ट करून वापरू शकता:

<!--
For full type-safety when defining your blueprint object, you can import and use the `BlueprintDeclaration` type from the `@wp-playground/blueprints` package:
-->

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

## प्लगइन प्रोग्रामॅटिकरीत्या माउंट करणे {#mounting-a-plugin-programmatically}

<!--
## Mounting a plugin programmatically
-->

`runCLI` वापरून तुम्ही स्थानिक डिरेक्टरीज प्रोग्रामॅटिकरीत्या माउंट करू शकता. `mount` आणि `mount-before-install` हे पर्याय उपलब्ध आहेत. `hostPath` प्रॉपर्टीमध्ये तुमच्या स्थानिक मशीनवरील डिरेक्टरीचा पाथ अपेक्षित आहे. रिलेटिव्ह पाथ सध्याच्या वर्किंग डिरेक्टरीपासून, म्हणजे तुम्ही ज्या डिरेक्टरीमधून स्क्रिप्ट चालवता तिथून, शोधला जातो.

<!--
You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. A relative path is resolved from the current working directory, the directory you run the script from.
-->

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

## माउंट्स आणि Blueprints एकत्र वापरणे {#combining-mounts-with-blueprints}

<!--
## Combining mounts with blueprints
-->

प्रोजेक्टचे भाग माउंट करणे आणि Blueprints तुम्ही एकत्र वापरू शकता, उदाहरणार्थ:

<!--
You can combine mounting parts of the project with blueprints, for example:
-->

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

## स्वयंचलित चाचणी {#automated-testing}

<!--
## Automated testing
-->

### Vitest सह इंटिग्रेशन चाचणी {#integration-testing-with-vitest}

<!--
### Integration testing with Vitest
-->

स्वयंचलित चाचणीसाठी प्रोग्रामॅटिक API उत्तम आहे. Vitest वापरून केलेले हे एक संपूर्ण उदाहरण:

<!--
The programmatic API is excellent for automated testing. Here's a complete example using Vitest:
-->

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

### वेगवेगळ्या वर्डप्रेस/PHP आवृत्त्यांसह चाचणी {#testing-with-different-wordpressphp-versions}

<!--
### Testing with different WordPress/PHP versions
-->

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

## प्रगत कॉन्फिगरेशन {#advanced-configuration}

<!--
## Advanced configuration
-->

### वर्डप्रेस आणि SQLite सेटअप वगळा {#skip-wordpress-and-sqlite-setup}

<!--
### Skip WordPress and SQLite setup
-->

तुम्हाला फक्त वर्डप्रेसशिवाय PHP कोडची चाचणी करायची असेल, तेव्हा अधिक जलद चाचणीसाठी तुम्ही सेटअप वगळू शकता:

<!--
When you only need to test PHP code without WordPress, you can skip the setup for faster testing:
-->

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

### एरर हाताळणी {#error-handling}

<!--
### Error handling
-->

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

---
title: Playground CLI का प्रोग्रामैटिक उपयोग
slug: /guides/programmatic-playground-cli
description: ऑटोमेशन और परीक्षण के लिए JavaScript/TypeScript से WordPress Playground को प्रोग्राम के ज़रिए नियंत्रित करने हेतु runCLI फ़ंक्शन का उपयोग करना सीखें।
---

<!-- # Programmatic Usage of Playground CLI -->

# Playground CLI का प्रोग्रामैटिक उपयोग

<!-- The Playground CLI can also be controlled programmatically from your JavaScript/TypeScript code using the `runCLI` function. This gives you direct access to all CLI functionalities within your code, which is useful for automating end-to-end tests. The options you pass to `runCLI` map directly to the [CLI flags](/developers/local-development/wp-playground-cli#command-and-arguments). -->

Playground CLI को `runCLI` फ़ंक्शन की मदद से आपके JavaScript/TypeScript कोड से प्रोग्राम के ज़रिए भी नियंत्रित किया जा सकता है। इससे आपको अपने कोड के अंदर ही CLI की सभी सुविधाओं तक सीधी पहुँच मिलती है, जो एंड-टू-एंड परीक्षणों को ऑटोमेट करने में काम आती है। आप `runCLI` को जो विकल्प देते हैं, वे सीधे [CLI फ़्लैग](/developers/local-development/wp-playground-cli#command-and-arguments) से मेल खाते हैं।

<iframe width="800" src="https://www.youtube.com/embed/rmNf3CfXbtA?si=cduqQYbBWc6zAPVj" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="runCLI से JavaScript कोड में सीधे WordPress चलाना"></iframe>

<!-- ## Running a WordPress instance with a specific version -->

## किसी ख़ास संस्करण के साथ WordPress इंस्टेंस चलाना {#running-a-wordpress-instance-with-a-specific-version}

<!-- Using the `runCLI` function, you can specify options like the PHP and WordPress versions. In the example below, we request PHP 8.3, the latest version of WordPress, and to be automatically logged in. All supported arguments are defined in the `RunCLIArgs` type. -->

आप `runCLI` फ़ंक्शन में PHP और WordPress संस्करण जैसे विकल्प तय कर सकते हैं। नीचे दिए गए उदाहरण में हम PHP 8.3, WordPress का नवीनतम संस्करण और अपने-आप लॉग इन होना माँगते हैं। सभी समर्थित आर्गुमेंट `RunCLIArgs` टाइप में परिभाषित हैं।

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

<!-- Save the code above as `my-script.mts` to use ECMAScript modules, then run it with `tsx`: -->

ECMAScript मॉड्यूल का उपयोग करने के लिए ऊपर दिया गया कोड `my-script.mts` के रूप में सहेजें, फिर इसे `tsx` से चलाएँ:

```sh
npx tsx my-script.mts
```

<!--
The example requests the site's home page, prints its HTTP status code, and stops the server. You should see `200` in your terminal. For a server that must keep running, call `cliServer[Symbol.asyncDispose]()` only when your application no longer needs it. The `finally` block ensures the server stops even if the request fails.
-->

यह उदाहरण साइट का होम पेज अनुरोध करता है, उसका HTTP स्टेटस कोड प्रिंट करता है और सर्वर को बंद कर देता है। आपके टर्मिनल में `200` दिखना चाहिए। अगर सर्वर को चालू रखना है, तो `cliServer[Symbol.asyncDispose]()` को तभी कॉल करें जब आपके ऐप्लिकेशन को उसकी ज़रूरत नहीं रहे। `finally` ब्लॉक अनुरोध विफल होने पर भी सर्वर को बंद करना सुनिश्चित करता है।

<!--
Use `internalCookieStore: true` for single-client scripts like these examples. For a server shared by multiple clients, leave `internalCookieStore` disabled and let each client manage its own cookies. The internal cookie store is shared across requests and can replace cookies sent by clients, so one client's login or logout can affect another client's session.
-->

इन उदाहरणों जैसे एक ही क्लाइंट वाले स्क्रिप्ट के लिए `internalCookieStore: true` का उपयोग करें। कई क्लाइंट के बीच साझा किए गए सर्वर के लिए `internalCookieStore` को बंद रखें और प्रत्येक क्लाइंट को अपने कुकीज़ स्वयं प्रबंधित करने दें। आंतरिक कुकी स्टोर सभी अनुरोधों में साझा होता है और क्लाइंट द्वारा भेजी गई कुकीज़ को बदल सकता है, इसलिए किसी एक क्लाइंट का लॉगिन या लॉगआउट दूसरे क्लाइंट के सेशन को प्रभावित कर सकता है।

<!--
On shared servers, restrict access to trusted clients and set `login: false` in `runCLI`. If you use a blueprint, remove its `login` option and any `login` steps. The blueprint’s `login` option overrides the CLI setting, so `login: true` can still sign new clients in automatically as administrators.
-->

साझा सर्वर पर केवल विश्वसनीय क्लाइंट को एक्सेस दें और `runCLI` में `login: false` सेट करें। अगर आप ब्लूप्रिंट का उपयोग करते हैं, तो उसमें से `login` विकल्प और सभी `login` चरण हटा दें। ब्लूप्रिंट के `login` विकल्प को CLI की सेटिंग पर प्राथमिकता मिलती है। इसलिए ब्लूप्रिंट में `login: true` होने पर नए क्लाइंट अब भी अपने आप व्यवस्थापक के रूप में लॉग इन हो सकते हैं।

<!-- ## Setting a blueprint -->

## ब्लूप्रिंट सेट करना {#setting-a-blueprint}

<!-- You can provide a blueprint in two ways: either as an object literal directly passed to the `blueprint` property, or as a string containing the path to an external `.json` file. The string form works at runtime, but the exported `RunCLIArgs` type does not include it, so TypeScript reports a type error for it. -->

आप ब्लूप्रिंट दो तरीकों से दे सकते हैं: या तो सीधे `blueprint` प्रॉपर्टी को दिए गए ऑब्जेक्ट लिटरल के रूप में, या किसी बाहरी `.json` फ़ाइल के पाथ वाली स्ट्रिंग के रूप में। स्ट्रिंग वाला रूप रनटाइम पर काम करता है, लेकिन एक्सपोर्ट किया गया `RunCLIArgs` टाइप इसे शामिल नहीं करता, इसलिए TypeScript इस पर टाइप एरर दिखाता है।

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

<!-- For full type-safety when defining your blueprint object, you can import and use the `BlueprintDeclaration` type from the `@wp-playground/blueprints` package: -->

अपना ब्लूप्रिंट ऑब्जेक्ट परिभाषित करते समय पूरी टाइप-सेफ़्टी के लिए, आप `@wp-playground/blueprints` पैकेज से `BlueprintDeclaration` टाइप इम्पोर्ट करके उसका उपयोग कर सकते हैं:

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

<!-- ## Mounting a plugin programmatically -->

## प्रोग्राम के ज़रिए प्लगइन माउंट करना {#mounting-a-plugin-programmatically}

<!-- You can mount local directories programmatically using `runCLI`. The options `mount` and `mount-before-install` are available. The `hostPath` property expects a path to a directory on your local machine. A relative path is resolved from the current working directory, the directory you run the script from. -->

आप `runCLI` से लोकल डायरेक्टरी प्रोग्राम के ज़रिए माउंट कर सकते हैं। इसके लिए `mount` और `mount-before-install` विकल्प उपलब्ध हैं। प्रॉपर्टी `hostPath` में आपकी लोकल मशीन की किसी डायरेक्टरी का पाथ चाहिए। रिलेटिव पाथ को मौजूदा वर्किंग डायरेक्टरी से गिना जाता है, यानी उस डायरेक्टरी से जहाँ से आप स्क्रिप्ट चलाते हैं।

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

<!-- ## Combining mounts with blueprints -->

## माउंट और ब्लूप्रिंट को साथ में उपयोग करना {#combining-mounts-with-blueprints}

<!-- You can combine mounting parts of the project with blueprints, for example: -->

आप प्रोजेक्ट के कुछ हिस्सों को माउंट करना और ब्लूप्रिंट, दोनों साथ में उपयोग कर सकते हैं, उदाहरण के लिए:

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

<!-- ## Automated testing -->

## ऑटोमेटेड परीक्षण {#automated-testing}

<!-- ### Integration testing with Vitest -->

### Vitest के साथ इंटीग्रेशन परीक्षण {#integration-testing-with-vitest}

<!-- The programmatic API is excellent for automated testing. Here's a complete example using Vitest: -->

प्रोग्रामैटिक API ऑटोमेटेड परीक्षण के लिए बहुत बढ़िया है। Vitest का उपयोग करने वाला एक पूरा उदाहरण यह रहा:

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

<!-- ### Testing with different WordPress/PHP versions -->

### अलग-अलग WordPress/PHP संस्करणों के साथ परीक्षण {#testing-with-different-wordpressphp-versions}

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

<!-- ## Advanced configuration -->

## एडवांस्ड कॉन्फ़िगरेशन {#advanced-configuration}

<!-- ### Skip WordPress and SQLite setup -->

### WordPress और SQLite सेटअप छोड़ना {#skip-wordpress-and-sqlite-setup}

<!-- When you only need to test PHP code without WordPress, you can skip the setup for faster testing: -->

जब आपको WordPress के बिना सिर्फ़ PHP कोड का परीक्षण करना हो, तो तेज़ परीक्षण के लिए आप सेटअप छोड़ सकते हैं:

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

<!-- ### Error handling -->

### एरर हैंडलिंग {#error-handling}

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

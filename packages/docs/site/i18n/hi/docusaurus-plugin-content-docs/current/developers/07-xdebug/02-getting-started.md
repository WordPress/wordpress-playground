---
title: Xdebug के साथ शुरुआत
slug: /developers/xdebug/xdebug-getting-started
description: डीबग करना शुरू करने से पहले आपको Xdebug चालू करके WordPress Playground चलाना होगा। यह गाइड इसकी बुनियादी बातें बताती है।
---

<!-- # Getting Started with Xdebug -->

# Xdebug के साथ शुरुआत

<!-- This guide shows you how to enable Xdebug in WordPress Playground and start debugging your code. -->

यह गाइड बताती है कि WordPress Playground में Xdebug कैसे चालू करें और अपने कोड को डीबग करना कैसे शुरू करें।

<!-- ## PHP WASM CLI vs Playground CLI -->

## PHP WASM CLI बनाम Playground CLI {#php-wasm-cli-vs-playground-cli}

<!-- First, Xdebug is present in two different CLIs: -->

सबसे पहले, Xdebug दो अलग-अलग CLI में मौजूद है:

<!-- - **`@php-wasm/cli`**: Run standalone PHP scripts. Use this when debugging PHP code without needing a WordPress environment.
- **`@wp-playground/cli`**: Run a full WordPress installation. Useful for debugging WordPress plugins, themes, or core functionality. -->

- **`@php-wasm/cli`**: अलग से PHP स्क्रिप्ट चलाएँ। इसका उपयोग तब करें जब आपको WordPress एनवायरनमेंट के बिना PHP कोड डीबग करना हो।
- **`@wp-playground/cli`**: पूरा WordPress इंस्टॉलेशन चलाएँ। WordPress प्लगइन, थीम या कोर फ़ंक्शनैलिटी को डीबग करने के लिए उपयोगी।

<!-- For this guide, we'll use `@wp-playground/cli`. If you're not familiar with the tool, we recommend reading the [`@wp-playground/cli` guide](/developers/local-development/wp-playground-cli), but the same process can also be applied to debugging PHP applications with `@php-wasm/cli`. -->

इस गाइड में हम `@wp-playground/cli` का उपयोग करेंगे। अगर आप इस टूल से परिचित नहीं हैं, तो हमारा सुझाव है कि आप [`@wp-playground/cli` गाइड](/developers/local-development/wp-playground-cli) पढ़ें। यही तरीका `@php-wasm/cli` से PHP ऐप्लिकेशन डीबग करने पर भी लागू होता है।

<!-- ## Quick start with `npx` -->

## जल्दी शुरुआत: `npx` के साथ {#quick-start-with-npx}

<!-- The fastest way to get started is npx, which runs Playground CLI without a separate install: -->

शुरू करने का सबसे तेज़ तरीका npx का उपयोग करना है, जिसके लिए Playground CLI को अलग से स्थापित नहीं करना पड़ता:

```bash
npx @wp-playground/cli@latest server --xdebug
```

<!-- The CLI prints the WordPress URL after starting the server with Xdebug enabled. You can now connect a debugger. -->

Xdebug चालू करके सर्वर शुरू होने के बाद CLI, WordPress का URL प्रिंट करता है। अब आप डीबगर कनेक्ट कर सकते हैं।

<!-- Before starting another example, stop the previous Playground server with `Ctrl+C` and disconnect its debugger. -->

कोई दूसरा उदाहरण शुरू करने से पहले, पिछले Playground सर्वर को `Ctrl+C` से बंद करें और उसका डीबगर डिस्कनेक्ट करें।

<!-- ## Create the sample plugin -->

## सैंपल प्लगइन बनाएँ {#create-the-sample-plugin}

<!-- Create a directory named `test-xdebug` and save the following code as `test-xdebug.php` inside it. Both walkthroughs use this plugin. -->

एक डायरेक्टरी बनाएँ, जिसका नाम `test-xdebug` हो, और उसके अंदर नीचे दिया गया कोड `test-xdebug.php` नाम से सेव करें। दोनों वॉकथ्रू इसी प्लगइन का उपयोग करते हैं।

```PHP
<?php
/**
 * Plugin Name: Simple Admin Message
 * Description: Displays a simple message in the WordPress admin
 * Version: 1.0
 * Author: Playground Team
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Display admin notice
function sam_display_admin_message() {
    $message = 'Hello! This is a simple admin message.';
    ?>
    <div class="notice notice-info is-dismissible">
        <p><?php _e($message, 'simple-admin-message'); ?></p>
    </div>
    <?php
}
add_action('admin_notices', 'sam_display_admin_message');
```

<!-- ## Starting with IDE integration -->

## IDE इंटीग्रेशन के साथ शुरुआत {#starting-with-ide-integration}

<!-- To debug the sample plugin with VS Code, use the `--experimental-unsafe-ide-integration=vscode` flag. For PhpStorm, open `test-xdebug` as a PhpStorm project first and make sure it contains an `.idea/` directory. In the command below, replace the VS Code flag with `--experimental-unsafe-ide-integration=phpstorm`. -->

VS Code में सैंपल प्लगइन डीबग करने के लिए `--experimental-unsafe-ide-integration=vscode` फ़्लैग का उपयोग करें। PhpStorm के लिए, पहले `test-xdebug` को PhpStorm प्रोजेक्ट के रूप में खोलें और पक्का करें कि उसमें `.idea/` डायरेक्टरी हो। नीचे दी गई कमांड में VS Code वाले फ़्लैग की जगह `--experimental-unsafe-ide-integration=phpstorm` लिखें।

<div class="callout callout-info">

<!-- This flag is marked as `unsafe` because it edits the IDE config files to set Xdebug path mappings and web server details. **CAUTION:** If there are bugs, this feature may cause your IDE configuration files to break. Please consider backing up your IDE configs before using this feature. -->

इस फ़्लैग को `unsafe` इसलिए कहा गया है, क्योंकि यह Xdebug पाथ मैपिंग और वेब सर्वर की जानकारी सेट करने के लिए IDE की कॉन्फ़िग फ़ाइलों में बदलाव करता है। **सावधान:** अगर इसमें कोई बग हो, तो यह फ़ीचर आपकी IDE कॉन्फ़िगरेशन फ़ाइलें खराब कर सकता है। बेहतर होगा कि इस फ़ीचर का उपयोग करने से पहले आप अपनी IDE कॉन्फ़िग का बैकअप ले लें।

</div>

<!-- To debug in VS Code, you'll need the following prerequisites: -->

VS Code में डीबग करने के लिए ये चीज़ें पहले से होनी चाहिए:

<!-- 1. Install a PHP debugger extension that supports Xdebug, such as [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug).
2. Have a `.vscode/` folder.
3. Enable breakpoints in your IDE. Some IDEs come with this feature disabled, so be aware of this detail. -->

1. Xdebug को सपोर्ट करने वाला कोई PHP डीबगर एक्सटेंशन स्थापित करें, जैसे [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug)।
2. एक `.vscode/` फ़ोल्डर होना चाहिए।
3. अपने IDE में ब्रेकपॉइंट चालू करें। कुछ IDE में यह फ़ीचर पहले से बंद रहता है, इसलिए इस बात का ध्यान रखें।

<!-- Run the following command from the plugin directory. -->

प्लगइन डायरेक्टरी से नीचे दी गई कमांड चलाएँ।

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-unsafe-ide-integration=vscode --auto-mount
```

<!-- If you don't have a `.vscode/launch.json` file, the CLI creates one similar to this: -->

अगर आपके पास `.vscode/launch.json` फ़ाइल नहीं है, तो CLI इससे मिलती-जुलती फ़ाइल बना देता है:

```JSON
{
    "configurations": [
        {
            "name": "WP Playground CLI - Listen for Xdebug",
            "type": "php",
            "request": "launch",
            "port": 9003,
            "pathMappings": {
                "/": "${workspaceFolder}/.playground-xdebug-root",
                "/wordpress/wp-content/plugins/test-xdebug": "${workspaceFolder}/"
            }
        }
    ]
}
```

<!-- Start the **WP Playground CLI - Listen for Xdebug** configuration in your IDE and set a breakpoint inside `sam_display_admin_message()`. Append `/wp-admin/plugins.php` to the WordPress URL printed by the CLI and open the resulting URL in your browser to hit the breakpoint. If WordPress asks you to sign in, use `admin` as the username and `password` as the password. -->

अपने IDE में **WP Playground CLI - Listen for Xdebug** कॉन्फ़िगरेशन शुरू करें और `sam_display_admin_message()` के अंदर एक ब्रेकपॉइंट लगाएँ। CLI जो WordPress URL प्रिंट करता है, उसके आखिर में `/wp-admin/plugins.php` जोड़ें और ब्रेकपॉइंट तक पहुँचने के लिए वह URL अपने ब्राउज़र में खोलें। अगर WordPress साइन इन करने को कहे, तो यूज़रनेम में `admin` और पासवर्ड में `password` डालें।

<!-- ![Xdebug in action on VS Code](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/xdebug-in-action-on-vscode.webp) -->

![VS Code में काम करता हुआ Xdebug](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/xdebug-in-action-on-vscode.webp)

<!-- ### PhpStorm troubleshooting -->

### PhpStorm में समस्याएँ सुलझाना {#phpstorm-troubleshooting}

<!-- If PhpStorm pauses on the first line of unmapped files or scripts outside your project, you can disable these optional settings under **Settings > PHP > Debug > Xdebug**: -->

अगर PhpStorm बिना मैपिंग वाली फ़ाइलों की या आपके प्रोजेक्ट से बाहर की स्क्रिप्ट की पहली लाइन पर रुक जाता है, तो आप **Settings > PHP > Debug > Xdebug** में ये वैकल्पिक सेटिंग बंद कर सकते हैं:

- **Force break at first line when no path mapping specified**.
- **Force break at first line when a script is outside the project**.

<!-- If requests that do not hit a breakpoint produce unwanted notifications, disable **Notify if debug session was finished without being paused** under **Settings > PHP > Debug > Settings** (called **Advanced settings** in the current JetBrains documentation). When this setting is disabled and no breakpoint is hit, PhpStorm runs the script without pausing or establishing a debugging session. -->

अगर जिन रिक्वेस्ट में कोई ब्रेकपॉइंट हिट नहीं होता, उनसे बेवजह नोटिफ़िकेशन आते हैं, तो **Settings > PHP > Debug > Settings** में **Notify if debug session was finished without being paused** बंद करें (JetBrains के मौजूदा दस्तावेज़ीकरण में इसे **Advanced settings** कहा गया है)। यह सेटिंग बंद होने पर, अगर कोई ब्रेकपॉइंट हिट नहीं होता, तो PhpStorm बिना रुके और बिना डीबगिंग सेशन बनाए स्क्रिप्ट चला देता है।

<!-- These options suppress unwanted pauses or notifications. They do not fix path mappings or configure breakpoints: you still need correct path mappings and enabled breakpoints in the code you want to debug. -->

ये विकल्प बेवजह के ठहराव या नोटिफ़िकेशन रोकते हैं। ये पाथ मैपिंग ठीक नहीं करते और न ही ब्रेकपॉइंट कॉन्फ़िगर करते हैं: जिस कोड को आप डीबग करना चाहते हैं, उसमें सही पाथ मैपिंग और चालू ब्रेकपॉइंट की ज़रूरत फिर भी रहती है।

<!-- For more details, see [JetBrains' debug settings reference](https://www.jetbrains.com/help/phpstorm/debug.html) and the [PhpStorm examples](https://github.com/WordPress/wordpress-playground/blob/trunk/examples/xdebug/ide/README.md#phpstorm). -->

ज़्यादा जानकारी के लिए [JetBrains का डीबग सेटिंग रेफ़रेंस](https://www.jetbrains.com/help/phpstorm/debug.html) और [PhpStorm के उदाहरण](https://github.com/WordPress/wordpress-playground/blob/trunk/examples/xdebug/ide/README.md#phpstorm) देखें।

<!-- ## Early Access: DevTools debugger -->

## अर्ली एक्सेस: DevTools डीबगर {#early-access-devtools-debugger}

<!-- Playground CLI ships an **unstable, highly exploratory** workflow that enables debugging PHP programs using Chrome DevTools. -->

Playground CLI में एक **अस्थिर और बहुत शुरुआती दौर का** वर्कफ़्लो है, जिससे Chrome DevTools का उपयोग करके PHP प्रोग्राम डीबग किए जा सकते हैं।

<!-- To try it, use the `--experimental-devtools` flag: -->

इसे आज़माने के लिए `--experimental-devtools` फ़्लैग का उपयोग करें:

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-devtools
```

<!-- Open the URL printed by the bridge in Chrome on the same computer. DevTools connects to the Chrome DevTools Protocol (CDP) listener at `127.0.0.1:9229`. -->

ब्रिज जो URL प्रिंट करता है, उसे उसी कंप्यूटर पर Chrome में खोलें। DevTools, `127.0.0.1:9229` पर चल रहे Chrome DevTools Protocol (CDP) लिसनर से कनेक्ट होता है।

```text
Starting XDebug Bridge...
Connect Chrome DevTools to CDP at:
devtools://devtools/bundled/inspector.html?ws=127.0.0.1:9229
```

<!-- Once DevTools connects, the bridge starts listening for Xdebug (DBGp) connections at `127.0.0.1:9003`. Both listeners use IPv4 loopback by default. -->

DevTools कनेक्ट होते ही ब्रिज `127.0.0.1:9003` पर Xdebug (DBGp) कनेक्शन सुनना शुरू कर देता है। डिफ़ॉल्ट रूप से दोनों लिसनर IPv4 लूपबैक का उपयोग करते हैं।

```text
Chrome connected! Initializing Xdebug receiver...
XDebug receiver running on 127.0.0.1:9003
Running a PHP script with Xdebug enabled...
```

<!-- ![Chrome DevTools showing the WordPress files in the Sources panel](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-xdebug-on-devtools.webp) -->

![Sources पैनल में WordPress फ़ाइलें दिखाता Chrome DevTools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-xdebug-on-devtools.webp)

<!-- If you ran the previous command, close its DevTools window and stop the server with `Ctrl+C`. Run the following command from the `test-xdebug` directory. -->

अगर आपने पिछली कमांड चलाई थी, तो उसकी DevTools विंडो बंद करें और `Ctrl+C` से सर्वर बंद करें। फिर `test-xdebug` डायरेक्टरी से नीचे दी गई कमांड चलाएँ।

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-devtools --auto-mount
```

<!-- The Playground CLI automatically mounts and activates the plugin. Open the DevTools URL from the terminal and set a breakpoint inside `sam_display_admin_message()`. Append `/wp-admin/plugins.php` to the WordPress URL printed by the CLI and open the resulting URL in your browser to hit the breakpoint. If WordPress asks you to sign in, use `admin` as the username and `password` as the password. -->

Playground CLI प्लगइन को अपने-आप माउंट और एक्टिवेट कर देता है। टर्मिनल में दिखा DevTools URL खोलें और `sam_display_admin_message()` के अंदर एक ब्रेकपॉइंट लगाएँ। CLI जो WordPress URL प्रिंट करता है, उसके आखिर में `/wp-admin/plugins.php` जोड़ें और ब्रेकपॉइंट तक पहुँचने के लिए वह URL अपने ब्राउज़र में खोलें। अगर WordPress साइन इन करने को कहे, तो यूज़रनेम में `admin` और पासवर्ड में `password` डालें।

<!-- ![Chrome DevTools paused at a breakpoint in the sample plugin](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-cli-running-xdebug-on-devtools.webp) -->

![सैंपल प्लगइन के ब्रेकपॉइंट पर रुका हुआ Chrome DevTools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-cli-running-xdebug-on-devtools.webp)

<!-- This feature is in experimental mode. Until it's finished, we'll need your feedback. Please connect with us in the [#playground Slack channel](https://wordpress.slack.com/archives/C04EWKGDJ0K) and share your thoughts. -->

यह फ़ीचर अभी प्रायोगिक मोड में है। जब तक यह पूरा नहीं हो जाता, हमें आपके फ़ीडबैक की ज़रूरत रहेगी। [#playground Slack चैनल](https://wordpress.slack.com/archives/C04EWKGDJ0K) में हमसे जुड़ें और अपनी राय बताएँ।

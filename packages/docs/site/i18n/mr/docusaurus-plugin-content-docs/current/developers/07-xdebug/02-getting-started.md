---
title: Xdebug सह सुरुवात
slug: /developers/xdebug/xdebug-getting-started
description: डीबगिंग सुरू करण्यापूर्वी, आपल्याला Xdebug सक्षम करून वर्डप्रेस प्लेग्राउंड चालवावे लागते. ह्या मार्गदर्शकात त्याच्या मूलभूत गोष्टी दिल्या आहेत.
---

# Xdebug सह सुरुवात {#getting-started-with-xdebug}

<!--
# Getting Started with Xdebug
-->

वर्डप्रेस प्लेग्राउंडमध्ये Xdebug कसे सक्षम करायचे आणि आपला कोड डीबग करायला कशी सुरुवात करायची, हे ह्या मार्गदर्शकात दाखवले आहे.

<!--
This guide shows you how to enable Xdebug in WordPress Playground and start debugging your code.
-->

## PHP WASM CLI विरुद्ध प्लेग्राउंड CLI {#php-wasm-cli-vs-playground-cli}

<!--
## PHP WASM CLI vs Playground CLI
-->

सर्वप्रथम, Xdebug दोन वेगवेगळ्या CLI मध्ये उपलब्ध आहे:

- **`@php-wasm/cli`**: स्वतंत्र PHP स्क्रिप्ट्स चालवा. वर्डप्रेस एन्व्हायर्नमेंटची गरज नसताना PHP कोड डीबग करायचा असल्यास हे वापरा.
- **`@wp-playground/cli`**: संपूर्ण वर्डप्रेस इन्स्टॉलेशन चालवा. वर्डप्रेस प्लगईन्स, थिम्स किंवा कोअर फंक्शनॅलिटी डीबग करण्यासाठी उपयुक्त.

<!--
First, Xdebug is present in two different CLIs:

- **`@php-wasm/cli`**: Run standalone PHP scripts. Use this when debugging PHP code without needing a WordPress environment.
- **`@wp-playground/cli`**: Run a full WordPress installation. Useful for debugging WordPress plugins, themes, or core functionality.
-->

ह्या मार्गदर्शकासाठी आपण `@wp-playground/cli` वापरणार आहोत. आपल्याला हे साधन परिचित नसल्यास, [`@wp-playground/cli` मार्गदर्शक](/developers/local-development/wp-playground-cli) वाचण्याची आम्ही शिफारस करतो. मात्र हीच प्रक्रिया `@php-wasm/cli` सह PHP ॲप्लिकेशन्स डीबग करण्यासाठीही वापरता येते.

<!--
For this guide, we'll use `@wp-playground/cli`. If you're not familiar with the tool, we recommend reading the [`@wp-playground/cli` guide](/developers/local-development/wp-playground-cli), but the same process can also be applied to debugging PHP applications with `@php-wasm/cli`.
-->

## `npx` सह झटपट सुरुवात {#quick-start-with-npx}

<!--
## Quick start with `npx`
-->

सुरुवात करण्याचा सर्वात जलद मार्ग म्हणजे npx, जे वेगळे इन्स्टॉलेशन न करता प्लेग्राउंड CLI चालवते:

<!--
The fastest way to get started is npx, which runs Playground CLI without a separate install:
-->

```bash
npx @wp-playground/cli@latest server --xdebug
```

Xdebug सक्षम करून सर्व्हर सुरू केल्यानंतर CLI वर्डप्रेस URL दाखवते. आता आपण डीबगर जोडू शकता.

<!--
The CLI prints the WordPress URL after starting the server with Xdebug enabled. You can now connect a debugger.
-->

दुसरे उदाहरण सुरू करण्यापूर्वी, `Ctrl+C` ने आधीचा प्लेग्राउंड सर्व्हर थांबवा आणि त्याचा डीबगर डिस्कनेक्ट करा.

<!--
Before starting another example, stop the previous Playground server with `Ctrl+C` and disconnect its debugger.
-->

## नमुना प्लगईन तयार करा {#create-the-sample-plugin}

<!--
## Create the sample plugin
-->

`test-xdebug` नावाची डिरेक्टरी तयार करा आणि खालील कोड तिच्यात `test-xdebug.php` म्हणून सेव्ह करा. दोन्ही मार्गदर्शक उदाहरणे हाच प्लगईन वापरतात.

<!--
Create a directory named `test-xdebug` and save the following code as `test-xdebug.php` inside it. Both walkthroughs use this plugin.
-->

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

## IDE इंटिग्रेशनसह सुरुवात {#starting-with-ide-integration}

<!--
## Starting with IDE integration
-->

VS Code सह नमुना प्लगईन डीबग करण्यासाठी `--experimental-unsafe-ide-integration=vscode` फ्लॅग वापरा. PhpStorm साठी, आधी `test-xdebug` हा PhpStorm प्रोजेक्ट म्हणून उघडा आणि त्यात `.idea/` डिरेक्टरी असल्याची खात्री करा. खालील कमांडमध्ये VS Code फ्लॅगऐवजी `--experimental-unsafe-ide-integration=phpstorm` वापरा.

<!--
To debug the sample plugin with VS Code, use the `--experimental-unsafe-ide-integration=vscode` flag. For PhpStorm, open `test-xdebug` as a PhpStorm project first and make sure it contains an `.idea/` directory. In the command below, replace the VS Code flag with `--experimental-unsafe-ide-integration=phpstorm`.
-->

<div class="callout callout-info">

हा फ्लॅग `unsafe` म्हणून चिन्हांकित केला आहे, कारण Xdebug पाथ मॅपिंग्ज आणि वेब सर्व्हरचे तपशील सेट करण्यासाठी तो IDE च्या कॉनफिग फाईल्स एडीट करतो. **सावधान:** काही बग्स असल्यास, ह्या वैशिष्ट्यामुळे आपल्या IDE कॉनफिगरेशन फाईल्स बिघडू शकतात. हे वैशिष्ट्य वापरण्यापूर्वी आपल्या IDE कॉनफिग्सचा बॅकअप घेण्याचा विचार करा.

</div>

<!--
<div class="callout callout-info">

This flag is marked as `unsafe` because it edits the IDE config files to set Xdebug path mappings and web server details. **CAUTION:** If there are bugs, this feature may cause your IDE configuration files to break. Please consider backing up your IDE configs before using this feature.

</div>
-->

VS Code मध्ये डीबग करण्यासाठी आपल्याला पुढील गोष्टी आधी लागतील:

1. Xdebug ला सपोर्ट करणारे PHP डीबगर एक्स्टेंशन इन्स्टॉल करा, उदाहरणार्थ [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug).
2. `.vscode/` फोल्डर असावा.
3. आपल्या IDE मध्ये ब्रेकपॉइंट्स सक्षम करा. काही IDE मध्ये हे वैशिष्ट्य डीफाॅल्टनुसार बंद असते, त्यामुळे ह्या तपशीलाकडे लक्ष द्या.

<!--
To debug in VS Code, you'll need the following prerequisites:

1. Install a PHP debugger extension that supports Xdebug, such as [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug).
2. Have a `.vscode/` folder.
3. Enable breakpoints in your IDE. Some IDEs come with this feature disabled, so be aware of this detail.
-->

प्लगईन डिरेक्टरीमधून खालील कमांड चालवा.

<!--
Run the following command from the plugin directory.
-->

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-unsafe-ide-integration=vscode --auto-mount
```

आपल्याकडे `.vscode/launch.json` फाईल नसल्यास, CLI खालीलप्रमाणे एक फाईल तयार करते:

<!--
If you don't have a `.vscode/launch.json` file, the CLI creates one similar to this:
-->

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

आपल्या IDE मध्ये **WP Playground CLI - Listen for Xdebug** कॉनफिगरेशन सुरू करा आणि `sam_display_admin_message()` मध्ये एक ब्रेकपॉइंट सेट करा. CLI ने दाखवलेल्या वर्डप्रेस URL च्या शेवटी `/wp-admin/plugins.php` जोडा आणि तयार झालेली URL ब्राउझरमध्ये उघडा, म्हणजे ब्रेकपॉइंटवर कोड थांबेल. वर्डप्रेसने लॉग ईन करायला सांगितल्यास, वापरकर्त्याचे नाव म्हणून `admin` आणि पासवर्ड म्हणून `password` वापरा.

<!--
Start the **WP Playground CLI - Listen for Xdebug** configuration in your IDE and set a breakpoint inside `sam_display_admin_message()`. Append `/wp-admin/plugins.php` to the WordPress URL printed by the CLI and open the resulting URL in your browser to hit the breakpoint. If WordPress asks you to sign in, use `admin` as the username and `password` as the password.
-->

![VS Code मध्ये कार्यरत Xdebug](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/xdebug-in-action-on-vscode.webp)

<!--
![Xdebug in action on VS Code](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/xdebug-in-action-on-vscode.webp)
-->

### PhpStorm मधील समस्यानिवारण {#phpstorm-troubleshooting}

<!--
### PhpStorm troubleshooting
-->

पाथ मॅपिंग नसलेल्या फाईल्सच्या किंवा आपल्या प्रोजेक्टबाहेरील स्क्रिप्ट्सच्या पहिल्या ओळीवर PhpStorm थांबत असल्यास, **Settings > PHP > Debug > Xdebug** मधील हे ऐच्छिक सेटिंग्स आपण बंद करू शकता:

- **Force break at first line when no path mapping specified**.
- **Force break at first line when a script is outside the project**.

<!--
If PhpStorm pauses on the first line of unmapped files or scripts outside your project, you can disable these optional settings under **Settings > PHP > Debug > Xdebug**:

- **Force break at first line when no path mapping specified**.
- **Force break at first line when a script is outside the project**.
-->

ब्रेकपॉइंटपर्यंत न पोहोचणाऱ्या रिक्वेस्ट्समुळे नको असलेली नोटिफिकेशन्स येत असल्यास, **Settings > PHP > Debug > Settings** मधील **Notify if debug session was finished without being paused** बंद करा (सध्याच्या JetBrains डॉक्युमेन्टेशनमध्ये ह्याला **Advanced settings** म्हटले आहे). हे सेटिंग बंद असताना ब्रेकपॉइंटपर्यंत कोड पोहोचला नाही, तर PhpStorm न थांबता आणि डीबगिंग सेशन सुरू न करता स्क्रिप्ट चालवते.

<!--
If requests that do not hit a breakpoint produce unwanted notifications, disable **Notify if debug session was finished without being paused** under **Settings > PHP > Debug > Settings** (called **Advanced settings** in the current JetBrains documentation). When this setting is disabled and no breakpoint is hit, PhpStorm runs the script without pausing or establishing a debugging session.
-->

हे पर्याय नको असलेले थांबे किंवा नोटिफिकेशन्स दडपतात. ते पाथ मॅपिंग्ज दुरुस्त करत नाहीत किंवा ब्रेकपॉइंट्स कॉनफिगर करत नाहीत: आपल्याला डीबग करायच्या कोडमध्ये योग्य पाथ मॅपिंग्ज आणि सक्षम ब्रेकपॉइंट्स तरीही लागतात.

<!--
These options suppress unwanted pauses or notifications. They do not fix path mappings or configure breakpoints: you still need correct path mappings and enabled breakpoints in the code you want to debug.
-->

अधिक तपशीलांसाठी [JetBrains चा डीबग सेटिंग्स संदर्भ](https://www.jetbrains.com/help/phpstorm/debug.html) आणि [PhpStorm उदाहरणे](https://github.com/WordPress/wordpress-playground/blob/trunk/examples/xdebug/ide/README.md#phpstorm) पाहा.

<!--
For more details, see [JetBrains' debug settings reference](https://www.jetbrains.com/help/phpstorm/debug.html) and the [PhpStorm examples](https://github.com/WordPress/wordpress-playground/blob/trunk/examples/xdebug/ide/README.md#phpstorm).
-->

## अर्ली ॲक्सेस: DevTools डीबगर {#early-access-devtools-debugger}

<!--
## Early Access: DevTools debugger
-->

प्लेग्राउंड CLI सोबत एक **अस्थिर, अत्यंत प्रयोगात्मक** कार्यपद्धती येते, जिच्या मदतीने Chrome DevTools वापरून PHP प्रोग्राम्स डीबग करता येतात.

<!--
Playground CLI ships an **unstable, highly exploratory** workflow that enables debugging PHP programs using Chrome DevTools.
-->

ते वापरून पाहण्यासाठी `--experimental-devtools` फ्लॅग वापरा:

<!--
To try it, use the `--experimental-devtools` flag:
-->

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-devtools
```

ब्रिजने दाखवलेली URL त्याच संगणकावरील Chrome मध्ये उघडा. DevTools `127.0.0.1:9229` येथील Chrome DevTools Protocol (CDP) लिसनरशी कनेक्ट होते.

<!--
Open the URL printed by the bridge in Chrome on the same computer. DevTools connects to the Chrome DevTools Protocol (CDP) listener at `127.0.0.1:9229`.
-->

```text
Starting XDebug Bridge...
Connect Chrome DevTools to CDP at:
devtools://devtools/bundled/inspector.html?ws=127.0.0.1:9229
```

DevTools कनेक्ट झाल्यावर, ब्रिज `127.0.0.1:9003` येथे Xdebug (DBGp) कनेक्शन्ससाठी ऐकू लागतो. दोन्ही लिसनर्स डीफाॅल्टनुसार IPv4 लूपबॅक वापरतात.

<!--
Once DevTools connects, the bridge starts listening for Xdebug (DBGp) connections at `127.0.0.1:9003`. Both listeners use IPv4 loopback by default.
-->

```text
Chrome connected! Initializing Xdebug receiver...
XDebug receiver running on 127.0.0.1:9003
Running a PHP script with Xdebug enabled...
```

![Sources पॅनलमध्ये वर्डप्रेस फाईल्स दाखवणारे Chrome DevTools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-xdebug-on-devtools.webp)

<!--
![Chrome DevTools showing the WordPress files in the Sources panel](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-xdebug-on-devtools.webp)
-->

आपण आधीची कमांड चालवली असल्यास, तिची DevTools विंडो बंद करा आणि `Ctrl+C` ने सर्व्हर थांबवा. `test-xdebug` डिरेक्टरीमधून खालील कमांड चालवा.

<!--
If you ran the previous command, close its DevTools window and stop the server with `Ctrl+C`. Run the following command from the `test-xdebug` directory.
-->

```bash
npx @wp-playground/cli@latest server --xdebug --experimental-devtools --auto-mount
```

प्लेग्राउंड CLI आपोआप प्लगईन माउंट आणि कार्यान्वित करते. टर्मिनलमधील DevTools URL उघडा आणि `sam_display_admin_message()` मध्ये एक ब्रेकपॉइंट सेट करा. CLI ने दाखवलेल्या वर्डप्रेस URL च्या शेवटी `/wp-admin/plugins.php` जोडा आणि तयार झालेली URL ब्राउझरमध्ये उघडा, म्हणजे ब्रेकपॉइंटवर कोड थांबेल. वर्डप्रेसने लॉग ईन करायला सांगितल्यास, वापरकर्त्याचे नाव म्हणून `admin` आणि पासवर्ड म्हणून `password` वापरा.

<!--
The Playground CLI automatically mounts and activates the plugin. Open the DevTools URL from the terminal and set a breakpoint inside `sam_display_admin_message()`. Append `/wp-admin/plugins.php` to the WordPress URL printed by the CLI and open the resulting URL in your browser to hit the breakpoint. If WordPress asks you to sign in, use `admin` as the username and `password` as the password.
-->

![नमुना प्लगईनमधील ब्रेकपॉइंटवर थांबलेले Chrome DevTools](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-cli-running-xdebug-on-devtools.webp)

<!--
![Chrome DevTools paused at a breakpoint in the sample plugin](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/xdebug/playground-cli-running-xdebug-on-devtools.webp)
-->

हे वैशिष्ट्य प्रयोगात्मक स्थितीत आहे. ते पूर्ण होईपर्यंत आम्हाला आपल्या अभिप्रायाची गरज आहे. कृपया [#playground Slack चॅनल](https://wordpress.slack.com/archives/C04EWKGDJ0K) मध्ये आमच्याशी संपर्क साधा आणि आपले विचार सांगा.

<!--
This feature is in experimental mode. Until it's finished, we'll need your feedback. Please connect with us in the [#playground Slack channel](https://wordpress.slack.com/archives/C04EWKGDJ0K) and share your thoughts.
-->

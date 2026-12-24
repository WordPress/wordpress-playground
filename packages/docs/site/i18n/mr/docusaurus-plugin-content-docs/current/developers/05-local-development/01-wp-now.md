---
title: wp-now
slug: /developers/local-development/wp-now
orphan: true
---

<div class="callout callout-warning">

**पॅकेज डेप्रिकेटेड**

NPM पॅकेज @wp-now/wp-now डेप्रिकेटेड आहे आणि भविष्यात त्याला अपडेट्स मिळणार नाहीत. आपल्या डेव्हलपर वर्कफ्लोमध्ये कमांड-लाइन साधन वापरण्यासाठी NPM पॅकेज `@wp-playground/cli` वापरा.

</div>

<!--
<div class="callout callout-warning">

**Package deprecated**

The NPM package @wp-now/wp-now is deprecated and won't receive updates in the future. To use a command-line tool in your developer workflow, use the NPM package `@wp-playground/cli`.

</div>
-->

# wp-now NPM पॅकेज {#wp-now-npm-package}

<!--
# wp-now NPM package
-->

[`@wp-now/wp-now`](https://www.npmjs.com/package/@wp-now/wp-now) डेप्रिकेटेड आहे.
त्याऐवजी [प्लेग्राउंड CLI](/developers/local-development/wp-playground-cli) वापरा.
ते तोच वर्डप्रेस प्लेग्राउंड रनटाइम वापरते आणि त्याची देखभाल मुख्य वर्डप्रेस प्लेग्राउंड रिपॉझिटरीमध्ये केली जाते.

<!--
[`@wp-now/wp-now`](https://www.npmjs.com/package/@wp-now/wp-now) is deprecated.
Use [Playground CLI](/developers/local-development/wp-playground-cli) instead.
It uses the same WordPress Playground runtime and is maintained in the main
WordPress Playground repository.
-->

## प्लेग्राउंड CLI वर स्थलांतर करा {#migrate-to-playground-cli}

<!--
## Migrate to Playground CLI
-->

wp-now ची परिचित कार्यपद्धती प्लेग्राउंड CLI च्या `start` कमांडशी जुळते:

<!--
The familiar wp-now workflow maps to the Playground CLI `start` command:
-->

| wp-now                                                  | प्लेग्राउंड CLI                                                    |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |

<!--
| wp-now                                                  | Playground CLI                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |
-->

निवडलेली डिरेक्टरी प्लगईन, थिम, `wp-content` डिरेक्टरी किंवा वर्डप्रेस इन्स्टॉलेशन आहे का, हे `@wp-playground/cli start` आपोआप ओळखते. जेव्हा ते वर्डप्रेस रूट डिरेक्टरी व्यवस्थापित करते, तेव्हा ते साईट `~/.wordpress-playground/sites/<path-hash>/` मध्ये जतन करते. निवडलेली डिरेक्टरी संपूर्ण वर्डप्रेस इन्स्टॉलेशन असल्यास, त्याऐवजी तीच डिरेक्टरी कायमस्वरूपी स्टोअर बनते.

<!--
`@wp-playground/cli start` automatically detects whether the selected directory
is a plugin, theme, `wp-content` directory, or WordPress installation. When it
manages the WordPress root directory, it persists the site in
`~/.wordpress-playground/sites/<path-hash>/`. If the selected directory is a full
WordPress installation, that directory becomes the persistent store instead.
-->

मॅन्युअल माउंट्स, ऑटोमेशन किंवा CI वर्कफ्लोसाठी, खालच्या स्तरावरील `@wp-playground/cli server` कमांड वापरा. तपशीलांसाठी [प्लेग्राउंड CLI डॉक्युमेन्टेशन](/developers/local-development/wp-playground-cli) पाहा.

<!--
For manual mounts, automation, or CI workflows, use the lower-level
`@wp-playground/cli server` command. See the
[Playground CLI documentation](/developers/local-development/wp-playground-cli)
for details.
-->

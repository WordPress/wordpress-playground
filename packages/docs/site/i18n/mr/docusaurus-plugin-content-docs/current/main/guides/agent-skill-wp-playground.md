---
title: WordPress Playground एजंट स्किल वापरणे
slug: /guides/agent-skill-wp-playground
description: "तुमच्या कोडिंग एजंटसह WordPress Playground वर्कफ्लो स्वयंचलित करण्यासाठी wp-playground एजंट स्किल इन्स्टॉल करा आणि वापरा."
---

<!-- Original frontmatter:
title: Using the WordPress Playground Agent Skill
description: Install and use the wp-playground agent skill to automate WordPress Playground workflows with your coding agent.
-->

<!-- # Using the WordPress Playground Agent Skill -->

# WordPress Playground एजंट स्किल वापरणे {#using-the-wordpress-playground-agent-skill}

<!-- Want an AI assistant that already knows how to spin up WordPress instances, run Blueprints, and debug plugins? The **wp-playground** agent skill teaches coding agents the WordPress Playground CLI and browser workflows. You describe what you need in plain language. The agent handles the commands. -->

WordPress इन्स्टन्स सुरू करणे, Blueprints चालवणे आणि प्लगइन्स डीबग करणे हे आधीपासूनच माहीत असलेला AI असिस्टंट हवा आहे का? **wp-playground** एजंट स्किल कोडिंग एजंट्सना WordPress Playground CLI आणि ब्राउझर वर्कफ्लो शिकवते. तुम्हाला काय हवे ते साध्या भाषेत सांगा. कमांड्स एजंट हाताळतो.

<!-- Your coding agent reads the skill reference — a document with CLI flags, procedures, and troubleshooting steps — before responding. This ensures Playground commands run correctly. -->

तुमचा कोडिंग एजंट प्रतिसाद देण्यापूर्वी स्किल रेफरन्स वाचतो — हा एक दस्तऐवज आहे ज्यात CLI फ्लॅग्ज, प्रक्रिया आणि ट्रबलशूटिंगचे टप्पे असतात. यामुळे Playground कमांड्स योग्य रीतीने चालतात.

<!-- ## Prerequisites -->

## पूर्वतयारी {#prerequisites}

<!-- Before installing the skill, confirm you have: -->

स्किल इन्स्टॉल करण्यापूर्वी, तुमच्याकडे खालील गोष्टी असल्याची खात्री करा:

<!--
| Requirement | Minimum version       | Check command   |
| ----------- | --------------------- | --------------- |
| Node.js     | 22.20                 | `node -v`       |
| npm / npx   | Included with Node.js | `npx --version` |
-->

| आवश्यकता  | किमान आवृत्ती         | तपासण्याची कमांड |
| --------- | --------------------- | ---------------- |
| Node.js   | 22.20                 | `node -v`        |
| npm / npx | Node.js सोबत समाविष्ट | `npx --version`  |

<!-- The `npx skills` CLI needs Node.js 22.20 or later. The Playground CLI itself runs on Node.js 20.18 or later. -->

`npx skills` CLI साठी Node.js 22.20 किंवा त्यानंतरची आवृत्ती लागते. Playground CLI स्वतः Node.js 20.18 किंवा त्यानंतरच्या आवृत्तीवर चालते.

<!-- You also need a coding agent that supports agent skills: Antigravity, Claude Code, Codex, Copilot, Cursor, or Gemini CLI. Make sure your CLI or IDE runs the latest version. Output quality depends on your chosen model. -->

तुम्हाला एजंट स्किल्सना सपोर्ट करणारा कोडिंग एजंट देखील लागेल: Antigravity, Claude Code, Codex, Copilot, Cursor किंवा Gemini CLI. तुमचा CLI किंवा IDE ची आवृत्ती नवीनतम असल्याची खात्री करा. आउटपुटची गुणवत्ता तुम्ही निवडलेल्या मॉडेलवर अवलंबून असते.

<!-- ## Installation -->

## इन्स्टॉलेशन {#installation}

<!-- ### 1. Install via terminal -->

### 1. टर्मिनलद्वारे इन्स्टॉल करा {#1-install-via-terminal}

<!-- Install the skill using the `npx skills` CLI. Add the `blueprint` skill too: the wp-playground skill hands Blueprint authoring to it. -->

`npx skills` CLI वापरून स्किल इन्स्टॉल करा. `blueprint` स्किल देखील जोडा: wp-playground स्किल Blueprint लेखन त्याच्याकडे सोपवते.

```bash
npx skills add wordpress/agent-skills --skill wp-playground blueprint
```

<!-- The CLI asks which coding agents to install to, and whether to install in the project or globally. In a project install, Claude Code skills go into `.claude/skills/`. Codex, Cursor, GitHub Copilot, Gemini CLI, and Antigravity share `.agents/skills/`. -->

CLI तुम्हाला विचारते की कोणत्या कोडिंग एजंट्ससाठी इन्स्टॉल करायचे, आणि प्रोजेक्टमध्ये की ग्लोबली इन्स्टॉल करायचे. प्रोजेक्ट इन्स्टॉलमध्ये, Claude Code स्किल्स `.claude/skills/` मध्ये जातात. Codex, Cursor, GitHub Copilot, Gemini CLI आणि Antigravity `.agents/skills/` शेअर करतात.

<!-- ### 2. Install manually -->

### 2. मॅन्युअली इन्स्टॉल करा {#2-install-manually}

<!-- Without `--skills`, the install command installs all skills. It replaces each matching skill folder, so back up any local changes in those folders first. To install only `wp-playground` and `blueprint`, add `--skills=wp-playground,blueprint` to the install command. -->

`--skills` शिवाय, इन्स्टॉल कमांड सर्व स्किल्स इन्स्टॉल करते. ती प्रत्येक जुळणाऱ्या स्किल फोल्डरला बदलून टाकते, म्हणून त्या फोल्डर्समधील तुमच्या स्थानिक बदलांचा आधी बॅकअप घ्या. फक्त `wp-playground` आणि `blueprint` इन्स्टॉल करण्यासाठी, इन्स्टॉल कमांडमध्ये `--skills=wp-playground,blueprint` जोडा.

```bash
# Clone agent-skills
git clone https://github.com/WordPress/agent-skills.git
cd agent-skills

# Build the distribution
node shared/scripts/skillpack-build.mjs --clean --targets=codex,vscode,claude,cursor,antigravity

# Install into your WordPress project
node shared/scripts/skillpack-install.mjs --dest=../your-wp-project --targets=codex,vscode,claude,cursor,antigravity

# Go to your WordPress project
cd ../your-wp-project
```

<!-- This copies all skills, including `blueprint`, into: -->

यामुळे `blueprint` सह सर्व स्किल्स खालील ठिकाणी कॉपी होतात:

<!--
- `.github/skills/` for VS Code / GitHub Copilot
- `.claude/skills/` for Claude Code
- `.cursor/skills/` for Cursor
- `.agents/skills/` for Antigravity and Gemini CLI
- `.codex/skills/` for Codex
-->

- VS Code / GitHub Copilot साठी `.github/skills/`
- Claude Code साठी `.claude/skills/`
- Cursor साठी `.cursor/skills/`
- Antigravity आणि Gemini CLI साठी `.agents/skills/`
- Codex साठी `.codex/skills/`

<!-- After a manual install, verify that the skill directory exists for your agent: -->

मॅन्युअल इन्स्टॉलनंतर, तुमच्या एजंटसाठी स्किल डायरेक्टरी अस्तित्वात असल्याची खात्री करा:

<!--
| Agent          | Skill directory                 |
| -------------- | ------------------------------- |
| Claude Code    | `.claude/skills/wp-playground/` |
| Gemini CLI     | `.agents/skills/wp-playground/` |
| GitHub Copilot | `.github/skills/wp-playground/` |
| Cursor         | `.cursor/skills/wp-playground/` |
| Antigravity    | `.agents/skills/wp-playground/` |
| Codex          | `.codex/skills/wp-playground/`  |
-->

| एजंट           | स्किल डायरेक्टरी                |
| -------------- | ------------------------------- |
| Claude Code    | `.claude/skills/wp-playground/` |
| Gemini CLI     | `.agents/skills/wp-playground/` |
| GitHub Copilot | `.github/skills/wp-playground/` |
| Cursor         | `.cursor/skills/wp-playground/` |
| Antigravity    | `.agents/skills/wp-playground/` |
| Codex          | `.codex/skills/wp-playground/`  |

<!-- After a project install with `npx skills`, check `.claude/skills/wp-playground/` for Claude Code and `.agents/skills/wp-playground/` for the other agents. A global install puts skills in your home directory instead. Run `npx skills list`, or `npx skills ls -g` for a global install, to see what is installed. -->

`npx skills` ने प्रोजेक्ट इन्स्टॉल केल्यानंतर, Claude Code साठी `.claude/skills/wp-playground/` आणि इतर एजंट्ससाठी `.agents/skills/wp-playground/` तपासा. ग्लोबल इन्स्टॉल स्किल्स तुमच्या होम डायरेक्टरीमध्ये ठेवते. काय इन्स्टॉल आहे ते पाहण्यासाठी `npx skills list` चालवा, किंवा ग्लोबल इन्स्टॉलसाठी `npx skills ls -g` चालवा.

<!-- Some agents also support listing skills directly: -->

काही एजंट्स स्किल्सची यादी थेट दाखवण्यास देखील सपोर्ट करतात:

```bash
# Claude Code
claude /skills

# Gemini CLI
gemini /skills list
```

<!-- ## Use the skill in the terminal -->

## टर्मिनलमध्ये स्किल वापरा {#use-the-skill-in-the-terminal}

<!-- With the skill installed, describe your WordPress environment to your coding agent. The agent builds the Blueprint, runs the CLI commands, and starts the server. -->

स्किल इन्स्टॉल झाल्यावर, तुमच्या कोडिंग एजंटला तुमच्या WordPress वातावरणाचे वर्णन करा. एजंट Blueprint तयार करतो, CLI कमांड्स चालवतो आणि सर्व्हर सुरू करतो.

<!-- Open your coding agent in the terminal and type your request: -->

टर्मिनलमध्ये तुमचा कोडिंग एजंट उघडा आणि तुमची विनंती टाइप करा:

```
> Run a WordPress instance with my plugin mounted
```

<!-- The agent reads the skill reference, detects your project layout, and runs `server --auto-mount`. The instance starts at `http://localhost:9400`. -->

एजंट स्किल रेफरन्स वाचतो, तुमच्या प्रोजेक्टचा लेआउट ओळखतो आणि `server --auto-mount` चालवतो. इन्स्टन्स `http://localhost:9400` वर सुरू होतो.

<!-- ### Generating content on the fly -->

### तत्काळ कंटेंट तयार करणे {#generating-content-on-the-fly}

<!-- Need sample data for testing or a demo? Describe the content structure you want: -->

टेस्टिंग किंवा डेमोसाठी सॅम्पल डेटा हवा आहे का? तुम्हाला हवी असलेली कंटेंट रचना सांगा:

```
> Run a WordPress with 10 published posts
```

<!-- The agent creates a Blueprint with a `runPHP` step that generates the posts using `wp_insert_post()`. -->

एजंट `runPHP` स्टेप असलेला Blueprint तयार करतो, जो `wp_insert_post()` वापरून पोस्ट्स तयार करतो.

<!-- More examples: -->

आणखी उदाहरणे:

```
> Run a WordPress with 3 users where each user has 3 posts
```

```
> Start a WordPress instance with 5 pages and a custom menu linking to all of them
```

```
> Create a WordPress site with 20 posts across 4 categories
```

<!-- Each prompt produces a complete Blueprint that runs locally, handling user creation, role assignment, post generation, and taxonomy setup through Blueprint steps. -->

प्रत्येक प्रॉम्प्ट एक संपूर्ण Blueprint तयार करतो जो स्थानिक पातळीवर चालतो, आणि Blueprint स्टेप्सद्वारे युजर निर्मिती, रोल असाइनमेंट, पोस्ट निर्मिती आणि टॅक्सोनॉमी सेटअप हाताळतो.

<!-- ### Version compatibility testing -->

### आवृत्ती सुसंगतता चाचणी {#version-compatibility-testing}

<!-- Does your plugin work on older PHP versions? Ask directly: -->

तुमचा प्लगइन जुन्या PHP आवृत्त्यांवर चालतो का? थेट विचारा:

```
> Test my plugin on WordPress 6.3 with PHP 7.4
```

```
> Run my theme on the latest WordPress nightly with PHP 8.5
```

<!-- The agent adds `--wp` and `--php` flags to match your request. Common combinations: -->

एजंट तुमच्या विनंतीनुसार `--wp` आणि `--php` फ्लॅग्ज जोडतो. सामान्य संयोजने:

<!--
| Scenario          | What to ask                                                 |
| ----------------- | ----------------------------------------------------------- |
| Latest stable     | "Run a WordPress instance" (defaults to latest WP, PHP 8.3) |
| Minimum supported | "Test my plugin on WordPress 6.3 with PHP 7.4"              |
| Upcoming release  | "Run the WordPress nightly build"                           |
| Legacy PHP        | "Start WordPress with PHP 7.4"                              |
-->

| परिस्थिती      | काय विचारावे                                             |
| -------------- | -------------------------------------------------------- |
| नवीनतम स्टेबल  | "Run a WordPress instance" (डिफॉल्ट: नवीनतम WP, PHP 8.3) |
| किमान सपोर्टेड | "Test my plugin on WordPress 6.3 with PHP 7.4"           |
| आगामी रिलीज    | "Run the WordPress nightly build"                        |
| जुनी PHP       | "Start WordPress with PHP 7.4"                           |

<!-- ### Complex scenarios -->

### गुंतागुंतीची परिस्थिती {#complex-scenarios}

<!-- Combine multiple requirements in a single prompt: -->

एकाच प्रॉम्प्टमध्ये अनेक आवश्यकता एकत्र करा:

```
> Create a WordPress site with WooCommerce, 3 product categories,
  10 sample products, and 2 customer accounts — running on PHP 8.2
```

```
> Run a WordPress instance with my plugin mounted, debug mode enabled,
  and 5 test posts that include featured images
```

<!-- The agent breaks these into the right sequence of Blueprint steps and CLI flags. Each request produces a fully configured, running instance. -->

एजंट याचे योग्य Blueprint स्टेप्स आणि CLI फ्लॅग्जच्या क्रमात विभाजन करतो. प्रत्येक विनंतीतून पूर्णपणे कॉन्फिगर केलेला, चालू असलेला इन्स्टन्स मिळतो.

<!-- ## How the skill works -->

## स्किल कसे कार्य करते {#how-the-skill-works}

<!-- The wp-playground skill is a set of Markdown files that your coding agent loads into its context when your request matches Playground-related patterns. The skill includes: -->

wp-playground स्किल हा Markdown फाइल्सचा संच आहे, जो तुमची विनंती Playground-संबंधित पॅटर्नशी जुळल्यावर तुमचा कोडिंग एजंट त्याच्या कॉन्टेक्स्टमध्ये लोड करतो. स्किलमध्ये हे समाविष्ट आहे:

<!--
- **SKILL.md** — The routing procedure: it identifies the workflow you need and loads only the matching reference, plus guardrails, verification checks, and failure modes.
- **references/cli.md** — Local runs with `@wp-playground/cli`: server, mounts, Blueprint execution, snapshots, and version switching.
- **references/debugging.md** — Xdebug setup, path mapping, logs, and stuck CLI runs.
- **references/website.md** — Browser-only workflows on playground.wordpress.net, such as Blueprint URLs and share links.
-->

- **SKILL.md** — रूटिंग प्रक्रिया: ती तुम्हाला हवा असलेला वर्कफ्लो ओळखते आणि फक्त जुळणारा रेफरन्स लोड करते, तसेच गार्डरेल्स, पडताळणी तपासण्या आणि अपयशाचे प्रकार देते.
- **references/cli.md** — `@wp-playground/cli` सह स्थानिक रन्स: सर्व्हर, माउंट्स, Blueprint एक्झिक्यूशन, स्नॅपशॉट्स आणि आवृत्ती बदलणे.
- **references/debugging.md** — Xdebug सेटअप, पाथ मॅपिंग, लॉग्ज आणि अडकलेले CLI रन्स.
- **references/website.md** — playground.wordpress.net वरील फक्त-ब्राउझर वर्कफ्लो, जसे की Blueprint URL आणि शेअर लिंक्स.

<!-- The `references/webmcp.md`, `references/mcp.md`, and `references/sites-api.md` files cover the ways an agent can work with an open Playground site. Blueprint structure, steps, and authoring live in the separate `blueprint` skill, which the wp-playground skill uses for any Blueprint work. -->

`references/webmcp.md`, `references/mcp.md` आणि `references/sites-api.md` या फाइल्स उघड्या Playground साइटसोबत एजंट काम करू शकणाऱ्या मार्गांचा समावेश करतात. Blueprint रचना, स्टेप्स आणि लेखन वेगळ्या `blueprint` स्किलमध्ये आहे, जे wp-playground स्किल कोणत्याही Blueprint कामासाठी वापरते.

<!-- Your coding agent reads the files it needs before generating commands, ensuring correct flags and warning you about common pitfalls. -->

तुमचा कोडिंग एजंट कमांड्स तयार करण्यापूर्वी आवश्यक फाइल्स वाचतो, ज्यामुळे फ्लॅग्ज योग्य असतात आणि तुम्हाला सामान्य अडचणींबद्दल सावध केले जाते.

<!-- ## Next steps -->

## पुढील पायऱ्या {#next-steps}

<!--
- [WordPress Playground for Plugin Developers](/guides/for-plugin-developers) — Showcase and develop plugins with Playground
- [WordPress Playground for Theme Developers](/guides/for-theme-developers) — Build and demo themes using Playground
- [Playground documentation](/) — Full reference for APIs, architecture, and advanced configuration
-->

- [प्लगइन डेव्हलपर्ससाठी WordPress Playground](/guides/for-plugin-developers) — Playground सह प्लगइन्स दाखवा आणि विकसित करा
- [थीम डेव्हलपर्ससाठी WordPress Playground](/guides/for-theme-developers) — Playground वापरून थीम्स तयार करा आणि त्यांचे डेमो द्या
- [Playground डॉक्युमेंटेशन](/) — API, आर्किटेक्चर आणि प्रगत कॉन्फिगरेशनसाठी संपूर्ण संदर्भ

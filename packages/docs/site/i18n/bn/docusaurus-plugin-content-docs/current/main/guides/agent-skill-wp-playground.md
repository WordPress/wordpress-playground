---
title: WordPress Playground এজেন্ট স্কিল ব্যবহার করা
slug: /guides/agent-skill-wp-playground
description: আপনার কোডিং এজেন্টের সাহায্যে WordPress Playground ওয়ার্কফ্লো অটোমেট করতে wp-playground এজেন্ট স্কিল ইনস্টল এবং ব্যবহার করুন।
---

<!--
# Using the WordPress Playground Agent Skill
-->

# WordPress Playground এজেন্ট স্কিল ব্যবহার করা {#using-the-wordpress-playground-agent-skill}

<!--
Want an AI assistant that already knows how to spin up WordPress instances, run Blueprints, and debug plugins? The **wp-playground** agent skill teaches coding agents the WordPress Playground CLI and browser workflows. You describe what you need in plain language. The agent handles the commands.

Your coding agent reads the skill reference — a document with CLI flags, procedures, and troubleshooting steps — before responding. This ensures Playground commands run correctly.
-->

এমন একটি AI অ্যাসিস্ট্যান্ট চান যা আগে থেকেই জানে কীভাবে WordPress ইনস্ট্যান্স চালু করতে হয়, ব্লুপ্রিন্ট চালাতে হয় এবং প্লাগইন ডিবাগ করতে হয়? **wp-playground** এজেন্ট স্কিল কোডিং এজেন্টকে WordPress Playground CLI এবং ব্রাউজার ওয়ার্কফ্লো শিখিয়ে দেয়। আপনার কী প্রয়োজন তা সহজ ভাষায় বলুন। এজেন্ট নিজেই কমান্ডগুলো পরিচালনা করবে।

উত্তর দেওয়ার আগে আপনার কোডিং এজেন্ট স্কিল রেফারেন্সটি পড়ে নেয়—যা CLI ফ্ল্যাগ, কার্যপ্রণালি এবং সমস্যা সমাধানের ধাপ সংবলিত একটি ডকুমেন্ট। এটি নিশ্চিত করে যেন Playground কমান্ডগুলো সঠিকভাবে চলে।

<!--
## Prerequisites
-->

## পূর্বশর্ত {#prerequisites}

<!--
Before installing the skill, confirm you have:
-->

স্কিলটি ইনস্টল করার আগে নিশ্চিত করুন যে আপনার কাছে এগুলো রয়েছে:

<!--
| Requirement | Minimum version       | Check command   |
| ----------- | --------------------- | --------------- |
| Node.js     | 22.20                 | `node -v`       |
| npm / npx   | Included with Node.js | `npx --version` |
-->

| প্রয়োজনীয়তা | ন্যূনতম ভার্সন        | যাচাইয়ের কমান্ড |
| ------------- | --------------------- | ---------------- |
| Node.js       | 22.20                 | `node -v`        |
| npm / npx     | Node.js-এর সাথে যুক্ত | `npx --version`  |

<!--
The `npx skills` CLI needs Node.js 22.20 or later. The Playground CLI itself runs on Node.js 20.18 or later.

You also need a coding agent that supports agent skills: Antigravity, Claude Code, Codex, Copilot, Cursor, or Gemini CLI. Make sure your CLI or IDE runs the latest version. Output quality depends on your chosen model.
-->

`npx skills` CLI চালানোর জন্য Node.js 22.20 বা তার পরের ভার্সন প্রয়োজন। Playground CLI নিজে Node.js 20.18 বা তার পরের ভার্সনে চলে।

আপনার এমন একটি কোডিং এজেন্টও প্রয়োজন যা এজেন্ট স্কিল সমর্থন করে: Antigravity, Claude Code, Codex, Copilot, Cursor বা Gemini CLI। নিশ্চিত করুন যে আপনার CLI বা IDE সর্বশেষ ভার্সনে চলছে। আউটপুটের মান আপনার নির্বাচিত মডেলের ওপর নির্ভর করে।

<!--
## Installation
-->

## ইনস্টলেশন {#installation}

<!--
### 1. Install via terminal
-->

### 1. টার্মিনালের মাধ্যমে ইনস্টল করুন {#1-install-via-terminal}

<!--
Install the skill using the `npx skills` CLI. Add the `blueprint` skill too: the wp-playground skill hands Blueprint authoring to it.
-->

`npx skills` CLI ব্যবহার করে স্কিলটি ইনস্টল করুন। সাথে `blueprint` স্কিলটিও যোগ করুন: wp-playground স্কিল ব্লুপ্রিন্ট তৈরির কাজ এর কাছে হস্তান্তর করে।

```bash
npx skills add wordpress/agent-skills --skill wp-playground blueprint
```

<!--
The CLI asks which coding agents to install to, and whether to install in the project or globally. In a project install, Claude Code skills go into `.claude/skills/`. Codex, Cursor, GitHub Copilot, Gemini CLI, and Antigravity share `.agents/skills/`.
-->

কোন কোডিং এজেন্টগুলোতে ইনস্টল করতে হবে এবং প্রজেক্টে নাকি গ্লোবালি ইনস্টল করতে হবে তা CLI জিজ্ঞাসা করে। প্রজেক্ট ইনস্টলেশনে Claude Code স্কিলগুলো `.claude/skills/` ডিরেক্টরিতে যায়। Codex, Cursor, GitHub Copilot, Gemini CLI এবং Antigravity যৌথভাবে `.agents/skills/` ব্যবহার করে।

<!--
### 2. Install manually
-->

### 2. ম্যানুয়ালি ইনস্টল করুন {#2-install-manually}

<!--
Without `--skills`, the install command installs all skills. It replaces each matching skill folder, so back up any local changes in those folders first. To install only `wp-playground` and `blueprint`, add `--skills=wp-playground,blueprint` to the install command.
-->

`--skills` ছাড়া ইনস্টল কমান্ডটি সব স্কিল ইনস্টল করে। এটি মিল থাকা প্রতিটি স্কিল ফোল্ডার প্রতিস্থাপন করে, তাই আগে সেই ফোল্ডারগুলোর যেকোনো লোকাল পরিবর্তনের ব্যাকআপ নিয়ে রাখুন। শুধু `wp-playground` এবং `blueprint` ইনস্টল করতে ইনস্টল কমান্ডে `--skills=wp-playground,blueprint` যোগ করুন।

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

<!--
This copies all skills, including `blueprint`, into:

- `.github/skills/` for VS Code / GitHub Copilot
- `.claude/skills/` for Claude Code
- `.cursor/skills/` for Cursor
- `.agents/skills/` for Antigravity and Gemini CLI
- `.codex/skills/` for Codex

After a manual install, verify that the skill directory exists for your agent:
-->

এটি `blueprint`-সহ সব স্কিল নিচের ডিরেক্টরিগুলোতে কপি করে:

-   VS Code / GitHub Copilot-এর জন্য `.github/skills/`
-   Claude Code-এর জন্য `.claude/skills/`
-   Cursor-এর জন্য `.cursor/skills/`
-   Antigravity এবং Gemini CLI-এর জন্য `.agents/skills/`
-   Codex-এর জন্য `.codex/skills/`

ম্যানুয়াল ইনস্টলের পর আপনার এজেন্টের জন্য স্কিল ডিরেক্টরিটি তৈরি হয়েছে কি না তা যাচাই করুন:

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

| এজেন্ট         | স্কিল ডিরেক্টরি                 |
| -------------- | ------------------------------- |
| Claude Code    | `.claude/skills/wp-playground/` |
| Gemini CLI     | `.agents/skills/wp-playground/` |
| GitHub Copilot | `.github/skills/wp-playground/` |
| Cursor         | `.cursor/skills/wp-playground/` |
| Antigravity    | `.agents/skills/wp-playground/` |
| Codex          | `.codex/skills/wp-playground/`  |

<!--
After a project install with `npx skills`, check `.claude/skills/wp-playground/` for Claude Code and `.agents/skills/wp-playground/` for the other agents. A global install puts skills in your home directory instead. Run `npx skills list`, or `npx skills ls -g` for a global install, to see what is installed.

Some agents also support listing skills directly:
-->

`npx skills` দিয়ে প্রজেক্টে ইনস্টল করার পর Claude Code-এর জন্য `.claude/skills/wp-playground/` এবং অন্যান্য এজেন্টের জন্য `.agents/skills/wp-playground/` পরীক্ষা করুন। গ্লোবাল ইনস্টল করলে স্কিলগুলো আপনার হোম ডিরেক্টরিতে রাখা হয়। কী কী ইনস্টল করা আছে তা দেখতে `npx skills list`, অথবা গ্লোবাল ইনস্টলের ক্ষেত্রে `npx skills ls -g` চালান।

কিছু এজেন্ট সরাসরি স্কিলের তালিকা দেখাও সমর্থন করে:

```bash
# Claude Code
claude /skills

# Gemini CLI
gemini /skills list
```

<!--
## Use the skill in the terminal
-->

## টার্মিনালে স্কিলটি ব্যবহার করুন {#use-the-skill-in-the-terminal}

<!--
With the skill installed, describe your WordPress environment to your coding agent. The agent builds the Blueprint, runs the CLI commands, and starts the server.

Open your coding agent in the terminal and type your request:
-->

স্কিলটি ইনস্টল করার পর আপনার কোডিং এজেন্টের কাছে আপনার কাঙ্ক্ষিত WordPress এনভায়রনমেন্ট বর্ণনা করুন। এজেন্ট ব্লুপ্রিন্ট তৈরি করে, CLI কমান্ডগুলো চালায় এবং সার্ভার শুরু করে।

টার্মিনালে আপনার কোডিং এজেন্ট খুলুন এবং আপনার অনুরোধ টাইপ করুন:

```
> Run a WordPress instance with my plugin mounted
```

<!--
The agent reads the skill reference, detects your project layout, and runs `server --auto-mount`. The instance starts at `http://localhost:9400`.
-->

এজেন্ট স্কিল রেফারেন্স পড়ে, আপনার প্রজেক্টের গঠন শনাক্ত করে এবং `server --auto-mount` চালায়। ইনস্ট্যান্সটি `http://localhost:9400`-এ চালু হয়।

<!--
### Generating content on the fly
-->

### তাৎক্ষণিক কনটেন্ট তৈরি করা {#generating-content-on-the-fly}

<!--
Need sample data for testing or a demo? Describe the content structure you want:
-->

টেস্টিং বা ডেমোর জন্য নমুনা ডেটা প্রয়োজন? আপনার কাঙ্ক্ষিত কনটেন্টের গঠন বর্ণনা করুন:

```
> Run a WordPress with 10 published posts
```

<!--
The agent creates a Blueprint with a `runPHP` step that generates the posts using `wp_insert_post()`.

More examples:
-->

এজেন্ট একটি `runPHP` স্টেপসহ ব্লুপ্রিন্ট তৈরি করে যা `wp_insert_post()` ব্যবহার করে পোস্টগুলো তৈরি করে।

আরও কিছু উদাহরণ:

```
> Run a WordPress with 3 users where each user has 3 posts
```

```
> Start a WordPress instance with 5 pages and a custom menu linking to all of them
```

```
> Create a WordPress site with 20 posts across 4 categories
```

<!--
Each prompt produces a complete Blueprint that runs locally, handling user creation, role assignment, post generation, and taxonomy setup through Blueprint steps.
-->

প্রতিটি প্রম্পট লোকালি চলার উপযোগী একটি পূর্ণাঙ্গ ব্লুপ্রিন্ট তৈরি করে, যা ব্লুপ্রিন্ট স্টেপের মাধ্যমে ব্যবহারকারী তৈরি, রোল নির্ধারণ, পোস্ট তৈরি এবং ট্যাক্সোনমি সেটআপ পরিচালনা করে।

<!--
### Version compatibility testing
-->

### ভার্সন সামঞ্জস্যতা পরীক্ষা {#version-compatibility-testing}

<!--
Does your plugin work on older PHP versions? Ask directly:
-->

আপনার প্লাগইন কি পুরোনো PHP ভার্সনে কাজ করে? সরাসরি জিজ্ঞাসা করুন:

```
> Test my plugin on WordPress 6.3 with PHP 7.4
```

```
> Run my theme on the latest WordPress nightly with PHP 8.5
```

<!--
The agent adds `--wp` and `--php` flags to match your request. Common combinations:
-->

এজেন্ট আপনার অনুরোধ অনুযায়ী `--wp` এবং `--php` ফ্ল্যাগ যোগ করে। প্রচলিত কিছু সমন্বয়:

<!--
| Scenario          | What to ask                                                 |
| ----------------- | ----------------------------------------------------------- |
| Latest stable     | "Run a WordPress instance" (defaults to latest WP, PHP 8.3) |
| Minimum supported | "Test my plugin on WordPress 6.3 with PHP 7.4"              |
| Upcoming release  | "Run the WordPress nightly build"                           |
| Legacy PHP        | "Start WordPress with PHP 7.4"                              |
-->

| পরিস্থিতি       | কী বলবেন                                                       |
| --------------- | -------------------------------------------------------------- |
| সর্বশেষ স্টেবল  | "Run a WordPress instance" (ডিফল্টভাবে সর্বশেষ WP এবং PHP 8.3) |
| ন্যূনতম সমর্থিত | "Test my plugin on WordPress 6.3 with PHP 7.4"                 |
| আসন্ন রিলিজ     | "Run the WordPress nightly build"                              |
| পুরোনো PHP      | "Start WordPress with PHP 7.4"                                 |

<!--
### Complex scenarios
-->

### জটিল পরিস্থিতি {#complex-scenarios}

<!--
Combine multiple requirements in a single prompt:
-->

একটি প্রম্পটেই একাধিক প্রয়োজনীয়তা একত্র করুন:

```
> Create a WordPress site with WooCommerce, 3 product categories,
  10 sample products, and 2 customer accounts — running on PHP 8.2
```

```
> Run a WordPress instance with my plugin mounted, debug mode enabled,
  and 5 test posts that include featured images
```

<!--
The agent breaks these into the right sequence of Blueprint steps and CLI flags. Each request produces a fully configured, running instance.
-->

এজেন্ট এগুলোকে সঠিক ক্রমের ব্লুপ্রিন্ট স্টেপ এবং CLI ফ্ল্যাগে ভাগ করে নেয়। প্রতিটি অনুরোধ একটি সম্পূর্ণ কনফিগার করা ও চলমান ইনস্ট্যান্স তৈরি করে।

<!--
## How the skill works
-->

## স্কিলটি কীভাবে কাজ করে {#how-the-skill-works}

<!--
The wp-playground skill is a set of Markdown files that your coding agent loads into its context when your request matches Playground-related patterns. The skill includes:

- **SKILL.md** — The routing procedure: it identifies the workflow you need and loads only the matching reference, plus guardrails, verification checks, and failure modes.
- **references/cli.md** — Local runs with `@wp-playground/cli`: server, mounts, Blueprint execution, snapshots, and version switching.
- **references/debugging.md** — Xdebug setup, path mapping, logs, and stuck CLI runs.
- **references/website.md** — Browser-only workflows on playground.wordpress.net, such as Blueprint URLs and share links.

The `references/webmcp.md`, `references/mcp.md`, and `references/sites-api.md` files cover the ways an agent can work with an open Playground site. Blueprint structure, steps, and authoring live in the separate `blueprint` skill, which the wp-playground skill uses for any Blueprint work.

Your coding agent reads the files it needs before generating commands, ensuring correct flags and warning you about common pitfalls.
-->

wp-playground স্কিল হলো কিছু Markdown ফাইলের সমষ্টি, যা আপনার অনুরোধ Playground-সম্পর্কিত প্যাটার্নের সাথে মিললে কোডিং এজেন্ট নিজের কনটেক্সটে লোড করে। এই স্কিলে রয়েছে:

-   **SKILL.md** — রাউটিং পদ্ধতি: এটি আপনার প্রয়োজনীয় ওয়ার্কফ্লো শনাক্ত করে এবং শুধু প্রাসঙ্গিক রেফারেন্সটি লোড করে, পাশাপাশি গার্ডরেইল, যাচাইকরণ ধাপ এবং ব্যর্থতার ধরনগুলোও এতে থাকে।
-   **references/cli.md** — `@wp-playground/cli` দিয়ে লোকালি চালানো: সার্ভার, মাউন্ট, ব্লুপ্রিন্ট চালানো, স্ন্যাপশট এবং ভার্সন পরিবর্তন।
-   **references/debugging.md** — Xdebug সেটআপ, পাথ ম্যাপিং, লগ এবং আটকে যাওয়া CLI রান।
-   **references/website.md** — playground.wordpress.net-এ শুধুমাত্র ব্রাউজার-ভিত্তিক ওয়ার্কফ্লো, যেমন ব্লুপ্রিন্ট URL এবং শেয়ার লিংক।

কোনো খোলা Playground সাইটের সাথে একটি এজেন্ট কী কী উপায়ে কাজ করতে পারে তা `references/webmcp.md`, `references/mcp.md` এবং `references/sites-api.md` ফাইলে আলোচনা করা হয়েছে। ব্লুপ্রিন্টের গঠন, স্টেপ এবং ব্লুপ্রিন্ট লেখার নিয়ম আলাদা `blueprint` স্কিলে থাকে, যা ব্লুপ্রিন্ট-সংক্রান্ত যেকোনো কাজের জন্য wp-playground স্কিল ব্যবহার করে।

কমান্ড তৈরি করার আগে আপনার কোডিং এজেন্ট প্রয়োজনীয় ফাইলগুলো পড়ে নেয়, যাতে সঠিক ফ্ল্যাগ নিশ্চিত হয় এবং সাধারণ ভুলগুলো সম্পর্কে আপনাকে আগেভাগেই সতর্ক করতে পারে।

<!--
## Next steps
-->

## পরবর্তী ধাপ {#next-steps}

<!--
- [WordPress Playground for Plugin Developers](/guides/for-plugin-developers) — Showcase and develop plugins with Playground
- [WordPress Playground for Theme Developers](/guides/for-theme-developers) — Build and demo themes using Playground
- [Playground documentation](/) — Full reference for APIs, architecture, and advanced configuration
-->

-   [প্লাগইন ডেভেলপারদের জন্য WordPress Playground](/guides/for-plugin-developers) — Playground ব্যবহার করে প্লাগইন প্রদর্শন এবং ডেভেলপ করুন
-   [থিম ডেভেলপারদের জন্য WordPress Playground](/guides/for-theme-developers) — Playground ব্যবহার করে থিম তৈরি এবং ডেমো দেখান
-   [Playground ডকুমেন্টেশন](/) — API, আর্কিটেকচার এবং উন্নত কনফিগারেশনের পূর্ণাঙ্গ রেফারেন্স

---
title: MCP-এর মাধ্যমে AI অ্যাসিস্ট্যান্টের সাথে WordPress Playground ব্যবহার করুন
slug: /guides/ai-assistants-mcp
description: WordPress Playground MCP সার্ভার কখন ব্যবহার করবেন, এটি Playground CLI থেকে কীভাবে আলাদা এবং AI অ্যাসিস্ট্যান্টের সাহায্যে কীভাবে ব্রাউজার-ভিত্তিক WordPress ডেমো চালাবেন তা শিখুন।
---

<!--
# Use WordPress Playground with AI assistants through MCP
-->

# MCP-এর মাধ্যমে AI অ্যাসিস্ট্যান্টের সাথে WordPress Playground ব্যবহার করুন {#use-wordpress-playground-with-ai-assistants-through-mcp}

<!--
The WordPress Playground MCP server lets an AI assistant connect to a real Playground site running in your browser. After the connection is open, you can ask the assistant to navigate WordPress, inspect pages, reproduce issues, and explain what it finds.

Use this guide to configure the MCP server and work with Playground through natural language. For background on the architecture, see [Connect AI coding agents to WordPress Playground with MCP](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/).

MCP is most useful when the site itself matters: a saved Playground, a persistent browser-backed site, a My WordPress-style site, or a demo where you want the assistant to act like a remote control for the browser. If you are working from a terminal-based coding agent and you mainly need local automation, the Playground CLI is usually simpler and less ambiguous.
-->

WordPress Playground MCP সার্ভার একটি AI অ্যাসিস্ট্যান্টকে আপনার ব্রাউজারে চলমান একটি বাস্তব Playground সাইটের সাথে যুক্ত হতে দেয়। সংযোগ তৈরি হওয়ার পর আপনি অ্যাসিস্ট্যান্টকে WordPress-এ নেভিগেট করতে, পেজ পরীক্ষা করতে, কোনো সমস্যা পুনরুত্পাদন (reproduce) করতে এবং কী পাওয়া গেছে তা ব্যাখ্যা করতে বলতে পারেন।

MCP সার্ভার কনফিগার করতে এবং স্বাভাবিক ভাষায় Playground-এর সাথে কাজ করতে এই গাইডটি ব্যবহার করুন। এর আর্কিটেকচার সম্পর্কে পটভূমি জানতে [Connect AI coding agents to WordPress Playground with MCP](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/) দেখুন।

যখন সাইটটি নিজেই গুরুত্বপূর্ণ হয়, তখন MCP সবচেয়ে বেশি কার্যকর: যেমন কোনো সংরক্ষিত Playground, একটি স্থায়ী ব্রাউজার-সমর্থিত সাইট, My WordPress ধরনের সাইট অথবা এমন একটি ডেমো যেখানে আপনি চান অ্যাসিস্ট্যান্ট ব্রাউজারের রিমোট কন্ট্রোলের মতো কাজ করুক। আপনি যদি টার্মিনাল-ভিত্তিক কোডিং এজেন্ট থেকে কাজ করেন এবং মূলত লোকাল অটোমেশনের প্রয়োজন হয়, তাহলে সাধারণত Playground CLI ব্যবহার করা বেশি সহজ এবং দ্ব্যর্থহীন।

<!--
## What MCP adds to Playground
-->

## MCP Playground-এ কী যোগ করে {#what-mcp-adds-to-playground}

<!--
MCP, or Model Context Protocol, gives your AI assistant control over the Playground site that is open in your browser. Instead of only describing a task, the assistant can act on the site:

- Get the exact Playground URL to open in your browser
- List your available Playground sites
- Open, rename, or save a Playground site
- Open another browser-managed Playground site in a new tab
- Navigate to WordPress admin and front-end URLs
- Follow redirects and report the final URL
- Make authenticated WordPress REST API requests
- Read and write files inside the Playground filesystem
- Run PHP inside the Playground site
- Request pages and inspect the response
- List the emails the site has sent

This is especially useful when the task depends on the browser state: logged-in admin screens, settings pages, REST API requests, and redirects.
-->

MCP বা Model Context Protocol আপনার ব্রাউজারে খোলা থাকা Playground সাইটের ওপর আপনার AI অ্যাসিস্ট্যান্টকে নিয়ন্ত্রণ প্রদান করে। শুধু কাজটি বর্ণনা করার বদলে অ্যাসিস্ট্যান্ট সরাসরি সাইটটিতে কাজ করতে পারে:

- আপনার ব্রাউজারে খোলার জন্য সঠিক Playground URL সংগ্রহ করা
- আপনার উপলব্ধ Playground সাইটগুলোর তালিকা দেখা
- কোনো Playground সাইট খোলা, রিনেম করা বা সংরক্ষণ করা
- একটি নতুন ট্যাবে ব্রাউজার-পরিচালিত অন্য একটি Playground সাইট খোলা
- WordPress অ্যাডমিন এবং ফ্রন্ট-এন্ড URL-এ নেভিগেট করা
- রিডাইরেক্ট অনুসরণ করা এবং চূড়ান্ত URL জানানো
- অথেনটিকেটেড WordPress REST API অনুরোধ পাঠানো
- Playground ফাইল সিস্টেমের ভেতরের ফাইল পড়া ও লেখা
- Playground সাইটের ভেতরে PHP চালানো
- পেজ রিকোয়েস্ট করা এবং রেসপন্স পরীক্ষা করা
- সাইট থেকে পাঠানো ইমেইলগুলোর তালিকা দেখা

কাজটি যখন ব্রাউজার স্টেটের ওপর নির্ভর করে—যেমন লগ-ইন করা অ্যাডমিন স্ক্রিন, সেটিংস পেজ, REST API অনুরোধ এবং রিডাইরেক্ট—তখন এটি বিশেষভাবে উপকারী।

<!--
## Good use cases for MCP
-->

## MCP ব্যবহারের উপযুক্ত ক্ষেত্র {#good-use-cases-for-mcp}

<!--
Use MCP when you want an assistant to work with a visible, browser-managed WordPress site:

- Guide you through a settings screen: "Show me how to configure this WooCommerce option."
- Create a browser-based demo: "Build a simple recipe page and show me the result."
- Build a block theme: "Create a block theme with a custom header and front-page template, activate it, and show me the result."
- Work with a persistent site: "Use my saved Playground site" or "Use my site on My WordPress."
- Reproduce a bug: "Follow these steps and summarize the error."
- Test a redirect or URL: "Open this page and tell me where the browser ends up."
- Inspect a running site: "Find the admin screen that matches this plugin feature."

MCP is less useful when the job is mostly local automation, such as running the same Blueprint repeatedly, mounting a plugin from your filesystem, or testing a version matrix. Use the Playground CLI for those workflows or [write tests using `runCLI`](/guides/e2e-testing-with-playwright#first-test-file).
-->

আপনি যখন চান একটি দৃশ্যমান, ব্রাউজার-পরিচালিত WordPress সাইটের সাথে কোনো অ্যাসিস্ট্যান্ট কাজ করুক, তখন MCP ব্যবহার করুন:

- কোনো সেটিংস স্ক্রিনের মাধ্যমে আপনাকে দিকনির্দেশনা দেওয়া: "এই WooCommerce অপশনটি কীভাবে কনফিগার করতে হয় তা আমাকে দেখাও।"
- ব্রাউজার-ভিত্তিক ডেমো তৈরি করা: "একটি সাধারণ রেসিপি পেজ তৈরি করো এবং ফলাফল আমাকে দেখাও।"
- একটি ব্লক থিম তৈরি করা: "কাস্টম হেডার এবং ফ্রন্ট-পেজ টেমপ্লেটসহ একটি ব্লক থিম তৈরি করো, সেটি অ্যাক্টিভেট করো এবং ফলাফল আমাকে দেখাও।"
- স্থায়ী সাইটের সাথে কাজ করা: "আমার সংরক্ষিত Playground সাইটটি ব্যবহার করো" অথবা "My WordPress-এ থাকা আমার সাইটটি ব্যবহার করো।"
- একটি বাগ পুনরুত্পাদন করা: "এই ধাপগুলো অনুসরণ করো এবং ত্রুটিটির সারসংক্ষেপ দাও।"
- রিডাইরেক্ট বা URL পরীক্ষা করা: "এই পেজটি খোলো এবং ব্রাউজার শেষ পর্যন্ত কোথায় যায় তা আমাকে জানাও।"
- চলমান সাইট পরীক্ষা করা: "এই প্লাগইন ফিচারের সাথে মিল থাকা অ্যাডমিন স্ক্রিনটি খুঁজে বের করো।"

কাজটি যখন মূলত লোকাল অটোমেশন হয়—যেমন একই ব্লুপ্রিন্ট বারবার চালানো, আপনার ফাইল সিস্টেম থেকে কোনো প্লাগইন মাউন্ট করা বা ভার্সন ম্যাট্রিক্স পরীক্ষা করা—তখন MCP তুলনামূলক কম কার্যকর। সেই ওয়ার্কফ্লোগুলোর জন্য Playground CLI ব্যবহার করুন অথবা [`runCLI` ব্যবহার করে টেস্ট লিখুন](/guides/e2e-testing-with-playwright#first-test-file)।

<!--
## Before you start
-->

## শুরু করার আগে {#before-you-start}

<!--
You need:

- Node.js and npm installed on the same computer as your browser, with `npx` available to your AI assistant
- An AI assistant or coding agent that supports local stdio MCP servers, configured using the [setup instructions below](#set-up-the-mcp-server)

You do not need to open Playground or create a site beforehand. During connection, your assistant provides the Playground URL to open in your browser. The default URL starts a temporary site you can use for testing.
-->

আপনার প্রয়োজন হবে:

- আপনার ব্রাউজার যে কম্পিউটারে রয়েছে সেই একই কম্পিউটারে Node.js এবং npm ইনস্টল থাকতে হবে, এবং আপনার AI অ্যাসিস্ট্যান্টের জন্য `npx` ব্যবহারযোগ্য থাকতে হবে
- এমন একটি AI অ্যাসিস্ট্যান্ট বা কোডিং এজেন্ট যা লোকাল stdio MCP সার্ভার সমর্থন করে এবং [নিচের সেটআপ নির্দেশাবলি](#set-up-the-mcp-server) অনুযায়ী কনফিগার করা হয়েছে

আপনাকে আগে থেকেই Playground খুলতে বা কোনো সাইট তৈরি করতে হবে না। সংযোগের সময় আপনার অ্যাসিস্ট্যান্ট ব্রাউজারে খোলার জন্য Playground URL প্রদান করবে। ডিফল্ট URL একটি অস্থায়ী সাইট চালু করে যা আপনি পরীক্ষার জন্য ব্যবহার করতে পারেন।

<!--
<div class="callout callout-tip">

**Save important demos first**

If you are preparing a demo, ask your assistant to save the current Playground site to browser storage before making many changes. Saved Playgrounds can be reopened from **Your Playgrounds** in the Dock.

</div>
-->

<div class="callout callout-tip">

**গুরুত্বপূর্ণ ডেমো আগে সংরক্ষণ করুন**

আপনি যদি কোনো ডেমো তৈরি করেন, তাহলে অনেকগুলো পরিবর্তন করার আগে বর্তমান Playground সাইটটি ব্রাউজার স্টোরেজে সংরক্ষণ করতে আপনার অ্যাসিস্ট্যান্টকে বলুন। সংরক্ষিত Playground-গুলো Dock-এর **Your Playgrounds** থেকে পুনরায় খোলা যায়।

</div>

<!--
<div class="callout callout-warning">

**Confirm which site the assistant is using**

You can have multiple Playground sites and multiple connected browser tabs. You can also connect more than one server or browser automation tool to the same assistant. That flexibility is useful, but it can get confusing. Before making changes, ask the assistant to list the connected sites and confirm the active site name.

</div>
-->

<div class="callout callout-warning">

**অ্যাসিস্ট্যান্ট কোন সাইটটি ব্যবহার করছে তা নিশ্চিত করুন**

আপনার একাধিক Playground সাইট এবং একাধিক সংযুক্ত ব্রাউজার ট্যাব থাকতে পারে। আপনি একই অ্যাসিস্ট্যান্টের সাথে একাধিক সার্ভার বা ব্রাউজার অটোমেশন টুলও যুক্ত করতে পারেন। এই নমনীয়তা বেশ উপকারী, তবে এতে বিভ্রান্তিও তৈরি হতে পারে। পরিবর্তন করার আগে সংযুক্ত সাইটগুলোর তালিকা দেখাতে এবং সক্রিয় সাইটের নাম নিশ্চিত করতে অ্যাসিস্ট্যান্টকে বলুন।

</div>

<!--
## Set up the MCP server
-->

## MCP সার্ভার সেট আপ করুন {#set-up-the-mcp-server}

<!--
Choose the configuration for your AI assistant. The assistant starts `@wp-playground/mcp` as a local process and communicates with it over stdio.

By default, the MCP server works with the Playground website at `playground.wordpress.net` and does not connect to My WordPress. To use a My WordPress site, add `--url=https://my.wordpress.net/` after `@wp-playground/mcp`, in the command or in the `args` list.
-->

আপনার AI অ্যাসিস্ট্যান্টের জন্য উপযুক্ত কনফিগারেশন বেছে নিন। অ্যাসিস্ট্যান্ট `@wp-playground/mcp`-কে একটি লোকাল প্রসেস হিসেবে চালু করে এবং stdio-এর মাধ্যমে সেটির সাথে যোগাযোগ করে।

ডিফল্টভাবে, MCP সার্ভারটি `playground.wordpress.net`-এ থাকা Playground ওয়েবসাইটের সাথে কাজ করে এবং My WordPress-এর সাথে যুক্ত হয় না। কোনো My WordPress সাইট ব্যবহার করতে, কমান্ডে অথবা `args` তালিকায় `@wp-playground/mcp`-এর পরে `--url=https://my.wordpress.net/` যোগ করুন।

<!--
### Claude Code
-->

### Claude Code {#claude-code}

<!--
Run this command in your terminal:
-->

আপনার টার্মিনালে এই কমান্ডটি চালান:

```bash
claude mcp add --transport stdio --scope user wordpress-playground -- npx -y @wp-playground/mcp
```

<!--
Use `--scope user` to make the server available across your projects, or `--scope local` for the current project only.
-->

আপনার সব প্রজেক্টে সার্ভারটি উপলব্ধ রাখতে `--scope user` ব্যবহার করুন, অথবা শুধু বর্তমান প্রজেক্টের জন্য `--scope local` ব্যবহার করুন।

<!--
### Codex
-->

### Codex {#codex}

<!--
Run this command in your terminal:
-->

আপনার টার্মিনালে এই কমান্ডটি চালান:

```bash
codex mcp add wordpress-playground -- npx -y @wp-playground/mcp
```

<!--
### JSON configuration
-->

### JSON কনফিগারেশন {#json-configuration}

<!--
For Claude Code, add the following to `.mcp.json` in your project. For Claude Desktop, add it to `claude_desktop_config.json`. If the file already has an `mcpServers` object, add the `wordpress-playground` entry to it.
-->

Claude Code-এর জন্য, আপনার প্রজেক্টের `.mcp.json` ফাইলে নিচের অংশটি যোগ করুন। Claude Desktop-এর জন্য, এটি `claude_desktop_config.json`-এ যোগ করুন। ফাইলটিতে আগে থেকেই কোনো `mcpServers` অবজেক্ট থাকলে, সেটির মধ্যে `wordpress-playground` এন্ট্রিটি যোগ করুন।

```json
{
	"mcpServers": {
		"wordpress-playground": {
			"command": "npx",
			"args": ["-y", "@wp-playground/mcp"]
		}
	}
}
```

<!--
After saving the configuration, restart your assistant if needed to load the server, then follow the connection steps below. You do not need to start the MCP server separately.
-->

কনফিগারেশন সংরক্ষণ করার পর, সার্ভারটি লোড করতে প্রয়োজন হলে আপনার অ্যাসিস্ট্যান্ট রিস্টার্ট করুন এবং তারপর নিচের সংযোগের ধাপগুলো অনুসরণ করুন। আপনাকে আলাদাভাবে MCP সার্ভার চালু করতে হবে না।

<!--
## Connect an AI assistant to the Playground MCP
-->

## Playground MCP-এর সাথে একটি AI অ্যাসিস্ট্যান্ট যুক্ত করুন {#connect-an-ai-assistant-to-the-playground-mcp}

<!--
1. Open your AI assistant.
2. Ask it to connect to WordPress Playground:

    ```text
    Open WordPress Playground and connect it to the MCP server.
    ```

3. The assistant should provide or open a Playground URL that includes an `mcp-port` parameter.
4. Open that URL in your browser if the assistant does not open it automatically.
5. Ask the assistant to list the available Playground sites:

    ```text
    List my available Playground sites and tell me which one is active.
    ```

6. Choose the Playground site you want to use:

    ```text
    Use my saved WooCommerce demo site and open the WordPress admin dashboard.
    ```
-->

1. আপনার AI অ্যাসিস্ট্যান্ট খুলুন।
2. এটিকে WordPress Playground-এর সাথে যুক্ত হতে বলুন:

    ```text
    Open WordPress Playground and connect it to the MCP server.
    ```

3. অ্যাসিস্ট্যান্ট এমন একটি Playground URL দেবে বা খুলবে যেখানে একটি `mcp-port` প্যারামিটার থাকবে।
4. অ্যাসিস্ট্যান্ট স্বয়ংক্রিয়ভাবে না খুললে আপনার ব্রাউজারে সেই URL-টি খুলুন।
5. উপলব্ধ Playground সাইটগুলোর তালিকা দিতে অ্যাসিস্ট্যান্টকে বলুন:

    ```text
    List my available Playground sites and tell me which one is active.
    ```

6. আপনি যে Playground সাইটটি ব্যবহার করতে চান তা নির্বাচন করুন:

    ```text
    Use my saved WooCommerce demo site and open the WordPress admin dashboard.
    ```

<!--
If the assistant says no browser tab is connected, open the MCP Playground URL it provides and try again.
-->

যদি অ্যাসিস্ট্যান্ট জানায় যে কোনো ব্রাউজার ট্যাব সংযুক্ত নেই, তাহলে অ্যাসিস্ট্যান্টের দেওয়া MCP Playground URL-টি খুলুন এবং পুনরায় চেষ্টা করুন।

<!--
## MCP vs CLI
-->

## MCP বনাম CLI {#mcp-vs-cli}

<!--
WordPress Playground has two complementary products: the Playground website and the Playground CLI. The website is the browser experience at [playground.wordpress.net](https://playground.wordpress.net/). The CLI is the local environment for development, scripting, and CI workflows.

The choice depends on what you want the AI assistant to control.

With MCP, the assistant can make authenticated WordPress REST API requests to the connected site without manually configuring authentication. It can also use the `playground_navigate` tool to change the page displayed in the browser and report the final URL after redirects.

From the CLI, comparable HTTP requests usually require a tool such as `curl` and are unauthenticated unless you configure authentication yourself. The CLI also does not control the page displayed in a user's browser.
-->

WordPress Playground-এর দুটি পরিপূরক পণ্য রয়েছে: Playground ওয়েবসাইট এবং Playground CLI। ওয়েবসাইটটি হলো [playground.wordpress.net](https://playground.wordpress.net/)-এ ব্রাউজার-ভিত্তিক অভিজ্ঞতা। আর CLI হলো ডেভেলপমেন্ট, স্ক্রিপ্টিং এবং CI ওয়ার্কফ্লোর জন্য লোকাল এনভায়রনমেন্ট।

কোনটি বেছে নেবেন তা নির্ভর করে আপনি AI অ্যাসিস্ট্যান্টকে কী নিয়ন্ত্রণ করতে দিতে চান তার ওপর।

MCP ব্যবহার করে, অ্যাসিস্ট্যান্ট ম্যানুয়ালি অথেনটিকেশন কনফিগার করা ছাড়াই সংযুক্ত সাইটে অথেনটিকেটেড WordPress REST API অনুরোধ পাঠাতে পারে। ব্রাউজারে প্রদর্শিত পেজ পরিবর্তন করতে এবং রিডাইরেক্টের পর চূড়ান্ত URL জানাতে এটি `playground_navigate` টুলও ব্যবহার করতে পারে।

CLI থেকে অনুরূপ HTTP অনুরোধ পাঠাতে সাধারণত `curl`-এর মতো টুল প্রয়োজন হয় এবং আপনি নিজে অথেনটিকেশন কনফিগার না করলে সেগুলো আনঅথেনটিকেটেড থাকে। CLI ব্যবহারকারীর ব্রাউজারে প্রদর্শিত পেজও নিয়ন্ত্রণ করে না।

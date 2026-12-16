---
title: MCP द्वारे AI असिस्टंट्ससह WordPress Playground वापरा
slug: /guides/ai-assistants-mcp
description: "WordPress Playground MCP सर्व्हर कधी वापरावा, तो Playground CLI पेक्षा कसा वेगळा आहे आणि AI असिस्टंटसह ब्राउझर-आधारित WordPress डेमो कसे चालवावेत ते शिका."
---

<!-- # Use WordPress Playground with AI assistants through MCP -->

# MCP द्वारे AI असिस्टंट्ससह WordPress Playground वापरा {#use-wordpress-playground-with-ai-assistants-through-mcp}

<!-- The WordPress Playground MCP server lets an AI assistant connect to a real Playground site running in your browser. After the connection is open, you can ask the assistant to navigate WordPress, inspect pages, reproduce issues, and explain what it finds. -->

WordPress Playground MCP सर्व्हर AI असिस्टंटला तुमच्या ब्राउझरमध्ये चालू असलेल्या खऱ्या Playground साइटशी कनेक्ट होऊ देतो. कनेक्शन सुरू झाल्यानंतर, तुम्ही असिस्टंटला WordPress मध्ये नेव्हिगेट करणे, पेजेस तपासणे, समस्या पुन्हा निर्माण करणे आणि त्याला जे आढळते ते समजावून सांगणे असे सांगू शकता.

<!-- Use this guide to configure the MCP server and work with Playground through natural language. For background on the architecture, see [Connect AI coding agents to WordPress Playground with MCP](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/). -->

MCP सर्व्हर कॉन्फिगर करण्यासाठी आणि नैसर्गिक भाषेद्वारे Playground सह काम करण्यासाठी हे मार्गदर्शक वापरा. आर्किटेक्चरच्या पार्श्वभूमीसाठी, [MCP द्वारे AI कोडिंग एजंट्सना WordPress Playground शी कनेक्ट करा](https://make.wordpress.org/playground/2026/03/17/connect-ai-coding-agents-to-wordpress-playground-with-mcp/) पहा.

<!-- MCP is most useful when the site itself matters: a saved Playground, a persistent browser-backed site, a My WordPress-style site, or a demo where you want the assistant to act like a remote control for the browser. If you are working from a terminal-based coding agent and you mainly need local automation, the Playground CLI is usually simpler and less ambiguous. -->

जेव्हा साइट स्वतःच महत्त्वाची असते तेव्हा MCP सर्वाधिक उपयुक्त ठरतो: सेव्ह केलेले Playground, कायमस्वरूपी ब्राउझर-आधारित साइट, My WordPress-शैलीची साइट, किंवा असा डेमो जिथे असिस्टंटने ब्राउझरसाठी रिमोट कंट्रोलप्रमाणे काम करावे अशी तुमची इच्छा आहे. जर तुम्ही टर्मिनल-आधारित कोडिंग एजंटमधून काम करत असाल आणि तुम्हाला मुख्यतः स्थानिक ऑटोमेशन हवे असेल, तर Playground CLI सहसा अधिक सोपे आणि कमी संदिग्ध असते.

<!-- ## What MCP adds to Playground -->

## MCP Playground मध्ये काय जोडतो {#what-mcp-adds-to-playground}

<!-- MCP, or Model Context Protocol, gives your AI assistant control over the Playground site that is open in your browser. Instead of only describing a task, the assistant can act on the site: -->

MCP, म्हणजे Model Context Protocol, तुमच्या AI असिस्टंटला तुमच्या ब्राउझरमध्ये उघडलेल्या Playground साइटवर नियंत्रण देतो. फक्त कामाचे वर्णन करण्याऐवजी, असिस्टंट साइटवर प्रत्यक्ष कृती करू शकतो:

<!--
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
-->

- तुमच्या ब्राउझरमध्ये उघडायचा अचूक Playground URL मिळवणे
- तुमच्या उपलब्ध Playground साइट्सची यादी करणे
- Playground साइट उघडणे, तिचे नाव बदलणे किंवा सेव्ह करणे
- ब्राउझर-व्यवस्थापित दुसरी Playground साइट नवीन टॅबमध्ये उघडणे
- WordPress अॅडमिन आणि फ्रंट-एंड URL वर नेव्हिगेट करणे
- रीडायरेक्ट्स फॉलो करणे आणि अंतिम URL सांगणे
- प्रमाणीकृत (authenticated) WordPress REST API रिक्वेस्ट्स करणे
- Playground फाइलसिस्टममधील फाइल्स वाचणे आणि लिहिणे
- Playground साइटमध्ये PHP चालवणे
- पेजेस रिक्वेस्ट करणे आणि प्रतिसाद तपासणे
- साइटने पाठवलेल्या ईमेल्सची यादी करणे

<!-- This is especially useful when the task depends on the browser state: logged-in admin screens, settings pages, REST API requests, and redirects. -->

जेव्हा काम ब्राउझरच्या स्थितीवर अवलंबून असते तेव्हा हे विशेषतः उपयुक्त असते: लॉग-इन केलेल्या अॅडमिन स्क्रीन्स, सेटिंग्ज पेजेस, REST API रिक्वेस्ट्स आणि रीडायरेक्ट्स.

<!-- ## Good use cases for MCP -->

## MCP साठी चांगले वापर प्रसंग {#good-use-cases-for-mcp}

<!-- Use MCP when you want an assistant to work with a visible, browser-managed WordPress site: -->

जेव्हा तुम्हाला असिस्टंटने दृश्यमान, ब्राउझर-व्यवस्थापित WordPress साइटसह काम करावे असे वाटते तेव्हा MCP वापरा:

<!--
- Guide you through a settings screen: "Show me how to configure this WooCommerce option."
- Create a browser-based demo: "Build a simple recipe page and show me the result."
- Build a block theme: "Create a block theme with a custom header and front-page template, activate it, and show me the result."
- Work with a persistent site: "Use my saved Playground site" or "Use my site on My WordPress."
- Reproduce a bug: "Follow these steps and summarize the error."
- Test a redirect or URL: "Open this page and tell me where the browser ends up."
- Inspect a running site: "Find the admin screen that matches this plugin feature."
-->

- सेटिंग्ज स्क्रीनमधून मार्गदर्शन करणे: "Show me how to configure this WooCommerce option."
- ब्राउझर-आधारित डेमो तयार करणे: "Build a simple recipe page and show me the result."
- ब्लॉक थीम तयार करणे: "Create a block theme with a custom header and front-page template, activate it, and show me the result."
- कायमस्वरूपी साइटसह काम करणे: "Use my saved Playground site" किंवा "Use my site on My WordPress."
- बग पुन्हा निर्माण करणे: "Follow these steps and summarize the error."
- रीडायरेक्ट किंवा URL तपासणे: "Open this page and tell me where the browser ends up."
- चालू असलेली साइट तपासणे: "Find the admin screen that matches this plugin feature."

<!-- MCP is less useful when the job is mostly local automation, such as running the same Blueprint repeatedly, mounting a plugin from your filesystem, or testing a version matrix. Use the Playground CLI for those workflows or [write tests using `runCLI`](/guides/e2e-testing-with-playwright#first-test-file). -->

जेव्हा काम मुख्यतः स्थानिक ऑटोमेशनचे असते, जसे की तोच Blueprint वारंवार चालवणे, तुमच्या फाइलसिस्टममधून प्लगइन माउंट करणे किंवा आवृत्त्यांच्या मॅट्रिक्सची चाचणी करणे, तेव्हा MCP कमी उपयुक्त असतो. अशा वर्कफ्लोसाठी Playground CLI वापरा किंवा [`runCLI` वापरून टेस्ट लिहा](/guides/e2e-testing-with-playwright#first-test-file).

<!-- ## Before you start -->

## सुरू करण्यापूर्वी {#before-you-start}

<!-- You need: -->

तुम्हाला हे लागेल:

<!--
- Node.js and npm installed on the same computer as your browser, with `npx` available to your AI assistant
- An AI assistant or coding agent that supports local stdio MCP servers, configured using the [setup instructions below](#set-up-the-mcp-server)
-->

- तुमच्या ब्राउझरच्या त्याच कॉम्प्युटरवर इन्स्टॉल केलेले Node.js आणि npm, ज्यात `npx` तुमच्या AI असिस्टंटला उपलब्ध आहे
- स्थानिक stdio MCP सर्व्हर्सना सपोर्ट करणारा AI असिस्टंट किंवा कोडिंग एजंट, जो [खालील सेटअप सूचना](#set-up-the-mcp-server) वापरून कॉन्फिगर केलेला आहे

<!-- You do not need to open Playground or create a site beforehand. During connection, your assistant provides the Playground URL to open in your browser. The default URL starts a temporary site you can use for testing. -->

तुम्हाला आधी Playground उघडण्याची किंवा साइट तयार करण्याची गरज नाही. कनेक्शनदरम्यान, तुमचा असिस्टंट तुमच्या ब्राउझरमध्ये उघडण्यासाठी Playground URL देतो. डिफॉल्ट URL एक तात्पुरती साइट सुरू करतो जी तुम्ही चाचणीसाठी वापरू शकता.

<div class="callout callout-tip">

<!--
**Save important demos first**

If you are preparing a demo, ask your assistant to save the current Playground site to browser storage before making many changes. Saved Playgrounds can be reopened from **Your Playgrounds** in the Dock.
-->

**महत्त्वाचे डेमो आधी सेव्ह करा**

तुम्ही डेमो तयार करत असाल, तर अनेक बदल करण्यापूर्वी तुमच्या असिस्टंटला सध्याची Playground साइट ब्राउझर स्टोरेजमध्ये सेव्ह करण्यास सांगा. सेव्ह केलेले Playgrounds डॉकमधील **Your Playgrounds** मधून पुन्हा उघडता येतात.

</div>

<div class="callout callout-warning">

<!--
**Confirm which site the assistant is using**

You can have multiple Playground sites and multiple connected browser tabs. You can also connect more than one server or browser automation tool to the same assistant. That flexibility is useful, but it can get confusing. Before making changes, ask the assistant to list the connected sites and confirm the active site name.
-->

**असिस्टंट कोणती साइट वापरत आहे याची खात्री करा**

तुमच्याकडे अनेक Playground साइट्स आणि अनेक कनेक्टेड ब्राउझर टॅब्स असू शकतात. तुम्ही एकाच असिस्टंटला एकापेक्षा जास्त सर्व्हर किंवा ब्राउझर ऑटोमेशन टूल्स देखील कनेक्ट करू शकता. ही लवचिकता उपयुक्त आहे, पण त्यामुळे गोंधळ होऊ शकतो. बदल करण्यापूर्वी, असिस्टंटला कनेक्टेड साइट्सची यादी करण्यास आणि सक्रिय साइटच्या नावाची खात्री करण्यास सांगा.

</div>

<!-- ## Set up the MCP server -->

## MCP सर्व्हर सेट अप करा {#set-up-the-mcp-server}

<!-- Choose the configuration for your AI assistant. The assistant starts `@wp-playground/mcp` as a local process and communicates with it over stdio. -->

तुमच्या AI असिस्टंटसाठी कॉन्फिगरेशन निवडा. असिस्टंट `@wp-playground/mcp` ला स्थानिक प्रोसेस म्हणून सुरू करतो आणि stdio द्वारे त्याच्याशी संवाद साधतो.

<!-- By default, the MCP server works with the Playground website at `playground.wordpress.net` and does not connect to My WordPress. To use a My WordPress site, add `--url=https://my.wordpress.net/` after `@wp-playground/mcp`, in the command or in the `args` list. -->

डिफॉल्टनुसार, MCP सर्व्हर `playground.wordpress.net` वरील Playground वेबसाइटसह काम करतो आणि My WordPress शी कनेक्ट होत नाही. My WordPress साइट वापरण्यासाठी, कमांडमध्ये किंवा `args` यादीत `@wp-playground/mcp` नंतर `--url=https://my.wordpress.net/` जोडा.

<!-- ### Claude Code -->

### Claude Code {#claude-code}

<!-- Run this command in your terminal: -->

तुमच्या टर्मिनलमध्ये ही कमांड चालवा:

```bash
claude mcp add --transport stdio --scope user wordpress-playground -- npx -y @wp-playground/mcp
```

<!-- Use `--scope user` to make the server available across your projects, or `--scope local` for the current project only. -->

सर्व्हर तुमच्या सर्व प्रोजेक्ट्समध्ये उपलब्ध करण्यासाठी `--scope user` वापरा, किंवा फक्त सध्याच्या प्रोजेक्टसाठी `--scope local` वापरा.

<!-- ### Codex -->

### Codex {#codex}

<!-- Run this command in your terminal: -->

तुमच्या टर्मिनलमध्ये ही कमांड चालवा:

```bash
codex mcp add wordpress-playground -- npx -y @wp-playground/mcp
```

<!-- ### JSON configuration -->

### JSON कॉन्फिगरेशन {#json-configuration}

<!-- For Claude Code, add the following to `.mcp.json` in your project. For Claude Desktop, add it to `claude_desktop_config.json`. If the file already has an `mcpServers` object, add the `wordpress-playground` entry to it. -->

Claude Code साठी, तुमच्या प्रोजेक्टमधील `.mcp.json` मध्ये खालील जोडा. Claude Desktop साठी, ते `claude_desktop_config.json` मध्ये जोडा. फाइलमध्ये आधीपासून `mcpServers` ऑब्जेक्ट असेल, तर त्यात `wordpress-playground` एंट्री जोडा.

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

<!-- After saving the configuration, restart your assistant if needed to load the server, then follow the connection steps below. You do not need to start the MCP server separately. -->

कॉन्फिगरेशन सेव्ह केल्यानंतर, सर्व्हर लोड करण्यासाठी गरज असल्यास तुमचा असिस्टंट रीस्टार्ट करा, मग खालील कनेक्शन स्टेप्स फॉलो करा. तुम्हाला MCP सर्व्हर वेगळा सुरू करण्याची गरज नाही.

<!-- ## Connect an AI assistant to the Playground MCP -->

## AI असिस्टंटला Playground MCP शी कनेक्ट करा {#connect-an-ai-assistant-to-the-playground-mcp}

<!--
1. Open your AI assistant.
2. Ask it to connect to WordPress Playground:
3. The assistant should provide or open a Playground URL that includes an `mcp-port` parameter.
4. Open that URL in your browser if the assistant does not open it automatically.
5. Ask the assistant to list the available Playground sites:
6. Choose the Playground site you want to use:
-->

1. तुमचा AI असिस्टंट उघडा.
2. त्याला WordPress Playground शी कनेक्ट होण्यास सांगा:

    ```text
    Open WordPress Playground and connect it to the MCP server.
    ```

3. असिस्टंटने `mcp-port` पॅरामीटर असलेला Playground URL द्यावा किंवा उघडावा.
4. असिस्टंटने तो आपोआप उघडला नाही, तर तो URL तुमच्या ब्राउझरमध्ये उघडा.
5. असिस्टंटला उपलब्ध Playground साइट्सची यादी करण्यास सांगा:

    ```text
    List my available Playground sites and tell me which one is active.
    ```

6. तुम्हाला वापरायची असलेली Playground साइट निवडा:

    ```text
    Use my saved WooCommerce demo site and open the WordPress admin dashboard.
    ```

<!-- If the assistant says no browser tab is connected, open the MCP Playground URL it provides and try again. -->

असिस्टंट म्हणाला की कोणताही ब्राउझर टॅब कनेक्ट नाही, तर त्याने दिलेला MCP Playground URL उघडा आणि पुन्हा प्रयत्न करा.

<!-- ## MCP vs CLI -->

## MCP विरुद्ध CLI {#mcp-vs-cli}

<!-- WordPress Playground has two complementary products: the Playground website and the Playground CLI. The website is the browser experience at [playground.wordpress.net](https://playground.wordpress.net/). The CLI is the local environment for development, scripting, and CI workflows. -->

WordPress Playground ची दोन पूरक उत्पादने आहेत: Playground वेबसाइट आणि Playground CLI. वेबसाइट म्हणजे [playground.wordpress.net](https://playground.wordpress.net/) वरील ब्राउझर अनुभव. CLI हे डेव्हलपमेंट, स्क्रिप्टिंग आणि CI वर्कफ्लोसाठीचे स्थानिक वातावरण आहे.

<!-- The choice depends on what you want the AI assistant to control. -->

निवड तुम्हाला AI असिस्टंटने कशावर नियंत्रण ठेवावे यावर अवलंबून असते.

<!-- With MCP, the assistant can make authenticated WordPress REST API requests to the connected site without manually configuring authentication. It can also use the `playground_navigate` tool to change the page displayed in the browser and report the final URL after redirects. -->

MCP सह, असिस्टंट प्रमाणीकरण मॅन्युअली कॉन्फिगर न करता कनेक्ट केलेल्या साइटवर प्रमाणीकृत WordPress REST API रिक्वेस्ट्स करू शकतो. तो ब्राउझरमध्ये दिसणारे पेज बदलण्यासाठी `playground_navigate` टूल देखील वापरू शकतो आणि रीडायरेक्ट्सनंतर अंतिम URL सांगू शकतो.

<!-- From the CLI, comparable HTTP requests usually require a tool such as `curl` and are unauthenticated unless you configure authentication yourself. The CLI also does not control the page displayed in a user's browser. -->

CLI वरून, तुलनात्मक HTTP रिक्वेस्ट्ससाठी सहसा `curl` सारखे टूल लागते आणि तुम्ही स्वतः प्रमाणीकरण कॉन्फिगर केल्याशिवाय त्या अप्रमाणीकृत असतात. CLI युजरच्या ब्राउझरमध्ये दिसणाऱ्या पेजवर नियंत्रणही ठेवत नाही.

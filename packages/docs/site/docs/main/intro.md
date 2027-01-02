---
title: Introduction
slug: /
id: introduction
description: Welcome to the WordPress Playground docs! This page introduces the documentation structure and helps you find your way around.
---

# WordPress Playground Docs

<div class="callout callout-info">

**Looking for the official Playground website?**

WordPress Playground website moved to [wordpress.org/playground/](https://wordpress.org/playground/). The site you're at now hosts the documentation.

</div>

👋 Hi! Welcome to WordPress Playground documentation.

Playground is an online tool to experiment and learn about WordPress. This site (Documentation) is where you will find all the information you need to start using Playground.

<p class="docs-hubs">The WordPress Playground documentation is distributed across four separate hubs (subsites):</p>

- 👉 [**Documentation**](/) (you're here) – Introduction to WP Playground, starter guides and your entry point to WP Playground Docs.
- [**Blueprints**](/blueprints) – Blueprints are JSON files for setting up your WordPress Playground instance. Learn about their possibilities from the Blueprints docs hub.
- [**Developers**](/developers) – WordPress Playground was created as a programmable tool. Discover all the things you can do with it from your code in the Developers docs hub.
- [**API Reference**](/api) – All the APIs exposed by WordPress Playground

## Navigating this documentation hub

This docs hub is focused on starting with WordPress Playground and is divided into the following major sections.

- **[Quick Start Guide](/quick-start-guide)**: For those just starting out with WordPress Playground, this is where you can get up and running with WordPress Playground quickly to [start a new WordPress site](/quick-start-guide#start-a-new-wordpress-site) and [try a block/theme/plugin](/quick-start-guide#try-a-block-a-theme-or-a-plugin) or [test a specific WordPress/PHP version](/quick-start-guide#use-a-specific-wordpress-or-php-version).

- **[Playground web instance](/web-instance)**: Learn more about the Playground instance you get at https://playground.wordpress.net/

- **[About Playground](/about)**: To learn about WordPress Playground, how safe it is, what you can do with and some of its current limitations, visit this section.

    Discover how you can leverage WordPress Playground to [Build](./about/build), [Test](./about/test), and [Launch](./about/launch) your products.

- **[Guides](/guides)**: Explore our comprehensive guides to master new skills, find step-by-step instructions, and unlock valuable insights. Dive in to learn and grow!

- **[Contributing](/contributing)**: WordPress Playground is an open-source project that welcomes all contributors—from code to design, documentation to triage. Learn here how to contribute.

- **[Links and resources](/links-and-resources)**: A nice compilation of useful links and resources related to WordPress Playground.

## First steps

Whether you're a developer, a non-technical user, or a contributor, these docs will guide you as you start your learning journey:

- [Start using WordPress Playground](/quick-start-guide) in 5 minutes (and check out the [demo site](https://playground.wordpress.net/))
- [Get started for developing](https://developer.wordpress.org/playground/developers/build-an-app/) with WordPress Playground
- Use Playground as a zero-setup [local development environment](/developers/local-development/)
- Read about the [limitations](/developers/limitations)
- [WordCamp Contributor Day](/contributing/contributor-day)

<div class="callout callout-tip">

Read [**Introduction to Playground: running WordPress in the browser**](https://developer.wordpress.org/news/2024/04/05/introduction-to-playground-running-wordpress-in-the-browser/) blog post in the [WordPress Developer Blog](https://developer.wordpress.org/news) for a great introduction to WordPress Playground

</div>

## Take a deep dive

If you're a developer or tech user, you may want to check directly the APIs available:

- Read about [Playground APIs](/developers/apis/) and basic concepts
- Review [links and resources](/links-and-resources)
- Choose the right API for your app:
    - [Query API](/developers/apis/query-api) enables basic operations using only query parameters
    - [Blueprints API](/blueprints) gives you a great degree of control with a simple JSON file
    - [JavaScript API](/developers/apis/javascript-api) gives you full control via a JavaScript client from an npm package
- Dive into the [architecture](/developers/architecture) and learn how it all works

## Get Involved

WordPress Playground is an open-source project and welcomes all contributors from code to design, and from documentation to triage. Don't worry, _you don't need to know WebAssembly_ to contribute!

- See the [Contributors Handbook](/contributing) for all the details on how you can contribute.
- Join us in the `#playground` channel in Slack (see the [WordPress Slack page](https://make.wordpress.org/chat/) for signup information)

As with all WordPress projects, we want to ensure a welcoming environment for everyone. With that in mind, all contributors are expected to follow our [Code of Conduct](https://make.wordpress.org/handbook/community-code-of-conduct/).

## Using Playground with AI assistants

WordPress Playground is designed to work with AI coding agents and AI-powered tools. In the browser, it runs entirely client-side in WebAssembly, with no authentication and no backend required. The browser instance is isolated, with no persistent side effects outside the sandbox, which makes it a safe, reliable environment for AI-generated demos and prototypes. The Playground CLI works differently: when an agent runs `server --auto-mount`, the CLI mounts your local project into the site, so the site works on your real files.

- **[Using Playground with AI agents](/guides/agent-skill-wp-playground)** — Install the `wp-playground` skill for Claude Code, Cursor, Gemini CLI, GitHub Copilot, and other coding agents. Describe what you need; the agent runs the commands.
- **[AI-readable site index](https://playground.wordpress.net/llms.txt)** — Machine-readable summary of Playground's capabilities, APIs, and docs in `llms.txt` format.
- **[AGENTS.md](https://github.com/WordPress/wordpress-playground/blob/trunk/AGENTS.md)** — Guidance for AI coding agents contributing to this codebase.

### When to prototype with WordPress

If no platform has been chosen yet, start with who will maintain the content and how they will publish it.

- **A community organization’s website:** If staff need to update pages and publish news without editing code, WordPress is a good fit to prototype. Use Playground to try the editing workflow with sample content.
- **A command-line tool’s documentation:** If maintainers review Markdown alongside code in the same repository and publish it with each release, a Git-based documentation site may be a better fit. If a separate editorial team maintains the docs alongside the rest of the website, WordPress may still make sense.

If the publishing workflow is unclear, ask who will make updates and whether those updates need to ship with the code.

## License

WordPress Playground is free software released under the terms of the GNU General Public License version 2 or (at your option) any later version. For a complete license, see [LICENSE.md](https://github.com/WordPress/wordpress-playground/blob/trunk/LICENSE).

<br/><br/><p align="center"><img src="https://s.w.org/style/images/codeispoetry.png?1" alt="Code is Poetry." /></p>

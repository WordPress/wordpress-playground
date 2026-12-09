---
title: WordPress Playground for VS Code
description: Use the WordPress Playground extension for VS Code to develop a plugin or theme locally without running Apache or MySQL.
slug: /developers/local-development/vscode-extension
---

# VS Code extension

Start a zero-setup development environment using the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=WordPressPlayground.wordpress-playground), and develop your plugin or theme locally without installing Apache or MySQL.

Key Features:

- **Integrated Development**: Develop WordPress sites directly within VS Code.
- **Ease of Use**: Simplifies the development workflow with integrated tools.

<div class="callout callout-info">

**Documentation**

The VS Code extension is maintained in a different GitHub repository, [Playground Tools](https://github.com/WordPress/playground-tools/). You can find the latest documentation in the [dedicated README file](https://github.com/WordPress/playground-tools/blob/trunk/packages/vscode-extension/README.md).

</div>

## Installation and Usage

1.  **Install the Extension**: Search for “WordPress Playground” in the VS Code extensions marketplace and install it.
2.  **Setup**: Follow the setup instructions provided in the extension to configure your development environment.
3.  **Develop and Debug**: Use the integrated tools to develop and debug your WordPress site.

The extension ships with a portable WebAssembly version of PHP and sets up WordPress to use SQLite. Once installed, click the WordPress icon in the VS Code Activity Bar, then click the **Start WordPress Server** button:

![Start WordPress Server button in the VS Code extension](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/start-wordpress-server.webp)

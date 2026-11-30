---
title: Debugging with Xdebug in WordPress Playground
slug: /developers/xdebug/introduction
description: Debug PHP code running in WebAssembly within WordPress Playground using Xdebug, Chrome DevTools, and IDE integration.
---

# Debugging with Xdebug in WordPress Playground

Xdebug is a debugging extension for PHP that lets you set breakpoints, inspect variables, and step through your code. WordPress Playground includes Xdebug in the WebAssembly-compiled PHP that Playground CLI runs, so you can debug WordPress code with Chrome DevTools or your IDE.

## Why Xdebug matters for PHP WASM

Debugging PHP code in WebAssembly is different from debugging traditional PHP. Without Xdebug, you can inspect values using functions such as `var_dump()` and `error_log()`. Xdebug gives you a proper debugger with breakpoints, variable inspection, and call stack navigation. These are the same tools you'd use when debugging PHP on a regular server.

## Xdebug on WordPress Playground

For a quick start, check the [getting started with Xdebug guide](/developers/xdebug/xdebug-getting-started).

You'll learn to:

- Start Playground CLI with Xdebug enabled
- Debug a WordPress hook in a sample plugin with VS Code or PhpStorm
- Try the experimental Chrome DevTools debugger

## Two debugging approaches

WordPress Playground supports two ways to debug with Xdebug:

**Chrome DevTools** (experimental): Debug directly in your browser without any IDE setup. Great for quick debugging sessions or when you want to see everything in one place.

**IDE integration**: Use VS Code or PhpStorm with full IDE features, including code navigation, project-wide search, and advanced breakpoint conditions. Better for complex debugging scenarios.

## What you'll need

- Node.js installed
- Chrome or Chromium browser (for DevTools debugging)
- Visual Studio Code or PhpStorm (for IDE debugging, optional)
- Basic familiarity with WordPress plugin development

**Next**: [Getting Started with Xdebug →](/developers/xdebug/xdebug-getting-started)

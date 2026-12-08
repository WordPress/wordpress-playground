---
title: Using index.html and remote.html
description: Pick a WordPress Playground endpoint for embeds. Use index.html for URL settings and remote.html for JavaScript control.
slug: /developers/apis/javascript-api/-html-vs-remote-html
---

# `remote.html` vs `index.html`

[playground.wordpress.net](https://playground.wordpress.net/) exposes two distinct APIs through two separate HTML files: `remote.html` and `index.html`. Here's an overview of their functions and differences:

-   `index.html` uses the WordPress Playground API client to control the "endpoint" that is `remote.html`.
-   The [Query API](../query-api/) is exclusively provided by `index.html`, independent of the WordPress Playground JavaScript API.
-   The [JavaScript API](../javascript-api/) is exclusively provided by `remote.html`. Only that file can be used as an "endpoint" for the `PlaygroundClient` class.

Here's a bit more about each of these files:

## Remote.html

`remote.html` runs and renders WordPress and also exposes an API for developers to control it. Importantly, `remote.html` does not render any UI elements, such as browser UI or version switchers. It's just WordPress. The primary functions of `remote.html` are:

-   Loading the suitable version of php.wasm, the WebAssembly build of PHP.
-   Loading the correct version of WordPress for user interaction.
-   Initiating PHP in a WebWorker and registering a ServiceWorker for HTTP requests.
-   Listening to the `message` event from the parent window and executing the appropriate code command.

That last part is how the public API works. The parent window (`index.html`) sends a message to the `iframe` (`remote.html`) with a command and arguments, and the `iframe` then executes that command and sends the result back with another message.

Sending messages is cumbersome, so the `PlaygroundClient` class provides an object-oriented API that handles the messages internally.

For quick testing and debugging, `remote.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows:

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

`playground` is a Proxy object in this context too, so the browser may not autocomplete its methods.

## Index.html

`index.html` is an independent app built around `remote.html` using the WordPress Playground API client.

It renders the browser UI, version selectors, and renders WordPress by embedding `remote.html` via an `iframe`. UI features, such as an address bar or a version selector, are implemented by communicating with `remote.html` using `PlaygroundClient`.

`index.html` reads the query parameters it receives and turns them into a Blueprint, which it runs with the WordPress Playground API client. For instance, `?plugin=coblocks` becomes a Blueprint that installs the `coblocks` plugin from the WordPress.org plugin directory. This mechanism forms the basis of the Query API.

For quick testing and debugging, `index.html` also exposes the JavaScript API client as `window.playground`. You can use it from your devtools as follows:

```javascript
> await playground.listFiles("/")
(6) ['tmp', 'home', 'dev', 'proc', 'internal', 'wordpress']
```

Note that `playground` is a Proxy object in this context and you won't get any autocompletion from the browser.

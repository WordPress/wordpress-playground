---
title: Le système de fichiers virtuel de PHP
description: Utilisez JavaScript pour créer des dossiers, lire et écrire des fichiers dans le système de fichiers virtuel de PHP, et monter des dossiers locaux avec Node.js.
slug: /developers/architecture/wasm-php-filesystem
---

<!-- title: The PHP virtual filesystem -->

<!-- # PHP Filesystem -->

# Système de fichiers PHP

<!-- The PHP module has its own filesystem separate from your computer's filesystem. It is provided by [Emscripten's FS library](https://emscripten.org/docs/api_reference/Filesystem-API.html) and the default API is low-level and cumbersome to use. The `PHP` JavaScript class shipped with WordPress Playground wraps it with a more convenient higher-level API. -->

Le module PHP dispose de son propre système de fichiers, distinct de celui de votre ordinateur. Il est fourni par la [bibliothèque FS d’Emscripten](https://emscripten.org/docs/api_reference/Filesystem-API.html), dont l’API par défaut est de bas niveau et peu pratique à utiliser. La classe JavaScript `PHP` fournie avec WordPress Playground l’enveloppe dans une API de plus haut niveau, plus pratique.

<!-- In general, WordPress Playground uses an in-memory virtual filesystem. -->

En général, WordPress Playground utilise un système de fichiers virtuel en mémoire.

<!-- However, in Node.js, you can also mount a real directory from the host filesystem into the PHP filesystem. -->

Cependant, avec Node.js, vous pouvez aussi monter un vrai dossier du système de fichiers hôte dans le système de fichiers de PHP.

<!-- Here's how to interact with the filesystem in WordPress Playground: -->

Voici comment interagir avec le système de fichiers dans WordPress Playground :

```js
// Recursively create a /var/www directory
php.mkdir('/var/www');

console.log(php.fileExists('/var/www/file.txt'));
// false

php.writeFile('/var/www/file.txt', 'Hello from the filesystem!');

console.log(php.fileExists('/var/www/file.txt'));
// true

console.log(php.readFileAsText('/var/www/file.txt'));
// "Hello from the filesystem!"

// Delete the file:
php.unlink('/var/www/file.txt');
```

<!-- For more details, consult the `PHP` class directly. It has some great documentation strings. -->

Pour plus de détails, consultez directement la classe `PHP`. Ses commentaires de documentation sont très complets.

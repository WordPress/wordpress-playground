---
title: Comment Playground exécute WordPress
description: Découvrez comment WordPress Playground exécute WordPress sur PHP WebAssembly avec SQLite, dans les navigateurs et dans Node.js. Comparez les deux builds.
slug: /developers/architecture/wordpress
---

<!-- title: How Playground runs WordPress -->

<!-- # WordPress support -->

# Prise en charge de WordPress

<!-- WordPress, as a PHP application, can run on PHP WebAssembly. However, there are a few caveats. -->

WordPress, en tant qu’application PHP, peut fonctionner sur PHP WebAssembly. Il y a toutefois quelques réserves.

## SQLite

<!-- First, WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground, therefore, ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

Premièrement, WordPress nécessite MySQL. Or, il n’existe pas de version WebAssembly de MySQL que vous pourriez exécuter dans le navigateur. WordPress Playground fournit donc PHP avec le [pilote SQLite natif](https://www.php.net/manual/en/ref.pdo-sqlite.php) et s’appuie sur SQLite.

<!-- But how can WordPress run on a different database? -->

Mais comment WordPress peut-il fonctionner avec une autre base de données ?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

En coulisses, l’extension officielle [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) intercepte toutes les requêtes MySQL et les réécrit dans le dialecte SQLite. La version 2.0 inclut [une nouvelle couche de traduction conçue à partir de l’expérience de WordPress Playground](https://github.com/WordPress/sqlite-database-integration/pull/9), qui permet à WordPress sur SQLite de réussir 99 % de la suite de tests unitaires de WordPress.

<!-- ## WordPress in the browser -->

## WordPress dans le navigateur {#wordpress-in-the-browser}

<!-- You can use any WordPress build in the browser. For convenience and to reduce the data transfer size, WordPress Playground ships a few [minified WordPress releases](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) that you can use in the browser. -->

Vous pouvez utiliser n’importe quel build de WordPress dans le navigateur. Par commodité et pour réduire la quantité de données transférées, WordPress Playground fournit quelques [versions minifiées de WordPress](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) que vous pouvez utiliser dans le navigateur.

<!-- ## WordPress in Node.js -->

## WordPress dans Node.js {#wordpress-in-nodejs}

<!-- In Node.js, you'll typically want to [mount WordPress](/developers/architecture/wasm-php-filesystem) from a disk directory. -->

Dans Node.js, vous voudrez généralement [monter WordPress](/developers/architecture/wasm-php-filesystem) depuis un dossier sur le disque.

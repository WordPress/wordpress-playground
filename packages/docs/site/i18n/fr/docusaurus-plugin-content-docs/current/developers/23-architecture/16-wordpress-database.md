---
title: Comment ça marche ?
description: Découvrez comment l’extension SQLite Database Integration traduit les requêtes de base de données de WordPress de MySQL vers SQLite dans Playground.
---

<!-- title: How does it work? -->

<!-- ## Database is supported via MySQL\<\-\>SQLite translation layer -->

## La base de données est prise en charge grâce à une couche de traduction MySQL\<\-\>SQLite

<!-- WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground therefore ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

WordPress nécessite MySQL. Or, il n’existe pas de version WebAssembly de MySQL que vous pourriez exécuter dans le navigateur. WordPress Playground fournit donc PHP avec le [pilote SQLite natif](https://www.php.net/manual/en/ref.pdo-sqlite.php) et s’appuie sur SQLite.

<!-- But how can WordPress run on a different database? -->

Mais comment WordPress peut-il fonctionner avec une autre base de données ?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

En coulisses, l’extension officielle [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) intercepte toutes les requêtes MySQL et les réécrit dans le dialecte SQLite. La version 2.0 inclut [une nouvelle couche de traduction conçue à partir de l’expérience de WordPress Playground](https://github.com/WordPress/sqlite-database-integration/pull/9), qui permet à WordPress sur SQLite de réussir 99 % de la suite de tests unitaires de WordPress.

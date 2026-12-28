---
title: Empaqueter WordPress pour le navigateur
description: Créez un paquet WordPress prêt pour le navigateur avec Docker et Nx. Découvrez comment Playground ajoute SQLite et compresse les fichiers du site.
---

<!-- title: Bundling WordPress for the browser -->

<!-- # Bundling WordPress for the browser -->

# Empaqueter WordPress pour le navigateur

<!-- The [web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) turns a vanilla WordPress into a browser-optimized one: -->

Le [Dockerfile de l’empaqueteur web](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) transforme un WordPress standard en une version optimisée pour le navigateur :

<!--
- Makes WordPress run on SQLite using the [official drop-in plugin](https://github.com/WordPress/sqlite-database-integration) as MySQL is unsupported in the browser.
- Reduces the WordPress website size from about 70MB to about 10MB, or 5MB compressed.
- Runs the WordPress installation wizard.
- Bundles WordPress into a minified ZIP that the build process converts into a `.tar.zst` archive via [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (for versioned builds, the intermediate ZIP file is deleted after conversion).
-->

- Fait fonctionner WordPress avec SQLite grâce à l’[extension drop-in officielle](https://github.com/WordPress/sqlite-database-integration), car MySQL n’est pas pris en charge dans le navigateur.
- Réduit la taille du site WordPress d’environ 70 Mo à environ 10 Mo, soit 5 Mo une fois compressé.
- Exécute l’assistant d’installation de WordPress.
- Regroupe WordPress dans un ZIP minifié que le processus de build convertit en archive `.tar.zst` grâce à [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (pour les builds versionnés, le fichier ZIP intermédiaire est supprimé après la conversion).

<!-- Build a new bundle with `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, e.g.: -->

Créez un nouveau paquet avec `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, par exemple :

```
nx bundle-wordpress playground-wordpress-builds --wp-version=6.1
```

<!-- For a versioned build, the ZIP is an intermediate file that the build deletes after conversion. The bundler outputs: -->

Pour un build versionné, le ZIP est un fichier intermédiaire que le build supprime après la conversion. L’empaqueteur génère :

<!--
- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: minified `.tar.zst` WordPress archive
- `packages/playground/wordpress-builds/public/wp-<version>/`: a directory with static assets for the specified WordPress version
-->

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst` : archive WordPress `.tar.zst` minifiée
- `packages/playground/wordpress-builds/public/wp-<version>/` : un dossier contenant les ressources statiques de la version de WordPress indiquée

<!-- Consult [the web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) to customize the default WordPress installation, and see [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) for the list of bundled WordPress versions. -->

Consultez [le Dockerfile de l’empaqueteur web](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) pour personnaliser l’installation par défaut de WordPress, et [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) pour la liste des versions de WordPress incluses.

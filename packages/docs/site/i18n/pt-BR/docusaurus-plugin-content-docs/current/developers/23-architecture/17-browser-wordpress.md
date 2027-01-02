---
title: Como empacotar o WordPress para o navegador
description: Como o Dockerfile do empacotador web transforma um WordPress padrão em um WordPress otimizado para o navegador.
---

<!--
# Bundling WordPress for the browser
-->

# Como empacotar o WordPress para o navegador

<!--
The [web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) turns a vanilla WordPress into a browser-optimized one:
-->

O [Dockerfile do empacotador web](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) otimiza uma instalação padrão do WordPress para o navegador.

<!--
- Makes WordPress run on SQLite using the [official drop-in plugin](https://github.com/WordPress/sqlite-database-integration) as MySQL is unsupported in the browser.
- Reduces the WordPress website size from about 70MB to about 10MB, or 5MB compressed.
- Runs the WordPress installation wizard.
- Bundles WordPress into a minified ZIP that the build process converts into a `.tar.zst` archive via [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs) (for versioned builds, the intermediate ZIP file is deleted after conversion).
-->

- Configura o WordPress para usar o SQLite com o [plugin drop-in oficial](https://github.com/WordPress/sqlite-database-integration), já que o navegador não oferece suporte ao MySQL.
- Reduz o tamanho do site de cerca de 70 MB para 10 MB, ou 5 MB com compactação.
- Executa o assistente de instalação do WordPress.
- Empacota o WordPress em um ZIP minificado que o processo de compilação converte em um arquivo `.tar.zst` com [`build-tar-zst.mjs`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/build-tar-zst.mjs). Nas compilações de versões específicas, o ZIP intermediário é excluído após a conversão.

<!--
Build a new bundle with `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, e.g.:
-->

Para criar um pacote, use `nx bundle-wordpress playground-wordpress-builds --wp-version=<version>`, como neste exemplo.

```
nx bundle-wordpress playground-wordpress-builds --wp-version=6.1
```

<!--
For a versioned build, the ZIP is an intermediate file that the build deletes after conversion. The bundler outputs:
-->

Nas compilações de versões específicas, o processo exclui o ZIP intermediário após a conversão. O empacotador gera dois itens.

<!--
- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst`: minified `.tar.zst` WordPress archive
- `packages/playground/wordpress-builds/public/wp-<version>/`: a directory with static assets for the specified WordPress version
-->

- `packages/playground/wordpress-builds/src/wordpress/wp-<version>.tar.zst` — Arquivo `.tar.zst` com a versão minificada do WordPress.
- `packages/playground/wordpress-builds/public/wp-<version>/` — Diretório com os recursos estáticos da versão especificada do WordPress.

<!--
Consult [the web bundler Dockerfile](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile) to customize the default WordPress installation, and see [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json) for the list of bundled WordPress versions.
-->

Para personalizar a instalação padrão do WordPress, consulte o [Dockerfile do empacotador web](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/build/Dockerfile). Veja a lista de versões incluídas em [`wp-versions.json`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/wordpress-builds/src/wordpress/wp-versions.json).

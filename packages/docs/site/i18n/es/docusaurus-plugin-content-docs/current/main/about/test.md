---
title: Prueba
slug: /about/test
description: Descubre cómo usar Playground para probar temas, plugins, pull requests y distintas versiones de WordPress y PHP.
---

<!--
# Test
-->

# Prueba

<!--
Upgrade your QA process with the ability to review progress in your browser in a single click. When you’re ready, push updates instantly.
-->

Mejora tu proceso de control de calidad (QA) con la posibilidad de revisar el progreso en tu navegador con un solo clic. Cuando estés listo, sube las actualizaciones al instante.

<!--
## Test any theme or plugin
-->

## Prueba cualquier tema o plugin

<!--
With Playground, you can test any plugin or theme. Use the [Query API](/developers/apis/query-api) to quickly load any plugin or theme published in wordpress.org [plugins](https://wordpress.org/plugins) and [themes](https://wordpress.org/themes/) directories.
-->

Con Playground puedes probar cualquier plugin o tema. Usa la [Query API](/developers/apis/query-api) para cargar rápidamente cualquier plugin o tema publicado en los directorios de [plugins](https://wordpress.org/plugins) y [temas](https://wordpress.org/themes/) de wordpress.org.

<!--
For example, the following link will load the [“pendant” theme](https://wordpress.org/themes/pendant/) and the[ “gutenberg” plugin](https://wordpress.org/plugins/gutenberg/) on a Playground instance:
-->

Por ejemplo, el siguiente enlace cargará el [tema “pendant”](https://wordpress.org/themes/pendant/) y el [plugin “gutenberg”](https://wordpress.org/plugins/gutenberg/) en una instancia de Playground:

<!--
[https://playground.wordpress.net/?theme=pendant&plugin=gutenberg](https://playground.wordpress.net/?theme=pendant&plugin=gutenberg)
-->

[https://playground.wordpress.net/?theme=pendant&plugin=gutenberg](https://playground.wordpress.net/?theme=pendant&plugin=gutenberg)

<!--
But you can also test [more elaborate configurations using blueprints](https://developer.wordpress.org/playground/blueprints/examples/). For example, learn how to [load a plugin from code stored in a GitHub Gist](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github), then inspect the [Blueprint source](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) or launch the [live demo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json).
-->

Pero también puedes probar [configuraciones más elaboradas usando blueprints](https://developer.wordpress.org/playground/blueprints/examples/). Por ejemplo, aprende cómo [cargar un plugin desde código almacenado en un Gist de GitHub](/guides/for-plugin-developers/#plugin-from-code-in-a-file-or-gist-in-github), y luego inspecciona el [código fuente del Blueprint](https://github.com/wordpress/blueprints/blob/trunk/blueprints/install-plugin-from-gist/blueprint.json) o abre la [demo en vivo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/install-plugin-from-gist/blueprint.json).

<!--
## Live preview pull requests
-->

## Vista previa en vivo de pull requests

<!--
Testing pull requests is one of the most exciting use cases for the Playground project. With Playground, you can enable a Live preview link on each Pull Request of a WordPress-related project in GitHub so that developers can see in action the effects of code in that Pull Request. Read more about this at [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.).
-->

Probar pull requests es uno de los casos de uso más emocionantes del proyecto Playground. Con Playground, puedes habilitar un enlace de vista previa en vivo en cada pull request de un proyecto relacionado con WordPress en GitHub, para que los desarrolladores puedan ver en acción los efectos del código de esa pull request. Lee más sobre esto en [Preview WordPress Core Pull Requests with Playground](https://wptavern.com/preview-wordpress-core-pull-requests-with-playground#:~:text=Previewing%20WordPress%20Pull%20Requests%20requires,testing%20and%20team%20workflows%20difficult.) (en inglés).

<!--
There are some public implementations of this use case such as [WordPress Core PR previewer](https://playground.wordpress.net/wordpress.html) and [Gutenberg PR previewer](https://playground.wordpress.net/gutenberg.html). Users can input the PR number or URL to be redirected to a WordPress instance, powered by Playground, where the changes from the PR are applied.
-->

Existen algunas implementaciones públicas de este caso de uso, como el [previsualizador de PR de WordPress Core](https://playground.wordpress.net/wordpress.html) y el [previsualizador de PR de Gutenberg](https://playground.wordpress.net/gutenberg.html). Los usuarios pueden introducir el número o la URL del PR para ser redirigidos a una instancia de WordPress, impulsada por Playground, donde se aplican los cambios del PR.

<!--
You can add automated PR preview buttons to your own plugin or theme repository using the WordPress Playground PR Preview GitHub Action. When someone opens a pull request, the action automatically adds a button that launches a configured WordPress instance with the changes ready to test. For detailed setup instructions and advanced configurations, see the [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview) guide.
-->

Puedes añadir botones automáticos de vista previa de PR a tu propio repositorio de plugin o tema usando la GitHub Action WordPress Playground PR Preview. Cuando alguien abre una pull request, la acción añade automáticamente un botón que lanza una instancia de WordPress configurada con los cambios listos para probar. Para instrucciones de configuración detalladas y configuraciones avanzadas, consulta la guía [Añadir botones de vista previa de PR con GitHub Actions](/guides/github-action-pr-preview).

<!--
## Clone your site and experiment in a private sandbox.
-->

## Clona tu sitio y experimenta en un entorno de pruebas privado.

<!--
With the [Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) plugin you can create a private WordPress Playground copy of your site to test plugins safely or do any other experiments on your site’s replica without uploading any data to the cloud and without affecting the original site.
-->

Con el plugin [Sandbox Site powered by Playground](https://wordpress.org/plugins/playground/) puedes crear una copia privada de tu sitio en WordPress Playground para probar plugins de forma segura o hacer cualquier otro experimento en una réplica de tu sitio, sin subir ningún dato a la nube y sin afectar al sitio original.

<!--
## Test different WordPress and PHP versions.
-->

## Prueba distintas versiones de WordPress y PHP.

<!--
With Playground, you can quickly test any major WordPress or PHP version by _customizing its settings_ or using a custom blueprint with the `preferredVersions` property.
-->

Con Playground puedes probar rápidamente cualquier versión principal de WordPress o PHP _personalizando sus ajustes_ o usando un blueprint personalizado con la propiedad `preferredVersions`.

<!--
For example, you can always test the latest development version of WordPress, also called [Beta Nightly](https://wordpress.org/download/beta-nightly/), from this link: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)
-->

Por ejemplo, siempre puedes probar la última versión de desarrollo de WordPress, también llamada [Beta Nightly](https://wordpress.org/download/beta-nightly/), desde este enlace: [https://playground.wordpress.net/?wp=nightly](https://playground.wordpress.net/?wp=nightly)

<!--
During the Beta period of any WordPress release, you can also test the latest WordPress Beta or RC release with theme test data and debugging plugins (see [blueprint](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) and [live demo). ](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json)
-->

Durante el periodo Beta de cualquier versión de WordPress, también puedes probar la última versión Beta o RC con datos de prueba de temas y plugins de depuración (consulta el [blueprint](https://github.com/WordPress/blueprints/blob/trunk/blueprints/beta-rc/blueprint.json) y la [demo en vivo](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/wordpress/blueprints/trunk/blueprints/beta-rc/blueprint.json)).

<!--
You can also load any [theme, plugin](/developers/apis/query-api), or [configuration](/blueprints) in any of the available WordPress and PHP versions to check how they work in that environment.
-->

También puedes cargar cualquier [tema, plugin](/developers/apis/query-api) o [configuración](/blueprints) en cualquiera de las versiones disponibles de WordPress y PHP para comprobar cómo funcionan en ese entorno.

<!--
The [WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) provides a great overview of the testing possibilities with Playground.
-->

El video [WordPress Playground: the ultimate learning, testing, & teaching tool for WordPress](https://www.youtube.com/watch?v=dN_LaenY8bI) (en inglés) ofrece una excelente visión general de las posibilidades de prueba con Playground.

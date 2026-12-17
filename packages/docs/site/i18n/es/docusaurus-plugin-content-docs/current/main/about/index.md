---
title: Acerca de WordPress Playground
slug: /about
description: Una visión general de WordPress Playground que explica qué es, por qué es útil y cómo ejecuta WordPress en tu navegador.
---

<!--
# About WordPress Playground
-->

# Acerca de WordPress Playground

<!--
## What is WordPress Playground?
-->

## ¿Qué es WordPress Playground?

<!--
**WordPress Playground is the platform that lets you run WordPress instantly on any device without a host**. It allows you to experiment and learn about WordPress without affecting your live website. It's a virtual sandbox where you can play around with different features, designs, and settings in a safe and controlled environment.
-->

**WordPress Playground es la plataforma que te permite ejecutar WordPress al instante en cualquier dispositivo, sin necesidad de alojamiento web**. Te permite experimentar y aprender sobre WordPress sin afectar a tu sitio web real. Es un entorno de pruebas virtual donde puedes jugar con diferentes funciones, diseños y ajustes en un entorno seguro y controlado.

<!--
WordPress Playground is your place to build, test, and launch:
-->

WordPress Playground es tu lugar para construir, probar y lanzar:

<!--
- [Build](/about/build): WordPress Playground can help you to build products with WordPress. Use it from where you work best, whether that's in the browser, Node.js, mobile apps, VS Code, or elsewhere.
- [Test](/about/test): Upgrade your QA process with WordPress Playground. Quickly test your plugins or themes, experiment in a private sandbox, and create PRs from your WP Playground instance to any repo.
- [Launch](/about/launch): Use WordPress Playground to showcase your product, let users try it live, or launch it in the App Store with zero lead time.
-->

- [Construye](/about/build): WordPress Playground puede ayudarte a construir productos con WordPress. Úsalo donde mejor trabajes, ya sea en el navegador, Node.js, aplicaciones móviles, VS Code u otros entornos.
- [Prueba](/about/test): Mejora tu proceso de control de calidad (QA) con WordPress Playground. Prueba rápidamente tus plugins o temas, experimenta en un entorno de pruebas privado y crea PRs desde tu instancia de WP Playground en cualquier repositorio.
- [Lanza](/about/launch): Usa WordPress Playground para mostrar tu producto, dejar que los usuarios lo prueben en vivo o lanzarlo en la App Store sin demoras.

<!--
## Why WordPress Playground?
-->

## ¿Por qué WordPress Playground?

<!--
### Try themes and plugins on the fly
-->

### Prueba temas y plugins sobre la marcha

<!--
With WordPress Playground, you can explore any [theme](https://developer.wordpress.org/themes/getting-started/what-is-a-theme/). You can choose from a wide range of themes and see how they look on your site. You can also modify the colors, fonts, layouts, and other visual elements to create a unique design.
-->

Con WordPress Playground puedes explorar cualquier [tema](https://developer.wordpress.org/themes/getting-started/what-is-a-theme/). Puedes elegir entre una amplia variedad de temas y ver cómo se ven en tu sitio. También puedes modificar los colores, las fuentes, los diseños y otros elementos visuales para crear un diseño único.

<!--
In addition to themes, you can experiment with plugins too. With WordPress Playground, you can install and test different plugins to see how they work and what they can do for your site. This allows you to explore and understand the capabilities of WordPress without worrying about breaking anything.
-->

Además de temas, también puedes experimentar con plugins. Con WordPress Playground puedes instalar y probar diferentes plugins para ver cómo funcionan y qué pueden hacer por tu sitio. Esto te permite explorar y entender las capacidades de WordPress sin preocuparte por romper nada.

<!--
### Create content on the go
-->

### Crea contenido en cualquier lugar

<!--
Another great feature of WordPress Playground is the ability to create and edit content. You can write blog posts, create pages, and add media like images and videos to your site. This helps you understand how to organize and structure your content effectively.
-->

Otra gran característica de WordPress Playground es la posibilidad de crear y editar contenido. Puedes escribir entradas de blog, crear páginas y añadir archivos multimedia, como imágenes y videos, a tu sitio. Esto te ayuda a entender cómo organizar y estructurar tu contenido de forma eficaz.

<!--
The content you create is limited to the Playground on your device and disappears once you leave it, so you are free to explore and play without risking breaking any actual site.
-->

El contenido que creas se limita al Playground de tu dispositivo y desaparece cuando lo abandonas, así que eres libre de explorar y jugar sin el riesgo de romper ningún sitio real.

<!--
But hey! You can also connect your Playground instance to a GitHub repo and create a PR to persist those changes.
-->

¡Pero oye! También puedes conectar tu instancia de Playground a un repositorio de GitHub y crear un PR para conservar esos cambios.

<!--
### It's super safe
-->

### Es súper seguro

<!--
Overall, WordPress Playground provides a risk-free environment for beginners to learn and get hands-on experience with WordPress. It helps you to gain confidence and knowledge before making changes to your live website.
-->

En general, WordPress Playground ofrece un entorno sin riesgos para que los principiantes aprendan y adquieran experiencia práctica con WordPress. Te ayuda a ganar confianza y conocimientos antes de hacer cambios en tu sitio web real.

<!--
<div class="callout callout-tip">

Check the [guides section](/guides) to learn more about how to leverage WordPress Playground to test your themes and plugins and create content on the fly.

</div>
-->

<div class="callout callout-tip">

Consulta la [sección de guías](/guides) para aprender más sobre cómo aprovechar WordPress Playground para probar tus temas y plugins y crear contenido sobre la marcha.

</div>

<!--
## How does WordPress Playground work?
-->

## ¿Cómo funciona WordPress Playground?

<!--
When you first start using WordPress Playground, you'll be provided with a separate space where you can create and customise your own WordPress website. This space is completely isolated from your actual website.
-->

Cuando empiezas a usar WordPress Playground, se te proporciona un espacio independiente donde puedes crear y personalizar tu propio sitio web de WordPress. Este espacio está completamente aislado de tu sitio web real.

<!--
### Streamed, not served.
-->

### Transmitido, no servido.

<!--
The WordPress you see when you open Playground in your browser is a WordPress that should function like any WordPress, with [a few limitations](/developers/limitations) and the important exception that it's not a permanent server with an internet address which will limit connections to some third-party services (automation, sharing, analysis, email, backups, etc.) in a persistent way.
-->

El WordPress que ves cuando abres Playground en tu navegador es un WordPress que debería funcionar como cualquier otro, con [algunas limitaciones](/developers/limitations) y con la excepción importante de que no es un servidor permanente con una dirección de internet, lo que limitará de forma persistente las conexiones con algunos servicios de terceros (automatización, uso compartido, análisis, correo electrónico, copias de seguridad, etc.).

<!--
The loading screen and progress bar you see on Playground includes both the streaming of those foundational technologies to your browser and configuration steps from [WordPress Blueprints](/blueprints) (see [examples](/blueprints/examples)), so that a full server, WordPress software, Theme & Plugin solutions and configuration instructions can be streamed over-the-wire.
-->

La pantalla de carga y la barra de progreso que ves en Playground incluyen tanto la transmisión de esas tecnologías fundamentales a tu navegador como los pasos de configuración de los [WordPress Blueprints](/blueprints) (consulta los [ejemplos](/blueprints/examples)), de modo que un servidor completo, el software de WordPress, las soluciones de temas y plugins y las instrucciones de configuración puedan transmitirse a través de la red.

<!--
## What makes Playground different from running WordPress on a web server or local desktop app?
-->

## ¿Qué hace diferente a Playground de ejecutar WordPress en un servidor web o en una aplicación de escritorio local?

<!--
Web applications like WordPress have long relied on server technologies [to run logic](/developers/architecture/wasm-php-overview) and [store data](/developers/architecture/wordpress#sqlite).
-->

Las aplicaciones web como WordPress se han apoyado durante mucho tiempo en tecnologías de servidor [para ejecutar la lógica](/developers/architecture/wasm-php-overview) y [almacenar datos](/developers/architecture/wordpress#sqlite).

<!--
Using those technologies has meant either running a web server connected to the internet or using those technologies in a desktop service or app (sometimes called a "WordPress local environment") that either leans on a virtual server with the technologies installed or the underlying technologies on the current device.
-->

Usar esas tecnologías ha significado ejecutar un servidor web conectado a internet o usarlas en un servicio o aplicación de escritorio (a veces llamado "entorno local de WordPress") que se apoya en un servidor virtual con las tecnologías instaladas o en las tecnologías subyacentes del dispositivo actual.

<!--
Playground is a novel way to stream server technologies—including WordPress (and WP-CLI)—as files that can then run in the browser.
-->

Playground es una forma novedosa de transmitir tecnologías de servidor, incluido WordPress (y WP-CLI), como archivos que luego pueden ejecutarse en el navegador.

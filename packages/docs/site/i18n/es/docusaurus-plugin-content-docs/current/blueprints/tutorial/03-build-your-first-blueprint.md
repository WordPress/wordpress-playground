---
title: Crea tu primer Blueprint
slug: /blueprints/tutorial/build-your-first-blueprint
description: Tutorial paso a paso para crear tu primer Blueprint. Aprende a instalar temas y plugins, e importar contenido al sitio.
---

<!--
title: Build your first Blueprint
description: A step-by-step tutorial to build your first Blueprint. Learn to install themes, plugins, and import site content.
-->

<!--
Let's build an elementary Blueprint that
-->

Vamos a crear un Blueprint básico que:

<!--
1. Creates a new WordPress site
2. Sets the site title to "My first Blueprint"
3. Installs the _Adventurer_ theme
4. Installs the _Hello Dolly_ plugin from the WordPress plugin directory
5. Installs a custom plugin
6. Changes the site content
-->

1. Cree un nuevo sitio de WordPress
2. Establezca el título del sitio como «My first Blueprint»
3. Instale el tema _Adventurer_
4. Instale el plugin _Hello Dolly_ desde el directorio de plugins de WordPress
5. Instale un plugin personalizado
6. Cambie el contenido del sitio

<!--
## 1. Create a new WordPress site
-->

## 1. Crear un nuevo sitio de WordPress {#1-create-a-new-wordpress-site}

<!--
Let's start by creating a `blueprint.json` file with the following contents:
-->

Para empezar, crea un archivo `blueprint.json` con el siguiente contenido:

```json
{}
```

<!--
It may seem like nothing is happening, but this Blueprint already spins up a WordPress site with the latest major version.
-->

Puede parecer que no pasa nada, pero este Blueprint ya inicia un sitio de WordPress con la última versión mayor.

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#{})

<div class="callout callout-tip">

<!--
**Autocomplete**
-->

**Autocompletado**

<!--
If you use an IDE, like VS Code or PHPStorm, you can use the [Blueprint JSON Schema](https://playground.wordpress.net/blueprint-schema.json) for an autocompleted Blueprint development experience. Add the following line at the top of your `blueprint.json` file:
-->

Si usas un IDE, como VS Code o PhpStorm, puedes usar el [esquema JSON de Blueprints](https://playground.wordpress.net/blueprint-schema.json) para disfrutar del autocompletado mientras desarrollas Blueprints. Añade la siguiente línea al principio de tu archivo `blueprint.json`:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json"
}
```

</div>
<!--
Here's what it looks like in VS Code:
-->

Así se ve en VS Code:

<!--
![Autocompletion visualized](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/schema-autocompletion.webp)
-->

![Ejemplo de autocompletado](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/schema-autocompletion.webp)

<!--
## 2. Set the site title to "My first Blueprint"
-->

## 2. Establecer el título del sitio como «My first Blueprint» {#2-set-the-site-title-to-my-first-blueprint}

<!--
Blueprints consist of a series of [steps](/blueprints/steps) that define how to build a WordPress site. Before you write the first step, declare an empty list of steps:
-->

Los Blueprints constan de una serie de [pasos](/blueprints/steps) que definen cómo crear un sitio de WordPress. Antes de escribir el primer paso, declara una lista vacía de pasos:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"steps": []
}
```

<!--
This Blueprint isn't very exciting—it creates the same default site as the empty Blueprint above. Let's do something about it!
-->

Este Blueprint todavía no es muy interesante: crea el mismo sitio predeterminado que el Blueprint vacío anterior. ¡Vamos a cambiarlo!

<!--
WordPress stores the site title in the `blogname` option. Add your first step and set that option to "My first Blueprint":
-->

WordPress almacena el título del sitio en la opción `blogname`. Añade el primer paso y asigna a esa opción el valor «My first Blueprint»:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"steps": [
		{
			"step": "setSiteOptions",
			"options": {
				"blogname": "My first Blueprint"
			}
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwic3RlcHMiOlt7InN0ZXAiOiJzZXRTaXRlT3B0aW9ucyIsIm9wdGlvbnMiOnsiYmxvZ25hbWUiOiJNeSBmaXJzdCBCbHVlcHJpbnQifX1dfQ==)

<!--
The [`setSiteOptions` step](/blueprints/steps#SetSiteOptionsStep) specifies the site options in the WordPress database. The `options` object contains the key-value pairs to set. In this case, you changed the value of the `blogname` key to "My first Blueprint". You can read more about all available steps in the [Blueprint Steps API Reference](/blueprints/steps).
-->

El [paso `setSiteOptions`](/blueprints/steps#SetSiteOptionsStep) especifica las opciones del sitio en la base de datos de WordPress. El objeto `options` contiene los pares de clave y valor que se van a establecer. En este caso, has cambiado el valor de la clave `blogname` a «My first Blueprint». Puedes consultar todos los pasos disponibles en la [referencia de la API de pasos de Blueprints](/blueprints/steps).

<!--
### Shorthands
-->

### Sintaxis abreviada {#shorthands}

<!--
You can specify some steps using a shorthand syntax. For example, you could write the `setSiteOptions` step like this:
-->

Puedes especificar algunos pasos con una sintaxis abreviada. Por ejemplo, podrías escribir el paso `setSiteOptions` de esta forma:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"siteOptions": {
		"blogname": "My first Blueprint"
	}
}
```

<!--
The shorthand syntax and the step syntax correspond with each other. Every step specified with the shorthand syntax is automatically added at the beginning of the `steps` array in an arbitrary order. Which should you choose? Use shorthands when brevity is your main concern, use steps when you need more control over the order of execution.
-->

La sintaxis abreviada y la sintaxis de pasos son equivalentes. Todos los pasos especificados con la sintaxis abreviada se añaden automáticamente al principio del array `steps` en un orden arbitrario. ¿Cuál debes elegir? Usa la sintaxis abreviada si quieres un Blueprint más conciso y los pasos si necesitas mayor control sobre el orden de ejecución.

<!--
## 3. Install the _Adventurer_ theme
-->

## 3. Instalar el tema _Adventurer_ {#3-install-the-adventurer-theme}

<!--
Adventurer is an open-source theme [available in the WordPress theme directory](https://wordpress.org/themes/adventurer/). Let's install it using the [`installTheme` step](/blueprints/steps#InstallThemeStep):
-->

Adventurer es un tema de código abierto [disponible en el directorio de temas de WordPress](https://wordpress.org/themes/adventurer/). Vamos a instalarlo con el [paso `installTheme`](/blueprints/steps#InstallThemeStep):

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyJzaXRlT3B0aW9ucyI6eyJibG9nbmFtZSI6Ik15IGZpcnN0IEJsdWVwcmludCJ9LCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX1dfQ==)

<!--
The site should now look like the screenshot below:
-->

Ahora el sitio debería verse como en la siguiente captura de pantalla:

<!--
![Site with the adventurer theme](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-adventurer-theme.webp)
-->

![Sitio con el tema Adventurer](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-adventurer-theme.webp)

<!--
### Resources
-->

### Recursos {#resources}

<!--
The `themeData` defines a [resource](/blueprints/steps/resources) and references an external file required to complete the step. Playground supports different types of resources, including
-->

`themeData` define un [recurso](/blueprints/steps/resources) y hace referencia a un archivo externo necesario para completar el paso. Playground admite varios tipos de recursos, entre ellos:

<!--
- `url`,
- `wordpress.org/themes`,
- `wordpress.org/plugins`,
- `vfs`(virtual file system), or
- `literal`.
-->

- `url`,
- `wordpress.org/themes`,
- `wordpress.org/plugins`,
- `vfs` (sistema de archivos virtual), o
- `literal`.

<!--
The example uses the `wordpress.org/themes` resource, which requires a `slug` identical to the one used in WordPress theme directory:
-->

En el ejemplo se utiliza el recurso `wordpress.org/themes`, que requiere un `slug` idéntico al del directorio de temas de WordPress:

<!--
In this case, `https://wordpress.org/themes/<slug>/` becomes `https://wordpress.org/themes/adventurer/`.
-->

En este caso, `https://wordpress.org/themes/<slug>/` se convierte en `https://wordpress.org/themes/adventurer/`.

<div class="callout callout-info">

<!--
Learn more about the supported resources in the [Blueprint Resources API Reference](/blueprints/steps/resources/).
-->

Puedes obtener más información sobre los recursos admitidos en la [referencia de la API de recursos de Blueprints](/blueprints/steps/resources/).

</div>

<!--
## 4. Install the _Hello Dolly_ plugin
-->

## 4. Instalar el plugin _Hello Dolly_ {#4-install-the-hello-dolly-plugin}

<!--
A classic WordPress plugin that displays random lyrics from the song "Hello, Dolly!" in the admin dashboard. Let's install it using the [`installPlugin` step](/blueprints/steps#InstallPluginStep):
-->

Hello Dolly es un plugin clásico de WordPress que muestra al azar fragmentos de la letra de la canción «Hello, Dolly!» en el escritorio de administración. Vamos a instalarlo con el [paso `installPlugin`](/blueprints/steps#InstallPluginStep):

```json
{
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyJzaXRlT3B0aW9ucyI6eyJibG9nbmFtZSI6Ik15IGZpcnN0IEJsdWVwcmludCJ9LCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX0seyJzdGVwIjoiaW5zdGFsbFBsdWdpbiIsInBsdWdpbkRhdGEiOnsicmVzb3VyY2UiOiJ3b3JkcHJlc3Mub3JnL3BsdWdpbnMiLCJzbHVnIjoiaGVsbG8tZG9sbHkifX1dfQ==)

<!--
The Hello Dolly plugin is now installed and activated.
-->

El plugin Hello Dolly ya está instalado y activado.

<!--
Like the `themeData`, the `pluginData` defines a reference to an external file required for the step. The example uses the `wordpress.org/plugins` resource to install the plugin with the matching `slug` from the WordPress plugin directory.
-->

Al igual que `themeData`, `pluginData` define una referencia a un archivo externo necesario para el paso. En el ejemplo se utiliza el recurso `wordpress.org/plugins` para instalar el plugin correspondiente al `slug` del directorio de plugins de WordPress.

<!--
## 5. Install a custom plugin
-->

## 5. Instalar un plugin personalizado {#5-install-a-custom-plugin}

<!--
Let's install a custom WordPress plugin that adds a message to the admin dashboard:
-->

Vamos a instalar un plugin personalizado de WordPress que añade un mensaje al escritorio de administración:

```php
<?php
/*
Plugin Name: "Hello" on the Dashboard
Description: A custom plugin to showcase WordPress Blueprints
Version: 1.0
Author: WordPress Contributors
*/

function my_custom_plugin() {
    echo '<h1>Hello from My Custom Plugin!</h1>';
}

add_action('admin_notices', 'my_custom_plugin');
```

<!--
You can use the [installPlugin](/blueprints/steps#InstallPluginStep), but that requires creating a ZIP file. Let's start with something different to see if the plugin works:
-->

Puedes usar el paso [`installPlugin`](/blueprints/steps#InstallPluginStep), pero para ello necesitas crear un archivo ZIP. Para comprobar si el plugin funciona, vamos a empezar de otra forma:

<!--
1. Create a `wp-content/plugins/hello-from-the-dashboard` directory using the [`mkdir` step](/blueprints/steps#MkdirStep).
2. Write a `plugin.php` file using the [`writeFile` step](/blueprints/steps#WriteFileStep).
3. Activate the plugin using the [`activatePlugin` step](/blueprints/steps#ActivatePluginStep).
-->

1. Crea un directorio `wp-content/plugins/hello-from-the-dashboard` con el [paso `mkdir`](/blueprints/steps#MkdirStep).
2. Escribe un archivo `plugin.php` con el [paso `writeFile`](/blueprints/steps#WriteFileStep).
3. Activa el plugin con el [paso `activatePlugin`](/blueprints/steps#ActivatePluginStep).

<!--
Here's what that looks like in a Blueprint:
-->

Así se representa en un Blueprint:

```json
{
	"steps": [
		{
			"step": "mkdir",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard/plugin.php",
			"data": "<?php\n/*\nPlugin Name: \"Hello\" on the Dashboard\nDescription: A custom plugin to showcase WordPress Blueprints\nVersion: 1.0\nAuthor: WordPress Contributors\n*/\n\nfunction my_custom_plugin() {\n    echo '<h1>Hello from My Custom Plugin!</h1>';\n}\n\nadd_action('admin_notices', 'my_custom_plugin');"
		},
		{
			"step": "activatePlugin",
			"pluginPath": "hello-from-the-dashboard/plugin.php"
		}
	]
}
```

<!--
The last thing to do is log the user in as an admin. You can do that with a shorthand of the [`login` step](/blueprints/steps#LoginStep):
-->

Lo último que queda por hacer es iniciar sesión como administrador. Puedes hacerlo con la sintaxis abreviada del [paso `login`](/blueprints/steps#LoginStep):

```json
{
	"login": true
}
```

<!--
Here's the complete Blueprint:
-->

Este es el Blueprint completo:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "mkdir",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard"
		},
		{
			"step": "writeFile",
			"path": "/wordpress/wp-content/plugins/hello-from-the-dashboard/plugin.php",
			"data": "<?php\n/*\nPlugin Name: \"Hello\" on the Dashboard\nDescription: A custom plugin to showcase WordPress Blueprints\nVersion: 1.0\nAuthor: WordPress Contributors\n*/\n\nfunction my_custom_plugin() {\n    echo '<h1>Hello from My Custom Plugin!</h1>';\n}\n\nadd_action('admin_notices', 'my_custom_plugin');"
		},
		{
			"step": "activatePlugin",
			"pluginPath": "hello-from-the-dashboard/plugin.php"
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInN0ZXBzIjpbeyJzdGVwIjoiaW5zdGFsbFRoZW1lIiwidGhlbWVEYXRhIjp7InJlc291cmNlIjoid29yZHByZXNzLm9yZy90aGVtZXMiLCJzbHVnIjoiYWR2ZW50dXJlciJ9fSx7InN0ZXAiOiJpbnN0YWxsUGx1Z2luIiwicGx1Z2luRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvcGx1Z2lucyIsInNsdWciOiJoZWxsby1kb2xseSJ9fSx7InN0ZXAiOiJta2RpciIsInBhdGgiOiIvd29yZHByZXNzL3dwLWNvbnRlbnQvcGx1Z2lucy9oZWxsby1mcm9tLXRoZS1kYXNoYm9hcmQifSx7InN0ZXAiOiJ3cml0ZUZpbGUiLCJwYXRoIjoiL3dvcmRwcmVzcy93cC1jb250ZW50L3BsdWdpbnMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkL3BsdWdpbi5waHAiLCJkYXRhIjoiPD9waHBcbi8qXG5QbHVnaW4gTmFtZTogXCJIZWxsb1wiIG9uIHRoZSBEYXNoYm9hcmRcbkRlc2NyaXB0aW9uOiBBIGN1c3RvbSBwbHVnaW4gdG8gc2hvd2Nhc2UgV29yZFByZXNzIEJsdWVwcmludHNcblZlcnNpb246IDEuMFxuQXV0aG9yOiBXb3JkUHJlc3MgQ29udHJpYnV0b3JzXG4qL1xuXG5mdW5jdGlvbiBteV9jdXN0b21fcGx1Z2luKCkge1xuICAgIGVjaG8gJzxoMT5IZWxsbyBmcm9tIE15IEN1c3RvbSBQbHVnaW4hPC9oMT4nO1xufVxuXG5hZGRfYWN0aW9uKCdhZG1pbl9ub3RpY2VzJywgJ215X2N1c3RvbV9wbHVnaW4nKTsifSx7InN0ZXAiOiJhY3RpdmF0ZVBsdWdpbiIsInBsdWdpblBhdGgiOiJoZWxsby1mcm9tLXRoZS1kYXNoYm9hcmQvcGx1Z2luLnBocCJ9XX0=)

<!--
That's what it looks like when you navigate to the dashboard:
-->

Así se ve cuando accedes al escritorio de administración:

<!--
![Site with the custom plugin](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-custom-plugin.webp)
-->

![Sitio con el plugin personalizado](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/blueprints/installed-custom-plugin.webp)

<!--
### Create a plugin and zip it
-->

### Crear un plugin y comprimirlo en un ZIP {#create-a-plugin-and-zip-it}

<!--
Encoding PHP files as `JSON` can be useful for quick testing, but it's inconvenient and difficult to read. Instead, create a file with the plugin code, compress it, and use the `ZIP` file as the `resource` in the [`installPlugin` step](/blueprints/steps#InstallPluginStep) to install it (the path in the `URL` should match the one in your GitHub repository):
-->

Codificar archivos PHP como `JSON` puede resultar útil para hacer pruebas rápidas, pero no es práctico y dificulta la lectura. Como alternativa, crea un archivo con el código del plugin, comprímelo y usa el archivo `ZIP` como `resource` en el [paso `installPlugin`](/blueprints/steps#InstallPluginStep) para instalarlo (la ruta de la `URL` debe coincidir con la de tu repositorio de GitHub):

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "wordpress.org/plugins",
				"slug": "hello-dolly"
			}
		},
		{
			"step": "installPlugin",
			"pluginData": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"
			}
		}
	]
}
```

<!--
You can shorten that Blueprint even more using the shorthand syntax:
-->

Puedes acortar aún más ese Blueprint con la sintaxis abreviada:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"],
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInBsdWdpbnMiOlsiaGVsbG8tZG9sbHkiLCJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vd29yZHByZXNzL2JsdWVwcmludHMvdHJ1bmsvZG9jcy9hc3NldHMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkLnppcCJdLCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX1dfQ==)

<!--
## 6. Change the site content
-->

## 6. Cambiar el contenido del sitio {#6-change-the-site-content}

<!--
Finally, let's delete the default content of the site and import a new one from a WordPress export file (WXR).
-->

Por último, vamos a eliminar el contenido predeterminado del sitio e importar contenido nuevo desde un archivo de exportación de WordPress (WXR).

<!--
### Delete the old content
-->

### Eliminar el contenido anterior {#delete-the-old-content}

<!--
There isn't a Blueprint step to delete the default content, but you can do that with a snippet of PHP code:
-->

No hay ningún paso de Blueprint que elimine el contenido predeterminado, pero puedes hacerlo con un fragmento de código PHP:

```php
<?php
require '/wordpress/wp-load.php';

// Delete all posts and pages
$posts = get_posts(array(
    'numberposts' => -1,
    'post_type' => array('post', 'page'),
    'post_status' => 'any'
));

foreach ($posts as $post) {
    wp_delete_post($post->ID, true);
}
```

<!--
To run that code during the site setup, use the [`runPHP` step](/blueprints/steps#RunPHPStep):
-->

Para ejecutar este código durante la configuración del sitio, usa el [paso `runPHP`](/blueprints/steps#RunPHPStep):

```json
{
	"steps": [
		{
			"step": "runPHP",
			"code": "<?php\nrequire '/wordpress/wp-load.php';\n\n$posts = get_posts(array(\n    'numberposts' => -1,\n    'post_type' => array('post', 'page'),\n    'post_status' => 'any'\n));\n\nforeach ($posts as $post) {\n    wp_delete_post($post->ID, true);\n}"
		}
	]
}
```

<!--
### Import the new content
-->

### Importar el contenido nuevo {#import-the-new-content}

<!--
Let's use the [`importWxr` step](/blueprints/steps#ImportWxrStep) to import a WordPress export (`WXR`) file that helps test WordPress themes. The file is available in the [WordPress/theme-test-data](https://github.com/WordPress/theme-test-data) repository, and you can access it via its `raw.githubusercontent.com` address: [https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml](https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml).
-->

Vamos a usar el [paso `importWxr`](/blueprints/steps#ImportWxrStep) para importar un archivo de exportación de WordPress (`WXR`) que contiene datos para probar temas de WordPress. El archivo está disponible en el repositorio [WordPress/theme-test-data](https://github.com/WordPress/theme-test-data) y puedes acceder a él a través de su dirección en `raw.githubusercontent.com`: [https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml](https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml).

<!--
Here's what the final Blueprint looks like:
-->

Así queda el Blueprint final:

```json
{
	"$schema": "https://playground.wordpress.net/blueprint-schema.json",
	"login": true,
	"siteOptions": {
		"blogname": "My first Blueprint"
	},
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/wordpress/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"],
	"steps": [
		{
			"step": "installTheme",
			"themeData": {
				"resource": "wordpress.org/themes",
				"slug": "adventurer"
			}
		},
		{
			"step": "runPHP",
			"code": "<?php\nrequire '/wordpress/wp-load.php';\n\n$posts = get_posts(array(\n    'numberposts' => -1,\n    'post_type' => array('post', 'page'),\n    'post_status' => 'any'\n));\n\nforeach ($posts as $post) {\n    wp_delete_post($post->ID, true);\n}"
		},
		{
			"step": "importWxr",
			"file": {
				"resource": "url",
				"url": "https://raw.githubusercontent.com/WordPress/theme-test-data/master/themeunittestdata.wordpress.xml"
			}
		}
	]
}
```

[<kbd> &nbsp; Ejecutar Blueprint &nbsp; </kbd>](https://playground.wordpress.net/#eyIkc2NoZW1hIjoiaHR0cHM6Ly9wbGF5Z3JvdW5kLndvcmRwcmVzcy5uZXQvYmx1ZXByaW50LXNjaGVtYS5qc29uIiwibG9naW4iOnRydWUsInNpdGVPcHRpb25zIjp7ImJsb2duYW1lIjoiTXkgZmlyc3QgQmx1ZXByaW50In0sInBsdWdpbnMiOlsiaGVsbG8tZG9sbHkiLCJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vd29yZHByZXNzL2JsdWVwcmludHMvdHJ1bmsvZG9jcy9hc3NldHMvaGVsbG8tZnJvbS10aGUtZGFzaGJvYXJkLnppcCJdLCJzdGVwcyI6W3sic3RlcCI6Imluc3RhbGxUaGVtZSIsInRoZW1lRGF0YSI6eyJyZXNvdXJjZSI6IndvcmRwcmVzcy5vcmcvdGhlbWVzIiwic2x1ZyI6ImFkdmVudHVyZXIifX0seyJzdGVwIjoicnVuUEhQIiwiY29kZSI6Ijw/cGhwXG5yZXF1aXJlICcvd29yZHByZXNzL3dwLWxvYWQucGhwJztcblxuJHBvc3RzID0gZ2V0X3Bvc3RzKGFycmF5KFxuICAgICdudW1iZXJwb3N0cycgPT4gLTEsXG4gICAgJ3Bvc3RfdHlwZScgPT4gYXJyYXkoJ3Bvc3QnLCAncGFnZScpLFxuICAgICdwb3N0X3N0YXR1cycgPT4gJ2FueSdcbikpO1xuXG5mb3JlYWNoICgkcG9zdHMgYXMgJHBvc3QpIHtcbiAgICB3cF9kZWxldGVfcG9zdCgkcG9zdC0+SUQsIHRydWUpO1xufSJ9LHsic3RlcCI6ImltcG9ydFd4ciIsImZpbGUiOnsicmVzb3VyY2UiOiJ1cmwiLCJ1cmwiOiJodHRwczovL3Jhdy5naXRodWJ1c2VyY29udGVudC5jb20vV29yZFByZXNzL3RoZW1lLXRlc3QtZGF0YS9tYXN0ZXIvdGhlbWV1bml0dGVzdGRhdGEud29yZHByZXNzLnhtbCJ9fV19)

<!--
And that's it. Congratulations on creating your first Blueprint! 🥳
-->

¡Eso es todo! ¡Enhorabuena por crear tu primer Blueprint! 🥳

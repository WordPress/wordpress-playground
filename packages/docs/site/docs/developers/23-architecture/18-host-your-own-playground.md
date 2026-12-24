---
title: Self-hosting WordPress Playground
description: Host WordPress Playground on your domain. Deploy the standalone build, configure NGINX, and bundle plugins or test data.
slug: /developers/architecture/host-your-own-playground
---

# Host your own Playground

You can host the Playground on your own domain instead of `playground.wordpress.net`.

This is useful for having full control over its content and behavior, as well as removing dependency on a third-party server. It can provide a more customized user experience, for example: a playground with preinstalled plugins and themes, default site settings, or demo content.

## Before you start

Self-hosting Playground gives you full control, but requires understanding a few key concepts:

### What to expect

- **Initial setup complexity**: Building and deploying Playground involves multiple steps. Allow time for troubleshooting during your first deployment.
- **Static file hosting**: Playground is primarily static files (HTML, JS, WASM) with minimal server-side requirements.
- **Browser-based execution**: All WordPress processing happens in the user's browser via WebAssembly. Your server only delivers files.

### Performance considerations

Loading times depend on several factors:

| Factor            | Impact                                                              | Optimization                                |
| ----------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| **Plugin size**   | Large plugins (e.g., WooCommerce) can take 30-60 seconds to install | Pre-install plugins in your WordPress build |
| **Network speed** | WASM files are ~15-30MB                                             | Use CDN with proper caching headers         |
| **Browser**       | Chrome/Edge perform best; Safari uses fallback mechanisms           | Test across browsers                        |
| **Device**        | Mobile devices load slower than desktop                             | Warn mobile users about longer load times   |

### Browser compatibility

Playground works across modern browsers, but with some differences:

| Browser         | Status              | Notes                                                                              |
| --------------- | ------------------- | ---------------------------------------------------------------------------------- |
| Chrome/Edge     | ✅ Best performance | Full support for all features                                                      |
| Firefox         | ✅ Good             | Reliable performance                                                               |
| Safari          | ✅ Good             | Recent improvements significantly enhanced reliability                             |
| Mobile browsers | ⚠️ Limited          | Works, but with higher memory usage, and a 4G connection can impact the experience |

**Technical note**: Safari uses MessagePorts instead of SharedArrayBuffer for streaming responses. This fallback works reliably but adds slight overhead compared to Chrome/Edge.

## Usage

A self-hosted Playground can be embedded as an iframe.

```html
<iframe src="https://my-playground.com"></iframe>
```

Or dynamically loaded by passing the remote URL to the [Playground Client](/developers/apis/javascript-api/playground-api-client).

```ts
import { startPlaygroundWeb } from '@wp-playground/client';

const iframe = document.createElement('iframe');
document.body.append(iframe);

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://my-playground.com/remote.html`,
});
```

## Static assets

Build the browser website from source to host it on your own domain. This does
not require a GitHub Actions artifact. The `@wp-playground/client` npm package
connects your app to an already hosted browser runtime. The
`@wp-playground/cli` npm package runs WordPress locally with Node.js. Neither
installs the browser website and its Dock.

### Download the standalone build

Sign in to GitHub and open a recent successful run of the
[Deploy Playground website workflow](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml).
Download `playground-website` from **Artifacts**. Unzip the download, then extract
`wasm-wordpress-net.tar.gz`. Serve the contents of
`dist/packages/playground/wasm-wordpress-net` as your site root.

The standalone build uses root-relative asset paths and serves the Playground app
and WordPress from the same origin (except when served from
`playground.localhost`, where WordPress is served from `wp.playground.localhost`,
so your server must serve that hostname too). For a public instance that runs
untrusted plugins or Blueprints, WordPress scripts can read saved files on the app
origin. Use a separate WordPress origin to reduce exposure, as described in the
[split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).
If the artifact has expired or you need custom build settings,
[build locally](#build-locally).

The workflow builds the artifact only on `trunk` and requires the deployment
secrets. Manual runs require an authorized maintainer or the GitHub Actions bot.

### Build locally

Create a shallow clone of the Playground repository or your own fork. The
command below uses the latest development source on `trunk`. To pin the
Playground source to a specific version, replace `trunk` with a tag from the
[releases page](https://github.com/WordPress/wordpress-playground/releases).
The tag does not make the build reproducible: the build downloads
`wp-cli.phar` from the `wp-cli/builds` repository's `gh-pages` branch, which
can change between builds.

```sh
git clone -b trunk --single-branch --depth 1 --recurse-submodules https://github.com/WordPress/wordpress-playground.git
```

Enter the `wordpress-playground` directory.

```sh
cd wordpress-playground
```

Use the Node.js version in `.nvmrc`. The commands below require
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to be installed.
`nvm install` installs and activates the required Node.js version. If you use
another version manager, install and activate the version in `.nvmrc` with it
instead. Then install the locked dependencies:

```sh
nvm install
npm ci
```

Before building, leave `PLAYGROUND_APP_ORIGIN` and `VITE_WORDPRESS_SITE_URL` unset to serve
the Playground app and its WordPress pages from the same origin. For a public
instance that runs untrusted plugins or Blueprints, use a separate WordPress
origin to reduce exposure. This does not fully protect saved files or native
directory handles. See the [split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).

For a same-origin build, run the following in a POSIX-compatible shell, such
as Bash or Zsh:

```sh
unset PLAYGROUND_APP_ORIGIN VITE_WORDPRESS_SITE_URL
npm run build:website
```

This command internally runs the `nx` task `build:wasm-wordpress-net`. It copies the built assets from packages `remote` and `website` into a new folder at the following path:

```
dist/packages/playground/wasm-wordpress-net
```

Serve the contents of this folder as your site root.

This builds the files you serve. It does not make every Playground feature
independent of external services. For example, production builds use the
project's CORS proxy for requests that the browser cannot make directly,
unless you set `CORS_PROXY_URL` at build time.

### Verify the local build

With PHP installed, run this command from the `wordpress-playground`
directory to serve the built files locally:

```sh
php -S localhost:9999 -t dist/packages/playground/wasm-wordpress-net
```

Open [http://localhost:9999/](http://localhost:9999/) in your browser. Confirm that:

1. The WordPress welcome page and Playground Dock appear.
2. Entering `/wp-admin/` in the Dock's address field opens the WordPress Dashboard.
3. The WordPress iframe URL, inspected with your browser's developer tools,
   starts with `http://localhost:9999/scope:`. The app and WordPress should use
   the same scheme, hostname, and port, rather than `wpsandbox.wordpress.net`.

Stop the server with `Ctrl+C`. This server is for local verification only.
Use HTTPS when deploying to a public domain; service workers can run over
HTTP on loopback addresses such as `127.0.0.1`.

When reporting a test result, include the output of `git rev-parse HEAD`,
`node --version`, and `npm --version`, along with the browser version and
the command used to serve the files.

## Summary of included files

The static assets include:

- Data and WASM files for all available PHP and WordPress versions
- `remote.html` - the core of Playground
- `index.html` - the shell, or browser chrome
- Web Worker script

You can deploy the content of the folder to your server using SSH, such as `scp` or `rsync`.

It is a static site, except for these dynamic aspects.

- Apache server directive `.htaccess` file from the package `remote`

For these to work, you need a server environment with Apache and PHP installed.

## NGINX configuration

As an alternative to Apache, here is an example of using NGINX to serve the Playground.

<div class="callout callout-info">

**Refer to the source file**

The example may be outdated. Please check [the source file](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) for the latest version.

</div>

The combined Apache `.htaccess` file looks like this.

```htaccess
AddType application/wasm .wasm
```

An equivalent in NGINX.

```nginx
location ~* .wasm$ {
  types {
    application/wasm wasm;
  }
}
```

You may need to adjust the above according to server specifics, particularly how to invoke PHP for the path `/plugin-proxy`.

[Caddy web server](https://caddyserver.com) doesn't require any special config to work.

## Customize bundled data

The file `wp.zip` is a bundle of all the files for the virtual file system in Playground. There's a data file for each available WordPress version.

The package at `packages/playground/wordpress-builds` is responsible for building these data files.

Edit the build script in `Dockerfile` to create a custom bundle that includes preinstalled plugins or content.

To rebuild the WordPress builds after customizing the `Dockerfile`, run the following command:

```
npm run rebuild:wordpress-builds
```

This builds the WordPress releases bundled with Playground. `trunk` (also called `nightly`) is not built here: Playground downloads it from GitHub as it is, so it doesn't get your `Dockerfile` changes.

To rebuild the website to include the custom WordPress builds, follow the instructions [here](#build-locally).

### Install plugins

Here's an example of installing plugins for the data bundle.

Add it to the `php` stage (`FROM php:8.0-cli AS php`), after the `COPY --from=emscripten` line and before the section titled `Strip whitespaces from PHP files`. That image includes `curl` but not `unzip`, so the example installs `unzip` first. `set -eu` stops the build if a download or an extraction fails.

```docker
# === Preinstall plugins ===

# The php:8.0-cli image includes curl but not unzip.
RUN apt-get update && \
    apt-get install -y --no-install-recommends unzip && \
    rm -rf /var/lib/apt/lists/*

# Download each plugin, extract it, and create its entry file in the mu-plugins root.
RUN set -eu; \
    mkdir -p wordpress/wp-content/mu-plugins; \
    cd wordpress/wp-content/mu-plugins; \
    for plugin_name in example-plugin-1 example-plugin-2; do \
      curl -fL "https://downloads.wordpress.org/plugin/$plugin_name.latest-stable.zip" -o "$plugin_name.zip"; \
      unzip -q "$plugin_name.zip"; \
      rm "$plugin_name.zip"; \
      echo "<?php require_once __DIR__.'/$plugin_name/$plugin_name.php';" > "$plugin_name.php"; \
    done
```

The loader line assumes each plugin's main file has the same name as its folder, such as `example-plugin-1/example-plugin-1.php`. Some plugins use another name: Hello Dolly's main file is `hello-dolly/hello.php`. For those, change the `require_once` path to the plugin's main file.

You can download plugins from URLs other than the WordPress plugin directory, or use Git to pull them from elsewhere.

It's also possible to copy from a local folder. For example, before the second `RUN`:

```
COPY ./build-assets/*.zip /root/
```

Then put the plugin zip files in `build-assets`. In this case, you may want to add their paths to `.gitignore`.

`COPY` only puts the ZIP files in `/root`. To install them, extract them in the plugin `RUN` instead of downloading them. Name each ZIP after the plugin's folder (for example, rename `my-private-plugin.1.2.zip` to `my-private-plugin.zip`), because the loop uses that name for the archive, the folder, and the loader. The `test -f` line stops the build if the main file isn't where the loader expects it:

```docker
RUN set -eu; \
    mkdir -p wordpress/wp-content/mu-plugins; \
    cd wordpress/wp-content/mu-plugins; \
    for plugin_name in my-private-plugin; do \
      unzip -q "/root/$plugin_name.zip"; \
      test -f "$plugin_name/$plugin_name.php"; \
      echo "<?php require_once __DIR__.'/$plugin_name/$plugin_name.php';" > "$plugin_name.php"; \
    done
```

If a plugin's main file has another name, such as Hello Dolly's `hello-dolly/hello.php`, use that path in both the `test -f` line and the `require_once` line. Otherwise `test -f` checks a file that doesn't exist and stops the build.

### Import content

Here's an example of importing content.

```docker
# === Demo content ===

COPY ./build-assets/content.xml /root/
RUN cd wordpress ; \
     echo "Importing content.."; \
    ../wp-cli.phar --allow-root import /root/content.xml --authors=create
```

This assumes that you have put a WXR export file named `content.xml` in the folder `build-assets`. You can add its path to `.gitignore`.

## Production deployment checklist

Before going live, verify your self-hosted Playground meets these requirements:

### Server configuration

- [ ] **MIME types**: Ensure `.wasm` files are served with `application/wasm` content type
- [ ] **CORS headers**: If embedding cross-origin, configure appropriate CORS headers
- [ ] **Caching**: Set long cache times for WASM and static assets (they're versioned)
- [ ] **Compression**: Enable gzip/brotli for faster file transfers
- [ ] **HTTPS**: Required for service workers and some browser features

### Performance optimization

- [ ] **CDN**: Serve static assets from a CDN for faster global delivery
- [ ] **Pre-installed plugins**: Bundle frequently-used plugins in your WordPress build
- [ ] **Limit additional downloads**: Minimize runtime plugin installations (by blueprints, for example)

## Troubleshooting

### Common issues and solutions

#### Playground fails to load or shows blank screen

**Possible causes:**

- Server doesn't serve WASM files with correct MIME type
- Deployment missing required files
- JavaScript errors in browser console

**Solutions:**

1. Check browser console for errors (F12 → Console tab)
2. Verify `.wasm` files return `application/wasm` content type
3. Verify you deployed all build files

#### Slow initial loading (30+ seconds)

**Possible causes:**

- Installing large plugins at runtime
- Missing CDN or caching configuration
- User on slow network connection

**Solutions:**

1. Pre-install plugins in your WordPress build instead of runtime installation
2. Configure CDN with proper caching headers
3. Show loading indicators to set user expectations

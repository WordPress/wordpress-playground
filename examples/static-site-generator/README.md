# Export a Playground as a static site

In the Dock, open **Export** and choose **Download static .zip**. Extract the
ZIP on a static host. Relative links work at the domain root and under a path
such as `/portfolio/`.

Use **Download a copy** to keep editing in WordPress. That ZIP contains the
database. Keep it private.

## Try the example

The [Blueprint](blueprint.json) creates a public page, a private page, a draft
and two uploads. The pages link to an orange sun. The other upload has no links.

Run `nvm use` in the repository root. On a fresh checkout, run `npm ci`.

### Website

Run `npm run dev`. In a second terminal, run this command and open the URL it
prints. Wait for **Lisbon portfolio**, then download the static ZIP.

```sh
node -e "const bp = require('./examples/static-site-generator/blueprint.json'); console.log('http://127.0.0.1:5400/website-server/?storage=temp#' + encodeURIComponent(JSON.stringify(bp)))"
```

### CLI

```sh
npm exec -- nx run playground-cli:unbuilt-jspi export-static \
  --blueprint=examples/static-site-generator/blueprint.json \
  --outfile=static-site.zip
```

### Check either ZIP

Set `archive` to the ZIP path. The check requires PHP with the ZIP extension.
It verifies the public page and image and rejects private content, drafts,
unlinked uploads, PHP files and the database.

```sh
archive=static-site.zip
php examples/static-site-generator/tests/smoke.php "$archive"
preview=$(mktemp -d)
unzip -q "$archive" -d "$preview/portfolio"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$preview"
```

Open [the preview](http://127.0.0.1:8080/portfolio/) and follow **Garden publish**.
Check the orange sun, theme styles and navigation on desktop and mobile.

## Export an existing Playground backup from the CLI

The CLI renders pages in PHP without opening an HTTP listener. To preserve
the backup's table prefix and permalinks, mount the whole installation and
skip the installer.

Use a trusted Dock backup named `wordpress-playground.zip`. Download the
[matching WordPress release](https://wordpress.org/download/releases/) as
`wordpress.zip`. Run these commands from the repository root. They extract
core without its default content, then add the backup's `wp-config.php`,
`wp-content` and database. WordPress may write to this disposable copy.

```sh
work=$(mktemp -d)
unzip -q wordpress.zip -x 'wordpress/wp-content/*' -d "$work"
unzip -q wordpress-playground.zip -d "$work/wordpress"
url=$(node -p "require(process.argv[1]).siteUrl" "$work/wordpress/playground-export.json")
npm exec -- nx run playground-cli:unbuilt-jspi export-static \
  --mount-before-install="$work/wordpress:/wordpress" \
  --wordpress-install-mode=do-not-attempt-installing \
  --site-url="$url" \
  --outfile=static-site.zip
```

The original site URL makes absolute image and page links recognizable as
local. Keep the backup and working directory outside the files you publish.

## Limits and warnings

The website and CLI use [StillPress](../../packages/playground/tools/src/static-site/README.md)
and require WordPress 6.5 or later. Deactivate StillPress if you installed it
on the site. The browser may need to download WordPress styles and scripts.

StillPress renders the site as a signed-out visitor. The limit is 10,000 pages,
including posts and archives. Large sites may run out of memory sooner.

A broken page stops the export. Check the reported link and make sure the page
is public. The CLI keeps the previous ZIP. If a local file is missing or
excluded, the export finishes and lists its path.

Only linked files are eligible. Uploads must belong to a public Media Library
attachment or one of its registered image sizes. Files attached to private,
draft or password-protected posts are excluded. WordPress core, themes and
plugins can supply frontend files such as styles, scripts, fonts and images.

Files under a directory with `.htaccess` or `web.config` are skipped.
Playground cannot reproduce access rules from another host or reverse proxy.
Review the ZIP before publishing. Sites with additional restrictions can
return `false` from the `playground_static_export_allow_asset` filter, which
receives the default decision, local file path and asset URL.

Before a browser export, Playground checks WordPress files against the
matching asset pack, which may require a download. If a file looks truncated,
continue only if the change was intentional. Otherwise, back up your edits,
restore or remove the affected file and retry the export.

External resources such as Gravatar keep their original URLs. Search, comment
submission and checkout need a server. Check forms and plugin output before
publishing.

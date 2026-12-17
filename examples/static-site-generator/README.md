# Export a Playground as a static site

Use **Export → Export a static site → Download static .zip** in the Playground
Dock to render the current site's public pages. Extract the ZIP and serve its
contents from a static host. Relative links work at the domain root or under a
path such as `/portfolio/`.

**Keep an editable backup separately.** The regular **Download a copy** action
includes the WordPress database. Only publish the reviewed static files.

## Try it from source

From the repository root, use the Node version in `.nvmrc` and install the
workspace dependencies. Run the example with the CLI.

```sh
npm exec -- nx run playground-cli:unbuilt-jspi export-static \
  --blueprint=examples/static-site-generator/blueprint.json \
  --outfile=static-site.zip
```

To try the same example on the website, start `npm run dev` and launch
the [Blueprint](blueprint.json) in a temporary Playground. The Blueprint
creates a published page, a private page, a draft, a linked image, and an
unlinked upload. You can edit the site and export again without reinstalling
anything.

Check either download using local PHP with the ZIP extension.

```sh
php examples/static-site-generator/tests/smoke.php static-site.zip
```

Serve the extracted files over HTTP and follow the Garden link. Confirm that
the image, theme styles, and navigation work. The draft, private content,
unlinked upload, PHP files, and database should be absent.

## Export an existing Playground backup from the CLI

Extract a trusted Playground backup into a disposable directory named
`backup`. WordPress can write to mounted files during startup. Use the
`siteUrl` value from `backup/playground-export.json` so absolute image and page
URLs in the database are recognized as local. Replace the example URL below.

```sh
npm exec -- nx run playground-cli:unbuilt-jspi export-static \
  --mount-before-install=./backup/wp-content:/wordpress/wp-content \
  --site-url=https://wpsandbox.wordpress.net/scope:example \
  --outfile=static-site.zip
```

Keep the backup directory outside the files you publish.

## What gets exported

The CLI and website use the same [bundled StillPress runtime](../../packages/playground/tools/src/static-site/README.md).
Deactivate an existing copy of StillPress before exporting. The browser may
need a connection to finish downloading WordPress styles and scripts.

If a page fails to render, check the reported path and fix any broken links.
The CLI leaves an existing ZIP in place. If only linked files are missing,
the export completes with a list of paths to check before publishing.

The exporter renders as a signed-out visitor and follows linked local assets.
The limit is 10,000 pages, including posts and archives. Available memory can
limit larger exports. Remote resources such as Gravatar remain external.
Search, comment submission, and other features that require a running WordPress
server cannot work on a static host. Check plugin-generated content and forms
before publishing.

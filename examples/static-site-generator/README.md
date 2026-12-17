# Export a Playground as a static site

Edit a small site in WordPress, then download its public pages and linked
assets as a ZIP. Relative links let you serve the extracted files at a domain
root or under a path such as `/portfolio/`.

**Keep your editable site separately.** Save the Playground or use its regular
site export for a private backup. Anyone who can download that backup may be
able to read the database. Publish only the reviewed static files.

## Try it in a browser

From the repository root with dependencies installed, run

```sh
nvm use
npm exec -- nx run playground-cli:unbuilt-jspi server \
  --blueprint=examples/static-site-generator/blueprint.json \
  --blueprint-may-read-adjacent-files --login
```

Open the printed local URL. Publish a page with an image, then choose
**Tools → Static site → Download static ZIP**. The local server creates a
temporary site. Save any work you want to keep before stopping it.

For the web app, host `blueprint.json` and `export.php` side by side as
static files on a CORS-enabled host. Pass the JSON URL to Playground's
[`blueprint-url` parameter](https://playground.wordpress.net/).
Serve the PHP source as plain text. Alternatively, zip both files at the
archive root and use the ZIP URL. The Blueprint opens the export screen.

## Generate a ZIP from the CLI

The same Blueprint can export without a browser. By default you'll get the
starter site. To build your own site, add your content and theme setup steps
before the final `runPHP` step.

```sh
mkdir -p static-output
npm exec -- nx run playground-cli:unbuilt-jspi run-blueprint \
  --blueprint=examples/static-site-generator/blueprint.json \
  --blueprint-may-read-adjacent-files \
  --mount=./static-output:/exports --define-bool PLAYGROUND_STATIC_EXPORT true
```

A successful run replaces `static-output/static-site.zip`. Preview a fresh
extraction over HTTP to check links, fonts and navigation before publishing.

```sh
preview=$(mktemp -d)
unzip -q static-output/static-site.zip -d "$preview/portfolio"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$preview"
```

Open [the preview](http://127.0.0.1:8080/portfolio/).

## How it works

The Blueprint downloads the PHP entry point and includes from a pinned
[StillPress revision](https://github.com/adamziel/wp-extensions/tree/a51d4b0081bbab0a45b157b49f9d699c86ca5179/static-site-generator).
Keep both references on the same commit when updating. This requires network
access during setup. [Adam moved the generator out of Playground](https://github.com/WordPress/wordpress-playground/pull/3619#issuecomment-4455806160)
so this example uses its PHP API for discovery, rendering, rewriting and ZIP
creation. Internal rendering avoids loopback requests to the running PHP worker.

The example renders as a visitor, omits Playground iframe scripts, and disables
bulk copying of uploads, themes and plugins. Linked files can still be public.
Review them before publishing. The static ZIP has no editor or restore bundle.

- The limit is 500 pages including archives. Browser memory may limit large media exports sooner.
- Core navigation links stay visible on mobile. The example disables the core search block and closes comments in the static copy.
- Check custom forms, JavaScript modules, password-protected content and external services manually. External resources such as Gravatars still require a network connection.
- Publishing to a CDN and restoring WordPress from a static URL are outside this example. See [issue #707](https://github.com/WordPress/wordpress-playground/issues/707).

## Verify the export

Run this on a disposable site only. The test creates public, private and draft
pages and two uploads, checks their presence or absence in the ZIP, then
simulates unfinished asset downloads and checks that the previous ZIP survives.

```sh
npm exec -- nx run playground-cli:unbuilt-jspi --args='php --blueprint=examples/static-site-generator/blueprint.json --blueprint-may-read-adjacent-files --mount=./examples/static-site-generator/tests:/tests -- /tests/smoke.php'
```

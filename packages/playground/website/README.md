# WordPress Playground website

This package contains the playground.wordpress.net website. The app serves shared
platform assets on demand; rendered WordPress pages use the configured sandbox origin.
Keep bulky optional pages in `playground-website-extras` so builds that prefetch
offline assets do not download them eagerly.

## Development

Run `npm run dev` and open <http://127.0.0.1:5400/website-server/>.
WordPress uses the existing remote Vite server without a feature flag:

```text
127.0.0.1:5400  SPA, Dock, remote.html, PHP, OPFS, and picked directories
127.0.0.1:4400  rendered WordPress, WordPress bridge, and service worker
```

Different ports are different origins. WordPress cannot read the loaded app or
PHP iframe's documents or OPFS. Both ports use app-origin source modules, so
normal Vite updates still work without a production build or local DNS changes.
The app's proxy preserves its Host header; direct requests to the WordPress port
cannot load `api.html`, `remote.html`, or arbitrary source files.

`http://localhost:5400/website-server/` works too and uses `localhost:4400` for
WordPress. Keep both ports free: the servers stop rather than silently select
ports that no longer match. Local devcontainers publish both ports. Custom HTTPS
hosts and forwarded tunnel URLs keep their existing same-origin behavior; this
change does not configure a second public tunnel. Standalone remote, Personal WP,
and sync development also keep their existing behavior.

The configured sandbox is used during SPA navigation and full reloads alike.

The single WordPress origin is still shared by all sites. The split does not add
per-site HTTP authorization or stop WordPress from embedding a fresh app/API
iframe. See the [boundary limits](./bin/wordpress-frame/README.md#limits).

### Updating Reprint

Reprint is downloaded and verified before the website build or dev server starts.
The browser loads that bundled client from Playground only when a transfer needs it.
It is excluded from the files downloaded eagerly for offline mode.

To select the latest stable release:

```bash
npm exec -- nx run playground-website:update-reprint
```

To select a particular release instead, run:

```bash
npm exec -- nx run playground-website:update-reprint --args=v0.10.13
```

The command reads the release asset's SHA-256 from GitHub, verifies the downloaded
PHAR, and writes the version and checksum together to `src/lib/reprint/release.json`.
Commit that file and run the website checks before deploying. Builds use the selected
release, never whatever happens to be latest. Generated PHAR files are not committed.

### Tests

To run the end to end tests locally, use the following command:

```bash
npx nx e2e playground-website
```

See [the Playwright guide](./playwright/README.md) for browser installation,
UI mode, and CI commands.

### GitHub integration development

To test the GitHub integration with Playground you will need to connect to GitHub.
You can skip the connection flow locally by setting your GitHub personal access token in the code.

To set your token add the below code [after this line](https://github.com/WordPress/wordpress-playground/blob/86e8b2d6792259711a127382cb0d2542996915c8/packages/playground/website/src/github/github-export-form/form.tsx#L139).

```
setOAuthToken('YOUR-TOKEN');
```

Replace `YOUR-TOKEN` with your [Personal access token](https://github.com/settings/tokens) (with repo scope).

#### Pull-request preview states

The pull-request preview normally calls the production plugin proxy, whose
result depends on GitHub credentials, rate limits, workflow history, and
network availability. Start the website with deterministic verification
responses when testing this interface locally:

```bash
PLAYGROUND_PR_PREVIEW_MOCKS=true npm run dev
```

Open **New → Preview a PR**, then enter one of these reserved PR numbers:

| PR number   | WordPress Core response | Gutenberg response | Expected state                         |
| ----------- | ----------------------- | ------------------ | -------------------------------------- |
| `900000001` | Available               | Missing            | Opens a WordPress Core preview         |
| `900000002` | Missing                 | Available          | Opens a Gutenberg preview              |
| `900000003` | Available               | Available          | Asks which repository to open          |
| `900000004` | Missing                 | Missing            | Reports that neither PR was found      |
| `900000005` | Unavailable             | Missing            | Reports that GitHub cannot be checked  |
| `900000006` | Missing                 | No workflow runs   | Reports that the build has not started |
| `900000007` | Missing                 | Expired artifact   | Reports that the artifact expired      |
| `900000008` | Artifact pending        | Missing            | Shows the retry countdown              |

Only verification requests for these numbers are mocked. Other PR numbers and
all artifact downloads continue through the normal plugin proxy.

## Tracking

The WordPress Playground website uses Google Analytics to track user interactions. We use this data to better understand how Playground is being used. We do not track or store any personal information.

Analytics is only enabled when the `VITE_GOOGLE_ANALYTICS_ID` environment variable is set at build time. When absent, no analytics code is shipped. See `.env.example` for details.

### Custom tracking events

We also track custom events whenever a user loads Playground and what blueprint steps are they using. We only record names of steps.

### Downloading an exact GitHub Actions artifact

When a workflow knows its artifact ID, supply it together with the PR number:

```text
https://playground.wordpress.net/plugin-proxy.php?org=WordPress&repo=wordpress-develop&artifact-id=123456789&pr=16416
```

Use the `artifact-id` output of `actions/upload-artifact` for each uploaded package.
The proxy fetches that ID through the specified repository's GitHub API endpoint;
it does not search branches, workflows, or artifact names. A missing, deleted,
or expired artifact fails without falling back to another upload.
The existing organization allowlist and artifact size checks still apply.
Add `&verify_only` to check availability without downloading the archive.

The `pr` parameter is required for exact-artifact downloads. The proxy reads the
artifact's workflow run and the PR directly from GitHub, and requires a
`pull_request` run whose head repository ID, branch, and commit SHA match the
PR's current head. This also works for fork runs with an empty `pull_requests`
array. The same checks apply to `verify_only` requests. A missing or malformed
PR number, mismatched source, or missing metadata fails without falling back to
another upload.

A verified URL stops working as soon as the PR's head changes, even if the artifact
has not expired. Workflows should replace the comment's URL after each successful
build. Matching a PR's head does not establish that its code is trusted.
Existing PR and branch preview URLs continue to work as before.

### Website translations

The POT template and translation catalogs are generated artifacts and are not
committed. Website builds generate `public/languages/playground-website.pot`.
Run `npm run i18n:website:extract` to generate it separately for local use.
Deployment publishes the current release's template at the stable URL
https://playground.wordpress.net/languages/playground-website.pot and restores
it on rollback. The WordPress.org Meta importer must be configured separately
to fetch that URL. Submit translations at
https://translate.wordpress.org/projects/meta/playground/.

New strings become available to the importer after deployment. Their translations
will be downloaded on a later deployment after they are approved and the language
meets the completion threshold.

`deploy-website.sh` discovers translation sets through
https://translate.wordpress.org/api/projects/meta/playground/ and downloads
Jed JSON catalogs for default sets at least 90% translated before building.
A generated manifest tells the runtime which locales are available. Catalogs
are included in the release and its offline asset inventory. Deployments using
`PLAYGROUND_SKIP_BUILD=1` retain the catalogs from the existing build.
Download or validation failures stop deployment. The runtime loads catalogs from
its release URL and falls back to English if a catalog is unavailable.
For local development or standalone builds, run `npm run i18n:website:download`
to populate the ignored public assets directory.

To preview a specific language locally regardless of translation percentage:

```sh
npm run i18n:website:download -- --locale=de
npm run dev
```

Open `http://127.0.0.1:5400/website-server/?language=de_DE`. The locale argument accepts the
GlotPress slug (`de`) or WordPress locale (`de_DE`). This downloads only the
requested default translation set and updates the local manifest. Each download
replaces the generated catalogs; omit `--locale` to restore the normal 90% set.
Production deployment always downloads without an override.

The `language` query parameter uses WordPress locale identifiers such as `de_DE`,
`es_ES`, or `is_IS`. It controls both the Playground UI and the generated
Blueprint's WordPress site language. The downloader accepts GlotPress slugs for
convenience, but those slugs are not necessarily valid WordPress language values.
The UI falls back to English when its catalog is unavailable; the Blueprint still
uses the requested WordPress locale. There is no separate `locale` parameter.

Use `?language=browser` to select the UI language from `navigator.languages`, in
preference order. Matching prefers exact locales, then regional language fallbacks
among the downloaded catalogs, and defaults to English if none match. WordPress
receives `browser` unchanged and resolves its own available translation independently.

#### Progress-caption translations

The website shares its already-loaded Jed locale data with `startPlaygroundWeb`
through the optional `progressTranslations` option. The client passes the same
plain data to the boot worker and gives Blueprint compilers a translator scoped
to that Playground. No additional catalog download is required. Existing embedders
and CLI callers continue to use English when no translator is supplied.

The translated initial caption is encoded in the iframe's `progress-caption`
parameter and rendered as text before the remote connects. Subsequent boot,
download, and Blueprint captions are translated where they originate. Custom
Blueprint `progress.caption` and resource captions remain caller-provided text.

`i18n:website:extract` scans website, client, remote, Blueprints, and WordPress boot source files
for translation calls in the `playground-website` domain. Keep source messages
literal and translate before using `sprintf` to insert filenames, byte counts,
or other dynamic values. Runtime-generated English strings cannot be extracted.

#### Testing with an AI-generated catalog

You can create or edit a local Jed JSON catalog without uploading it to
GlotPress. Local files are loaded regardless of translation percentage.

1. Download an existing catalog using the command above, or use
   `public/languages/playground-website.pot` as the source for a new catalog
   (generate it with `npm run i18n:website:extract`).
2. Ask your AI tool to translate the strings into the target language. For example:

    > Generate a WordPress Jed 1.x JSON translation catalog for German (`de_DE`)
    > from this POT file. Use `locale_data.messages`. Preserve every source message
    > key exactly, including context prefixes separated by `\u0004`. Translate only
    > the values. Preserve printf placeholders such as `%s`, `%d`, and `%1$s`,
    > named markup tags, and escape sequences. Use translation arrays, with the
    > target language's plural forms for plural entries. Include the empty-string
    > metadata entry with `lang`, `domain`, and `plural-forms`. Omit untranslated
    > entries so they fall back to English. Return valid JSON without Markdown.

3. Save the result to `public/assets/translations/de_DE.json`, relative to this
   website package. A minimal catalog looks like this:

    ```json
    {
    	"locale_data": {
    		"messages": {
    			"": {
    				"domain": "messages",
    				"lang": "de_DE",
    				"plural-forms": "nplurals=2; plural=(n != 1);"
    			},
    			"Download as .zip": ["Als .zip herunterladen"]
    		}
    	}
    }
    ```

4. Add `"de": "de_DE"` to `public/assets/translations/index.json`. Create that
   file as `{ "de": "de_DE" }` if it does not exist; preserve other entries when
   editing an existing manifest.
5. Run `npm run dev` from the repository root and open
   `http://127.0.0.1:5400/website-server/?language=de_DE`. Reload after editing the catalog.

Replace `de` and `de_DE` with your target language's slug and WordPress locale.
Use its own plural rules; the metadata above is specific to German. Review the
rendered UI for placeholder errors, plural handling, and text that no longer fits.
These generated files are gitignored. The downloader replaces the entire local
catalog directory, so copy any edits elsewhere before running it again.

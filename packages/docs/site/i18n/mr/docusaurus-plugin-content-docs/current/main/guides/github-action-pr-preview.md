---
title: Adding PR Preview Buttons with GitHub Actions
slug: /guides/github-action-pr-preview
description: Automatically add Playground preview buttons to pull requests for your WordPress plugin or theme.
---

The Playground PR Preview action adds a preview button to your pull requests. Clicking the button launches Playground with your plugin or theme installed from the PR branch:

![PR Preview Button](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/try-it-in-playground.webp)

Start with the setup that matches your repository:

| Your repository                                                           | Use this setup                                                                  |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Plugin or theme works directly from the repository checkout               | [No build step](#no-build-step)                                                 |
| Plugin or theme needs Composer, npm, Vite, or another build command first | [With a build step](#with-a-build-step)                                         |
| Public fork PRs need working previews                                     | [With a build step](#with-a-build-step)                                         |
| Private repository                                                        | The default setup is not enough; Playground needs public, unauthenticated URLs. |

If you are not sure, use the no-build setup only when the files committed to the pull request are exactly the files WordPress should run. If CI must generate anything first, use the build-step setup.

For complete configuration options, recipes, and reference tables, see the [action-wp-playground-pr-preview documentation](https://wordpress.github.io/action-wp-playground-pr-preview/).

## How it works

Playground runs WordPress in the browser. Anything Playground installs, such as a plugin ZIP, theme ZIP, or WXR file, must be available at a public URL when someone clicks the preview button.

The action uses two URL strategies:

- `git:directory`: Playground fetches the repository at the pull request ref. Use this for the no-build setup.
- Release assets: CI builds ZIP files and uploads them to a public `ci-artifacts` prerelease. Use this when the preview needs Composer dependencies, npm output, compiled assets, or any other generated files.

<div class="callout callout-warning">

**Use the action and reusable workflows in different places**

The direct action, `WordPress/action-wp-playground-pr-preview@v4`, is a regular GitHub Action. Reference it as a step under `jobs.<job_id>.steps[].uses`.

The build-step setup uses reusable workflows, `preview-build.yml@v4` and `preview-publish.yml@v4`. Reference those at the job level under `jobs.<job_id>.uses`.

</div>

## No build step

Use this setup when your plugin or theme can run directly from the repository checkout, with no Composer install, npm build, or asset pipeline.

Create `.github/workflows/pr-preview.yml`:

```yaml
name: PR Preview
on:
    pull_request:
        types: [opened, synchronize, reopened, edited]

jobs:
    preview:
        runs-on: ubuntu-latest
        permissions:
            contents: read
            pull-requests: write
        steps:
            - uses: WordPress/action-wp-playground-pr-preview@v4
              with:
                  plugin-path: .
                  github-token: ${{ secrets.GITHUB_TOKEN }}
```

Use `theme-path: .` instead of `plugin-path: .` for a theme:

```yaml
with:
    theme-path: .
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

Use a subdirectory when the plugin or theme is not at the repository root:

```yaml
with:
    plugin-path: plugins/my-plugin
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

You do not need to create `secrets.GITHUB_TOKEN`; GitHub provides it automatically. The `permissions` block gives that token the access this action needs.

Open a pull request. The action updates the PR description with a managed Preview button block. Clicking the button opens Playground with your plugin or theme installed and activated from the pull request ref.

<div class="callout callout-warning">

**Fork PR note**

This one-workflow setup is simplest for same-repository PRs. Public fork PRs usually receive a read-only `GITHUB_TOKEN`, so the action may be unable to edit the PR description. If fork contributors need working previews, use the [build-step setup](#with-a-build-step) even when the build command only creates a ZIP.

Do not switch this workflow to `pull_request_target` to run PR code with write permissions.

</div>

## With a build step

Use this setup when the preview needs generated files, such as Composer dependencies, npm or Vite bundles, or another build output. It also gives public fork PRs a safe path to working previews.

Create two workflow files:

- A build workflow that runs on `pull_request` with read-only permissions, runs your build command, and uploads ZIP files as a GitHub Actions artifact.
- A publish workflow that runs on `workflow_run` after the build succeeds, uploads those ZIP files to a public release URL, builds a Blueprint, and posts the preview button.

### Build workflow

Create `.github/workflows/pr-preview-build.yml`:

```yaml
name: PR Preview - Build
on:
    pull_request:
        types: [opened, synchronize, reopened, edited]

jobs:
    build:
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4
        with:
            artifacts: my-plugin=build/my-plugin.zip
            node-version: '20'
            build-command: |
                npm ci
                npm run build:plugin-zip
```

In `artifacts: my-plugin=build/my-plugin.zip`, `my-plugin` is the artifact name and `build/my-plugin.zip` is the ZIP file your `build-command` must create. The ZIP should extract to a plugin or theme slug folder, such as `my-plugin/my-plugin.php`, not directly to files at the ZIP root.

### Publish workflow

Create `.github/workflows/pr-preview-publish.yml`:

```yaml
name: PR Preview - Publish
on:
    workflow_run:
        workflows: ['PR Preview - Build']
        types: [completed]

permissions:
    contents: write
    pull-requests: write

jobs:
    publish:
        permissions:
            contents: write
            pull-requests: write
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-publish.yml@v4
        with:
            kind: plugin
```

Use `kind: theme` for one theme ZIP. For multiple ZIPs or extra setup steps, use a custom `blueprint:` instead of `kind`, as shown in [Built artifacts with a custom blueprint](#built-artifacts-with-a-custom-blueprint).

Open a pull request. The build workflow runs your build command. After it succeeds, the publish workflow creates or updates the `ci-artifacts` prerelease, uploads the built ZIP, and adds a Preview button to the PR description.

<div class="callout callout-info">

**Why two workflow files?**

GitHub does not allow one workflow to safely run untrusted code from a fork PR and write to releases or PR descriptions. The build workflow runs PR code with read-only permissions. The publish workflow runs later from the default branch with write permissions and never checks out or runs PR code.

</div>

## Custom blueprints

Use Blueprints to configure the Playground environment. You can install companion plugins, set WordPress options, import content, pin PHP and WordPress versions, open a specific page, or log in as an admin user.

For a no-build preview, provide a full Blueprint with the direct action:

```yaml
- uses: WordPress/action-wp-playground-pr-preview@v4
  with:
      blueprint: |
          {
            "$schema": "https://playground.wordpress.net/blueprint-schema.json",
            "preferredVersions": { "php": "8.3", "wp": "6.6" },
            "steps": [
              {
                "step": "installPlugin",
                "pluginData": {
                  "resource": "git:directory",
                  "url": "https://github.com/${{ github.repository }}.git",
                  "ref": "${{ github.event.pull_request.head.ref }}",
                  "path": "/"
                },
                "options": { "activate": true }
              },
              {
                "step": "installPlugin",
                "pluginData": {
                  "resource": "wordpress.org/plugins",
                  "slug": "woocommerce"
                },
                "options": { "activate": true }
              },
              { "step": "login", "username": "admin" }
            ]
          }
      github-token: ${{ secrets.GITHUB_TOKEN }}
```

Or reference a hosted Blueprint:

```yaml
- uses: WordPress/action-wp-playground-pr-preview@v4
  with:
      blueprint-url: https://example.com/path/to/blueprint.json
      github-token: ${{ secrets.GITHUB_TOKEN }}
```

Choose the Blueprint input based on where the JSON comes from:

- Use `blueprint` when the direct action or publish workflow can include the full JSON string.
- Use `blueprint-url` with the direct action when the JSON is already hosted at a public URL.
- Use `blueprint-from-build` in `preview-build.yml` together with `blueprint-from-artifact: true` in `preview-publish.yml` when the build workflow generates `blueprint.json` dynamically.

See [Blueprints documentation](/blueprints) for all available steps and configuration options.

## Built artifacts with a custom blueprint

Use a custom Blueprint in the publish workflow when a built preview needs more than the default “install and activate” behavior. Common reasons include installing multiple ZIP files, opening a specific admin page, installing PHP extension bundles, or logging in automatically.

Put `artifacts` and `build-command` under `jobs.build.with` in `.github/workflows/pr-preview-build.yml`:

```yaml
jobs:
    build:
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4
        with:
            artifacts: my-plugin=build/my-plugin.zip
            php-version: '8.2'
            build-command: |
                set -euo pipefail
                composer install --no-dev --optimize-autoloader --no-interaction
                mkdir -p build/my-plugin
                rsync -a --delete \
                    --exclude='.git' \
                    --exclude='.github' \
                    --exclude='build' \
                    ./ build/my-plugin/
                ( cd build && zip -qr my-plugin.zip my-plugin )
```

Then, in `.github/workflows/pr-preview-publish.yml`, put `blueprint` under `jobs.publish.with` in place of `kind`. The publish workflow accepts exactly one of `kind`, `blueprint`, and `blueprint-from-artifact`:

```yaml
jobs:
    publish:
        permissions:
            contents: write
            pull-requests: write
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-publish.yml@v4
        with:
            blueprint: |
                {
                  "$schema": "https://playground.wordpress.net/blueprint-schema.json",
                  "landingPage": "/wp-admin/admin.php?page=my-plugin",
                  "steps": [
                    { "step": "login", "username": "admin", "password": "password" },
                    {
                      "step": "installPlugin",
                      "pluginData": {
                        "resource": "url",
                        "url": "{{ARTIFACT_URL:my-plugin}}"
                      },
                      "options": { "activate": true }
                    }
                  ]
                }
```

`{{ARTIFACT_URL:my-plugin}}` is replaced with the public URL of the matching ZIP. The name must match the left side of the corresponding `artifacts` entry.

For a theme ZIP, use `installTheme` with `themeData`. Custom Blueprints must use `pluginData` or `themeData` to satisfy the current Blueprint schema; the older `pluginZipFile` and `themeZipFile` fields are deprecated.

For a monorepo with multiple plugins or themes, add one `artifacts` entry per ZIP and reference each one with `{{ARTIFACT_URL:<name>}}` in the Blueprint.

## Button placement and templates

By default, the action updates the PR description (`mode: append-to-description`). To post as a comment instead:

```yaml
with:
    plugin-path: .
    mode: comment
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

In the build-step setup, pass `mode: comment` to `preview-publish.yml` instead.

Customize the PR description with `description-template`:

```yaml
with:
    plugin-path: .
    description-template: |
        ### Test this PR in WordPress Playground

        {{PLAYGROUND_BUTTON}}

        **Branch:** {{PR_HEAD_REF}} · **Plugin:** `{{PLUGIN_SLUG}}`
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

Available variables include `{{PLAYGROUND_BUTTON}}`, `{{PLAYGROUND_URL}}`, `{{PR_NUMBER}}`, `{{PR_TITLE}}`, `{{PR_HEAD_REF}}`, `{{PLUGIN_SLUG}}`, and `{{THEME_SLUG}}`.

The action restores the button if it is removed from the PR description. To prevent restoration:

```yaml
with:
    plugin-path: .
    restore-button-if-removed: false
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

## Checklist for using a coding agent

If you ask an LLM or coding agent to add PR previews to a repository, tell it to inspect the repository before choosing a setup.

Suggested prompt:

```text
Add WordPress/action-wp-playground-pr-preview@v4 to this repository.
First inspect whether the WordPress plugin or theme can run directly from the repository checkout, or whether CI must build files first.
If no build step is needed, add one pull_request workflow using plugin-path or theme-path.
If a build step is needed, add the two-workflow preview-build.yml / preview-publish.yml setup.
Use the smallest working configuration. Preserve existing CI. Do not use pull_request_target.
After editing, verify that any artifacts path listed in artifacts: is actually created by build-command.
```

When reviewing the result, check that:

- `secrets.GITHUB_TOKEN` is referenced but not created manually.
- Direct action usage appears under `jobs.<job_id>.steps[].uses`.
- Reusable workflow usage appears under `jobs.<job_id>.uses`.
- Build and publish workflows use the same version, for example `@v4`.
- Every `artifacts` entry has the form `name=path/to/file.zip`, and the build command creates that exact ZIP path.
- Plugin and theme ZIPs extract to slug-named folders, not directly to files at the ZIP root.
- The workflow does not use `pull_request_target`.

## Troubleshooting

**`Invalid workflow file` or `jobs.<id>.uses` error:** Check whether you are using the direct action or a reusable workflow. `WordPress/action-wp-playground-pr-preview@v4` belongs under `jobs.<job_id>.steps[].uses`. `WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4` and `preview-publish.yml@v4` belong under `jobs.<job_id>.uses`.

**The publish workflow run is `startup_failure` with no logs:** The reusable publish workflow needs `contents: write` and `pull-requests: write`. Grant those permissions to the publish job, either with a top-level `permissions:` block that the job inherits or with `jobs.publish.permissions:`. The example above includes both so later workflow edits cannot accidentally narrow the publish job permissions.

**Button not appearing:** In the build-step setup, the publish workflow must exist on the default branch, because `workflow_run` only starts workflows from there. Check the Actions tab for errors and confirm the calling workflow grants `pull-requests: write`.

**`Resource not accessible by integration`:** The workflow calling the action cannot write to the pull request. For same-repository PRs, add `permissions: pull-requests: write`. For public fork PRs, use the two-workflow build-step setup.

**Button appears but preview fails to load or 404s:** For built-artifact workflows, check that the build uploaded the expected ZIP and that the `ci-artifacts` release is a prerelease, not a draft. New v4 setups create a prerelease automatically, but older draft releases may need to be converted once.

**Plugin needs Composer or npm build output and shows up empty:** The workflow is probably using `plugin-path:` directly. That path uses `git:directory`, so Playground receives the repository files without running a build step. Switch to the build-step setup.

**Plugin or theme is missing after install:** Check the ZIP shape. Plugin and theme ZIPs should extract to a slug-named folder, such as `my-plugin/my-plugin.php`, not directly to files at the ZIP root.

**`git diff origin/$GITHUB_BASE_REF...HEAD` fails with “no merge base”:** The default checkout is shallow. Set `fetch-depth: 0` on the build reusable workflow input.

**`plugin-path` or `theme-path` resolves to an empty directory:** The path is relative to the repository root, not to the workflow file. Use `.` for repo-root plugins or themes, or a path like `plugins/my-plugin` for subdirectories.

**Preview fails with `PHP.run()` exit code 255 and no stderr:** This is usually a fatal error during plugin activation, often from missing Composer dependencies. Switch to the build-step setup or check what your `build-command` produces. The build workflow logs `unzip -l` for the final artifact.

More: [action-wp-playground-pr-preview documentation](https://wordpress.github.io/action-wp-playground-pr-preview/)

## Other ways of previewing a git repository

<iframe width="800" src="https://www.youtube.com/embed/2VQkCPYyabQ?si=g5zkAZelHZ9bkN1X" title="Previewing GitHub branches with WordPress Playground" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Examples

- [action-wp-playground-pr-preview examples](https://wordpress.github.io/action-wp-playground-pr-preview/#see-it-live) - Live repositories using the v4 workflows
- [WordPress/blueprints](https://github.com/WordPress/blueprints/pull/155) - Blueprint previews

## Next steps

- Add demo content ([guide](/guides/providing-content-for-your-demo))
- Create custom blueprints ([docs](/blueprints))






**Marathi translation**

---
title: GitHub Actions वापरून PR प्रीव्ह्यू बटणे जोडणे
slug: /guides/github-action-pr-preview
description: तुमच्या WordPress प्लगइन किंवा थीमसाठी pull request मध्ये Playground प्रीव्ह्यू बटणे आपोआप जोडा.
---

Playground PR Preview action तुमच्या pull request मध्ये एक प्रीव्ह्यू बटण जोडते. बटणावर क्लिक केल्यावर Playground सुरू होते आणि तुमचा प्लगइन किंवा थीम PR ब्रँचमधून इंस्टॉल केलेला असतो:

![PR प्रीव्ह्यू बटण](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/try-it-in-playground.webp)

तुमच्या रिपॉझिटरीला साजेशा सेटअपपासून सुरुवात करा:

| तुमची रिपॉझिटरी                                                           | हा सेटअप वापरा                                                                  |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| प्लगइन किंवा थीम थेट रिपॉझिटरी चेकआउटमधून चालते                           | [बिल्ड स्टेप नाही {No build step}](#no-build-step)                              |
| प्लगइन किंवा थीमसाठी आधी Composer, npm, Vite किंवा दुसरी बिल्ड कमांड लागते | [बिल्ड स्टेपसह {With a build step}](#with-a-build-step)                         |
| पब्लिक फोर्क PR साठी प्रीव्ह्यू चालणे आवश्यक आहे                          | [बिल्ड स्टेपसह {With a build step}](#with-a-build-step)                         |
| खाजगी (private) रिपॉझिटरी                                                 | डीफॉल्ट सेटअप पुरेसा नाही; Playground ला सार्वजनिक, अनऑथेंटिकेटेड URL लागतात.   |

खात्री नसेल, तर pull request मध्ये कमिट केलेल्या फाइल्स जशाच्या तशा WordPress ने चालवायच्या असतील तेव्हाच बिल्ड-नसलेला सेटअप वापरा. CI ला आधी काही तयार (generate) करावे लागत असेल, तर बिल्ड-स्टेप सेटअप वापरा.

संपूर्ण कॉन्फिगरेशन पर्याय, रेसिपी आणि संदर्भ तक्त्यांसाठी [action-wp-playground-pr-preview दस्तऐवजीकरण {action-wp-playground-pr-preview documentation}](https://wordpress.github.io/action-wp-playground-pr-preview/) पहा.

## हे कसे कार्य करते

Playground ब्राउझरमध्ये WordPress चालवते. Playground जे काही इंस्टॉल करते, उदा. प्लगइन ZIP, थीम ZIP किंवा WXR फाइल, ते कोणीतरी प्रीव्ह्यू बटणावर क्लिक करते तेव्हा सार्वजनिक URL वर उपलब्ध असणे आवश्यक आहे.

Action दोन URL पद्धती वापरते:

- `git:directory`: Playground pull request ref वरून रिपॉझिटरी fetch करते. बिल्ड-नसलेल्या सेटअपसाठी हे वापरा.
- Release assets: CI ZIP फाइल्स बनवते आणि सार्वजनिक `ci-artifacts` prerelease वर अपलोड करते. प्रीव्ह्यूसाठी Composer dependencies, npm आउटपुट, कंपाइल केलेले assets किंवा इतर generate केलेल्या फाइल्स लागत असतील तेव्हा हे वापरा.

<div class="callout callout-warning">

**Action आणि reusable workflows वेगवेगळ्या ठिकाणी वापरा**

थेट action, `WordPress/action-wp-playground-pr-preview@v4`, ही नियमित GitHub Action आहे. तिचा संदर्भ `jobs.<job_id>.steps[].uses` अंतर्गत step म्हणून द्या.

बिल्ड-स्टेप सेटअप reusable workflows वापरतो: `preview-build.yml@v4` आणि `preview-publish.yml@v4`. त्यांचा संदर्भ job स्तरावर `jobs.<job_id>.uses` अंतर्गत द्या.

</div>

## बिल्ड स्टेप नाही {#no-build-step}

तुमचा प्लगइन किंवा थीम थेट रिपॉझिटरी चेकआउटमधून चालू शकत असेल, म्हणजे Composer install, npm build किंवा asset pipeline नसेल, तर हा सेटअप वापरा.

`.github/workflows/pr-preview.yml` तयार करा:

```yaml
name: PR Preview
on:
    pull_request:
        types: [opened, synchronize, reopened, edited]

jobs:
    preview:
        runs-on: ubuntu-latest
        permissions:
            contents: read
            pull-requests: write
        steps:
            - uses: WordPress/action-wp-playground-pr-preview@v4
              with:
                  plugin-path: .
                  github-token: ${{ secrets.GITHUB_TOKEN }}
```

थीमसाठी `plugin-path: .` ऐवजी `theme-path: .` वापरा:

```yaml
with:
    theme-path: .
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

प्लगइन किंवा थीम रिपॉझिटरी रूटमध्ये नसेल, तर सबडिरेक्टरी वापरा:

```yaml
with:
    plugin-path: plugins/my-plugin
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

तुम्हाला `secrets.GITHUB_TOKEN` तयार करण्याची गरज नाही; GitHub ते आपोआप पुरवते. `permissions` ब्लॉक त्या टोकनला या action साठी आवश्यक असलेला अ‍ॅक्सेस देतो.

Pull request उघडा. Action PR वर्णनात (description) एक managed Preview बटण ब्लॉक अपडेट करते. बटणावर क्लिक केल्यावर Playground उघडते आणि तुमचा प्लगइन किंवा थीम pull request ref वरून इंस्टॉल व अ‍ॅक्टिव्हेट केलेला असतो.

<div class="callout callout-warning">

**फोर्क PR बद्दल टीप**

हा एका-workflow चा सेटअप त्याच रिपॉझिटरीतील PR साठी सर्वात सोपा आहे. पब्लिक फोर्क PR ना सहसा read-only `GITHUB_TOKEN` मिळते, त्यामुळे action ला PR वर्णन संपादित करता येणार नाही. फोर्क योगदानकर्त्यांसाठी प्रीव्ह्यू चालायला हवेत, तर बिल्ड कमांड फक्त ZIP बनवत असली तरी [बिल्ड-स्टेप सेटअप {build-step setup}](#with-a-build-step) वापरा.

write permissions सह PR कोड चालवण्यासाठी हा workflow `pull_request_target` वर बदलू नका.

</div>

## बिल्ड स्टेपसह {#with-a-build-step}

प्रीव्ह्यूसाठी generate केलेल्या फाइल्स लागत असतील, जसे Composer dependencies, npm किंवा Vite bundles, किंवा इतर बिल्ड आउटपुट, तर हा सेटअप वापरा. पब्लिक फोर्क PR ना प्रीव्ह्यू चालण्यासाठी हा सुरक्षित मार्गही देतो.

दोन workflow फाइल्स तयार करा:

- बिल्ड workflow: तो read-only permissions सह `pull_request` वर चालतो, तुमची बिल्ड कमांड चालवतो आणि ZIP फाइल्स GitHub Actions artifact म्हणून अपलोड करतो.
- पब्लिश workflow: बिल्ड यशस्वी झाल्यानंतर `workflow_run` वर चालतो, त्या ZIP फाइल्स सार्वजनिक release URL वर अपलोड करतो, Blueprint तयार करतो आणि प्रीव्ह्यू बटण पोस्ट करतो.

### बिल्ड workflow

`.github/workflows/pr-preview-build.yml` तयार करा:

```yaml
name: PR Preview - Build
on:
    pull_request:
        types: [opened, synchronize, reopened, edited]

jobs:
    build:
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4
        with:
            artifacts: my-plugin=build/my-plugin.zip
            node-version: '20'
            build-command: |
                npm ci
                npm run build:plugin-zip
```

`artifacts: my-plugin=build/my-plugin.zip` मध्ये `my-plugin` हे artifact चे नाव आहे आणि `build/my-plugin.zip` ही ZIP फाइल तुमच्या `build-command` ने तयार केली पाहिजे. ZIP काढल्यावर प्लगइन किंवा थीमच्या slug नावाचा फोल्डर तयार व्हायला हवा, जसे `my-plugin/my-plugin.php`; फाइल्स थेट ZIP च्या रूटमध्ये नसाव्यात.

### पब्लिश workflow

`.github/workflows/pr-preview-publish.yml` तयार करा:

```yaml
name: PR Preview - Publish
on:
    workflow_run:
        workflows: ['PR Preview - Build']
        types: [completed]

permissions:
    contents: write
    pull-requests: write

jobs:
    publish:
        permissions:
            contents: write
            pull-requests: write
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-publish.yml@v4
        with:
            kind: plugin
```

एका थीम ZIP साठी `kind: theme` वापरा. अनेक ZIP किंवा अतिरिक्त सेटअप steps साठी `kind` ऐवजी custom `blueprint:` वापरा, जसे [कस्टम blueprint सह बिल्ट artifacts {Built artifacts with a custom blueprint}](#built-artifacts-with-a-custom-blueprint) मध्ये दाखवले आहे.

Pull request उघडा. बिल्ड workflow तुमची बिल्ड कमांड चालवतो. तो यशस्वी झाल्यावर पब्लिश workflow `ci-artifacts` prerelease तयार किंवा अपडेट करतो, बिल्ट ZIP अपलोड करतो आणि PR वर्णनात Preview बटण जोडतो.

<div class="callout callout-info">

**दोन workflow फाइल्स का?**

GitHub एकाच workflow ला फोर्क PR मधील अविश्वसनीय कोड सुरक्षितपणे चालवू देत नाही आणि त्याच वेळी releases किंवा PR वर्णनांवर लिहूही देत नाही. बिल्ड workflow PR कोड read-only permissions सह चालवतो. पब्लिश workflow नंतर default ब्रँचवरून write permissions सह चालतो आणि PR कोड कधीही checkout किंवा run करत नाही.

</div>

## कस्टम blueprints

Playground एन्व्हायर्नमेंट कॉन्फिगर करण्यासाठी Blueprints वापरा. तुम्ही सोबतचे (companion) प्लगइन इंस्टॉल करू शकता, WordPress options सेट करू शकता, कंटेंट इम्पोर्ट करू शकता, PHP आणि WordPress आवृत्त्या निश्चित करू शकता, विशिष्ट पेज उघडू शकता किंवा admin युजर म्हणून लॉग इन करू शकता.

बिल्ड-नसलेल्या प्रीव्ह्यूसाठी, थेट action सह पूर्ण Blueprint द्या:

```yaml
- uses: WordPress/action-wp-playground-pr-preview@v4
  with:
      blueprint: |
          {
            "$schema": "https://playground.wordpress.net/blueprint-schema.json",
            "preferredVersions": { "php": "8.3", "wp": "6.6" },
            "steps": [
              {
                "step": "installPlugin",
                "pluginData": {
                  "resource": "git:directory",
                  "url": "https://github.com/${{ github.repository }}.git",
                  "ref": "${{ github.event.pull_request.head.ref }}",
                  "path": "/"
                },
                "options": { "activate": true }
              },
              {
                "step": "installPlugin",
                "pluginData": {
                  "resource": "wordpress.org/plugins",
                  "slug": "woocommerce"
                },
                "options": { "activate": true }
              },
              { "step": "login", "username": "admin" }
            ]
          }
      github-token: ${{ secrets.GITHUB_TOKEN }}
```

किंवा होस्ट केलेला Blueprint वापरा:

```yaml
- uses: WordPress/action-wp-playground-pr-preview@v4
  with:
      blueprint-url: https://example.com/path/to/blueprint.json
      github-token: ${{ secrets.GITHUB_TOKEN }}
```

JSON कुठून येतो त्यानुसार Blueprint इनपुट निवडा:

- थेट action किंवा पब्लिश workflow मध्ये पूर्ण JSON string देता येत असेल तेव्हा `blueprint` वापरा.
- JSON आधीच सार्वजनिक URL वर होस्ट केलेला असेल तेव्हा थेट action सह `blueprint-url` वापरा.
- बिल्ड workflow `blueprint.json` डायनॅमिकली generate करत असेल तेव्हा `preview-build.yml` मध्ये `blueprint-from-build` आणि `preview-publish.yml` मध्ये `blueprint-from-artifact: true` एकत्र वापरा.

सर्व उपलब्ध steps आणि कॉन्फिगरेशन पर्यायांसाठी [Blueprints दस्तऐवजीकरण {Blueprints documentation}](/blueprints) पहा.

## कस्टम blueprint सह बिल्ट artifacts {#built-artifacts-with-a-custom-blueprint}

बिल्ट प्रीव्ह्यूला डीफॉल्ट "इंस्टॉल आणि अ‍ॅक्टिव्हेट" वर्तनापेक्षा जास्त हवे असेल, तेव्हा पब्लिश workflow मध्ये custom Blueprint वापरा. सामान्य कारणे: अनेक ZIP फाइल्स इंस्टॉल करणे, विशिष्ट admin पेज उघडणे, PHP extension bundles इंस्टॉल करणे किंवा आपोआप लॉग इन करणे.

`artifacts` आणि `build-command` हे `.github/workflows/pr-preview-build.yml` मध्ये `jobs.build.with` अंतर्गत ठेवा:

```yaml
jobs:
    build:
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4
        with:
            artifacts: my-plugin=build/my-plugin.zip
            php-version: '8.2'
            build-command: |
                set -euo pipefail
                composer install --no-dev --optimize-autoloader --no-interaction
                mkdir -p build/my-plugin
                rsync -a --delete \
                    --exclude='.git' \
                    --exclude='.github' \
                    --exclude='build' \
                    ./ build/my-plugin/
                ( cd build && zip -qr my-plugin.zip my-plugin )
```

त्यानंतर `.github/workflows/pr-preview-publish.yml` मध्ये `kind` च्या जागी `jobs.publish.with` अंतर्गत `blueprint` ठेवा. पब्लिश workflow `kind`, `blueprint` आणि `blueprint-from-artifact` पैकी नेमका एकच स्वीकारतो:

```yaml
jobs:
    publish:
        permissions:
            contents: write
            pull-requests: write
        uses: WordPress/action-wp-playground-pr-preview/.github/workflows/preview-publish.yml@v4
        with:
            blueprint: |
                {
                  "$schema": "https://playground.wordpress.net/blueprint-schema.json",
                  "landingPage": "/wp-admin/admin.php?page=my-plugin",
                  "steps": [
                    { "step": "login", "username": "admin", "password": "password" },
                    {
                      "step": "installPlugin",
                      "pluginData": {
                        "resource": "url",
                        "url": "{{ARTIFACT_URL:my-plugin}}"
                      },
                      "options": { "activate": true }
                    }
                  ]
                }
```

`{{ARTIFACT_URL:my-plugin}}` च्या जागी संबंधित ZIP चा सार्वजनिक URL येतो. हे नाव संबंधित `artifacts` एंट्रीच्या डाव्या बाजूच्या नावाशी जुळले पाहिजे.

थीम ZIP साठी `themeData` सह `installTheme` वापरा. सध्याच्या Blueprint schema प्रमाणे custom Blueprints मध्ये `pluginData` किंवा `themeData` वापरणे आवश्यक आहे; जुनी `pluginZipFile` आणि `themeZipFile` फील्ड्स deprecated आहेत.

अनेक प्लगइन किंवा थीम असलेल्या monorepo साठी प्रत्येक ZIP साठी एक `artifacts` एंट्री जोडा आणि Blueprint मध्ये प्रत्येकाचा संदर्भ `{{ARTIFACT_URL:<name>}}` ने द्या.

## बटणाचे स्थान आणि टेम्पलेट्स

डीफॉल्टनुसार action PR वर्णन अपडेट करते (`mode: append-to-description`). त्याऐवजी कमेंट म्हणून पोस्ट करण्यासाठी:

```yaml
with:
    plugin-path: .
    mode: comment
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

बिल्ड-स्टेप सेटअपमध्ये `mode: comment` हे `preview-publish.yml` ला द्या.

`description-template` वापरून PR वर्णन कस्टमाइझ करा:

```yaml
with:
    plugin-path: .
    description-template: |
        ### Test this PR in WordPress Playground

        {{PLAYGROUND_BUTTON}}

        **Branch:** {{PR_HEAD_REF}} · **Plugin:** `{{PLUGIN_SLUG}}`
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

उपलब्ध व्हेरिएबल्समध्ये `{{PLAYGROUND_BUTTON}}`, `{{PLAYGROUND_URL}}`, `{{PR_NUMBER}}`, `{{PR_TITLE}}`, `{{PR_HEAD_REF}}`, `{{PLUGIN_SLUG}}` आणि `{{THEME_SLUG}}` यांचा समावेश आहे.

PR वर्णनातून बटण काढले गेले तर action ते पुन्हा पुनर्संचयित करते. हे थांबवण्यासाठी:

```yaml
with:
    plugin-path: .
    restore-button-if-removed: false
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

## कोडिंग एजंट वापरण्यासाठी चेकलिस्ट

रिपॉझिटरीमध्ये PR प्रीव्ह्यू जोडण्यासाठी तुम्ही LLM किंवा कोडिंग एजंटला सांगत असाल, तर सेटअप निवडण्यापूर्वी त्याने रिपॉझिटरी तपासावी असे सांगा.

सुचवलेला प्रॉम्प्ट:

```text
Add WordPress/action-wp-playground-pr-preview@v4 to this repository.
First inspect whether the WordPress plugin or theme can run directly from the repository checkout, or whether CI must build files first.
If no build step is needed, add one pull_request workflow using plugin-path or theme-path.
If a build step is needed, add the two-workflow preview-build.yml / preview-publish.yml setup.
Use the smallest working configuration. Preserve existing CI. Do not use pull_request_target.
After editing, verify that any artifacts path listed in artifacts: is actually created by build-command.
```

निकाल तपासताना खालील गोष्टी पडताळा:

- `secrets.GITHUB_TOKEN` चा संदर्भ दिलेला आहे, पण ते स्वतः तयार केलेले नाही.
- थेट action चा वापर `jobs.<job_id>.steps[].uses` अंतर्गत आहे.
- Reusable workflow चा वापर `jobs.<job_id>.uses` अंतर्गत आहे.
- बिल्ड आणि पब्लिश workflows एकाच आवृत्तीचे आहेत, उदा. `@v4`.
- प्रत्येक `artifacts` एंट्री `name=path/to/file.zip` या स्वरूपात आहे आणि बिल्ड कमांड नेमका तोच ZIP पाथ तयार करते.
- प्लगइन आणि थीम ZIP काढल्यावर slug नावाचे फोल्डर तयार होतात, फाइल्स थेट ZIP च्या रूटमध्ये नसतात.
- Workflow मध्ये `pull_request_target` वापरलेले नाही.

## समस्यानिवारण (Troubleshooting)

**`Invalid workflow file` किंवा `jobs.<id>.uses` एरर:** तुम्ही थेट action वापरत आहात की reusable workflow ते तपासा. `WordPress/action-wp-playground-pr-preview@v4` हे `jobs.<job_id>.steps[].uses` अंतर्गत येते. `WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4` आणि `preview-publish.yml@v4` हे `jobs.<job_id>.uses` अंतर्गत येतात.

**पब्लिश workflow रन `startup_failure` दाखवतो आणि लॉग नाहीत:** Reusable पब्लिश workflow ला `contents: write` आणि `pull-requests: write` लागतात. ह्या permissions पब्लिश job ला द्या, एकतर job ज्याचा वारसा घेईल अशा टॉप-लेव्हल `permissions:` ब्लॉकने किंवा `jobs.publish.permissions:` ने. वरील उदाहरणात दोन्ही आहेत, जेणेकरून नंतरच्या workflow बदलांमुळे पब्लिश job च्या permissions चुकून कमी होणार नाहीत.

**बटण दिसत नाही:** बिल्ड-स्टेप सेटअपमध्ये पब्लिश workflow default ब्रँचवर असणे आवश्यक आहे, कारण `workflow_run` फक्त तिथूनच workflows सुरू करते. Actions टॅबमध्ये एरर तपासा आणि कॉल करणाऱ्या workflow ने `pull-requests: write` दिले आहे याची खात्री करा.

**`Resource not accessible by integration`:** Action कॉल करणारा workflow pull request वर लिहू शकत नाही. त्याच रिपॉझिटरीतील PR साठी `permissions: pull-requests: write` जोडा. पब्लिक फोर्क PR साठी दोन-workflow बिल्ड-स्टेप सेटअप वापरा.

**बटण दिसते पण प्रीव्ह्यू लोड होत नाही किंवा 404 येतो:** बिल्ट-artifact workflows साठी, बिल्डने अपेक्षित ZIP अपलोड केला आहे आणि `ci-artifacts` release हे draft नसून prerelease आहे याची खात्री करा. नवीन v4 सेटअप आपोआप prerelease तयार करतात, पण जुन्या draft releases एकदा convert कराव्या लागू शकतात.

**प्लगइनला Composer किंवा npm बिल्ड आउटपुट लागते आणि तो रिकामा दिसतो:** Workflow बहुधा थेट `plugin-path:` वापरत आहे. तो पाथ `git:directory` वापरतो, म्हणजे Playground ला बिल्ड स्टेप न चालवता रिपॉझिटरी फाइल्स मिळतात. बिल्ड-स्टेप सेटअपवर जा.

**इंस्टॉलनंतर प्लगइन किंवा थीम गायब आहे:** ZIP चा आकार (structure) तपासा. प्लगइन आणि थीम ZIP काढल्यावर slug नावाचा फोल्डर तयार व्हायला हवा, जसे `my-plugin/my-plugin.php`; फाइल्स थेट ZIP च्या रूटमध्ये नसाव्यात.

**`git diff origin/$GITHUB_BASE_REF...HEAD` "no merge base" म्हणून अयशस्वी होते:** डीफॉल्ट चेकआउट shallow असतो. बिल्ड reusable workflow इनपुटवर `fetch-depth: 0` सेट करा.

**`plugin-path` किंवा `theme-path` रिकाम्या डिरेक्टरीकडे निर्देश करतो:** हा पाथ workflow फाइलच्या नव्हे, तर रिपॉझिटरी रूटच्या सापेक्ष असतो. रिपॉझिटरी-रूटमधील प्लगइन किंवा थीमसाठी `.` वापरा, किंवा सबडिरेक्टरीसाठी `plugins/my-plugin` सारखा पाथ वापरा.

**प्रीव्ह्यू `PHP.run()` exit code 255 आणि stderr नसताना अयशस्वी होतो:** सहसा हे प्लगइन अ‍ॅक्टिव्हेशन दरम्यान झालेला fatal error असतो, अनेकदा Composer dependencies नसल्यामुळे. बिल्ड-स्टेप सेटअपवर जा किंवा तुमची `build-command` काय तयार करते ते तपासा. बिल्ड workflow अंतिम artifact साठी `unzip -l` चा लॉग देतो.

अधिक माहिती: [action-wp-playground-pr-preview दस्तऐवजीकरण {action-wp-playground-pr-preview documentation}](https://wordpress.github.io/action-wp-playground-pr-preview/)

## git रिपॉझिटरी प्रीव्ह्यू करण्याचे इतर मार्ग

<iframe width="800" src="https://www.youtube.com/embed/2VQkCPYyabQ?si=g5zkAZelHZ9bkN1X" title="WordPress Playground सह GitHub ब्रँचेसचे प्रीव्ह्यू" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## उदाहरणे

- [action-wp-playground-pr-preview उदाहरणे {action-wp-playground-pr-preview examples}](https://wordpress.github.io/action-wp-playground-pr-preview/#see-it-live) - v4 workflows वापरणाऱ्या लाइव्ह रिपॉझिटरीज
- [WordPress/blueprints](https://github.com/WordPress/blueprints/pull/155) - Blueprint प्रीव्ह्यू

## पुढील पायऱ्या

- डेमो कंटेंट जोडा ([मार्गदर्शक {guide}](/guides/providing-content-for-your-demo))
- कस्टम blueprints तयार करा ([दस्तऐवज {docs}](/blueprints))

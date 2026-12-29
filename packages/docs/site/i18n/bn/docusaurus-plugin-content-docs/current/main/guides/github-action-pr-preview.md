---
title: GitHub Actions-এর মাধ্যমে PR প্রিভিউ বাটন যোগ করা
slug: /guides/github-action-pr-preview
description: আপনার WordPress প্লাগইন বা থিমের পুল রিকোয়েস্টগুলোতে স্বয়ংক্রিয়ভাবে Playground প্রিভিউ বাটন যোগ করুন।
---

<!--
The Playground PR Preview action adds a preview button to your pull requests. Clicking the button launches Playground with your plugin or theme installed from the PR branch:
-->

Playground PR Preview অ্যাকশনটি আপনার পুল রিকোয়েস্টগুলোতে একটি প্রিভিউ বাটন যোগ করে। বাটনটিতে ক্লিক করলে PR ব্রাঞ্চ থেকে আপনার প্লাগইন বা থিম ইনস্টল করা অবস্থায় Playground চালু হয়:

<!--
![PR Preview Button](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/try-it-in-playground.webp)
-->

![PR প্রিভিউ বাটন](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/try-it-in-playground.webp)

<!--
Start with the setup that matches your repository:
-->

আপনার রিপোজিটরির সাথে মানানসই সেটআপ দিয়ে শুরু করুন:

<!--
| Your repository                                                           | Use this setup                                                                  |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Plugin or theme works directly from the repository checkout               | [No build step](#no-build-step)                                                 |
| Plugin or theme needs Composer, npm, Vite, or another build command first | [With a build step](#with-a-build-step)                                         |
| Public fork PRs need working previews                                     | [With a build step](#with-a-build-step)                                         |
| Private repository                                                        | The default setup is not enough; Playground needs public, unauthenticated URLs. |
-->

| আপনার রিপোজিটরি                                                                | এই সেটআপটি ব্যবহার করুন                                                                         |
| ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| প্লাগইন বা থিম সরাসরি রিপোজিটরি চেকআউট থেকেই কাজ করে                            | [বিল্ড ধাপ ছাড়া](#no-build-step)                                                               |
| প্লাগইন বা থিমের জন্য প্রথমে Composer, npm, Vite বা অন্য কোনো বিল্ড কমান্ড প্রয়োজন হয় | [বিল্ড ধাপসহ](#with-a-build-step)                                                              |
| পাবলিক ফোর্ক PR-গুলোর জন্য কার্যকর প্রিভিউ প্রয়োজন                                   | [বিল্ড ধাপসহ](#with-a-build-step)                                                              |
| প্রাইভেট রিপোজিটরি                                                              | ডিফল্ট সেটআপ যথেষ্ট নয়; Playground-এর জন্য পাবলিক ও প্রমাণীকরণবিহীন (unauthenticated) URL প্রয়োজন। |

<!--
If you are not sure, use the no-build setup only when the files committed to the pull request are exactly the files WordPress should run. If CI must generate anything first, use the build-step setup.
-->

আপনি যদি নিশ্চিত না হন, তবে কেবল তখনই বিল্ড-বিহীন সেটআপ ব্যবহার করুন যখন পুল রিকোয়েস্টে কমিট করা ফাইলগুলো ঠিক সেই ফাইলই হয় যা WordPress-এর চালানো উচিত। আর যদি CI-কে আগে কিছু তৈরি করতে হয়, তবে বিল্ড-ধাপসহ সেটআপ ব্যবহার করুন।

<!--
For complete configuration options, recipes, and reference tables, see the [action-wp-playground-pr-preview documentation](https://wordpress.github.io/action-wp-playground-pr-preview/).
-->

সম্পূর্ণ কনফিগারেশন অপশন, রেসিপি এবং রেফারেন্স টেবিলের জন্য [action-wp-playground-pr-preview ডকুমেন্টেশন](https://wordpress.github.io/action-wp-playground-pr-preview/) দেখুন।

<!--
## How it works
-->

## এটি কীভাবে কাজ করে {#how-it-works}

<!--
Playground runs WordPress in the browser. Anything Playground installs, such as a plugin ZIP, theme ZIP, or WXR file, must be available at a public URL when someone clicks the preview button.

The action uses two URL strategies:

- `git:directory`: Playground fetches the repository at the pull request ref. Use this for the no-build setup.
- Release assets: CI builds ZIP files and uploads them to a public `ci-artifacts` prerelease. Use this when the preview needs Composer dependencies, npm output, compiled assets, or any other generated files.
-->

Playground ব্রাউজারে WordPress চালায়। কেউ যখন প্রিভিউ বাটনে ক্লিক করে, তখন Playground যা কিছু ইনস্টল করে—যেমন প্লাগইন ZIP, থিম ZIP বা WXR ফাইল—তা একটি পাবলিক URL-এ উপলব্ধ থাকতে হয়।

অ্যাকশনটি দুটি URL কৌশল ব্যবহার করে:

- `git:directory`: Playground পুল রিকোয়েস্টের ref অনুযায়ী রিপোজিটরি ফেচ করে। বিল্ড-বিহীন সেটআপের জন্য এটি ব্যবহার করুন।
- রিলিজ অ্যাসেট: CI ZIP ফাইল তৈরি করে এবং সেগুলো একটি পাবলিক `ci-artifacts` প্রি-রিলিজে আপলোড করে। প্রিভিউয়ের জন্য Composer ডিপেন্ডেন্সি, npm আউটপুট, কম্পাইল করা অ্যাসেট বা অন্য কোনো জেনারেটেড ফাইলের প্রয়োজন হলে এটি ব্যবহার করুন।

<!--
<div class="callout callout-warning">

**Use the action and reusable workflows in different places**

The direct action, `WordPress/action-wp-playground-pr-preview@v4`, is a regular GitHub Action. Reference it as a step under `jobs.<job_id>.steps[].uses`.

The build-step setup uses reusable workflows, `preview-build.yml@v4` and `preview-publish.yml@v4`. Reference those at the job level under `jobs.<job_id>.uses`.

</div>
-->

<div class="callout callout-warning">

**অ্যাকশন এবং রিইউজেবল ওয়ার্কফ্লো আলাদা জায়গায় ব্যবহার করুন**

সরাসরি অ্যাকশন, `WordPress/action-wp-playground-pr-preview@v4`, হলো একটি সাধারণ GitHub Action। এটিকে `jobs.<job_id>.steps[].uses`-এর অধীনে একটি ধাপ হিসেবে রেফারেন্স করুন।

বিল্ড-ধাপ সেটআপটি রিইউজেবল ওয়ার্কফ্লো `preview-build.yml@v4` এবং `preview-publish.yml@v4` ব্যবহার করে। এগুলোকে জব স্তরে `jobs.<job_id>.uses`-এর অধীনে রেফারেন্স করুন।

</div>

<!--
## No build step
-->

## বিল্ড ধাপ ছাড়া {#no-build-step}

<!--
Use this setup when your plugin or theme can run directly from the repository checkout, with no Composer install, npm build, or asset pipeline.

Create `.github/workflows/pr-preview.yml`:
-->

যখন আপনার প্লাগইন বা থিম কোনো Composer install, npm build বা অ্যাসেট পাইপলাইন ছাড়াই সরাসরি রিপোজিটরি চেকআউট থেকে চলতে পারে, তখন এই সেটআপটি ব্যবহার করুন।

`.github/workflows/pr-preview.yml` তৈরি করুন:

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

<!--
Use `theme-path: .` instead of `plugin-path: .` for a theme:
-->

থিমের ক্ষেত্রে `plugin-path: .`-এর পরিবর্তে `theme-path: .` ব্যবহার করুন:

```yaml
with:
    theme-path: .
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
Use a subdirectory when the plugin or theme is not at the repository root:
-->

প্লাগইন বা থিমটি রিপোজিটরির রুটে না থাকলে একটি সাবডিরেক্টরি ব্যবহার করুন:

```yaml
with:
    plugin-path: plugins/my-plugin
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
You do not need to create `secrets.GITHUB_TOKEN`; GitHub provides it automatically. The `permissions` block gives that token the access this action needs.

Open a pull request. The action updates the PR description with a managed Preview button block. Clicking the button opens Playground with your plugin or theme installed and activated from the pull request ref.
-->

আপনার আলাদা করে `secrets.GITHUB_TOKEN` তৈরি করার প্রয়োজন নেই; GitHub স্বয়ংক্রিয়ভাবে এটি সরবরাহ করে। `permissions` ব্লকটি ওই টোকেনকে অ্যাকশনটির প্রয়োজনীয় অ্যাক্সেস প্রদান করে।

একটি পুল রিকোয়েস্ট খুলুন। অ্যাকশনটি PR বিবরণে একটি পরিচালিত (managed) প্রিভিউ বাটন ব্লক আপডেট করবে। বাটনটিতে ক্লিক করলে পুল রিকোয়েস্ট ref থেকে আপনার প্লাগইন বা থিম ইনস্টল ও সক্রিয় অবস্থায় Playground খুলবে।

<!--
<div class="callout callout-warning">

**Fork PR note**

This one-workflow setup is simplest for same-repository PRs. Public fork PRs usually receive a read-only `GITHUB_TOKEN`, so the action may be unable to edit the PR description. If fork contributors need working previews, use the [build-step setup](#with-a-build-step) even when the build command only creates a ZIP.

Do not switch this workflow to `pull_request_target` to run PR code with write permissions.

</div>
-->

<div class="callout callout-warning">

**ফোর্ক PR সংক্রান্ত নোট**

একই রিপোজিটরির PR-গুলোর জন্য এই এক-ওয়ার্কফ্লো সেটআপটি সবচেয়ে সহজ। পাবলিক ফোর্ক PR-গুলো সাধারণত কেবল পড়ার যোগ্য (read-only) `GITHUB_TOKEN` পায়, ফলে অ্যাকশনটি PR বিবরণ সম্পাদনা করতে নাও পারে। ফোর্ক কন্ট্রিবিউটরদের জন্য যদি কার্যকর প্রিভিউ প্রয়োজন হয়, তবে বিল্ড কমান্ডটি কেবল একটি ZIP তৈরি করলেও [বিল্ড-ধাপ সেটআপটি](#with-a-build-step) ব্যবহার করুন।

লেখার অনুমতিসহ PR কোড চালানোর জন্য এই ওয়ার্কফ্লোটিকে `pull_request_target`-এ পরিবর্তন করবেন না।

</div>

<!--
## With a build step
-->

## বিল্ড ধাপসহ {#with-a-build-step}

<!--
Use this setup when the preview needs generated files, such as Composer dependencies, npm or Vite bundles, or another build output. It also gives public fork PRs a safe path to working previews.

Create two workflow files:

- A build workflow that runs on `pull_request` with read-only permissions, runs your build command, and uploads ZIP files as a GitHub Actions artifact.
- A publish workflow that runs on `workflow_run` after the build succeeds, uploads those ZIP files to a public release URL, builds a Blueprint, and posts the preview button.
-->

প্রিভিউয়ের জন্য যখন Composer ডিপেন্ডেন্সি, npm বা Vite বান্ডেল কিংবা অন্য কোনো বিল্ড আউটপুটের মতো জেনারেটেড ফাইলের প্রয়োজন হয়, তখন এই সেটআপটি ব্যবহার করুন। এটি পাবলিক ফোর্ক PR-গুলোর জন্য কার্যকর প্রিভিউ দেওয়ার একটি নিরাপদ পথও তৈরি করে।

দুটি ওয়ার্কফ্লো ফাইল তৈরি করুন:

- একটি বিল্ড ওয়ার্কফ্লো যা কেবল পড়ার অনুমতিসহ `pull_request`-এ চলে, আপনার বিল্ড কমান্ড চালায় এবং GitHub Actions আর্টিফ্যাক্ট হিসেবে ZIP ফাইলগুলো আপলোড করে।
- একটি পাবলিশ ওয়ার্কফ্লো যা বিল্ড সফল হওয়ার পর `workflow_run`-এ চলে, সেই ZIP ফাইলগুলো একটি পাবলিক রিলিজ URL-এ আপলোড করে, একটি ব্লুপ্রিন্ট তৈরি করে এবং প্রিভিউ বাটন পোস্ট করে।

<!--
### Build workflow
-->

### বিল্ড ওয়ার্কফ্লো {#build-workflow}

<!--
Create `.github/workflows/pr-preview-build.yml`:
-->

`.github/workflows/pr-preview-build.yml` তৈরি করুন:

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

<!--
In `artifacts: my-plugin=build/my-plugin.zip`, `my-plugin` is the artifact name and `build/my-plugin.zip` is the ZIP file your `build-command` must create. The ZIP should extract to a plugin or theme slug folder, such as `my-plugin/my-plugin.php`, not directly to files at the ZIP root.
-->

`artifacts: my-plugin=build/my-plugin.zip`-এ `my-plugin` হলো আর্টিফ্যাক্টের নাম এবং `build/my-plugin.zip` হলো সেই ZIP ফাইল যা আপনার `build-command`-কে অবশ্যই তৈরি করতে হবে। ZIP-টি আনজিপ করলে ফাইলগুলো সরাসরি ZIP রুটে না গিয়ে `my-plugin/my-plugin.php`-এর মতো একটি প্লাগইন বা থিম স্লাগ ফোল্ডারে এক্সট্র্যাক্ট হওয়া উচিত।

<!--
### Publish workflow
-->

### পাবলিশ ওয়ার্কফ্লো {#publish-workflow}

<!--
Create `.github/workflows/pr-preview-publish.yml`:
-->

`.github/workflows/pr-preview-publish.yml` তৈরি করুন:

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

<!--
Use `kind: theme` for one theme ZIP. For multiple ZIPs or extra setup steps, use a custom `blueprint:` instead of `kind`, as shown in [Built artifacts with a custom blueprint](#built-artifacts-with-a-custom-blueprint).

Open a pull request. The build workflow runs your build command. After it succeeds, the publish workflow creates or updates the `ci-artifacts` prerelease, uploads the built ZIP, and adds a Preview button to the PR description.
-->

একটি থিম ZIP-এর জন্য `kind: theme` ব্যবহার করুন। একাধিক ZIP বা অতিরিক্ত সেটআপ ধাপের জন্য `kind`-এর পরিবর্তে একটি কাস্টম `blueprint:` ব্যবহার করুন, যেমনটি [কাস্টম ব্লুপ্রিন্টসহ বিল্ট আর্টিফ্যাক্ট](#built-artifacts-with-a-custom-blueprint) অংশে দেখানো হয়েছে।

একটি পুল রিকোয়েস্ট খুলুন। বিল্ড ওয়ার্কফ্লোটি আপনার বিল্ড কমান্ড চালায়। সেটি সফল হওয়ার পর, পাবলিশ ওয়ার্কফ্লোটি `ci-artifacts` প্রি-রিলিজ তৈরি বা আপডেট করে, বিল্ট ZIP আপলোড করে এবং PR বিবরণে একটি প্রিভিউ বাটন যোগ করে।

<!--
<div class="callout callout-info">

**Why two workflow files?**

GitHub does not allow one workflow to safely run untrusted code from a fork PR and write to releases or PR descriptions. The build workflow runs PR code with read-only permissions. The publish workflow runs later from the default branch with write permissions and never checks out or runs PR code.

</div>
-->

<div class="callout callout-info">

**দুটি ওয়ার্কফ্লো ফাইল কেন?**

GitHub একটি একক ওয়ার্কফ্লোকে নিরাপদভাবে ফোর্ক PR-এর অবিশ্বস্ত (untrusted) কোড চালানো এবং একই সাথে রিলিজ বা PR বিবরণে লেখার অনুমতি দেয় না। বিল্ড ওয়ার্কফ্লোটি কেবল পড়ার অনুমতিসহ PR কোড চালায়। পাবলিশ ওয়ার্কফ্লোটি পরে ডিফল্ট ব্রাঞ্চ থেকে লেখার অনুমতিসহ চলে এবং কখনোই PR কোড চেকআউট করে না বা চালায় না।

</div>

<!--
## Custom blueprints
-->

## কাস্টম ব্লুপ্রিন্ট {#custom-blueprints}

<!--
Use Blueprints to configure the Playground environment. You can install companion plugins, set WordPress options, import content, pin PHP and WordPress versions, open a specific page, or log in as an admin user.

For a no-build preview, provide a full Blueprint with the direct action:
-->

Playground এনভায়রনমেন্ট কনফিগার করতে ব্লুপ্রিন্ট ব্যবহার করুন। আপনি সহযোগী প্লাগইন ইনস্টল করতে পারেন, WordPress অপশন সেট করতে পারেন, কনটেন্ট ইমপোর্ট করতে পারেন, PHP ও WordPress সংস্করণ নির্ধারণ করতে পারেন, কোনো নির্দিষ্ট পেজ খুলতে পারেন অথবা অ্যাডমিন ব্যবহারকারী হিসেবে লগ ইন করতে পারেন।

বিল্ড-বিহীন প্রিভিউয়ের জন্য, সরাসরি অ্যাকশনের সাথে একটি সম্পূর্ণ ব্লুপ্রিন্ট প্রদান করুন:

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
                  "url": "https://github.com/${{ github.event.pull_request.head.repo.full_name }}.git",
                  "ref": "${{ github.event.pull_request.head.sha }}",
                  "refType": "commit",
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

<!--
Use the pull request's head repository and commit SHA to preview the exact revision, even when the branch belongs to a fork. The token restrictions for public fork PRs still apply. Use the [build-step setup](#with-a-build-step) for those PRs.
-->

সঠিক রিভিশনটি প্রিভিউ করতে পুল রিকোয়েস্টের উৎস রিপোজিটরি এবং কমিট SHA ব্যবহার করুন, এমনকি ব্রাঞ্চটি কোনো ফর্কের হলেও। পাবলিক ফর্কের PR-এর জন্য টোকেনের সীমাবদ্ধতা এখনও প্রযোজ্য। সেসব PR-এর জন্য [বিল্ড স্টেপসহ সেটআপ](#with-a-build-step) ব্যবহার করুন।

<!--
Or reference a hosted Blueprint:
-->

অথবা হোস্ট করা একটি ব্লুপ্রিন্ট রেফারেন্স করুন:

```yaml
- uses: WordPress/action-wp-playground-pr-preview@v4
  with:
      blueprint-url: https://example.com/path/to/blueprint.json
      github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
Choose the Blueprint input based on where the JSON comes from:

- Use `blueprint` when the direct action or publish workflow can include the full JSON string.
- Use `blueprint-url` with the direct action when the JSON is already hosted at a public URL.
- Use `blueprint-from-build` in `preview-build.yml` together with `blueprint-from-artifact: true` in `preview-publish.yml` when the build workflow generates `blueprint.json` dynamically.

See [Blueprints documentation](/blueprints) for all available steps and configuration options.
-->

JSON কোথা থেকে আসছে তার ওপর ভিত্তি করে ব্লুপ্রিন্ট ইনপুট বেছে নিন:

- সরাসরি অ্যাকশন বা পাবলিশ ওয়ার্কফ্লো যখন সম্পূর্ণ JSON স্ট্রিংটি অন্তর্ভুক্ত করতে পারে, তখন `blueprint` ব্যবহার করুন।
- JSON ইতিমধ্যেই কোনো পাবলিক URL-এ হোস্ট করা থাকলে সরাসরি অ্যাকশনের সাথে `blueprint-url` ব্যবহার করুন।
- বিল্ড ওয়ার্কফ্লো যখন ডায়নামিকভাবে `blueprint.json` তৈরি করে, তখন `preview-build.yml`-এ `blueprint-from-build`-এর সাথে `preview-publish.yml`-এ `blueprint-from-artifact: true` ব্যবহার করুন।

উপলব্ধ সব ধাপ এবং কনফিগারেশন অপশনের জন্য [ব্লুপ্রিন্ট ডকুমেন্টেশন](/blueprints) দেখুন।

<!--
## Built artifacts with a custom blueprint
-->

## কাস্টম ব্লুপ্রিন্টসহ বিল্ট আর্টিফ্যাক্ট {#built-artifacts-with-a-custom-blueprint}

<!--
Use a custom Blueprint in the publish workflow when a built preview needs more than the default “install and activate” behavior. Common reasons include installing multiple ZIP files, opening a specific admin page, installing PHP extension bundles, or logging in automatically.

Put `artifacts` and `build-command` under `jobs.build.with` in `.github/workflows/pr-preview-build.yml`:
-->

যখন একটি বিল্ট প্রিভিউয়ের জন্য ডিফল্ট “ইনস্টল ও সক্রিয় করুন” আচরণের চেয়ে বেশি কিছু প্রয়োজন হয়, তখন পাবলিশ ওয়ার্কফ্লোতে একটি কাস্টম ব্লুপ্রিন্ট ব্যবহার করুন। এর সাধারণ কারণগুলোর মধ্যে রয়েছে একাধিক ZIP ফাইল ইনস্টল করা, নির্দিষ্ট কোনো অ্যাডমিন পেজ খোলা, PHP এক্সটেনশন বান্ডেল ইনস্টল করা বা স্বয়ংক্রিয়ভাবে লগ ইন করা।

`.github/workflows/pr-preview-build.yml`-এ `jobs.build.with`-এর অধীনে `artifacts` এবং `build-command` রাখুন:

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

<!--
Then, in `.github/workflows/pr-preview-publish.yml`, put `blueprint` under `jobs.publish.with` in place of `kind`. The publish workflow accepts exactly one of `kind`, `blueprint`, and `blueprint-from-artifact`:
-->

তারপর, `.github/workflows/pr-preview-publish.yml`-এ `jobs.publish.with`-এর অধীনে `kind`-এর পরিবর্তে `blueprint` রাখুন। পাবলিশ ওয়ার্কফ্লোটি `kind`, `blueprint` এবং `blueprint-from-artifact`-এর মধ্যে ঠিক যেকোনো একটি ইনপুট গ্রহণ করে:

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

<!--
`{{ARTIFACT_URL:my-plugin}}` is replaced with the public URL of the matching ZIP. The name must match the left side of the corresponding `artifacts` entry.

For a theme ZIP, use `installTheme` with `themeData`. Custom Blueprints must use `pluginData` or `themeData` to satisfy the current Blueprint schema; the older `pluginZipFile` and `themeZipFile` fields are deprecated.

For a monorepo with multiple plugins or themes, add one `artifacts` entry per ZIP and reference each one with `{{ARTIFACT_URL:<name>}}` in the Blueprint.
-->

`{{ARTIFACT_URL:my-plugin}}` অংশটি সংশ্লিষ্ট ZIP-এর পাবলিক URL দিয়ে প্রতিস্থাপিত হয়। নামটি অবশ্যই অনুরূপ `artifacts` এন্ট্রির বাম পাশের নামের সাথে মিলতে হবে।

একটি থিম ZIP-এর জন্য `themeData`-সহ `installTheme` ব্যবহার করুন। বর্তমান ব্লুপ্রিন্ট স্কিমা পূরণ করতে কাস্টম ব্লুপ্রিন্টে অবশ্যই `pluginData` বা `themeData` ব্যবহার করতে হবে; পুরনো `pluginZipFile` এবং `themeZipFile` ফিল্ডগুলো অপ্রচলিত (deprecated)।

একাধিক প্লাগইন বা থিমসমৃদ্ধ কোনো মনোরিপোর জন্য প্রতিটি ZIP-এর জন্য একটি করে `artifacts` এন্ট্রি যোগ করুন এবং ব্লুপ্রিন্টে প্রতিটি অংশকে `{{ARTIFACT_URL:<name>}}` দিয়ে রেফারেন্স করুন।

<!--
## Button placement and templates
-->

## বাটনের অবস্থান এবং টেমপ্লেট {#button-placement-and-templates}

<!--
By default, the action updates the PR description (`mode: append-to-description`). To post as a comment instead:
-->

ডিফল্টভাবে, অ্যাকশনটি PR বিবরণ আপডেট করে (`mode: append-to-description`)। এর পরিবর্তে কমেন্ট হিসেবে পোস্ট করতে চাইলে:

```yaml
with:
    plugin-path: .
    mode: comment
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
In the build-step setup, pass `mode: comment` to `preview-publish.yml` instead.

Customize the PR description with `description-template`:
-->

বিল্ড-ধাপ সেটআপে, এর পরিবর্তে `preview-publish.yml`-এ `mode: comment` পাস করুন।

`description-template` দিয়ে PR বিবরণ কাস্টমাইজ করুন:

```yaml
with:
    plugin-path: .
    description-template: |
        ### Test this PR in WordPress Playground

        {{PLAYGROUND_BUTTON}}

        **Branch:** {{PR_HEAD_REF}} · **Plugin:** `{{PLUGIN_SLUG}}`
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
Available variables include `{{PLAYGROUND_BUTTON}}`, `{{PLAYGROUND_URL}}`, `{{PR_NUMBER}}`, `{{PR_TITLE}}`, `{{PR_HEAD_REF}}`, `{{PLUGIN_SLUG}}`, and `{{THEME_SLUG}}`.

The action restores the button if it is removed from the PR description. To prevent restoration:
-->

উপলব্ধ ভ্যারিয়েবলগুলোর মধ্যে রয়েছে `{{PLAYGROUND_BUTTON}}`, `{{PLAYGROUND_URL}}`, `{{PR_NUMBER}}`, `{{PR_TITLE}}`, `{{PR_HEAD_REF}}`, `{{PLUGIN_SLUG}}` এবং `{{THEME_SLUG}}`।

PR বিবরণ থেকে বাটনটি সরিয়ে ফেলা হলে অ্যাকশনটি তা পুনরুদ্ধার করে। এই পুনরুদ্ধার বন্ধ করতে:

```yaml
with:
    plugin-path: .
    restore-button-if-removed: false
    github-token: ${{ secrets.GITHUB_TOKEN }}
```

<!--
## Checklist for using a coding agent
-->

## কোডিং এজেন্ট ব্যবহারের চেকলিস্ট {#checklist-for-using-a-coding-agent}

<!--
If you ask an LLM or coding agent to add PR previews to a repository, tell it to inspect the repository before choosing a setup.

Suggested prompt:
-->

আপনি যদি কোনো LLM বা কোডিং এজেন্টকে একটি রিপোজিটরিতে PR প্রিভিউ যোগ করতে বলেন, তবে কোনো সেটআপ বেছে নেওয়ার আগে তাকে রিপোজিটরিটি পরীক্ষা করে নিতে বলুন।

প্রস্তাবিত প্রম্পট:

```text
Add WordPress/action-wp-playground-pr-preview@v4 to this repository.
First inspect whether the WordPress plugin or theme can run directly from the repository checkout, or whether CI must build files first.
If no build step is needed, add one pull_request workflow using plugin-path or theme-path.
If a build step is needed, add the two-workflow preview-build.yml / preview-publish.yml setup.
Use the smallest working configuration. Preserve existing CI. Do not use pull_request_target.
After editing, verify that any artifacts path listed in artifacts: is actually created by build-command.
```

<!--
When reviewing the result, check that:

- `secrets.GITHUB_TOKEN` is referenced but not created manually.
- Direct action usage appears under `jobs.<job_id>.steps[].uses`.
- Reusable workflow usage appears under `jobs.<job_id>.uses`.
- Build and publish workflows use the same version, for example `@v4`.
- Every `artifacts` entry has the form `name=path/to/file.zip`, and the build command creates that exact ZIP path.
- Plugin and theme ZIPs extract to slug-named folders, not directly to files at the ZIP root.
- The workflow does not use `pull_request_target`.
-->

ফলাফল রিভিউ করার সময় যাচাই করুন যে:

- `secrets.GITHUB_TOKEN` রেফারেন্স করা হয়েছে, কিন্তু ম্যানুয়ালি তৈরি করা হয়নি।
- সরাসরি অ্যাকশন ব্যবহার `jobs.<job_id>.steps[].uses`-এর অধীনে রয়েছে।
- রিইউজেবল ওয়ার্কফ্লো ব্যবহার `jobs.<job_id>.uses`-এর অধীনে রয়েছে।
- বিল্ড এবং পাবলিশ ওয়ার্কফ্লো একই সংস্করণ ব্যবহার করে, উদাহরণস্বরূপ `@v4`।
- প্রতিটি `artifacts` এন্ট্রি `name=path/to/file.zip` ফরম্যাটে আছে, এবং বিল্ড কমান্ডটি ঠিক সেই ZIP পাথ তৈরি করে।
- প্লাগইন এবং থিম ZIP-গুলো সরাসরি ZIP রুটে নয়, বরং স্লাগ-নামযুক্ত ফোল্ডারে এক্সট্র্যাক্ট হয়।
- ওয়ার্কফ্লোটি `pull_request_target` ব্যবহার করে না।

<!--
## Troubleshooting
-->

## সমস্যার সমাধান {#troubleshooting}

<!--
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
-->

**`Invalid workflow file` বা `jobs.<id>.uses` ত্রুটি:** আপনি সরাসরি অ্যাকশন নাকি রিইউজেবল ওয়ার্কফ্লো ব্যবহার করছেন তা পরীক্ষা করুন। `WordPress/action-wp-playground-pr-preview@v4` থাকবে `jobs.<job_id>.steps[].uses`-এর অধীনে। আর `WordPress/action-wp-playground-pr-preview/.github/workflows/preview-build.yml@v4` এবং `preview-publish.yml@v4` থাকবে `jobs.<job_id>.uses`-এর অধীনে।

**পাবলিশ ওয়ার্কফ্লো রান কোনো লগ ছাড়াই `startup_failure` হয়:** রিইউজেবল পাবলিশ ওয়ার্কফ্লোটির `contents: write` এবং `pull-requests: write` অনুমতি প্রয়োজন। পাবলিশ জবকে ওই অনুমতিগুলো দিন—টপ-লেভেল `permissions:` ব্লকের মাধ্যমে যা জবটি উত্তরাধিকার সূত্রে পায়, অথবা `jobs.publish.permissions:` দিয়ে। ওপরের উদাহরণে দুটিই অন্তর্ভুক্ত আছে, যাতে পরবর্তীতে ওয়ার্কফ্লো সম্পাদনা করলেও অসাবধানতাবশত পাবলিশ জবের অনুমতি সংকুচিত না হয়।

**বাটন দেখা যাচ্ছে না:** বিল্ড-ধাপ সেটআপে, পাবলিশ ওয়ার্কফ্লোটি অবশ্যই ডিফল্ট ব্রাঞ্চে থাকতে হবে, কারণ `workflow_run` কেবল সেখান থেকেই ওয়ার্কফ্লো শুরু করে। ত্রুটির জন্য Actions ট্যাব পরীক্ষা করুন এবং নিশ্চিত করুন যে কলিং ওয়ার্কফ্লোটি `pull-requests: write` অনুমতি প্রদান করে।

**`Resource not accessible by integration`:** অ্যাকশন কল করা ওয়ার্কফ্লোটি পুল রিকোয়েস্টে লিখতে পারছে না। একই রিপোজিটরির PR-গুলোর জন্য `permissions: pull-requests: write` যোগ করুন। পাবলিক ফোর্ক PR-গুলোর জন্য দুই-ওয়ার্কফ্লো বিশিষ্ট বিল্ড-ধাপ সেটআপ ব্যবহার করুন।

**বাটন দেখা যায় কিন্তু প্রিভিউ লোড হয় না বা 404 দেয়:** বিল্ট-আর্টিফ্যাক্ট ওয়ার্কফ্লোর ক্ষেত্রে পরীক্ষা করুন যে বিল্ডটি প্রত্যাশিত ZIP আপলোড করেছে কি না এবং `ci-artifacts` রিলিজটি কোনো ড্রাফট নয়, বরং একটি প্রি-রিলিজ কি না। নতুন v4 সেটআপগুলো স্বয়ংক্রিয়ভাবে একটি প্রি-রিলিজ তৈরি করে, তবে পুরনো ড্রাফট রিলিজগুলোকে একবার রূপান্তর (convert) করার প্রয়োজন হতে পারে।

**প্লাগইনের Composer বা npm বিল্ড আউটপুট প্রয়োজন এবং খালি দেখায়:** ওয়ার্কফ্লোটি সম্ভবত সরাসরি `plugin-path:` ব্যবহার করছে। ওই পথটি `git:directory` ব্যবহার করে, তাই কোনো বিল্ড ধাপ না চালিয়েই Playground রিপোজিটরির ফাইলগুলো পায়। বিল্ড-ধাপ সেটআপে পরিবর্তন করুন।

**ইনস্টলের পর প্লাগইন বা থিম খুঁজে পাওয়া যাচ্ছে না:** ZIP-এর গঠন পরীক্ষা করুন। প্লাগইন এবং থিম ZIP-গুলো সরাসরি ZIP রুটে ফাইল না রেখে `my-plugin/my-plugin.php`-এর মতো স্লাগ-নামযুক্ত ফোল্ডারে এক্সট্র্যাক্ট হওয়া উচিত।

**`git diff origin/$GITHUB_BASE_REF...HEAD` “no merge base” ত্রুটিসহ ব্যর্থ হয়:** ডিফল্ট চেকআউট শ্যালো হয়ে থাকে। বিল্ড রিইউজেবল ওয়ার্কফ্লো ইনপুটে `fetch-depth: 0` সেট করুন।

**`plugin-path` বা `theme-path` একটি খালি ডিরেক্টরিতে নির্দেশ করে:** পাথটি ওয়ার্কফ্লো ফাইলের সাপেক্ষে নয়, বরং রিপোজিটরি রুটের সাপেক্ষে নির্ধারিত হয়। রিপোজিটরি-রুট প্লাগইন বা থিমের জন্য `.` অথবা সাবডিরেক্টরির জন্য `plugins/my-plugin`-এর মতো পাথ ব্যবহার করুন।

**`PHP.run()` এক্সিট কোড 255 এবং কোনো stderr ছাড়াই প্রিভিউ ব্যর্থ হয়:** এটি সাধারণত প্লাগইন সক্রিয় করার সময় ঘটা কোনো ফ্যাটাল ত্রুটি, যা প্রায়ই Composer ডিপেন্ডেন্সি অনুপস্থিত থাকার কারণে হয়। বিল্ড-ধাপ সেটআপে যান অথবা আপনার `build-command` কী তৈরি করছে তা পরীক্ষা করুন। বিল্ড ওয়ার্কফ্লো চূড়ান্ত আর্টিফ্যাক্টের জন্য `unzip -l` লগ করে।

আরও জানুন: [action-wp-playground-pr-preview ডকুমেন্টেশন](https://wordpress.github.io/action-wp-playground-pr-preview/)

<!--
## Other ways of previewing a git repository
-->

## একটি git রিপোজিটরি প্রিভিউ করার অন্যান্য উপায় {#other-ways-of-previewing-a-git-repository}

<iframe width="800" src="https://www.youtube.com/embed/2VQkCPYyabQ?si=g5zkAZelHZ9bkN1X" title="WordPress Playground-এর মাধ্যমে GitHub ব্রাঞ্চ প্রিভিউ করা" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

<!--
## Examples
-->

## উদাহরণসমূহ {#examples}

<!--
- [action-wp-playground-pr-preview examples](https://wordpress.github.io/action-wp-playground-pr-preview/#see-it-live) - Live repositories using the v4 workflows
- [WordPress/blueprints](https://github.com/WordPress/blueprints/pull/155) - Blueprint previews
-->

- [action-wp-playground-pr-preview উদাহরণসমূহ](https://wordpress.github.io/action-wp-playground-pr-preview/#see-it-live) - v4 ওয়ার্কফ্লো ব্যবহারকারী লাইভ রিপোজিটরিগুলো
- [WordPress/blueprints](https://github.com/WordPress/blueprints/pull/155) - ব্লুপ্রিন্ট প্রিভিউসমূহ

<!--
## Next steps
-->

## পরবর্তী ধাপ {#next-steps}

<!--
- Add demo content ([guide](/guides/providing-content-for-your-demo))
- Create custom blueprints ([docs](/blueprints))
-->

- ডেমো কনটেন্ট যোগ করুন ([গাইড](/guides/providing-content-for-your-demo))
- কাস্টম ব্লুপ্রিন্ট তৈরি করুন ([ডকুমেন্টেশন](/blueprints))

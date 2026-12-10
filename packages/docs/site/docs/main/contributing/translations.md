---
slug: /contributing/translations
title: Contributions to translations
description: Learn how to translate the Playground website interface in GlotPress and contribute documentation translations on GitHub.
---

# Contributions to translations

## Translate the Playground website UI

Website builds extract interface strings into the [Playground website POT template](https://playground.wordpress.net/languages/playground-website.pot).
Submit translations for your locale in the [Playground project on GlotPress](https://translate.wordpress.org/projects/meta/playground/).
For help submitting translations and requesting a review, see [How to Translate in the Polyglots handbook](https://make.wordpress.org/polyglots/handbook/translating/how-to-translate/).

Once at least 90% of the strings in a locale's default translation set have approved translations, the next deployment that builds the website bundles that catalog.

Copy any locally edited catalogs out of `packages/playground/website/public/assets/translations/` before running the command. The download replaces the entire directory, including catalogs for other locales.

To download a catalog for local testing at any translation percentage, run this command from the repository root:

```bash
npm run i18n:website:download -- --locale=<code>
```

Replace `<code>` with a GlotPress slug such as `de` or a WordPress locale such as `de_DE`.
Follow the preview steps in the [Playground website README](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website/README.md#website-translations).

## Translate the documentation

Documentation translations follow the same workflow as any other documentation change. You can either fork the [WordPress/wordpress-playground](https://github.com/WordPress/wordpress-playground) repository and create a pull request (PR) with your changes or edit pages directly using the GitHub UI.

Before you translate, read your locale's glossary and style guide, if available. The Polyglots handbook lists available resources by locale on [Glossaries and style guides per locale](https://make.wordpress.org/polyglots/handbook/translating/glossaries-and-style-guides-per-locale/).

<div class="callout callout-info">

For a detailed guide on the contribution workflow (forking, creating PRs, etc.), please see our [documentation contribution guide](/contributing/documentation#how-can-i-contribute). To make changes directly in GitHub, see [Contribute with the GitHub web interface](/contributing/github-ui).

</div>

## How Translations Work

Playground's documentation site is built with Docusaurus, which handles the internationalization (i18n) features.

<div class="callout callout-info">

To learn more about how Docusaurus manages translations, see the [Internationalization section](https://docusaurus.io/docs/i18n/introduction) of the official Docusaurus documentation.

</div>

### Configuration

Available languages are defined in the `packages/docs/site/docusaurus.config.js` file. For example:

```
i18n: {
  defaultLocale: 'en',
  path: 'i18n',
  locales: ['en', 'fr'],
  localeConfigs: {
	en: {
		label: 'English',
		path: 'en',
	},
	fr: {
		label: 'French',
		path: 'fr',
	},
  },
}
```

### File Structure

All translated documentation pages are located within the `packages/docs/site/i18n/` directory, organized by language code.

For a language to work correctly, its file structure must mirror the original English documentation found in `packages/docs/site/docs`.

For example, the Spanish (es) translation for `docs/main/intro.md` must be placed at:
`packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/main/intro.md`.

If a translated file does not exist for a specific language, Docusaurus will automatically fall back to the English version of that page.

### Generating Translation Files

When adding a new language, you can generate the necessary JSON files for UI strings (like button labels and navigation items) by running the following command from the `packages/docs/site` directory:

```bash
npm run write-translations -- --locale <LANGUAGE_CODE>
```

With the proper i18n `docusaurus.config.js` configuration and files under `i18n` when running `npm run build:docs` from the root of the project, specific folders under `dist` for each language will be created.

## Testing Translations Locally

To preview your changes for an existing language:

1. Modify or add a translated file in the appropriate language directory, such as `packages/docs/site/i18n/es/docusaurus-plugin-content-docs/current/`.
2. From the `/packages/docs/site` directory, run the local development server for your target language. For example, to test Spanish (es):

```bash

npm run dev -- --locale es

```

## The Language Switcher

The language switcher is a dropdown menu that allows users to select their preferred language.

![Documentation Language Switcher](/img/contributing/language-switcher-docs.webp)

### Making a language publicly available on the Language Switcher

We recommend only adding a language to the switcher when a significant portion of the documentation has been translated. This avoids a poor user experience where switching to a new language results in seeing mostly untranslated English content.

As a guideline, a language should be made publicly available in the switcher only when the entire "Documentation" hub is translated, including these key sections:

- [Quick Start Guide](https://wordpress.github.io/wordpress-playground/quick-start-guide)
- [Playground web instance](https://wordpress.github.io/wordpress-playground/web-instance)
- [About Playground](https://wordpress.github.io/wordpress-playground/about)
- [Guides](https://wordpress.github.io/wordpress-playground/guides)
- [Contributing](https://wordpress.github.io/wordpress-playground/contributing)
- [Links and Resources](https://wordpress.github.io/wordpress-playground/links-and-resources)

All languages are available once the i18n setup for a language is complete and the correct file structure is in place under `i18n`.

- https://wordpress.github.io/wordpress-playground/
- https://wordpress.github.io/wordpress-playground/es/
- https://wordpress.github.io/wordpress-playground/fr/

Assuming the `fr` language is the first language with the Documentation hub pages (Quick Start Guide, Playground web instance, About Playground, Guides,... ) completely translated to French, the `docusaurus.config.js` should look like this in that branch so `npm run build:docs` properly generates the `fr` subsite and only displays the French language in the `localeDropdown` language switcher.

```
  {
    "i18n": {
      "defaultLocale": "en",
      "path": "i18n",
      "locales": [
        "en",
        "fr"
      ],
      "localeConfigs": {
        "en": {
          "label": "English",
          "path": "en"
        },
        "fr": {
          "label": "French",
          "path": "fr"
        }
      }
    }
  },
  {
    "type": "localeDropdown",
    "position": "right"
  }
```

## Translation Workflow

Follow these steps to translate a page:

1. **Check for an Existing Translation Issue**: First, [search the repository issues](https://github.com/WordPress/wordpress-playground/issues?q=is%3Aissue%20state%3Aopen%20%5Btranslation%5D%20progress) to see if a tracking issue for your desired language already exists. If it does, comment on the issue to claim the page(s) you would like to translate.
2. **Create a New Translation Issue**: If no issue exists, please create a new one to track the translation progress for the language. You can model it after issue [#2202](https://github.com/WordPress/wordpress-playground/issues/2202) and use the markdown checklist below to track progress.
3. **Translate the File**:

- Check if you have the latest version of the documentation
- Copy the original .md file from `packages/docs/site/docs/...` to the corresponding path in the language directory (e.g., `packages/docs/site/i18n/<LANGUAGE_CODE>/...`). It is crucial to replicate the original file structure.
- Translate the content of the new file, keeping the original content commented out `<!-- English Content -->`.
- The assets are listed at `packages/docs/site/static/img/`. Only place assets inside the translation folder when they require localized content.
- Once the translations are ready, check if the docs build script is running properly `npm run build:docs`.

4. **Create a pull request with your changes**

- Add a prefix to the title `[i18n]` to help to identify the translations
- Describe the pages that you translated
- Request a review at `#playground` or `#polyglots` at `wordpress.slack.com`

<div class="callout callout-info">

We highly recommend submitting pull requests with a small number of translated pages. This approach simplifies the review process and allows for a more gradual and manageable integration of your work.

</div>

### Translation Tracking Template

You can use the following markdown in your tracking issue:

```
## Remaining translation pages

<details open>
<summary><h3>Main</h3></summary>

- about
  - [ ] build.md
  - [ ] index.md
  - [ ] launch.md
  - [ ] test.md
- contributing
  - [ ] code.md
  - [ ] coding-standards.md
  - [ ] contributor-badge.md
  - [ ] contributor-day.md
  - [ ] contributor-day-table-lead.md
  - [ ] documentation.md
  - [ ] github-ui.md
  - [ ] index.md
  - [ ] releases.md
  - [ ] translations.md
- guides
  - [ ] agent-skill-wp-playground.md
  - [ ] ai-assistants-mcp.md
  - [ ] e2e-testing-with-playwright.md
  - [ ] for-plugin-developers.md
  - [ ] for-theme-developers.md
  - [ ] github-action-pr-preview.md
  - [ ] import-content-with-blueprints.md
  - [ ] index.md
  - [ ] php-code-snippets.md
  - [ ] php-frameworks.md
  - [ ] phpunit-testing.md
  - [ ] playground-for-everyone.md
  - [ ] programmatic-playground-cli.md
  - [ ] providing-content-for-your-demo.md
  - [ ] wordpress-native-ios-app.md
- [ ] changelog.md
- [ ] intro.md
- [ ] quick-start-guide.md
- [ ] resources.md
- [ ] troubleshooting.md
- [ ] web-instance.md

</details>

<details open>
<summary><h3>Blueprints</h3></summary>

- [ ] 01-index.md
- [ ] 02-using-blueprints.md
- [ ] 03-data-format.md
- [ ] 04-resources.md
- [ ] 05-steps.md
- [ ] 05-steps-shorthands.md
- [ ] 06-bundles.md
- [ ] 07-json-api-and-function-api.md
- [ ] 08-examples.md
- [ ] 09-troubleshoot-and-debug-blueprints.md
- [ ] intro.md
- tutorial
  - [ ] 01-what-are-blueprints-what-you-can-do-with-them.md
  - [ ] 02-how-to-load-run-blueprints.md
  - [ ] 03-build-your-first-blueprint.md
  - [ ] index.md

</details>

<details open>
<summary><h3>Developers</h3></summary>

- 03-build-an-app
  - [ ] 01-index.md
- 05-local-development
  - [ ] 01-wp-now.md
  - [ ] 02-vscode-extension.md
  - [ ] 03-php-wasm-node.md
  - [ ] 04-wp-playground-cli.md
  - [ ] intro.md
- 06-apis
  - [ ] 01-index.md
  - javascript-api
    - [ ] 01-index.md
    - [ ] 02-index-html-vs-remote-html.md
    - [ ] 03-playground-api-client.md
    - [ ] 04-blueprint-json-in-api-client.md
    - [ ] 05-blueprint-functions-in-api-client.md
    - [ ] 06-mount-data.md
    - [ ] 07-php-extensions.md
    - [ ] 08-build-php-extensions.md
    - [ ] 09-php-extension-dependencies.md
  - query-api
    - [ ] 01-index.md
  - sites-api
    - [ ] 01-index.md
- 07-xdebug
  - [ ] 01-introduction.md
  - [ ] 02-getting-started.md
  - [ ] 03-trace-and-profile.md
- 23-architecture
  - [ ] 01-index.md
  - [ ] 02-wasm-php-overview.md
  - [ ] 03-wasm-php-compiling.md
  - [ ] 04-wasm-php-javascript-module.md
  - [ ] 05-wasm-php-filesystem.md
  - [ ] 06-php-wasm-packages.md
  - [ ] 07-wasm-asyncify.md
  - [ ] 08-browser-concepts.md
  - [ ] 09-browser-tab-orchestrates-execution.md
  - [ ] 10-browser-iframe-rendering.md
  - [ ] 11-browser-php-worker-threads.md
  - [ ] 12-browser-service-workers.md
  - [ ] 13-browser-scopes.md
  - [ ] 14-browser-cross-process-communication.md
  - [ ] 15-wordpress.md
  - [ ] 16-wordpress-database.md
  - [ ] 17-browser-wordpress.md
  - [ ] 18-host-your-own-playground.md
- 24-limitations
  - [ ] 01-index.md
- [ ] intro-devs.md

</details>
```

### Translating with the GitHub Web Interface

If you prefer not to use developer tools, you can easily contribute translations directly on the GitHub website. All you need is a free GitHub account.

This guide will show you how to both update an existing translation and add a brand-new one.

---

#### Updating an Existing Translation

1.  **Navigate to the file.** Go to the repository and find the file you want to update. Translation files are located in a folder named after their language code. For example, all French translations are in `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/`.

2.  **Open the editor.** Select the file you wish to edit and click the pencil icon (**Edit this file**) in the upper right corner.
    ![Editing existing translation](/img/contributing/editing-translations.webp)

3.  **Fork the repository.** GitHub will automatically prompt you to **Fork this repository**. This creates a personal copy for you to edit safely. Click the button to proceed.

4.  **Make your changes.** The editor will open in your browser. Update the text with your improved translations.

5.  **Propose your changes.** Once you are finished, scroll to the bottom of the page. Add a brief title and description of your changes (e.g., "Fixing typos in French translation") and click the **Propose changes** button.

6.  **Create a Pull Request.** On the next screen, click the **Create pull request** button. This will submit your changes to the project maintainers for review.

---

#### Adding a New Translation

1.  **Determine the correct file path.** The new file's path and name must mirror the original English file.
    - **English original:** `packages/docs/site/docs/main/contributing/documentation.md`
    - **French translation:** `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md`

2.  **Create the new file.** Navigate to the correct language folder (e.g., `/packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/`). Click **Add file** > **Create new file**.
    ![Creating a new translation](/img/contributing/adding-file-github-ui.webp)
    - **Pro Tip:** In the filename box, you can create new folders by typing the folder name followed by a `/`. For example, typing `main/contributing/documentation.md` will create the `main` and `contributing` folders automatically.

3.  **Fork the repository.** Just like before, GitHub will prompt you to **Fork this repository**. Click the button to create your personal copy.

4.  **Add the translated content.** The editor will open with an empty file. For the convenience of reviewers, please copy the content from the original English file and paste it into your new file, wrapping it in comment tags. Add your translation below it.

    ```markdown
    <!--
    This is the original English content.
    It helps reviewers understand the context of the translation.
    -->

    Ceci est le contenu traduit en français.
    ```

    ![GitHub UI Editor](/img/contributing/editor-github-ui.webp)

5.  **Commit the new file.** When you are done, scroll to the bottom. Add a title for your new file (e.g., "Add French translation for documentation.md") and click the **Commit new file** button.

6.  **Create a Pull Request.** On the next screen, click **Create pull request** to submit your new translation for review.

## Review Process

To simplify the review process, please keep the original English text as a comment directly above the translated content.

```
<!--
👋 Hi! Welcome to WordPress Playground documentation.

Playground is an online tool to experiment and learn about WordPress. This site (Documentation) is where you will find all the information you need to start using Playground.
-->

👋 Olá! Bem vindo a documentação oficial do WordPress Playground.

WordPress Playground é uma ferramenta online onde podes testar e aprender mais sobre o WordPress. Nesta página(Documentação) irá encontrar todas as informações necessárias para começar a trabalhar com o Playground.
```

<div class="callout callout-info">

This practice also helps the maintenance team identify outdated translations. When the original English content is updated, we can search the codebase for the old text (now in comments) and flag the corresponding translation for review.

</div>

To find a reviewer fluent in the language of your PR, you can post a request on the [Make WordPress Polyglots blog](https://make.wordpress.org/polyglots/). Be sure to include the locale tag (e.g., #ja for Japanese) to notify the appropriate General Translation Editors (GTEs).

When the PR is merged, the translated version of that page should appear under `https://wordpress.github.io/wordpress-playground/{%LANGUAGE%}`. If you are contributing for the first time, request your [Contributor Badge](/contributing/contributor-badge).

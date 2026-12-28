---
title: Changelog
description: See WordPress Playground releases by version to find features, bug fixes, and updates to Blueprints and PHP WebAssembly.
slug: /changelog
hide_table_of_contents: true
mdx:
    format: md
---

# Changelog

All notable changes to this project are documented in this file by a CI job
that runs on every NPM release. The file follows the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
format.

## [v3.1.73] (2026-12-28) 

### Documentation

- \[Docs\] Clarify how to exclude the \`sqlite3\` extension from PHP builds\. ([#5019](https://github.com/WordPress/wordpress-playground/pull/5019))
- \[i18n\] Add French translation for blueprints\/intro\.md\. ([#4993](https://github.com/WordPress/wordpress-playground/pull/4993))
- \[i18n\] Add Marathi \(mr\) translation for 5 Guides pages\. ([#4981](https://github.com/WordPress/wordpress-playground/pull/4981))
- \[i18n\] Add Turkish \(tr\) translations\: Introduction\, Quick Start Guide and Web Instance\. ([#5006](https://github.com/WordPress/wordpress-playground/pull/5006))
- \[i18n\] Sync Bengali translation for blueprints\/05\-steps\.md with English\. ([#5014](https://github.com/WordPress/wordpress-playground/pull/5014))
- \[i18n\] Sync Bengali translation for developers\/23\-architecture\/01\-index\.md with English\. ([#5013](https://github.com/WordPress/wordpress-playground/pull/5013))
- \[i18n\] Sync Bengali translation for main\/intro\.md with English\. ([#5012](https://github.com/WordPress/wordpress-playground/pull/5012))

### Experiments


#### Blueprints

- Remove unused Playground library and CLI code\. ([#4966](https://github.com/WordPress/wordpress-playground/pull/4966))

### PHP WebAssembly

- \[PHP\] Bump to 8\.5\.14\, 8\.4\.29\, 8\.3\.38 and 8\.2\.37\. ([#4986](https://github.com/WordPress/wordpress-playground/pull/4986))

### Various

- Relax Claude Code command restrictions\. ([#5009](https://github.com/WordPress/wordpress-playground/pull/5009))
- chore\(deps\)\: Remove four unused root dependencies\. ([#5017](https://github.com/WordPress/wordpress-playground/pull/5017))

### Contributors

The following contributors merged PRs in this release:

@felipe1fan @fellyph @JanJakes @mayankmajeji @meyiLNET @mho22 @mountaa @shamiulbishal @snehal-kashid


## [v3.1.72] (2026-12-21) 

### Tools


#### PHP WebAssembly

- \[Website\] Ask before loading PHP extensions from untrusted manifests\. ([#4830](https://github.com/WordPress/wordpress-playground/pull/4830))

### Documentation

- Add Marathi translations of the developer documentation\. ([#4971](https://github.com/WordPress/wordpress-playground/pull/4971))
- Clarify how to configure Playground with a URL\. ([#4965](https://github.com/WordPress/wordpress-playground/pull/4965))
- \[Docs\] Sync three Hindi pages with English and the glossary\, fix two English claims\. ([#4989](https://github.com/WordPress/wordpress-playground/pull/4989))
- \[i18n\] Add Bengali translation for Xdebug sidebar category\. ([#4964](https://github.com/WordPress/wordpress-playground/pull/4964))
- \[i18n\] Add Bengali translation for main\/guides\/e2e\-testing\-with\-playwright\.md\. ([#4963](https://github.com/WordPress/wordpress-playground/pull/4963))
- \[i18n\] Add Bengali translation for main\/guides\/for\-theme\-developers\.md\. ([#4954](https://github.com/WordPress/wordpress-playground/pull/4954))
- \[i18n\] Add Bengali translation for main\/guides\/php\-code\-snippets\.md\. ([#4962](https://github.com/WordPress/wordpress-playground/pull/4962))
- \[i18n\] Add French translation for blueprints\/05\-steps\-shorthands\.md\. ([#4974](https://github.com/WordPress/wordpress-playground/pull/4974))
- \[i18n\] Add French translation for blueprints\/05\-steps\.md\. ([#4994](https://github.com/WordPress/wordpress-playground/pull/4994))
- \[i18n\] Add French translation for blueprints\/07\-json\-api\-and\-function\-api\.md\. ([#4995](https://github.com/WordPress/wordpress-playground/pull/4995))
- \[i18n\] Add French translation for developers\/05\-local\-development\/intro\.md\. ([#4976](https://github.com/WordPress/wordpress-playground/pull/4976))
- \[i18n\] Add French translation for developers\/06\-apis\/javascript\-api\/04\-blueprint\-json\-in\-api\-client\.md\. ([#4973](https://github.com/WordPress/wordpress-playground/pull/4973))
- \[i18n\] Add French translation for developers\/06\-apis\/javascript\-api\/05\-blueprint\-functions\-in\-api\-client\.md\. ([#4968](https://github.com/WordPress/wordpress-playground/pull/4968))
- \[i18n\] Add French translation for developers\/23\-architecture\/05\-wasm\-php\-filesystem\.md\. ([#4975](https://github.com/WordPress/wordpress-playground/pull/4975))
- \[i18n\] Add French translation for developers\/23\-architecture\/12\-browser\-service\-workers\.md\. ([#4982](https://github.com/WordPress/wordpress-playground/pull/4982))
- \[i18n\] Add French translation for developers\/23\-architecture\/14\-browser\-cross\-process\-communication\.md\. ([#4969](https://github.com/WordPress/wordpress-playground/pull/4969))
- \[i18n\] Add French translation for developers\/23\-architecture\/15\-wordpress\.md\. ([#4979](https://github.com/WordPress/wordpress-playground/pull/4979))
- \[i18n\] Add French translation for developers\/23\-architecture\/16\-wordpress\-database\.md\. ([#4970](https://github.com/WordPress/wordpress-playground/pull/4970))
- \[i18n\] Add French translation for developers\/23\-architecture\/17\-browser\-wordpress\.md\. ([#4977](https://github.com/WordPress/wordpress-playground/pull/4977))
- \[i18n\] Sync five Hindi documentation pages with English and the Hindi glossary\. ([#4987](https://github.com/WordPress/wordpress-playground/pull/4987))
- \[i18n\] Sync the Hindi Query API page with English and the Hindi glossary\. ([#4988](https://github.com/WordPress/wordpress-playground/pull/4988))
- \[i18n\] Translate the Architecture Universal packages page into Hindi\. ([#4983](https://github.com/WordPress/wordpress-playground/pull/4983))

### PHP WebAssembly

- \[CLI\] Reject requests with a foreign Host header\. ([#4733](https://github.com/WordPress/wordpress-playground/pull/4733))
- Update seven transitive npm dependencies to address security advisories\. ([#4952](https://github.com/WordPress/wordpress-playground/pull/4952))
- \[ php\-wasm \] Reject backslashes in NODEFS file names on Windows\. ([#4495](https://github.com/WordPress/wordpress-playground/pull/4495))
- \[PHP\.wasm\] Preserve UTF\-8 data in multipart request bodies\. ([#4918](https://github.com/WordPress/wordpress-playground/pull/4918))

### Website

- Improve runtime startup error page and add copyable details\. ([#4464](https://github.com/WordPress/wordpress-playground/pull/4464))
- Show only featured Blueprints in the New Playground gallery\. ([#4980](https://github.com/WordPress/wordpress-playground/pull/4980))
- \[Docs\] Fix Blueprint examples and translated links\, and document the Nx built\-script executor\. ([#4972](https://github.com/WordPress/wordpress-playground/pull/4972))

### Contributors

The following contributors merged PRs in this release:

@akirk @ekamran @fellyph @hiroshisatoy @mayankmajeji @mho22 @mountaa @mrunalkulkarni0699 @shamiulbishal


## [v3.1.71] (2026-12-15) 

### Documentation

- \[Docs\] Update Docusaurus to 3\.10\.2 and remove unused documentation dependencies\. ([#4957](https://github.com/WordPress/wordpress-playground/pull/4957))
- \[i18n\] Add Bengali translation for blueprints\/08\-examples\.md\. ([#4958](https://github.com/WordPress/wordpress-playground/pull/4958))
- \[i18n\] Add Bengali translation for blueprints\/09\-troubleshoot\-and\-debug\-blueprints\.md\. ([#4960](https://github.com/WordPress/wordpress-playground/pull/4960))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/19\-universal\-packages\.md\. ([#4953](https://github.com/WordPress/wordpress-playground/pull/4953))
- \[i18n\] Add Bengali translation for main\/guides\/github\-action\-pr\-preview\.md\. ([#4955](https://github.com/WordPress/wordpress-playground/pull/4955))
- \[i18n\] Add Marathi translation for the Blueprints index page\. ([#4961](https://github.com/WordPress/wordpress-playground/pull/4961))
- \[i18n\] Translate the Architecture Browser tab page into Hindi\. ([#4937](https://github.com/WordPress/wordpress-playground/pull/4937))

### Experiments


#### Blueprints

- Remove unused internal helpers\, types\, and Vite aliases\. ([#4950](https://github.com/WordPress/wordpress-playground/pull/4950))

### Various

- \[CI\] Confirm published packages once per dependency level\. ([#4959](https://github.com/WordPress/wordpress-playground/pull/4959))
- chore\(deps\)\: Remove the deprecated \@types\/ajv stub\. ([#4943](https://github.com/WordPress/wordpress-playground/pull/4943))

### Contributors

The following contributors merged PRs in this release:

@felipe1fan @fellyph @MakarandMane @mayankmajeji @mho22 @shamiulbishal


## [v3.1.70] (2026-12-15) 

### Documentation

- Update WordPress Studio links to wordpress\.studio\. ([#4942](https://github.com/WordPress/wordpress-playground/pull/4942))
- \[i18n\] Add Marathi translation for the Compiling PHP to WebAssembly page\. ([#4931](https://github.com/WordPress/wordpress-playground/pull/4931))
- \[i18n\] Add Marathi translation for the Loading PHP extensions page\. ([#4928](https://github.com/WordPress/wordpress-playground/pull/4928))
- \[i18n\] Add Marathi translation for the PHP extension dependencies page\. ([#4929](https://github.com/WordPress/wordpress-playground/pull/4929))
- \[i18n\] Add Marathi translation for the Playground for Everyone guide\. ([#4946](https://github.com/WordPress/wordpress-playground/pull/4946))
- \[i18n\] Add Marathi translation for the Programmatic Playground CLI guide\. ([#4947](https://github.com/WordPress/wordpress-playground/pull/4947))
- \[i18n\] Add Marathi translation for the Self\-hosting WordPress Playground page\. ([#4936](https://github.com/WordPress/wordpress-playground/pull/4936))
- \[i18n\] Add Marathi translation for the WordPress native iOS app guide\. ([#4949](https://github.com/WordPress/wordpress-playground/pull/4949))
- \[i18n\] Add Marathi translation for the demo content guide\. ([#4948](https://github.com/WordPress/wordpress-playground/pull/4948))
- \[i18n\] Add Marathi translations for Blueprints intro\, Using Blueprints\, Data format and Resources pages\. ([#4938](https://github.com/WordPress/wordpress-playground/pull/4938))
- \[i18n\] Add Marathi translations for four WordPress and communication architecture pages\. ([#4935](https://github.com/WordPress/wordpress-playground/pull/4935))
- \[i18n\] Add Marathi translations for the API consistency\, Examples and Troubleshoot and debug Blueprint pages\. ([#4940](https://github.com/WordPress/wordpress-playground/pull/4940))
- \[i18n\] Add Marathi translations for the Blueprint steps\, Shorthands and Bundles pages\. ([#4939](https://github.com/WordPress/wordpress-playground/pull/4939))
- \[i18n\] Add Marathi translations for the Blueprints 101 tutorial pages\. ([#4941](https://github.com/WordPress/wordpress-playground/pull/4941))
- \[i18n\] Add Marathi translations for the Mount data and Building PHP extensions pages\. ([#4927](https://github.com/WordPress/wordpress-playground/pull/4927))
- \[i18n\] Add Marathi translations for the PHPUnit testing guide\. ([#4945](https://github.com/WordPress/wordpress-playground/pull/4945))
- \[i18n\] Add Marathi translations for the PHP\.wasm packages and Asyncify and JSPI pages\. ([#4932](https://github.com/WordPress/wordpress-playground/pull/4932))
- \[i18n\] Add Marathi translations for the first 5 JavaScript API pages\. ([#4926](https://github.com/WordPress/wordpress-playground/pull/4926))
- \[i18n\] Add Marathi translations for the web worker\, service worker and scopes pages\. ([#4934](https://github.com/WordPress/wordpress-playground/pull/4934))
- \[i18n\] Add Marathi translations for three WebAssembly PHP architecture pages\. ([#4930](https://github.com/WordPress/wordpress-playground/pull/4930))
- \[i18n\] Add Marathi translations for three browser architecture pages\. ([#4933](https://github.com/WordPress/wordpress-playground/pull/4933))
- \[i18n\] Add Spanish translation for about\/index\.md\. ([#4923](https://github.com/WordPress/wordpress-playground/pull/4923))
- \[i18n\] Add Spanish translation for about\/launch\.md\. ([#4922](https://github.com/WordPress/wordpress-playground/pull/4922))
- \[i18n\] Add Spanish translation for about\/test\.md\. ([#4921](https://github.com/WordPress/wordpress-playground/pull/4921))

### PHP WebAssembly

- \[php\-wasm\] Release the PHP\.cli\(\) semaphore when the call fails\. ([#4915](https://github.com/WordPress/wordpress-playground/pull/4915))

### Various

- \[CI\] Wait longer for npm to confirm a published package\. ([#4956](https://github.com/WordPress/wordpress-playground/pull/4956))

### Contributors

The following contributors merged PRs in this release:

@FranzMF @MakarandMane @mho22 @ndiego @PrathameshBhagat365


## [v3.1.69] (2026-12-14) 

### Documentation

- Docs\: Fill missing English titles and localize page descriptions\. ([#4834](https://github.com/WordPress/wordpress-playground/pull/4834))
- Document isomorphic packages\. ([#3606](https://github.com/WordPress/wordpress-playground/pull/3606))
- \[Docs\] Fix three details on the Building PHP extensions page\. ([#4881](https://github.com/WordPress/wordpress-playground/pull/4881))
- \[Docs\] Point translators to their locale\'s glossary and style guide\. ([#4919](https://github.com/WordPress/wordpress-playground/pull/4919))
- \[Docs\] Update the code samples on the Architecture pages\. ([#4870](https://github.com/WordPress/wordpress-playground/pull/4870))
- \[i18n\] Add Bengali translation for main\/guides\/agent\-skill\-wp\-playground\.md\. ([#4912](https://github.com/WordPress/wordpress-playground/pull/4912))
- \[i18n\] Add Bengali translation for main\/guides\/import\-content\-with\-blueprints\.md\. ([#4914](https://github.com/WordPress/wordpress-playground/pull/4914))
- \[i18n\] Add Bengali translation for main\/guides\/php\-frameworks\.md\. ([#4815](https://github.com/WordPress/wordpress-playground/pull/4815))
- \[i18n\] Add Bengali translation for main\/guides\/programmatic\-playground\-cli\.md\. ([#4913](https://github.com/WordPress/wordpress-playground/pull/4913))
- \[i18n\] Add Marathi translation for the APIs overview page\. ([#4892](https://github.com/WordPress/wordpress-playground/pull/4892))
- \[i18n\] Add Marathi translation for the About WordPress Playground page\. ([#4885](https://github.com/WordPress/wordpress-playground/pull/4885))
- \[i18n\] Add Marathi translation for the Architecture page\. ([#4893](https://github.com/WordPress/wordpress-playground/pull/4893))
- \[i18n\] Add Marathi translation for the Build page\. ([#4886](https://github.com/WordPress/wordpress-playground/pull/4886))
- \[i18n\] Add Marathi translation for the Code contributions page\. ([#4898](https://github.com/WordPress/wordpress-playground/pull/4898))
- \[i18n\] Add Marathi translation for the Coding principles page\. ([#4899](https://github.com/WordPress/wordpress-playground/pull/4899))
- \[i18n\] Add Marathi translation for the Contribute with the GitHub web interface page\. ([#4903](https://github.com/WordPress/wordpress-playground/pull/4903))
- \[i18n\] Add Marathi translation for the Contributing to WordPress Playground project page\. ([#4897](https://github.com/WordPress/wordpress-playground/pull/4897))
- \[i18n\] Add Marathi translation for the Contributions to translations page\. ([#4905](https://github.com/WordPress/wordpress-playground/pull/4905))
- \[i18n\] Add Marathi translation for the Contributor Day Table Leadership Guide page\. ([#4901](https://github.com/WordPress/wordpress-playground/pull/4901))
- \[i18n\] Add Marathi translation for the Debugging with Xdebug in WordPress Playground page\. ([#4891](https://github.com/WordPress/wordpress-playground/pull/4891))
- \[i18n\] Add Marathi translation for the Documentation contributions page\. ([#4902](https://github.com/WordPress/wordpress-playground/pull/4902))
- \[i18n\] Add Marathi translation for the Launch page\. ([#4887](https://github.com/WordPress/wordpress-playground/pull/4887))
- \[i18n\] Add Marathi translation for the Limitations page\. ([#4894](https://github.com/WordPress/wordpress-playground/pull/4894))
- \[i18n\] Add Marathi translation for the Local Development page\. ([#4890](https://github.com/WordPress/wordpress-playground/pull/4890))
- \[i18n\] Add Marathi translation for the Quick Start Guide for Developers page\. ([#4889](https://github.com/WordPress/wordpress-playground/pull/4889))
- \[i18n\] Add Marathi translation for the Releasing packages page\. ([#4904](https://github.com/WordPress/wordpress-playground/pull/4904))
- \[i18n\] Add Marathi translation for the Test page\. ([#4888](https://github.com/WordPress/wordpress-playground/pull/4888))
- \[i18n\] Add Marathi translation for the Troubleshooting page\. ([#4896](https://github.com/WordPress/wordpress-playground/pull/4896))
- \[i18n\] Add Marathi translation for the WordCamp Contributor Day page\. ([#4900](https://github.com/WordPress/wordpress-playground/pull/4900))
- \[i18n\] Add Marathi translation for the WordPress Playground Developers documentation page\. ([#4895](https://github.com/WordPress/wordpress-playground/pull/4895))
- \[i18n\] Add Marathi translations for Resources and 8 Developers pages\. ([#4907](https://github.com/WordPress/wordpress-playground/pull/4907))
- \[i18n\] Translate the Architecture Bundling WordPress for the browser page into Hindi\. ([#4879](https://github.com/WordPress/wordpress-playground/pull/4879))
- \[i18n\] Translate the Architecture Host your own Playground page into Hindi\. ([#4880](https://github.com/WordPress/wordpress-playground/pull/4880))
- \[i18n\] Translate the Architecture How does it work page into Hindi\. ([#4878](https://github.com/WordPress/wordpress-playground/pull/4878))
- \[i18n\] Translate the Architecture Scopes page into Hindi\. ([#4860](https://github.com/WordPress/wordpress-playground/pull/4860))
- \[i18n\] Translate the Architecture WordPress support page into Hindi\. ([#4877](https://github.com/WordPress/wordpress-playground/pull/4877))
- \[i18n\] Translate the PHP extension dependencies page into Hindi\. ([#4873](https://github.com/WordPress/wordpress-playground/pull/4873))

### PHP WebAssembly

- Export the active Playground site as a ZIP through MCP and WebMCP\. ([#4884](https://github.com/WordPress/wordpress-playground/pull/4884))
- \[php\-wasm\] Decide PHP\.cli\(\) runtime rotation after acquiring the semaphore\. ([#4752](https://github.com/WordPress/wordpress-playground/pull/4752))

#### Website

- chore\: Delete unused website\-extras vite\.oauth\.ts and cli LoadBalancer\. ([#4882](https://github.com/WordPress/wordpress-playground/pull/4882))

### Website

- Diagnose saved Playground loading and avoid waiting on busy autosave cleanup\. ([#4910](https://github.com/WordPress/wordpress-playground/pull/4910))
- Infer the Blueprint editor discriminator from required constants\. ([#4883](https://github.com/WordPress/wordpress-playground/pull/4883))
- Show Playground updates in the dock\. ([#4311](https://github.com/WordPress/wordpress-playground/pull/4311))
- Stop saving the network transport flag with the site\. ([#4801](https://github.com/WordPress/wordpress-playground/pull/4801))

#### Blueprints

- \[i18n\] Keep Playground running when translations are unavailable\. ([#4865](https://github.com/WordPress/wordpress-playground/pull/4865))
- \[i18n\] Translate the Using Blueprints page into Hindi\. ([#4768](https://github.com/WordPress/wordpress-playground/pull/4768))

### Internal

- chore\(deps\)\: Remove 11 orphaned root dependencies\. ([#4875](https://github.com/WordPress/wordpress-playground/pull/4875))
- chore\(personal\-wp\)\: Remove unused leftover website fork code\. ([#4876](https://github.com/WordPress/wordpress-playground/pull/4876))

### Bug Fixes

- Fixes a typo on the Contributor Badge page\: \"bellow\" → \"below\"\. ([#4827](https://github.com/WordPress/wordpress-playground/pull/4827))

### Various

- Update ws to 8\.23\.2\. ([#4924](https://github.com/WordPress/wordpress-playground/pull/4924))
- \[CI\] Publish NPM packages in dependency order\. ([#4351](https://github.com/WordPress/wordpress-playground/pull/4351))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @daledupreez @ekamran @fellyph @MakarandMane @manishsongirkar @maulikpaddhariya @mayankmajeji @mho22 @shamiulbishal @yusufhay


## [v3.1.68] (2026-12-07) 

### Blueprints

- Updating json schema\. ([#3236](https://github.com/WordPress/wordpress-playground/pull/3236))

### Documentation

- Docs\: Add Playground videos by Fellyph Cintra and Wes Theron\. ([#4822](https://github.com/WordPress/wordpress-playground/pull/4822))
- Docs\: Correct Personal WP tracking description\. ([#4852](https://github.com/WordPress/wordpress-playground/pull/4852))
- Update Japanese translations to quick start guide\. ([#4620](https://github.com/WordPress/wordpress-playground/pull/4620))
- \[Docs\] Document Playground website translations\. ([#4851](https://github.com/WordPress/wordpress-playground/pull/4851))
- \[Docs\] Document the standalone Playground self\-hosting artifact\. ([#4638](https://github.com/WordPress/wordpress-playground/pull/4638))
- \[Docs\] Fix Xdebug tracing and profiling examples\. ([#4804](https://github.com/WordPress/wordpress-playground/pull/4804))
- \[Docs\] Update the C API section of the Compiling PHP page\. ([#4824](https://github.com/WordPress/wordpress-playground/pull/4824))
- \[i18n\] Add Bengali translation for blueprints resources and steps\. ([#3463](https://github.com/WordPress/wordpress-playground/pull/3463))
- \[i18n\] Add Bengali translation for blueprints\/07\-json\-api\-and\-function\-api\.md\. ([#4795](https://github.com/WordPress/wordpress-playground/pull/4795))
- \[i18n\] Add Bengali translation for blueprints\/intro\.md\. ([#4810](https://github.com/WordPress/wordpress-playground/pull/4810))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/17\-browser\-wordpress\.md\. ([#4793](https://github.com/WordPress/wordpress-playground/pull/4793))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/18\-host\-your\-own\-playground\.md\. ([#4794](https://github.com/WordPress/wordpress-playground/pull/4794))
- \[i18n\] Add Bengali translation for main\/contributing\/github\-ui\.md\. ([#4812](https://github.com/WordPress/wordpress-playground/pull/4812))
- \[i18n\] Add Bengali translation for main\/guides\/ai\-assistants\-mcp\.md\. ([#4816](https://github.com/WordPress/wordpress-playground/pull/4816))
- \[i18n\] Add Marathi translation for Playground Contributor Badge page\. ([#4855](https://github.com/WordPress/wordpress-playground/pull/4855))
- \[i18n\] Add Marathi translations\: Introduction\, Quick Start Guide and Web Instance\. ([#4854](https://github.com/WordPress/wordpress-playground/pull/4854))
- \[i18n\] Apply review notes to the Blueprints Resources\, tutorial and troubleshooting pages\. ([#4783](https://github.com/WordPress/wordpress-playground/pull/4783))
- \[i18n\] Fix three lines in the Hindi Query API page\. ([#4859](https://github.com/WordPress/wordpress-playground/pull/4859))
- \[i18n\] Move the pt\-BR table lead guide to main\/contributing\. ([#4817](https://github.com/WordPress/wordpress-playground/pull/4817))
- \[i18n\] Set the page title on 7 Hindi documentation pages\. ([#4832](https://github.com/WordPress/wordpress-playground/pull/4832))
- \[i18n\] Set the page title on the Hindi iframe rendering page\. ([#4845](https://github.com/WordPress/wordpress-playground/pull/4845))
- \[i18n\] Sync the Hindi GitHub web interface guide with English\. ([#4866](https://github.com/WordPress/wordpress-playground/pull/4866))
- \[i18n\] Sync the Hindi intro and testing pages with English\. ([#4867](https://github.com/WordPress/wordpress-playground/pull/4867))
- \[i18n\] Translate the APIs overview page into Hindi\. ([#4828](https://github.com/WordPress/wordpress-playground/pull/4828))
- \[i18n\] Translate the Architecture Compiling PHP page into Hindi\. ([#4846](https://github.com/WordPress/wordpress-playground/pull/4846))
- \[i18n\] Translate the Architecture Cross\-process communication page into Hindi\. ([#4869](https://github.com/WordPress/wordpress-playground/pull/4869))
- \[i18n\] Translate the Architecture PHP Worker Threads page into Hindi\. ([#4847](https://github.com/WordPress/wordpress-playground/pull/4847))
- \[i18n\] Translate the Architecture PHP filesystem page into Hindi\. ([#4818](https://github.com/WordPress/wordpress-playground/pull/4818))
- \[i18n\] Translate the Architecture PHP\.js JavaScript module page into Hindi\. ([#4805](https://github.com/WordPress/wordpress-playground/pull/4805))
- \[i18n\] Translate the Architecture PHP\.wasm packages page into Hindi\. ([#4819](https://github.com/WordPress/wordpress-playground/pull/4819))
- \[i18n\] Translate the Architecture Service Workers page into Hindi\. ([#4856](https://github.com/WordPress/wordpress-playground/pull/4856))
- \[i18n\] Translate the Architecture WebAssembly PHP page into Hindi\. ([#4803](https://github.com/WordPress/wordpress-playground/pull/4803))
- \[i18n\] Translate the Architecture browser concepts page into Hindi\. ([#4820](https://github.com/WordPress/wordpress-playground/pull/4820))
- \[i18n\] Translate the Architecture iframe rendering page into Hindi\. ([#4821](https://github.com/WordPress/wordpress-playground/pull/4821))
- \[i18n\] Translate the Architecture overview page into Hindi\. ([#4802](https://github.com/WordPress/wordpress-playground/pull/4802))
- \[i18n\] Translate the Blueprint Bundles page into Hindi\. ([#4766](https://github.com/WordPress/wordpress-playground/pull/4766))
- \[i18n\] Translate the Blueprints Functions and the API Client page into Hindi\. ([#4843](https://github.com/WordPress/wordpress-playground/pull/4843))
- \[i18n\] Translate the Blueprints JSON and the API Client page into Hindi\. ([#4837](https://github.com/WordPress/wordpress-playground/pull/4837))
- \[i18n\] Translate the Blueprints Shorthands page into Hindi\. ([#4763](https://github.com/WordPress/wordpress-playground/pull/4763))
- \[i18n\] Translate the Building PHP extensions page into Hindi\. ([#4872](https://github.com/WordPress/wordpress-playground/pull/4872))
- \[i18n\] Translate the Developers documentation intro page into Hindi\. ([#4791](https://github.com/WordPress/wordpress-playground/pull/4791))
- \[i18n\] Translate the JavaScript API page into Hindi\. ([#4829](https://github.com/WordPress/wordpress-playground/pull/4829))
- \[i18n\] Translate the Limitations page into Hindi\. ([#4848](https://github.com/WordPress/wordpress-playground/pull/4848))
- \[i18n\] Translate the Loading PHP extensions page into Hindi\. ([#4871](https://github.com/WordPress/wordpress-playground/pull/4871))
- \[i18n\] Translate the Mount data page into Hindi\. ([#4844](https://github.com/WordPress/wordpress-playground/pull/4844))
- \[i18n\] Translate the Playground API Client page into Hindi\. ([#4836](https://github.com/WordPress/wordpress-playground/pull/4836))
- \[i18n\] Translate the Playground CLI page into Hindi\. ([#4787](https://github.com/WordPress/wordpress-playground/pull/4787))
- \[i18n\] Translate the Quick Start Guide for Developers page into Hindi\. ([#4850](https://github.com/WordPress/wordpress-playground/pull/4850))
- \[i18n\] Translate the Xdebug getting started page into Hindi\. ([#4789](https://github.com/WordPress/wordpress-playground/pull/4789))
- \[i18n\] Translate the Xdebug tracing and profiling page into Hindi\. ([#4790](https://github.com/WordPress/wordpress-playground/pull/4790))
- \[i18n\] Translate the remote\.html vs index\.html page into Hindi\. ([#4835](https://github.com/WordPress/wordpress-playground/pull/4835))
- \[i18n\] Update Japanese translations for web instance and about and build\. ([#4823](https://github.com/WordPress/wordpress-playground/pull/4823))
- \[i18n\] Update Japanese translations to Troubleshooting\. ([#4750](https://github.com/WordPress/wordpress-playground/pull/4750))

### Experiments


#### Blueprints

- \[CLI\] Read only the file\'s own bytes from local Blueprint ZIPs\. ([#4798](https://github.com/WordPress/wordpress-playground/pull/4798))

#### GitHub integration

- \[Storage\] Reject unsafe Git tree entry names and update isomorphic\-git to 1\.44\.19\. ([#4753](https://github.com/WordPress/wordpress-playground/pull/4753))

### PHP WebAssembly

- \[CLI\] Require \-\-follow\-symlinks to auto\-mount a symlinked wp\-content child\. ([#4747](https://github.com/WordPress/wordpress-playground/pull/4747))

#### Blueprints

- \[Blueprints\] Localize starter content using an initial setSiteLanguage step\. ([#4515](https://github.com/WordPress/wordpress-playground/pull/4515))

### Website

- \[Personal WP\] Isolate remote\-access relay mappings per viewer\. ([#4596](https://github.com/WordPress/wordpress-playground/pull/4596))
- Add support to internationalization\. ([#2823](https://github.com/WordPress/wordpress-playground/pull/2823))
- Download exact GitHub artifacts by ID\. ([#4826](https://github.com/WordPress/wordpress-playground/pull/4826))
- Handle browser refresh in Playground iframe\. ([#3649](https://github.com/WordPress/wordpress-playground/pull/3649))
- Improve translatable strings and copy consistency\. ([#4849](https://github.com/WordPress/wordpress-playground/pull/4849))
- Keep Network access changes available after applying site settings\. ([#4567](https://github.com/WordPress/wordpress-playground/pull/4567))
- Require PR verification for exact artifact downloads\. ([#4842](https://github.com/WordPress/wordpress-playground/pull/4842))

### Various

- \[GitHub Actions\] Close stale draft pull requests\. ([#3799](https://github.com/WordPress/wordpress-playground/pull/3799))
- \[Website\] Accept the WordPress 7\.2 About page SVG files in static documents\. ([#4799](https://github.com/WordPress/wordpress-playground/pull/4799))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @brandonpayton @ekamran @fellyph @JanJakes @MakarandMane @mayankmajeji @mho22 @pefalne @perashanid @shamiulbishal @shimotmk


## [v3.1.67] (2026-11-30) 

### Tools


#### PHP WebAssembly

- \[Docs\] Updating limitations page about CLI updates\. ([#3464](https://github.com/WordPress/wordpress-playground/pull/3464))

### Documentation

- Update Japanese translations to introduction\. ([#4730](https://github.com/WordPress/wordpress-playground/pull/4730))
- \[Docs\] Fix Mount data examples\. ([#4634](https://github.com/WordPress/wordpress-playground/pull/4634))
- \[Docs\] Fix stale details in the Local Development pages\. ([#4779](https://github.com/WordPress/wordpress-playground/pull/4779))
- \[Docs\] Fix the My WordPress setup and stale details in the MCP guide\. ([#4726](https://github.com/WordPress/wordpress-playground/pull/4726))
- \[Docs\] Fix the Symfony snippet example and handbook screenshot links\. ([#4686](https://github.com/WordPress/wordpress-playground/pull/4686))
- \[Docs\] Fix the install commands and skill file list in the Agent Skill guide\. ([#4723](https://github.com/WordPress/wordpress-playground/pull/4723))
- \[Docs\] Fix the mount and version matrix examples in the Playwright end\-to\-end guide\. ([#4731](https://github.com/WordPress/wordpress-playground/pull/4731))
- \[Docs\] Fix the tracking template and typos in the translations guide\. ([#4719](https://github.com/WordPress/wordpress-playground/pull/4719))
- \[Docs\] Fix the type and teardown in the Playwright end\-to\-end guide examples\. ([#4735](https://github.com/WordPress/wordpress-playground/pull/4735))
- \[docs\] Removing markdown references to handbook\. ([#4282](https://github.com/WordPress/wordpress-playground/pull/4282))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/02\-wasm\-php\-overview\.md\. ([#4707](https://github.com/WordPress/wordpress-playground/pull/4707))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/03\-wasm\-php\-compiling\.md\. ([#4712](https://github.com/WordPress/wordpress-playground/pull/4712))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/04\-wasm\-php\-javascript\-module\.md\. ([#4716](https://github.com/WordPress/wordpress-playground/pull/4716))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/05\-wasm\-php\-filesystem\.md\. ([#4717](https://github.com/WordPress/wordpress-playground/pull/4717))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/06\-php\-wasm\-packages\.md\. ([#4718](https://github.com/WordPress/wordpress-playground/pull/4718))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/07\-wasm\-asyncify\.md\. ([#4724](https://github.com/WordPress/wordpress-playground/pull/4724))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/09\-browser\-tab\-orchestrates\-execution\.md\. ([#4727](https://github.com/WordPress/wordpress-playground/pull/4727))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/11\-browser\-php\-worker\-threads\.md\. ([#4728](https://github.com/WordPress/wordpress-playground/pull/4728))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/12\-browser\-service\-workers\.md\. ([#4732](https://github.com/WordPress/wordpress-playground/pull/4732))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/13\-browser\-scopes\.md\. ([#4736](https://github.com/WordPress/wordpress-playground/pull/4736))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/14\-browser\-cross\-process\-communication\.md\. ([#4756](https://github.com/WordPress/wordpress-playground/pull/4756))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/15\-wordpress\.md\. ([#4757](https://github.com/WordPress/wordpress-playground/pull/4757))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/16\-wordpress\-database\.md\. ([#4759](https://github.com/WordPress/wordpress-playground/pull/4759))
- \[i18n\] Add pt\-BR translation for PHP extension loading and dependencies\. ([#4721](https://github.com/WordPress/wordpress-playground/pull/4721))
- \[i18n\] Add pt\-BR translation for architecture pages 09\-17\. ([#4692](https://github.com/WordPress/wordpress-playground/pull/4692))
- \[i18n\] Add pt\-BR translation for the APIs overview\. ([#4691](https://github.com/WordPress/wordpress-playground/pull/4691))
- \[i18n\] Add pt\-BR translation for the Sites API reference\. ([#4754](https://github.com/WordPress/wordpress-playground/pull/4754))
- \[i18n\] Link Hypernotes to its bundled source in the native iOS app guide\. ([#4778](https://github.com/WordPress/wordpress-playground/pull/4778))
- \[i18n\] Sync the Hindi Playwright end\-to\-end guide with the English examples\. ([#4739](https://github.com/WordPress/wordpress-playground/pull/4739))
- \[i18n\] Translate the Agent Skill guide into Hindi\. ([#4743](https://github.com/WordPress/wordpress-playground/pull/4743))
- \[i18n\] Translate the Blueprint data format page into Hindi\. ([#4767](https://github.com/WordPress/wordpress-playground/pull/4767))
- \[i18n\] Translate the Blueprints 101 tutorial landing page into Hindi\. ([#4742](https://github.com/WordPress/wordpress-playground/pull/4742))
- \[i18n\] Translate the Blueprints API Consistency page into Hindi\. ([#4764](https://github.com/WordPress/wordpress-playground/pull/4764))
- \[i18n\] Translate the Blueprints Examples page into Hindi\. ([#4770](https://github.com/WordPress/wordpress-playground/pull/4770))
- \[i18n\] Translate the Blueprints Getting started page into Hindi\. ([#4741](https://github.com/WordPress/wordpress-playground/pull/4741))
- \[i18n\] Translate the Blueprints Resources References page into Hindi\. ([#4771](https://github.com/WordPress/wordpress-playground/pull/4771))
- \[i18n\] Translate the Blueprints Steps page into Hindi\. ([#4762](https://github.com/WordPress/wordpress-playground/pull/4762))
- \[i18n\] Translate the Blueprints Troubleshoot and debug page into Hindi\. ([#4773](https://github.com/WordPress/wordpress-playground/pull/4773))
- \[i18n\] Translate the Blueprints introduction into Hindi\. ([#4740](https://github.com/WordPress/wordpress-playground/pull/4740))
- \[i18n\] Translate the Blueprints tutorial page \"Build your first Blueprint\" into Hindi\. ([#4772](https://github.com/WordPress/wordpress-playground/pull/4772))
- \[i18n\] Translate the Blueprints tutorial page \"How to load and run Blueprints\" into Hindi\. ([#4749](https://github.com/WordPress/wordpress-playground/pull/4749))
- \[i18n\] Translate the Blueprints tutorial page \"What are Blueprints\?\" into Hindi\. ([#4744](https://github.com/WordPress/wordpress-playground/pull/4744))
- \[i18n\] Translate the Documentation contributions page into Hindi\. ([#4709](https://github.com/WordPress/wordpress-playground/pull/4709))
- \[i18n\] Translate the Links and Resources page into Hindi\. ([#4711](https://github.com/WordPress/wordpress-playground/pull/4711))
- \[i18n\] Translate the Local Development intro page into Hindi\. ([#4785](https://github.com/WordPress/wordpress-playground/pull/4785))
- \[i18n\] Translate the MCP guide into Hindi\. ([#4745](https://github.com/WordPress/wordpress-playground/pull/4745))
- \[i18n\] Translate the PHP code snippets guide into Hindi\. ([#4761](https://github.com/WordPress/wordpress-playground/pull/4761))
- \[i18n\] Translate the PHP frameworks guide into Hindi\. ([#4765](https://github.com/WordPress/wordpress-playground/pull/4765))
- \[i18n\] Translate the PHPUnit guide into Hindi\. ([#4769](https://github.com/WordPress/wordpress-playground/pull/4769))
- \[i18n\] Translate the PR Preview guide into Hindi\. ([#4746](https://github.com/WordPress/wordpress-playground/pull/4746))
- \[i18n\] Translate the Playground for Plugin Developers guide into Hindi\. ([#4710](https://github.com/WordPress/wordpress-playground/pull/4710))
- \[i18n\] Translate the Playground for Theme Developers guide into Hindi\. ([#4714](https://github.com/WordPress/wordpress-playground/pull/4714))
- \[i18n\] Translate the Playwright end\-to\-end guide into Hindi\. ([#4734](https://github.com/WordPress/wordpress-playground/pull/4734))
- \[i18n\] Translate the Providing content for your demo guide into Hindi\. ([#4720](https://github.com/WordPress/wordpress-playground/pull/4720))
- \[i18n\] Translate the Translation contributions page into Hindi\. ([#4722](https://github.com/WordPress/wordpress-playground/pull/4722))
- \[i18n\] Translate the VS Code extension page into Hindi\. ([#4786](https://github.com/WordPress/wordpress-playground/pull/4786))
- \[i18n\] Translate the Xdebug intro page into Hindi\. ([#4788](https://github.com/WordPress/wordpress-playground/pull/4788))
- \[i18n\] Translate the native iOS app guide into Hindi\. ([#4777](https://github.com/WordPress/wordpress-playground/pull/4777))
- \[i18n\] Translate the programmatic Playground CLI guide into Hindi\. ([#4775](https://github.com/WordPress/wordpress-playground/pull/4775))
- \[i18n\] Translate the wp\-now page into Hindi\. ([#4780](https://github.com/WordPress/wordpress-playground/pull/4780))
- \[i18n\] Updating Portuguese translations for UI related changes\. ([#4117](https://github.com/WordPress/wordpress-playground/pull/4117))
- \[i18n\] Use ब्लूप्रिंट for the common noun in four Hindi guides\. ([#4760](https://github.com/WordPress/wordpress-playground/pull/4760))

### PHP WebAssembly

- \[CLI\] Honor \-\-wp\, \-\-php and \-\-login when \-\-blueprint is a file\. ([#4588](https://github.com/WordPress/wordpress-playground/pull/4588))
- \[CLI\] Keep Codespaces ports private unless \-\-codespaces\-public\-port is set\. ([#4610](https://github.com/WordPress/wordpress-playground/pull/4610))
- \[php\-wasm\] Confine request paths to the document root and normalize before PHP dispatch\. ([#4612](https://github.com/WordPress/wordpress-playground/pull/4612))

#### Website

- \[CLI\] Validate WordPress versions and harden download cache keys\. ([#4606](https://github.com/WordPress/wordpress-playground/pull/4606))

#### Blueprints

- \[CLI\] Throw a clear error when no WordPress beta or RC is offered\. ([#4395](https://github.com/WordPress/wordpress-playground/pull/4395))

### Website

- Remove unused CSS and static assets\. ([#4693](https://github.com/WordPress/wordpress-playground/pull/4693))
- Remove unused Redux selectors\, reducers\, and lib\/GitHub helpers\. ([#4725](https://github.com/WordPress/wordpress-playground/pull/4725))
- Remove unused pre\-Dock components and helpers\. ([#4685](https://github.com/WordPress/wordpress-playground/pull/4685))
- \[Docs\] Follow up on Playground annotation and MCP review feedback\. ([#4658](https://github.com/WordPress/wordpress-playground/pull/4658))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @dhrupo @ekamran @fellyph @gugamorato-svg @mayankmajeji @shamiulbishal @shimotmk @wprashed


## [v3.1.66] (2026-11-23) 

### Blueprints

- \[Docs\] Correct the Blueprint constant default and document CLI workarounds\. ([#4626](https://github.com/WordPress/wordpress-playground/pull/4626))

### Tools

- \[Docs\] Show the Xdebug bridge loopback endpoints and correct async startup\. ([#4627](https://github.com/WordPress/wordpress-playground/pull/4627))

### Documentation

- \[Docs\] Clarify self\-hosting setup and update Portuguese\, Spanish\, and French translations\. ([#4573](https://github.com/WordPress/wordpress-playground/pull/4573))
- \[Docs\] Fix the clone and file watcher commands in the code contributions guide\. ([#4704](https://github.com/WordPress/wordpress-playground/pull/4704))
- \[Docs\] Fix the npm steps for adding a new package\. ([#4699](https://github.com/WordPress/wordpress-playground/pull/4699))
- \[WordPress builds\] Restore Docker export ownership before validation\. ([#4624](https://github.com/WordPress/wordpress-playground/pull/4624))
- \[docs\] Add an Xdebug tracing and profiling guide\. ([#4281](https://github.com/WordPress/wordpress-playground/pull/4281))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/01\-index\.md\. ([#4589](https://github.com/WordPress/wordpress-playground/pull/4589))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/03\-playground\-api\-client\.md\. ([#4617](https://github.com/WordPress/wordpress-playground/pull/4617))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/04\-blueprint\-json\-in\-api\-client\.md\. ([#4618](https://github.com/WordPress/wordpress-playground/pull/4618))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/05\-blueprint\-functions\-in\-api\-client\.md\. ([#4619](https://github.com/WordPress/wordpress-playground/pull/4619))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/06\-mount\-data\.md\. ([#4633](https://github.com/WordPress/wordpress-playground/pull/4633))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/07\-php\-extensions\.md\. ([#4636](https://github.com/WordPress/wordpress-playground/pull/4636))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/08\-build\-php\-extensions\.md\. ([#4639](https://github.com/WordPress/wordpress-playground/pull/4639))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/09\-php\-extension\-dependencies\.md\. ([#4641](https://github.com/WordPress/wordpress-playground/pull/4641))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/query\-api\/01\-index\.md\. ([#4585](https://github.com/WordPress/wordpress-playground/pull/4585))
- \[i18n\] Add Bengali translation for developers\/07\-xdebug\/03\-trace\-and\-profile\.md\. ([#4659](https://github.com/WordPress/wordpress-playground/pull/4659))
- \[i18n\] Add Hindi to the documentation locales\. ([#4682](https://github.com/WordPress/wordpress-playground/pull/4682))
- \[i18n\] Add pt\-BR translation for GitHub web interface contributing guide\. ([#4681](https://github.com/WordPress/wordpress-playground/pull/4681))
- \[i18n\] Add pt\-BR translation for PHP code snippets guide\. ([#4680](https://github.com/WordPress/wordpress-playground/pull/4680))
- \[i18n\] Add pt\-BR translation for PHP frameworks guide\. ([#4679](https://github.com/WordPress/wordpress-playground/pull/4679))
- \[i18n\] Add pt\-BR translation for PHPUnit testing guide\. ([#4587](https://github.com/WordPress/wordpress-playground/pull/4587))
- \[i18n\] Add pt\-BR translation for the Xdebug trace and profile guide\. ([#4694](https://github.com/WordPress/wordpress-playground/pull/4694))
- \[i18n\] Add pt\-BR translation for the build PHP extensions guide\. ([#4695](https://github.com/WordPress/wordpress-playground/pull/4695))
- \[i18n\] Translate playground\-for\-everyone guide into Gujarati\. ([#4684](https://github.com/WordPress/wordpress-playground/pull/4684))
- \[i18n\] Translate the About page into Hindi\. ([#4678](https://github.com/WordPress/wordpress-playground/pull/4678))
- \[i18n\] Translate the Blueprint functions guide to pt\-BR\. ([#4668](https://github.com/WordPress/wordpress-playground/pull/4668))
- \[i18n\] Translate the Build page into Hindi\. ([#4688](https://github.com/WordPress/wordpress-playground/pull/4688))
- \[i18n\] Translate the Code contributions page into Hindi\. ([#4702](https://github.com/WordPress/wordpress-playground/pull/4702))
- \[i18n\] Translate the Coding principles page into Hindi\. ([#4696](https://github.com/WordPress/wordpress-playground/pull/4696))
- \[i18n\] Translate the Contributing page into Hindi\. ([#4669](https://github.com/WordPress/wordpress-playground/pull/4669))
- \[i18n\] Translate the Contributor Badge page into Hindi\. ([#4667](https://github.com/WordPress/wordpress-playground/pull/4667))
- \[i18n\] Translate the Contributor Day guide into Hindi\. ([#4671](https://github.com/WordPress/wordpress-playground/pull/4671))
- \[i18n\] Translate the Contributor Day table lead guide into Hindi\. ([#4670](https://github.com/WordPress/wordpress-playground/pull/4670))
- \[i18n\] Translate the GitHub web interface guide into Hindi\. ([#4676](https://github.com/WordPress/wordpress-playground/pull/4676))
- \[i18n\] Translate the Guides index page into Hindi\. ([#4701](https://github.com/WordPress/wordpress-playground/pull/4701))
- \[i18n\] Translate the Importing content with Blueprints guide into Hindi\. ([#4708](https://github.com/WordPress/wordpress-playground/pull/4708))
- \[i18n\] Translate the JSON Blueprint client guide to pt\-BR\. ([#4644](https://github.com/WordPress/wordpress-playground/pull/4644))
- \[i18n\] Translate the Launch page into Hindi\. ([#4677](https://github.com/WordPress/wordpress-playground/pull/4677))
- \[i18n\] Translate the Quick Start Guide into Hindi\. ([#4663](https://github.com/WordPress/wordpress-playground/pull/4663))
- \[i18n\] Translate the Releasing packages page into Hindi\. ([#4697](https://github.com/WordPress/wordpress-playground/pull/4697))
- \[i18n\] Translate the Test page into Hindi\. ([#4683](https://github.com/WordPress/wordpress-playground/pull/4683))
- \[i18n\] Translate the Troubleshooting page into Hindi\. ([#4706](https://github.com/WordPress/wordpress-playground/pull/4706))
- \[i18n\] Translate the Web Instance page into Hindi\. ([#4705](https://github.com/WordPress/wordpress-playground/pull/4705))
- \[i18n\] Translate the WordPress Playground for Everyone guide into Hindi\. ([#4703](https://github.com/WordPress/wordpress-playground/pull/4703))

### PHP WebAssembly

- \[CLI\] Keep snapshot return tests below the Windows timeout\. ([#4303](https://github.com/WordPress/wordpress-playground/pull/4303))

### Website

- Delete the broken PHP Blueprints demo\. ([#4604](https://github.com/WordPress/wordpress-playground/pull/4604))
- Serve WP Cloud static files directly from release folders\. ([#4613](https://github.com/WordPress/wordpress-playground/pull/4613))
- \[CLI\] Write boot constants only once per Playground server\. ([#4675](https://github.com/WordPress/wordpress-playground/pull/4675))
- \[Tests\] Print browser context for legacy WordPress boot failures\. ([#4647](https://github.com/WordPress/wordpress-playground/pull/4647))

### Various

- \[Blueprints\] Await defineConstant in the login step\. ([#4621](https://github.com/WordPress/wordpress-playground/pull/4621))
- \[Remote Access\] Preserve responses when session cleanup fails\. ([#4646](https://github.com/WordPress/wordpress-playground/pull/4646))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @DevNeto07 @ekamran @fellyph @gugamorato-svg @irisfield @mayankmajeji @mho22 @mialichidev23 @rahultank-spaceo @shamiulbishal


## [v3.1.65] (2026-11-16) 

### Tools

- \[ xdebug \] Bind the Xdebug bridge listeners to loopback\. ([#4486](https://github.com/WordPress/wordpress-playground/pull/4486))

### Documentation

- \[i18n\] Add Bengali translation for developers\/03\-build\-an\-app\/01\-index\.md\. ([#4572](https://github.com/WordPress/wordpress-playground/pull/4572))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/01\-index\.md\. ([#4584](https://github.com/WordPress/wordpress-playground/pull/4584))
- \[i18n\] Add Bengali translation for developers\/06\-apis\/javascript\-api\/02\-index\-html\-vs\-remote\-html\.md\. ([#4590](https://github.com/WordPress/wordpress-playground/pull/4590))
- \[i18n\] Add Bengali translation for developers\/07\-xdebug\/02\-getting\-started\.md\. ([#4581](https://github.com/WordPress/wordpress-playground/pull/4581))

### Website

- Delegate loopback permissions for Personal WP\. ([#4599](https://github.com/WordPress/wordpress-playground/pull/4599))
- Renew WebMCP origin trial tokens\. ([#4598](https://github.com/WordPress/wordpress-playground/pull/4598))
- Route direct WordPress navigations through the app origin\. ([#4593](https://github.com/WordPress/wordpress-playground/pull/4593))

### Contributors

The following contributors merged PRs in this release:

@akirk @bgrgicak @dhrupo @mho22 @shamiulbishal


## [v3.1.64] (2026-11-10) 

### Enhancements

- \[MCP\] Allow callers to unregister WebMCP tools\. ([#4575](https://github.com/WordPress/wordpress-playground/pull/4575))

### Documentation

- \[i18n\] Add Bengali translation for developers\/06\-apis\/sites\-api\/01\-index\.md\. ([#4586](https://github.com/WordPress/wordpress-playground/pull/4586))
- \[i18n\] Add Bengali translation for developers\/07\-xdebug\/01\-introduction\.md\. ([#4578](https://github.com/WordPress/wordpress-playground/pull/4578))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/08\-browser\-concepts\.md\. ([#4582](https://github.com/WordPress/wordpress-playground/pull/4582))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/10\-browser\-iframe\-rendering\.md\. ([#4583](https://github.com/WordPress/wordpress-playground/pull/4583))
- \[i18n\] Add Bengali translation for developers\/24\-limitations\/01\-index\.md\. ([#4579](https://github.com/WordPress/wordpress-playground/pull/4579))
- \[i18n\] Add Bengali translation for local\-development\/wp\-playground\-cli\.md\. ([#4571](https://github.com/WordPress/wordpress-playground/pull/4571))

### Website

- Add URL query support for the site file browser\. ([#3600](https://github.com/WordPress/wordpress-playground/pull/3600))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @dhrupo @fellyph @shamiulbishal


## [v3.1.63] (2026-11-09) 

### Blueprints

- Default v1 Blueprints to PHP 8\.3\. ([#4548](https://github.com/WordPress/wordpress-playground/pull/4548))
- Support browser language selection\. ([#4505](https://github.com/WordPress/wordpress-playground/pull/4505))

### Documentation

- \[Docs\] Build the self\-hosted Playground website from source\. ([#4568](https://github.com/WordPress/wordpress-playground/pull/4568))
- \[Docs\] Clarify JavaScript client setup and fix quick\-start links\. ([#4539](https://github.com/WordPress/wordpress-playground/pull/4539))
- \[Docs\] Fix programmatic Playground CLI examples across translations\. ([#4547](https://github.com/WordPress/wordpress-playground/pull/4547))
- \[i18n\] Add Bengali translation for developers\/23\-architecture\/01\-index\.md\. ([#4561](https://github.com/WordPress/wordpress-playground/pull/4561))
- \[i18n\] Add Bengali translation for developers\/intro\-devs\.md\. ([#4551](https://github.com/WordPress/wordpress-playground/pull/4551))
- \[i18n\] Add Bengali translation for local\-development\/intro\.md\. ([#4556](https://github.com/WordPress/wordpress-playground/pull/4556))
- \[i18n\] Add Bengali translation for local\-development\/php\-wasm\-node\.md\. ([#4570](https://github.com/WordPress/wordpress-playground/pull/4570))
- \[i18n\] Add Bengali translation for local\-development\/vscode\-extension\.md\. ([#4554](https://github.com/WordPress/wordpress-playground/pull/4554))
- \[i18n\] Add Bengali translation for local\-development\/wp\-now\.md\. ([#4555](https://github.com/WordPress/wordpress-playground/pull/4555))
- \[i18n\] Add Bengali translation for main\/guides\/phpunit\-testing\.md\. ([#4558](https://github.com/WordPress/wordpress-playground/pull/4558))
- \[i18n\] Refresh PR preview guides for v4\. ([#4560](https://github.com/WordPress/wordpress-playground/pull/4560))
- \[i18n\] Translate Programmatic Usage of Playground CLI into Gujarati\. ([#4546](https://github.com/WordPress/wordpress-playground/pull/4546))

### PHP WebAssembly

- Do not forward PHP\'s User\-Agent header to fetch\(\)\. ([#4307](https://github.com/WordPress/wordpress-playground/pull/4307))
- \[ php\-wasm \] Reject browser clients in the outbound networking proxy\. ([#4492](https://github.com/WordPress/wordpress-playground/pull/4492))
- \[ php\-wasm \] Remove 5s polling timeout from \`js\_fd\_read\` to fix blocking reads on slow pipes\. ([#3511](https://github.com/WordPress/wordpress-playground/pull/3511))

### Website

- Add Dock Query API options for all initial states\. ([#4563](https://github.com/WordPress/wordpress-playground/pull/4563))
- Open the Reprint clone form from a site link\. ([#4552](https://github.com/WordPress/wordpress-playground/pull/4552))
- Show Reprint connection details below Copy migration key\. ([#4553](https://github.com/WordPress/wordpress-playground/pull/4553))
- Support WebMCP tools in Personal WP remote access\. ([#4550](https://github.com/WordPress/wordpress-playground/pull/4550))
- Use the recommended PHP version in wordpress\.html\. ([#4549](https://github.com/WordPress/wordpress-playground/pull/4549))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @Chand8547 @draganescu @fellyph @mho22 @shamiulbishal


## [v3.1.62] (2026-11-02) 

### Tools

- \[Website\] Replace corrupt DevTools extension icons\. ([#4338](https://github.com/WordPress/wordpress-playground/pull/4338))

### Documentation

- Add S3 hosting guidance for Blueprint resources\. ([#3754](https://github.com/WordPress/wordpress-playground/pull/3754))
- \[Docs\] Add PhpStorm troubleshooting options \(PLAYGRD\-475\)\. ([#4498](https://github.com/WordPress/wordpress-playground/pull/4498))
- \[Website\] Preserve protected WP Cloud files and permissions during deployment\. ([#4519](https://github.com/WordPress/wordpress-playground/pull/4519))
- \[Website\] Serve WordPress static assets on the sandbox host\. ([#4528](https://github.com/WordPress/wordpress-playground/pull/4528))
- \[i18n\] ja translations developer architecture Cross\-process communication\. ([#4517](https://github.com/WordPress/wordpress-playground/pull/4517))

### Experiments


#### PHP WebAssembly

- \[Website\] Route WordPress through wpsandbox\.wordpress\.net on WP Cloud\. ([#4468](https://github.com/WordPress/wordpress-playground/pull/4468))

### PHP WebAssembly

- Add a \-\-php\-ini flag to the Playground CLI\. ([#4280](https://github.com/WordPress/wordpress-playground/pull/4280))
- \[ php\-wasm \] Keep constant attributes in the PHP 8\.5 OPcache file cache\. ([#4499](https://github.com/WordPress/wordpress-playground/pull/4499))
- \[ php\-wasm \] Terminate the non\-CLI additional functions list\. ([#4524](https://github.com/WordPress/wordpress-playground/pull/4524))
- \[PHP\] Bump to 8\.5\.12\, 8\.4\.27\, 8\.3\.36 and 8\.2\.35 for CVE\-2026\-109618 and CVE\-2026\-109619\. ([#4487](https://github.com/WordPress/wordpress-playground/pull/4487))
- \[PHP\] Persist symlink targets in OPFS mounts\. ([#4414](https://github.com/WordPress/wordpress-playground/pull/4414))

### Website

- Activate the app service worker before starting PHP\. ([#4525](https://github.com/WordPress/wordpress-playground/pull/4525))
- Add ChatGPT browser annotation containers and live site metadata\. ([#4412](https://github.com/WordPress/wordpress-playground/pull/4412))
- Add robots\.txt for AI crawlers\, Schema\.org JSON\-LD\, and noscript fallback\. ([#4410](https://github.com/WordPress/wordpress-playground/pull/4410))
- Docs\: Update action\-wp\-playground\-pr\-preview references from v3 to v4\. ([#4516](https://github.com/WordPress/wordpress-playground/pull/4516))
- Generate random 12\-letter slugs with readable Playground names\. ([#4534](https://github.com/WordPress/wordpress-playground/pull/4534))
- Keep Reprint authorization steps visible\. ([#4537](https://github.com/WordPress/wordpress-playground/pull/4537))
- Keep Reprint symlinks instead of copying their targets\. ([#4535](https://github.com/WordPress/wordpress-playground/pull/4535))
- Reject OPFS root and sites\-directory mounts\. ([#4533](https://github.com/WordPress/wordpress-playground/pull/4533))
- Render WordPress on wpsandbox\.wordpress\.net without a feature flag\. ([#4520](https://github.com/WordPress/wordpress-playground/pull/4520))
- Reshape the New pane into the clone form\. ([#4538](https://github.com/WordPress/wordpress-playground/pull/4538))
- Show Reprint setup steps and clone results\. ([#4530](https://github.com/WordPress/wordpress-playground/pull/4530))
- Skip JavaScript module preloading in Safari\. ([#4523](https://github.com/WordPress/wordpress-playground/pull/4523))
- Start WordPress after deployment with an older sandbox worker\. ([#4521](https://github.com/WordPress/wordpress-playground/pull/4521))
- Version sandbox service worker URLs by build\. ([#4526](https://github.com/WordPress/wordpress-playground/pull/4526))
- \[Docs\] Enrich llms\.txt\, add \.well\-known\/mcp\.json\, and generate documentation llms\.txt\. ([#4409](https://github.com/WordPress/wordpress-playground/pull/4409))
- \[MCP\] Add WebMCP security annotations\, strict inputSchema\, and AbortSignal support\. ([#4411](https://github.com/WordPress/wordpress-playground/pull/4411))
- \[Web\] Load editor canvas assets with backtick iframe tags\. ([#4532](https://github.com/WordPress/wordpress-playground/pull/4532))

#### Blueprints

- Migrate saved site URLs to the WordPress sandbox once\. ([#4527](https://github.com/WordPress/wordpress-playground/pull/4527))

### Various

- \[Website\] Send no\-store headers for PHP error responses\. ([#4529](https://github.com/WordPress/wordpress-playground/pull/4529))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ekamran @erseco @fellyph @mho22 @rejaulalomkhan @shimotmk


## [v3.1.61] (2026-10-26) 

### Experiments


#### Website

- \[Website\] Render local dev WordPress on the remote Vite port\. ([#4496](https://github.com/WordPress/wordpress-playground/pull/4496))

### PHP WebAssembly

- \[Personal WP\] Use a SharedWorker runtime\. ([#4423](https://github.com/WordPress/wordpress-playground/pull/4423))
- \[Web\] Accept API calls only from the connected window\. ([#4476](https://github.com/WordPress/wordpress-playground/pull/4476))
- \[Website\] Check local\-folder access against the PHP host\. ([#4477](https://github.com/WordPress/wordpress-playground/pull/4477))

#### Website

- \[Web\] Exchange WordPress frame messages across origins\. ([#4478](https://github.com/WordPress/wordpress-playground/pull/4478))
- \[Website\] Serve WordPress frames from a separate internal origin\. ([#4482](https://github.com/WordPress/wordpress-playground/pull/4482))

### Website

- Enable the WordPress sandbox only with \?reprint\. ([#4510](https://github.com/WordPress/wordpress-playground/pull/4510))
- Enable the WordPress sandbox only with \?reprint\. ([#4511](https://github.com/WordPress/wordpress-playground/pull/4511))
- Keep database tools in the app browser partition\. ([#4479](https://github.com/WordPress/wordpress-playground/pull/4479))
- Remove the Rust parser extension loading test\. ([#4514](https://github.com/WordPress/wordpress-playground/pull/4514))
- Run local subdomains with storage and API boundary checks\. ([#4483](https://github.com/WordPress/wordpress-playground/pull/4483))
- Run website end\-to\-end tests with cross\-origin WordPress frames\. ([#4484](https://github.com/WordPress/wordpress-playground/pull/4484))
- Serve single byte ranges from WP Cloud PHP\. ([#4507](https://github.com/WordPress/wordpress-playground/pull/4507))
- Show Autosaving during the first autosave\. ([#4504](https://github.com/WordPress/wordpress-playground/pull/4504))
- \[CI\] Wait for static\-file responses and use public Ubuntu mirrors\. ([#4509](https://github.com/WordPress/wordpress-playground/pull/4509))
- \[Web\] Keep editor canvas isolation when DIP and COEP overlap\. ([#4481](https://github.com/WordPress/wordpress-playground/pull/4481))

### Various

- \[Personal WP\] Serve app reloads at reflected WordPress paths\. ([#4490](https://github.com/WordPress/wordpress-playground/pull/4490))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk


## [v3.1.60] (2026-10-20) 

### Documentation

- \[i18n\] Translate AI assistants through MCP into Gujarati\. ([#4434](https://github.com/WordPress/wordpress-playground/pull/4434))
- \[i18n\] Translate Blueprints content import guide into Gujarati\. ([#4433](https://github.com/WordPress/wordpress-playground/pull/4433))
- \[i18n\] Translate troubleshooting guide into Gujarati\. ([#4432](https://github.com/WordPress/wordpress-playground/pull/4432))

### PHP WebAssembly

- \[PHP\] Use shared JavaScript locks when native bindings cannot load\. ([#4470](https://github.com/WordPress/wordpress-playground/pull/4470))

### Website

- Replace the generic proxy with a cached Blueprints index\. ([#4471](https://github.com/WordPress/wordpress-playground/pull/4471))

### Various

- \[PHP\] Use fs\-ext\-extra\-prebuilt 2\.2\.15 for Node 26 native locks\. ([#4472](https://github.com/WordPress/wordpress-playground/pull/4472))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ahirpravin


## [v3.1.59] (2026-10-19) 

### Documentation

- CORS proxy\: Pin validated destinations on custom ports\. ([#4416](https://github.com/WordPress/wordpress-playground/pull/4416))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton


## [v3.1.58] (2026-10-12) 

### Documentation

- \[i18n\] Translate php\-frameworks guide into Gujarati\. ([#4380](https://github.com/WordPress/wordpress-playground/pull/4380))

### PHP WebAssembly

- \[PHP\-WASM\] Allow worker requests to use the primary PHP instance\. ([#4387](https://github.com/WordPress/wordpress-playground/pull/4387))
- \[PHP\-WASM\] Avoid timer delays between PHP socket reads\. ([#4384](https://github.com/WordPress/wordpress-playground/pull/4384))
- \[PHP\-WASM\] Buffer localhost HTTP uploads and preserve cancellation\. ([#4390](https://github.com/WordPress/wordpress-playground/pull/4390))
- \[PHP\-WASM\] Index filesystem journal entries by path\. ([#4385](https://github.com/WordPress/wordpress-playground/pull/4385))
- \[PHP\] Bound pending reads when restoring OPFS sites\. ([#4386](https://github.com/WordPress/wordpress-playground/pull/4386))
- \[PHP\] Retain current OPFS mounts across PHP runtime rotation\. ([#4389](https://github.com/WordPress/wordpress-playground/pull/4389))
- \[Website\] Add the Reprint connection and PHP stream adapter\. ([#4397](https://github.com/WordPress/wordpress-playground/pull/4397))

### Website

- Clone live WordPress sites with Reprint \(behind the \?reprint flag\)\. ([#4402](https://github.com/WordPress/wordpress-playground/pull/4402))
- Fix blank editor canvas with Gutenberg 22\.4–22\.7 in Chromium\. ([#4401](https://github.com/WordPress/wordpress-playground/pull/4401))
- Fix editor preview isolation without service worker state\. ([#4388](https://github.com/WordPress/wordpress-playground/pull/4388))
- Import Reprint SQL and verify the administrator session\. ([#4400](https://github.com/WordPress/wordpress-playground/pull/4400))
- Keep late autosaves from changing the active site URL\. ([#4394](https://github.com/WordPress/wordpress-playground/pull/4394))
- Pull Reprint files directly into the Playground directory\. ([#4399](https://github.com/WordPress/wordpress-playground/pull/4399))
- Test PHP snippets against the local Playground build\. ([#4398](https://github.com/WordPress/wordpress-playground/pull/4398))
- \[Web\] Cache offline assets only from the Playground origin\. ([#4391](https://github.com/WordPress/wordpress-playground/pull/4391))

### Reliability

- \[PHP\-WASM\] Track PHP log replacement separately for each Playground\. ([#4392](https://github.com/WordPress/wordpress-playground/pull/4392))

### Various

- CORS proxy\: Preserve custom ports in redirects\. ([#4417](https://github.com/WordPress/wordpress-playground/pull/4417))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @JanJakes @rahultank-spaceo


## [v3.1.57] (2026-10-05) 

### Blueprints

- Allow writeFiles to omit resource for inline file trees\. ([#4359](https://github.com/WordPress/wordpress-playground/pull/4359))
- Docs\: Add a complete importThemeStarterContent example\. ([#4355](https://github.com/WordPress/wordpress-playground/pull/4355))

### Documentation

- Document ESM and CommonJS build check\. ([#4361](https://github.com/WordPress/wordpress-playground/pull/4361))
- \[docs\] Generate handbook manifest during documentation builds\. ([#4332](https://github.com/WordPress/wordpress-playground/pull/4332))
- \[docs\] Updating WASM compiling doc\. ([#4316](https://github.com/WordPress/wordpress-playground/pull/4316))
- \[docs\] Updating resource documentation with new talks\. ([#4356](https://github.com/WordPress/wordpress-playground/pull/4356))
- \[i18n\] Translate \'translations\' file into Gujarati\. ([#4367](https://github.com/WordPress/wordpress-playground/pull/4367))
- \[i18n\] Translate phpunit\-testing guide into Gujarati\. ([#4368](https://github.com/WordPress/wordpress-playground/pull/4368))
- \[i18n\] Translate troubleshoot file into Gujarati\. ([#4369](https://github.com/WordPress/wordpress-playground/pull/4369))
- \[i18n\] Update Tagalog code contributions guide to match English documentation\. ([#4354](https://github.com/WordPress/wordpress-playground/pull/4354))
- docs\(i18n\)\: Translate 06\-bundles documentation to Gujarati\. ([#4371](https://github.com/WordPress/wordpress-playground/pull/4371))

### PHP WebAssembly

- Replace bare \.wasm imports with new URL\(\) in web loaders\. ([#4347](https://github.com/WordPress/wordpress-playground/pull/4347))

### Website

- Acknowledge Blueprint install relay requests\. ([#4350](https://github.com/WordPress/wordpress-playground/pull/4350))
- Define \`DB\_PATH\` for explicit SQLite database paths\. ([#4374](https://github.com/WordPress/wordpress-playground/pull/4374))
- Preserve core icon SVGs in minified WordPress builds\. ([#4345](https://github.com/WordPress/wordpress-playground/pull/4345))

### Contributors

The following contributors merged PRs in this release:

@akirk @fellyph @JanJakes @Kotiyajenish @mho22 @rahultank-spaceo @rakeshnagar10 @rollybueno @sonali195


## [v3.1.56] (2026-09-28) 

### Documentation

- Add CONTRIBUTING\.md linking to the Playground handbook\. ([#4288](https://github.com/WordPress/wordpress-playground/pull/4288))
- Tagalog\/main\/guides\. ([#4352](https://github.com/WordPress/wordpress-playground/pull/4352))
- \[CORS Proxy\] Don\'t relay server\-control response headers\. ([#4364](https://github.com/WordPress/wordpress-playground/pull/4364))
- \[CORS Proxy\] Support HEAD and relay Content\-Length for non\-chunked responses\. ([#4365](https://github.com/WordPress/wordpress-playground/pull/4365))
- \[CORS Proxy\] Support range requests from browsers\. ([#4362](https://github.com/WordPress/wordpress-playground/pull/4362))
- \[docs\] Adding MCP playground guide\. ([#3826](https://github.com/WordPress/wordpress-playground/pull/3826))
- \[i18n\] Translate releases into Gujarati\. ([#4360](https://github.com/WordPress/wordpress-playground/pull/4360))
- \[i18n\] Update Tagalog Contributor Day guide to match English documentation\. ([#4353](https://github.com/WordPress/wordpress-playground/pull/4353))

### Experiments


#### Website

- Support randomized SQLite database storage\. ([#4344](https://github.com/WordPress/wordpress-playground/pull/4344))

### Website

- Migrate remaining Cypress tests to Playwright\. ([#4358](https://github.com/WordPress/wordpress-playground/pull/4358))

#### Blueprints

- Remember and mount plugins\/themes from git in the Files browser\. ([#4300](https://github.com/WordPress/wordpress-playground/pull/4300))

### Various

- \[CI\] Restore the working tree before republishing missing packages\. ([#4349](https://github.com/WordPress/wordpress-playground/pull/4349))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @brandonpayton @fellyph @JanJakes @karan241296 @mho22 @rollybueno @swcidd


## [v3.1.55] (2026-09-21) 

### Tools


#### PHP WebAssembly

- Align Node\.js engine requirements with WordPress Core 24\.x\. ([#4322](https://github.com/WordPress/wordpress-playground/pull/4322))

### Documentation

- Authenticate remote access host signaling\. ([#4327](https://github.com/WordPress/wordpress-playground/pull/4327))
- Redirect English documentation pages to developer\.wordpress\.org\. ([#4331](https://github.com/WordPress/wordpress-playground/pull/4331))
- \[i18n\] Translate GitHub UI contribution guide into Gujarati\. ([#4324](https://github.com/WordPress/wordpress-playground/pull/4324))

### PHP WebAssembly

- Generate Markdown references for the Playground handbook\. ([#4337](https://github.com/WordPress/wordpress-playground/pull/4337))

### Website

- Escape and sandbox the Blueprint Builder error iframe\. ([#4329](https://github.com/WordPress/wordpress-playground/pull/4329))
- Explain Gutenberg PR preview failures by proxy error code\. ([#4342](https://github.com/WordPress/wordpress-playground/pull/4342))
- Expose mails to MCP and WebMCP\. ([#4334](https://github.com/WordPress/wordpress-playground/pull/4334))
- fix\(website\)\: Retarget Gutenberg PR artifact to gutenberg\.zip\. ([#4330](https://github.com/WordPress/wordpress-playground/pull/4330))

### Bug Fixes

- fix\(meta\)\: changelog\: Prevent Markdown\/&lt;HTML\/&gt; injection via PR titles\. ([#4333](https://github.com/WordPress/wordpress-playground/pull/4333))

### Various

- Add troubleshooting mode to Personal WordPress crash dialog\. ([#4343](https://github.com/WordPress/wordpress-playground/pull/4343))
- Remove URL site setup and add PHP setting to my\.wordpress\.net\. ([#4340](https://github.com/WordPress/wordpress-playground/pull/4340))

### Contributors

The following contributors merged PRs in this release:

@ahirpravin @akirk @brandonpayton @mho22 @mirka @zaerl


## [v3.1.54] (2026-09-14) 

### Tools


#### PHP WebAssembly

- [Website] Simplify the Dock with modular developer tools. ([#4312](https://github.com/WordPress/wordpress-playground/pull/4312))

### Documentation

- [i18n] Update Tagalog intro.md to match English documentation. ([#4315](https://github.com/WordPress/wordpress-playground/pull/4315))
- [i18n] Update Tagalog quick start guide for the Dock UI. ([#4314](https://github.com/WordPress/wordpress-playground/pull/4314))
- [i18n] Update Tagalog web instance documentation for the Dock UI. ([#4313](https://github.com/WordPress/wordpress-playground/pull/4313))

### Website

- Await php.ini writes during boot. ([#4265](https://github.com/WordPress/wordpress-playground/pull/4265))
- Remove abandoned metadata-only autosaves on site loading. ([#4319](https://github.com/WordPress/wordpress-playground/pull/4319))

### Various

- Add My WordPress referrer marker help. ([#4317](https://github.com/WordPress/wordpress-playground/pull/4317))
- Record which channel new and returning Personal WP visits came through. ([#4310](https://github.com/WordPress/wordpress-playground/pull/4310))
- Track exact My WP streak lengths. ([#4318](https://github.com/WordPress/wordpress-playground/pull/4318))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @fellyph @mho22 @rollybueno


## [v3.1.53] (2026-09-07) 

### Documentation

- Personal Playground: Let a WordPress page request a site backup. ([#4304](https://github.com/WordPress/wordpress-playground/pull/4304))
- [Docs] Add GitHub UI documentation contribution guide. ([#3724](https://github.com/WordPress/wordpress-playground/pull/3724))
- [i18n] Add Bengali (bn) translation for the troubleshooting page. ([#4289](https://github.com/WordPress/wordpress-playground/pull/4289))

### PHP WebAssembly

- Fix external PHP extension ABI exports. ([#4108](https://github.com/WordPress/wordpress-playground/pull/4108))

### Website

- Exclude PHP next from pre-emptive offline loading. ([#4294](https://github.com/WordPress/wordpress-playground/pull/4294))
- Only render same-origin blob: URLs in the editor iframe's empty.html. ([#4308](https://github.com/WordPress/wordpress-playground/pull/4308))

#### Blueprints

- Proxy WebMCP tools registered inside the WordPress iframe. ([#4301](https://github.com/WordPress/wordpress-playground/pull/4301))

### Various

- Add daily/weekly/monthly activity streaks to Personal WP usage stats. ([#4305](https://github.com/WordPress/wordpress-playground/pull/4305))
- Fold renamed plugin slugs together in the Personal WP stats dashboard. ([#4306](https://github.com/WordPress/wordpress-playground/pull/4306))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @brandonpayton @chubes4 @ekamran @ikamal7


## [v3.1.52] (2026-08-31) 

### Blueprints

- Run `wp db query` through `$wpdb` in the wp-cli step. ([#4277](https://github.com/WordPress/wordpress-playground/pull/4277))

### Documentation

- Docs: Replace rewrite-flushing writeFile examples. ([#3806](https://github.com/WordPress/wordpress-playground/pull/3806))
- [docs] Rename duplicate manifest slugs breaking developer.wordpress.org pages. ([#4266](https://github.com/WordPress/wordpress-playground/pull/4266))

### Website

- [MCP] Update WebMCP registration API. ([#3844](https://github.com/WordPress/wordpress-playground/pull/3844))

### Various

- CI: Slim down the Auto-label PR checkout to the minimum needed. ([#4291](https://github.com/WordPress/wordpress-playground/pull/4291))
- [CI] Label PRs from git diff instead of the pulls.listFiles API. ([#4290](https://github.com/WordPress/wordpress-playground/pull/4290))
- [CI] Reduce Actions artifact storage from Playwright and deploy uploads. ([#4279](https://github.com/WordPress/wordpress-playground/pull/4279))
- [CI] Republish packages missing after a partial NPM release. ([#4270](https://github.com/WordPress/wordpress-playground/pull/4270))

### Contributors

The following contributors merged PRs in this release:

@akirk @bgrgicak @brandonpayton @ekamran @mho22 @obenland


## [v3.1.51] (2026-08-24) 

### Website

- Auto-prepend PHP scripts before snippet execution. ([#4262](https://github.com/WordPress/wordpress-playground/pull/4262))
- Fix CI end-to-end failures after WP 7.1 / Gutenberg 23.8. ([#4274](https://github.com/WordPress/wordpress-playground/pull/4274))
- Improve Personal WP loading resilience. ([#4275](https://github.com/WordPress/wordpress-playground/pull/4275))

#### Blueprints

- Add Terminal to the Dock. ([#3808](https://github.com/WordPress/wordpress-playground/pull/3808))

### Various

- [personal-wp] Backup reminder follow-ups. ([#4276](https://github.com/WordPress/wordpress-playground/pull/4276))
- [personal-wp] Review my WordPress UI with impeccable. ([#4255](https://github.com/WordPress/wordpress-playground/pull/4255))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @fellyph


## [v3.1.50] (2026-08-17) 

### Experiments


#### PHP WebAssembly

- [PHP-WASM] Add shared Base64 helpers. ([#3726](https://github.com/WordPress/wordpress-playground/pull/3726))

### PHP WebAssembly

- Persist pooled PHP writes to saved sites. ([#4260](https://github.com/WordPress/wordpress-playground/pull/4260))
- [Website] Add captured mail viewer. ([#4000](https://github.com/WordPress/wordpress-playground/pull/4000))
- [Website] Forward captured sendmail messages. ([#4103](https://github.com/WordPress/wordpress-playground/pull/4103))

### Contributors

The following contributors merged PRs in this release:

@ashfame @bgrgicak


## [v3.1.49] (2026-08-10) 

### Documentation

- [docs] Correct "Open AI" branding to "OpenAI". ([#4245](https://github.com/WordPress/wordpress-playground/pull/4245))

### Website

- Add lightweight saved-site export API. ([#4219](https://github.com/WordPress/wordpress-playground/pull/4219))
- Configure saved-site export API deployment. ([#4220](https://github.com/WordPress/wordpress-playground/pull/4220))
- End-to-end Test for api.html site export. ([#4231](https://github.com/WordPress/wordpress-playground/pull/4231))
- Explain the saved-site export API page. ([#4233](https://github.com/WordPress/wordpress-playground/pull/4233))
- Hide incomplete autosaves from recovery. ([#4244](https://github.com/WordPress/wordpress-playground/pull/4244))
- Prevent storage end-to-end retries from canceling CI. ([#4249](https://github.com/WordPress/wordpress-playground/pull/4249))

### Bug Fixes

- Fix doc screenshots skill Markdown. ([#4239](https://github.com/WordPress/wordpress-playground/pull/4239))

### Contributors

The following contributors merged PRs in this release:

@amitraj2203 @ashfame @brandonpayton


## [v3.1.48] (2026-08-03) 

### Documentation

- Support wildcard CORS proxy origins. ([#4156](https://github.com/WordPress/wordpress-playground/pull/4156))
- [Docs] Document the Playground Dock and persistence workflow. ([#4081](https://github.com/WordPress/wordpress-playground/pull/4081))
- [docs] Add doc-screenshots agent skill and regenerate documentation screenshots for the new UI. ([#4124](https://github.com/WordPress/wordpress-playground/pull/4124))
- [docs] Adding WASM PHP modules page. ([#4010](https://github.com/WordPress/wordpress-playground/pull/4010))

### PHP WebAssembly

- [CLI] Fix concurrent SQLite stress fixture length. ([#4189](https://github.com/WordPress/wordpress-playground/pull/4189))
- [PHP-WASM] Ignore null iframe relay messages. ([#4174](https://github.com/WordPress/wordpress-playground/pull/4174))
- [PHP-WASM] Include dot entries in mounted directory scans. ([#4222](https://github.com/WordPress/wordpress-playground/pull/4222))
- [PHP-WASM] Route Window APIs through dedicated MessagePorts. ([#4178](https://github.com/WordPress/wordpress-playground/pull/4178))
- [Website] Display ZIP import progress. ([#4176](https://github.com/WordPress/wordpress-playground/pull/4176))

### Website

- Hide Blueprint file browser toggle on desktop. ([#4197](https://github.com/WordPress/wordpress-playground/pull/4197))
- Keep ZIP drop listeners active through rerenders. ([#4214](https://github.com/WordPress/wordpress-playground/pull/4214))
- Label mobile Blueprint file explorer as Files. ([#4181](https://github.com/WordPress/wordpress-playground/pull/4181))
- Start a fresh Playground after interrupted OPFS sync. ([#4177](https://github.com/WordPress/wordpress-playground/pull/4177))
- Center the Dock refresh button between the frame and URL field. ([#4225](https://github.com/WordPress/wordpress-playground/pull/4225))
- Center the mobile Dock refresh button between the edge and URL field. ([#4226](https://github.com/WordPress/wordpress-playground/pull/4226))
- Close Site Settings when a submission starts. ([#4201](https://github.com/WordPress/wordpress-playground/pull/4201))
- Don't delete the Playground you're currently in. ([#4187](https://github.com/WordPress/wordpress-playground/pull/4187))
- Drop the Dock operation toast to the Dock only when the pane leaves no room. ([#4212](https://github.com/WordPress/wordpress-playground/pull/4212))
- Keep Blueprint loading status visible during filesystem setup. ([#4205](https://github.com/WordPress/wordpress-playground/pull/4205))
- Keep Dock focus rings inside tool buttons. ([#4182](https://github.com/WordPress/wordpress-playground/pull/4182))
- Keep ZIP reimports from reusing stored Playground slugs. ([#4199](https://github.com/WordPress/wordpress-playground/pull/4199))
- Keep autosaves running after switching Playgrounds. ([#4196](https://github.com/WordPress/wordpress-playground/pull/4196))
- Keep the ZIP drop overlay active over frames. ([#4179](https://github.com/WordPress/wordpress-playground/pull/4179))
- Label the current Playground storage state. ([#4194](https://github.com/WordPress/wordpress-playground/pull/4194))
- Map Playground chrome colors to the WordPress palette. ([#4191](https://github.com/WordPress/wordpress-playground/pull/4191))
- Match the URL field height to adjacent controls. ([#4203](https://github.com/WordPress/wordpress-playground/pull/4203))
- Refer to the current Playground in fresh-site settings. ([#4198](https://github.com/WordPress/wordpress-playground/pull/4198))
- Restore the Dock when a drag loses pointer capture. ([#4216](https://github.com/WordPress/wordpress-playground/pull/4216))
- Reuse MenuItem descriptions for contextual action hints. ([#4193](https://github.com/WordPress/wordpress-playground/pull/4193))
- Separate Blueprint warnings and errors and preserve rounded Dock panes. ([#4097](https://github.com/WordPress/wordpress-playground/pull/4097))
- Separate Playground storage status from save actions. ([#4192](https://github.com/WordPress/wordpress-playground/pull/4192))
- Show ZIP import notices while autosave continues in background. ([#4195](https://github.com/WordPress/wordpress-playground/pull/4195))
- Support filtered saved-site ZIP exports. ([#4217](https://github.com/WordPress/wordpress-playground/pull/4217))
- Surface Blueprint editor action feedback in the Dock toast. ([#4143](https://github.com/WordPress/wordpress-playground/pull/4143))
- [CI] Reclaim Cypress browser memory between Playground boots. ([#4204](https://github.com/WordPress/wordpress-playground/pull/4204))
- [Docs] Route Playground guides through Dock workflows. ([#4082](https://github.com/WordPress/wordpress-playground/pull/4082))

#### Blueprints

- Preserve auto-login across browser-stored Playground reopens. ([#4185](https://github.com/WordPress/wordpress-playground/pull/4185))

### Internal

- [CI] Compare affected tasks with the last successful run. ([#4190](https://github.com/WordPress/wordpress-playground/pull/4190))

### Various

- [Website] Increase mobile Files heading to 18px. ([#4188](https://github.com/WordPress/wordpress-playground/pull/4188))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @fellyph


## [v3.1.47] (2026-07-27) 

### Documentation

- [docs] Adding ways of import data guide. ([#4032](https://github.com/WordPress/wordpress-playground/pull/4032))
- [docs] Updating resource page. ([#4037](https://github.com/WordPress/wordpress-playground/pull/4037))

### PHP WebAssembly

- [Blueprints] Make WordPress file imports failure-safe. ([#3848](https://github.com/WordPress/wordpress-playground/pull/3848))
- [Blueprints] Report ZIP extraction progress during WordPress imports. ([#4168](https://github.com/WordPress/wordpress-playground/pull/4168))

#### Website

- [Website] Fix phpMyAdmin page not found in Personal WP. ([#4154](https://github.com/WordPress/wordpress-playground/pull/4154))

### Website

- Clarify New Playground and autosave failure states. ([#4119](https://github.com/WordPress/wordpress-playground/pull/4119))
- Add front-page thumbnails to saved Playgrounds. ([#4133](https://github.com/WordPress/wordpress-playground/pull/4133))
- Bind copied Blueprint bundles to their new Playground. ([#4115](https://github.com/WordPress/wordpress-playground/pull/4115))
- Detect the repository for pull request numbers. ([#4120](https://github.com/WordPress/wordpress-playground/pull/4120))
- Distinguish 404 errors from transient network failures. ([#4114](https://github.com/WordPress/wordpress-playground/pull/4114))
- Expose front-page thumbnail capture through PlaygroundClient. ([#4142](https://github.com/WordPress/wordpress-playground/pull/4142))
- Fix phpMyAdmin after opening Adminer. ([#4144](https://github.com/WordPress/wordpress-playground/pull/4144))
- Give failed Blueprint runs an explicit recovery path. ([#4099](https://github.com/WordPress/wordpress-playground/pull/4099))
- Import ZIP contents before initial browser persistence. ([#4131](https://github.com/WordPress/wordpress-playground/pull/4131))
- Keep unfinished Blueprint runs out of Recent and restore suggestions. ([#4127](https://github.com/WordPress/wordpress-playground/pull/4127))
- Log OPFS write worker failures. ([#4125](https://github.com/WordPress/wordpress-playground/pull/4125))
- Make desktop address suggestions clickable and input-width. ([#4135](https://github.com/WordPress/wordpress-playground/pull/4135))
- Preserve Blueprint recovery through GitHub authentication. ([#4129](https://github.com/WordPress/wordpress-playground/pull/4129))
- Preserve Playground records when OPFS deletion fails. ([#4128](https://github.com/WordPress/wordpress-playground/pull/4128))
- Preserve concurrent cross-tab metadata changes. ([#4152](https://github.com/WordPress/wordpress-playground/pull/4152))
- Preserve concurrent metadata while preparing Blueprint drafts. ([#4116](https://github.com/WordPress/wordpress-playground/pull/4116))
- Preserve plugin proxy default response headers. ([#4157](https://github.com/WordPress/wordpress-playground/pull/4157))
- Preserve selected Query API parameters when starting over after an error. ([#4123](https://github.com/WordPress/wordpress-playground/pull/4123))
- Prevent stale thumbnail captures from overwriting saved metadata. ([#4167](https://github.com/WordPress/wordpress-playground/pull/4167))
- Queue Blueprint Run during OPFS synchronization. ([#4118](https://github.com/WordPress/wordpress-playground/pull/4118))
- Remove stray plugin proxy expression. ([#4158](https://github.com/WordPress/wordpress-playground/pull/4158))
- Replace failed Blueprint runs before pruning autosaves. ([#4134](https://github.com/WordPress/wordpress-playground/pull/4134))
- Retry transient OPFS access handle contention. ([#4149](https://github.com/WordPress/wordpress-playground/pull/4149))
- Serialize concurrent OPFS metadata writes. ([#4136](https://github.com/WordPress/wordpress-playground/pull/4136))
- Share concurrent OPFS autosave operations. ([#4140](https://github.com/WordPress/wordpress-playground/pull/4140))
- Track Blueprint runs until their first OPFS copy succeeds. ([#4126](https://github.com/WordPress/wordpress-playground/pull/4126))
- Turn the Logs pane into a PHP error log. ([#4122](https://github.com/WordPress/wordpress-playground/pull/4122))
- Tweak confirmations copy and placement. And preserve the Playground URL through settings update. ([#4150](https://github.com/WordPress/wordpress-playground/pull/4150))
- Validate plugin proxy redirect destinations. ([#4137](https://github.com/WordPress/wordpress-playground/pull/4137))

#### Blueprints

- Accept ZIP drops across the page. ([#4121](https://github.com/WordPress/wordpress-playground/pull/4121))
- Reveal ZIP imports while their browser autosave finishes. ([#4132](https://github.com/WordPress/wordpress-playground/pull/4132))
- [Blueprints] Export and import all site files except Playground runtime files. ([#4141](https://github.com/WordPress/wordpress-playground/pull/4141))
- [Blueprints] Export complete versioned Playground ZIP snapshots. ([#4139](https://github.com/WordPress/wordpress-playground/pull/4139))
- [Blueprints] Import versioned ZIP user content while retaining legacy defaults. ([#4130](https://github.com/WordPress/wordpress-playground/pull/4130))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @brandonpayton @fellyph


## [v3.1.46] (2026-07-20) 

### Blueprints

- Declare v2 schema constraints beside their types. ([#4077](https://github.com/WordPress/wordpress-playground/pull/4077))

### Documentation

- [Docs] Describe Playground tools with the Dock UI. ([#4085](https://github.com/WordPress/wordpress-playground/pull/4085))
- [Docs] Document Dock paths in Blueprint and API documentation. ([#4083](https://github.com/WordPress/wordpress-playground/pull/4083))

### PHP WebAssembly

- [CLI] Use preferredVersions.wp in Playground CLI. ([#4075](https://github.com/WordPress/wordpress-playground/pull/4075))
- Harden non-streaming fallback tests for fetchWithCorsProxy. ([#3495](https://github.com/WordPress/wordpress-playground/pull/3495))
- [PHP-WASM] Expose recursive cp through PHPWorker. ([#4061](https://github.com/WordPress/wordpress-playground/pull/4061))

### Website

- Add a square mobile Dock with a tools toggle. ([#4088](https://github.com/WordPress/wordpress-playground/pull/4088))
- Add end-to-end coverage for playground-zip import regressions. ([#3874](https://github.com/WordPress/wordpress-playground/pull/3874))
- Align mobile Dock pane titles, toolbars, and forms. ([#4084](https://github.com/WordPress/wordpress-playground/pull/4084))
- Anchor the autosave nudge to the Playgrounds Dock button. ([#4096](https://github.com/WordPress/wordpress-playground/pull/4096))
- Ask before reloading edited Blueprint fragments. ([#4089](https://github.com/WordPress/wordpress-playground/pull/4089))
- Clarify New Playground action labels. ([#4090](https://github.com/WordPress/wordpress-playground/pull/4090))
- Decode JSON-encoded &lt;php-snippet&gt; child payloads. ([#4101](https://github.com/WordPress/wordpress-playground/pull/4101))
- Keep the file editor Save control stable during autosave. ([#4073](https://github.com/WordPress/wordpress-playground/pull/4073))
- Make Playgrounds pane rows span the Dock width. ([#4086](https://github.com/WordPress/wordpress-playground/pull/4086))
- Match local-directory status to the autosave callout. ([#4100](https://github.com/WordPress/wordpress-playground/pull/4100))
- Name Dock pane state after the Dock. ([#4080](https://github.com/WordPress/wordpress-playground/pull/4080))
- Place Dock panes above the visible collapsed row. ([#4112](https://github.com/WordPress/wordpress-playground/pull/4112))
- Render error dialogs as Quiet Paper sheets. ([#4102](https://github.com/WordPress/wordpress-playground/pull/4102))
- Restyle the GitHub connect prompt to match the Dock. ([#4094](https://github.com/WordPress/wordpress-playground/pull/4094))
- Use outward glyph for Dock Export. ([#4091](https://github.com/WordPress/wordpress-playground/pull/4091))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame


## [v3.1.45] (2026-07-16) 

### Enhancements

- [Website] Add a file editor end-to-end test harness. ([#3978](https://github.com/WordPress/wordpress-playground/pull/3978))

### Blueprints

- Add compiler support for more v2 data declarations. ([#3967](https://github.com/WordPress/wordpress-playground/pull/3967))
- Add runtime coverage for supported v2 declarations. ([#3968](https://github.com/WordPress/wordpress-playground/pull/3968))
- Add runtime tests for v2 post imports and post types. ([#3982](https://github.com/WordPress/wordpress-playground/pull/3982))
- Align Blueprint v2 schema types. ([#3932](https://github.com/WordPress/wordpress-playground/pull/3932))
- Compile Blueprint v2 declarations from raw JSON. ([#3933](https://github.com/WordPress/wordpress-playground/pull/3933))
- Execute every v2 schema variant in CI. ([#4014](https://github.com/WordPress/wordpress-playground/pull/4014))
- Ignore credential rewrites in git resource test. ([#3941](https://github.com/WordPress/wordpress-playground/pull/3941))
- Import nested WordPress file ZIPs. ([#3986](https://github.com/WordPress/wordpress-playground/pull/3986))
- Lower Blueprint v2 mysql-dump content to runSql. ([#3944](https://github.com/WordPress/wordpress-playground/pull/3944))
- Lower more Blueprint v2 declarations to v1 steps. ([#3949](https://github.com/WordPress/wordpress-playground/pull/3949))
- Point unsupported v2 execution errors at declaration fields. ([#3940](https://github.com/WordPress/wordpress-playground/pull/3940))
- Reject malformed v2 declarations before runtime setup. ([#3998](https://github.com/WordPress/wordpress-playground/pull/3998))
- Report progress for v2 compiler steps. ([#3970](https://github.com/WordPress/wordpress-playground/pull/3970))
- Support Blueprint v2 runSQL steps. ([#3943](https://github.com/WordPress/wordpress-playground/pull/3943))
- Support v2 WXR URL maps. ([#3974](https://github.com/WordPress/wordpress-playground/pull/3974))
- Support v2 WXR author options. ([#3975](https://github.com/WordPress/wordpress-playground/pull/3975))
- Test v2 login, language, mu-plugins, fonts, SQL, and PHP. ([#4002](https://github.com/WordPress/wordpress-playground/pull/4002))

### Tools


#### Website

- [Website] Reuse FilePickerTree imports in the shared explorer. ([#3973](https://github.com/WordPress/wordpress-playground/pull/3973))

### Documentation

- [docs] Adding manifest.json for handbook structure. ([#3267](https://github.com/WordPress/wordpress-playground/pull/3267))

### PHP WebAssembly

- [CLI] Accept Blueprint v2 modes without an experimental flag. ([#3993](https://github.com/WordPress/wordpress-playground/pull/3993))
- Wire SMTP sink into PHP runtimes. ([#3955](https://github.com/WordPress/wordpress-playground/pull/3955))
- [CLI] Remove process.exit() from library APIs. ([#3478](https://github.com/WordPress/wordpress-playground/pull/3478))
- [PHP-WASM] Add per-command spawn handlers. ([#3995](https://github.com/WordPress/wordpress-playground/pull/3995))
- [PHP-WASM] Close child stdin when proc_open omits descriptor 0. ([#4055](https://github.com/WordPress/wordpress-playground/pull/4055))
- [PHP-WASM] Expose sendmail stdin as a live event stream. ([#3996](https://github.com/WordPress/wordpress-playground/pull/3996))
- [PHP-WASM] Route PHP popen through wasm wrappers. ([#3951](https://github.com/WordPress/wordpress-playground/pull/3951))
- [PHP-WASM] Transfer event stdin streams across workers. ([#4060](https://github.com/WordPress/wordpress-playground/pull/4060))
- [PHP-WASM] Transfer marked event stdin streams to every listener. ([#4064](https://github.com/WordPress/wordpress-playground/pull/4064))
- [PHP] Harden file writes and directory mounts. ([#3917](https://github.com/WordPress/wordpress-playground/pull/3917))
- [PHP] Keep OPFS mounts attached when final journal flushes fail. ([#4003](https://github.com/WordPress/wordpress-playground/pull/4003))
- [PHP] Normalize ZIP entries in unzipFile(). ([#3923](https://github.com/WordPress/wordpress-playground/pull/3923))

#### Blueprints

- [Blueprints] Add native Blueprint v2 CLI flow. ([#3915](https://github.com/WordPress/wordpress-playground/pull/3915))
- [Blueprints] Default v2 network access to disabled. ([#3983](https://github.com/WordPress/wordpress-playground/pull/3983))
- [Blueprints] Expand v2 with WP-less installs, baseline content policy, site resources, and multisite. ([#4026](https://github.com/WordPress/wordpress-playground/pull/4026))
- [Blueprints] Load v2 WordPress data-reference sources. ([#4005](https://github.com/WordPress/wordpress-playground/pull/4005))
- [Blueprints] Resolve v2 runtime WordPress versions. ([#3987](https://github.com/WordPress/wordpress-playground/pull/3987))
- [Blueprints] Stop shipping the PHP v2 runner. ([#4011](https://github.com/WordPress/wordpress-playground/pull/4011))
- [Blueprints] Stop using v2 WordPress max bounds as archive names. ([#3992](https://github.com/WordPress/wordpress-playground/pull/3992))
- [Blueprints] Test v2 runtime entry points. ([#3985](https://github.com/WordPress/wordpress-playground/pull/3985))

#### Website

- [Blueprints] Remove v2 experimental compatibility aliases. ([#4007](https://github.com/WordPress/wordpress-playground/pull/4007))
- [CLI] Add concurrent SQLite publish regression test. ([#3920](https://github.com/WordPress/wordpress-playground/pull/3920))
- [PHP] Add streaming tar.zst WordPress bundle extraction. ([#3925](https://github.com/WordPress/wordpress-playground/pull/3925))

### Website

- Hide database tools until Playground is ready. ([#4076](https://github.com/WordPress/wordpress-playground/pull/4076))
- API for exporting saved OPFS Playground files as ZIP. ([#3959](https://github.com/WordPress/wordpress-playground/pull/3959))
- Add Blueprint bundle resource path helper. ([#3966](https://github.com/WordPress/wordpress-playground/pull/3966))
- Add an inert state and listbox navigation to the address bar. ([#4058](https://github.com/WordPress/wordpress-playground/pull/4058))
- Add reusable Playground export panel. ([#4041](https://github.com/WordPress/wordpress-playground/pull/4041))
- Add reusable Playground management and creation panels. ([#4040](https://github.com/WordPress/wordpress-playground/pull/4040))
- Add reusable dock pane primitives. ([#3961](https://github.com/WordPress/wordpress-playground/pull/3961))
- Animate the entire Dock pane when closing. ([#4066](https://github.com/WordPress/wordpress-playground/pull/4066))
- Autosave after dismissing restore prompts. ([#4035](https://github.com/WordPress/wordpress-playground/pull/4035))
- Center the Playground file-loading message. ([#4072](https://github.com/WordPress/wordpress-playground/pull/4072))
- Center the modal loading spinner over the page. ([#4050](https://github.com/WordPress/wordpress-playground/pull/4050))
- Create blueprint.json for editable Blueprints that have none. ([#4052](https://github.com/WordPress/wordpress-playground/pull/4052))
- Create stored Playgrounds from URLs or bundles. ([#4025](https://github.com/WordPress/wordpress-playground/pull/4025))
- Define Dock pane and notice positioning. ([#4056](https://github.com/WordPress/wordpress-playground/pull/4056))
- Define mysqli stub before custom db.php guard. ([#3592](https://github.com/WordPress/wordpress-playground/pull/3592))
- Delay autosave nudge until dismissal can save the new Playground. ([#3823](https://github.com/WordPress/wordpress-playground/pull/3823))
- Detect incomplete OPFS saves before boot. ([#3962](https://github.com/WordPress/wordpress-playground/pull/3962))
- Extract saved Playground state helpers. ([#3989](https://github.com/WordPress/wordpress-playground/pull/3989))
- Keep Adminer and phpMyAdmin checks on their related Playground and show download errors. ([#4049](https://github.com/WordPress/wordpress-playground/pull/4049))
- Keep autosave progress out of live announcements. ([#3817](https://github.com/WordPress/wordpress-playground/pull/3817))
- Keep pending file edits with their filesystem owner. ([#4008](https://github.com/WordPress/wordpress-playground/pull/4008))
- Keep the Dock corner launcher clickable after dragging. ([#4059](https://github.com/WordPress/wordpress-playground/pull/4059))
- Keep the current WordPress version in the settings dropdown. ([#4051](https://github.com/WordPress/wordpress-playground/pull/4051))
- Let Dock buttons be disabled and pane subtitles contain links. ([#4054](https://github.com/WordPress/wordpress-playground/pull/4054))
- Let the Blueprint editor show Dock controls. ([#4053](https://github.com/WordPress/wordpress-playground/pull/4053))
- Let the Playground save form render inside a Dock pane. ([#4043](https://github.com/WordPress/wordpress-playground/pull/4043))
- Mark Playground as persisted in the Redux store only after it is actually persisted. ([#3960](https://github.com/WordPress/wordpress-playground/pull/3960))
- Match the Blueprint URL export item height. ([#4074](https://github.com/WordPress/wordpress-playground/pull/4074))
- Move Playground tools into the bottom Dock. ([#4009](https://github.com/WordPress/wordpress-playground/pull/4009))
- Parse GitHub inputs before import, export, and preview. ([#3945](https://github.com/WordPress/wordpress-playground/pull/3945))
- Persist the Dock full-width preference. ([#4046](https://github.com/WordPress/wordpress-playground/pull/4046))
- Preserve stored boot settings when modifying settings of an autosaved Playground. ([#3772](https://github.com/WordPress/wordpress-playground/pull/3772))
- Push GitHub export updates to pull request head branches. ([#3948](https://github.com/WordPress/wordpress-playground/pull/3948))
- Put the Blueprint URL export hint inside the disabled item. ([#4070](https://github.com/WordPress/wordpress-playground/pull/4070))
- Read SQLite size without copying its contents. ([#4033](https://github.com/WordPress/wordpress-playground/pull/4033))
- Refine PWA launches on iOS. ([#3742](https://github.com/WordPress/wordpress-playground/pull/3742))
- Remove obsolete Site Manager UI scaffolding. ([#4078](https://github.com/WordPress/wordpress-playground/pull/4078))
- Remove same-site autosave recreation API. ([#4069](https://github.com/WordPress/wordpress-playground/pull/4069))
- Rename Site Settings and defer settings action choices. ([#4071](https://github.com/WordPress/wordpress-playground/pull/4071))
- Render Playground logs as escaped text. ([#4031](https://github.com/WordPress/wordpress-playground/pull/4031))
- Reuse GitHub import details in the export form. ([#4045](https://github.com/WordPress/wordpress-playground/pull/4045))
- Run edited Blueprints in fresh Playgrounds. ([#4067](https://github.com/WordPress/wordpress-playground/pull/4067))
- Save pending Blueprint edits before Run. ([#4022](https://github.com/WordPress/wordpress-playground/pull/4022))
- Separate Site Manager tool panels from its header. ([#4057](https://github.com/WordPress/wordpress-playground/pull/4057))
- Separate in-place and fresh-site settings actions. ([#4034](https://github.com/WordPress/wordpress-playground/pull/4034))
- Show Playground names in the startup progress bar. ([#4029](https://github.com/WordPress/wordpress-playground/pull/4029))
- Show export text in the GitHub login prompt. ([#4048](https://github.com/WordPress/wordpress-playground/pull/4048))
- Show the current boot stage in startup progress. ([#4062](https://github.com/WordPress/wordpress-playground/pull/4062))
- Stop booting interrupted browser-stored Playground saves. ([#3787](https://github.com/WordPress/wordpress-playground/pull/3787))
- Stop default WordPress tests from checking version classes. ([#3984](https://github.com/WordPress/wordpress-playground/pull/3984))
- Store setup params in OPFS site metadata. ([#3958](https://github.com/WordPress/wordpress-playground/pull/3958))
- Use graphite icons for dock pane actions. ([#4068](https://github.com/WordPress/wordpress-playground/pull/4068))
- Use the shared file explorer in the Blueprint editor. ([#3990](https://github.com/WordPress/wordpress-playground/pull/3990))
- Wrap YouHaveAutosaveNudge with RecentAutosaveNudge context for Dock. ([#4047](https://github.com/WordPress/wordpress-playground/pull/4047))
- [Blueprints] Support v2 in the browser without ?experimental-blueprints-v2-runner=yes. ([#3997](https://github.com/WordPress/wordpress-playground/pull/3997))
- [Dock UI] Add dock tabs and pane state primitives. ([#3988](https://github.com/WordPress/wordpress-playground/pull/3988))
- [PHP] Add streaming tar parser for WordPress bundles. ([#3926](https://github.com/WordPress/wordpress-playground/pull/3926))
- [PHP] Add zstd decoder stream for tar bundles. ([#3927](https://github.com/WordPress/wordpress-playground/pull/3927))
- [PHP] Preserve empty directories in tar.zst core bundles. ([#3972](https://github.com/WordPress/wordpress-playground/pull/3972))
- [PHP] Remove redundant static ZIP from core bundles. ([#3916](https://github.com/WordPress/wordpress-playground/pull/3916))
- [PHP] Replace WordPress core bundles with tar.zst. ([#3919](https://github.com/WordPress/wordpress-playground/pull/3919))
- [Web] Capture sendmail stdin in remote Playground instances. ([#4063](https://github.com/WordPress/wordpress-playground/pull/4063))

#### Blueprints

- Keep ZIP imports running during overlay close attempts. ([#3979](https://github.com/WordPress/wordpress-playground/pull/3979))
- Report Blueprint v2 analytics events. ([#4006](https://github.com/WordPress/wordpress-playground/pull/4006))
- [Blueprints] Publish v2 in the Blueprint schema. ([#3999](https://github.com/WordPress/wordpress-playground/pull/3999))

### Internal

- [CI] Disable unrelated Microsoft apt feeds before runner dependency installs. ([#3931](https://github.com/WordPress/wordpress-playground/pull/3931))
- [CI] Schedule asset refreshes before weekly deploy. ([#4065](https://github.com/WordPress/wordpress-playground/pull/4065))
- [PHP] Add path containment resolver. ([#3921](https://github.com/WordPress/wordpress-playground/pull/3921))

### Bug Fixes

- [CI] Fix NPM package publishing error. ([#4079](https://github.com/WordPress/wordpress-playground/pull/4079))

### Various

- [PHP] Expose more metadata about each WordPress zip bundle. ([#3924](https://github.com/WordPress/wordpress-playground/pull/3924))
- [Web] Harden remote access relay signals. ([#3922](https://github.com/WordPress/wordpress-playground/pull/3922))
- [Website] Add an opt-in Dock presentation to the file editor. ([#4042](https://github.com/WordPress/wordpress-playground/pull/4042))
- [Website] Bound file editor inline reads. ([#3980](https://github.com/WordPress/wordpress-playground/pull/3980))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @bgrgicak @brandonpayton @fellyph @gcsecsey


## [v3.1.44] (2026-07-06) 

### Blueprints

- Add Blueprint execution compile facade. ([#3902](https://github.com/WordPress/wordpress-playground/pull/3902))
- Add TypeScript Blueprint v2 runner skeleton. ([#3906](https://github.com/WordPress/wordpress-playground/pull/3906))
- Allow WXR imports to choose default author. ([#3887](https://github.com/WordPress/wordpress-playground/pull/3887))
- Allow WXR imports to preserve source URLs. ([#3877](https://github.com/WordPress/wordpress-playground/pull/3877))
- Allow WXR imports to skip attachment fetching. ([#3878](https://github.com/WordPress/wordpress-playground/pull/3878))
- Allow WXR imports to skip comments. ([#3880](https://github.com/WordPress/wordpress-playground/pull/3880))
- Allow skipping plugin install failures. ([#3853](https://github.com/WordPress/wordpress-playground/pull/3853))
- Allow skipping theme install failures. ([#3854](https://github.com/WordPress/wordpress-playground/pull/3854))
- Compile Blueprint v2 declarations into an execution plan. ([#3908](https://github.com/WordPress/wordpress-playground/pull/3908))
- Document valid Blueprint v2 schema examples. ([#3873](https://github.com/WordPress/wordpress-playground/pull/3873))
- Fix package typecheck target. ([#3859](https://github.com/WordPress/wordpress-playground/pull/3859))
- Flush rewrite rules after setting permalink structure. ([#3851](https://github.com/WordPress/wordpress-playground/pull/3851))
- Lower Blueprint v2 plan items to step records. ([#3910](https://github.com/WordPress/wordpress-playground/pull/3910))
- Reject unsatisfied Blueprint v2 PHP constraints. ([#3898](https://github.com/WordPress/wordpress-playground/pull/3898))
- Reject unsupported Blueprint v2 execution input. ([#3904](https://github.com/WordPress/wordpress-playground/pull/3904))
- Remove WXR site options from Blueprint v2 schema. ([#3884](https://github.com/WordPress/wordpress-playground/pull/3884))
- Require WXR author maps in Blueprint v2 types. ([#3869](https://github.com/WordPress/wordpress-playground/pull/3869))
- Resolve Blueprint v2 PHP version constraints. ([#3897](https://github.com/WordPress/wordpress-playground/pull/3897))
- Resolve Blueprint v2 network runtime option. ([#3889](https://github.com/WordPress/wordpress-playground/pull/3889))
- Resolve Blueprint v2 runtime constants. ([#3892](https://github.com/WordPress/wordpress-playground/pull/3892))
- Resolve exact Blueprint v2 PHP versions. ([#3890](https://github.com/WordPress/wordpress-playground/pull/3890))
- Resolve latest Blueprint v2 PHP label. ([#3896](https://github.com/WordPress/wordpress-playground/pull/3896))
- Resolve preferred Blueprint v2 WordPress versions. ([#3894](https://github.com/WordPress/wordpress-playground/pull/3894))
- Resolve recommended Blueprint v2 PHP versions. ([#3895](https://github.com/WordPress/wordpress-playground/pull/3895))
- Resolve simple Blueprint v2 WordPress versions. ([#3891](https://github.com/WordPress/wordpress-playground/pull/3891))
- Restrict Blueprint v2 file references. ([#3860](https://github.com/WordPress/wordpress-playground/pull/3860))
- Run lowered Blueprint v2 steps. ([#3911](https://github.com/WordPress/wordpress-playground/pull/3911))
- Share Git repository URL detection logic. ([#3858](https://github.com/WordPress/wordpress-playground/pull/3858))
- Support bundled Blueprint v2 resources. ([#3912](https://github.com/WordPress/wordpress-playground/pull/3912))
- Support bundled Blueprints in execution compile facade. ([#3900](https://github.com/WordPress/wordpress-playground/pull/3900))
- Support plugin `activationOptions`. ([#3852](https://github.com/WordPress/wordpress-playground/pull/3852))
- Test Blueprint v2 runtime defaults. ([#3888](https://github.com/WordPress/wordpress-playground/pull/3888))
- Type Blueprint v2 WXR author maps. ([#3863](https://github.com/WordPress/wordpress-playground/pull/3863))
- Type Blueprint v2 WXR source lists. ([#3868](https://github.com/WordPress/wordpress-playground/pull/3868))
- Type Blueprint v2 plugin collision handling. ([#3865](https://github.com/WordPress/wordpress-playground/pull/3865))
- Type Blueprint v2 runtime version labels. ([#3864](https://github.com/WordPress/wordpress-playground/pull/3864))
- Type Blueprint v2 theme collision handling. ([#3867](https://github.com/WordPress/wordpress-playground/pull/3867))
- Type Blueprint v2 theme install failures. ([#3866](https://github.com/WordPress/wordpress-playground/pull/3866))
- Type Blueprint v2 version constraints. ([#3870](https://github.com/WordPress/wordpress-playground/pull/3870))
- Type nested Blueprint v2 inline directories. ([#3861](https://github.com/WordPress/wordpress-playground/pull/3861))
- [installTheme step] Honor ifAlreadyInstalled for directory themes. ([#3855](https://github.com/WordPress/wordpress-playground/pull/3855))

### Experiments


#### Website

- [Storage] Replace isomorphic-git submodule with local adapter. ([#3841](https://github.com/WordPress/wordpress-playground/pull/3841))

#### GitHub integration

- [Storage] Lazy-load git API modules. ([#3840](https://github.com/WordPress/wordpress-playground/pull/3840))

### PHP WebAssembly

- [Blueprints] Add Blueprint v2 web declarations. ([#3850](https://github.com/WordPress/wordpress-playground/pull/3850))
- [Blueprints] Keep directory theme writes inside the target folder. ([#3857](https://github.com/WordPress/wordpress-playground/pull/3857))
- [CLI] Avoid port conflicts when starting PHP-WASM network proxies. ([#3722](https://github.com/WordPress/wordpress-playground/pull/3722))

### Website

- Disable admin view transitions in Chromium. ([#3886](https://github.com/WordPress/wordpress-playground/pull/3886))
- Fixed file browser covering the navigation. ([#3829](https://github.com/WordPress/wordpress-playground/pull/3829))
- Resolve isomorphic-git browser entry without dependency lists. ([#3885](https://github.com/WordPress/wordpress-playground/pull/3885))
- Track blueprint resource type if the resource doesn't have a theme/plugin slug. ([#3862](https://github.com/WordPress/wordpress-playground/pull/3862))
- [E2E] Stabilize legacy boot and recreation checks. ([#3901](https://github.com/WordPress/wordpress-playground/pull/3901))
- [E2E] Use routed CURLFile upload fixture. ([#3893](https://github.com/WordPress/wordpress-playground/pull/3893))
- [PHP] Default Playground SQLite journal mode to DELETE. ([#3909](https://github.com/WordPress/wordpress-playground/pull/3909))
- [Tests] Fix legacy WP plugin activation selector. ([#3825](https://github.com/WordPress/wordpress-playground/pull/3825))

#### Blueprints

- Delay .zip Playground imports until OPFS sync is finished. ([#3847](https://github.com/WordPress/wordpress-playground/pull/3847))

### Internal

- [GitHub Actions] Fix empty changelog entries since v3.1.35. ([#3800](https://github.com/WordPress/wordpress-playground/pull/3800))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @ashfame @bgrgicak @chubes4 @dhruvang21 @mho22


## [v3.1.43] (2026-06-29) 




## [v3.1.42] (2026-06-26) 




## [v3.1.41] (2026-06-22) 




## [v3.1.40] (2026-06-19) 




## [v3.1.39] (2026-06-15) 




## [v3.1.38] (2026-06-08)

## [v3.1.37] (2026-06-08)

## [v3.1.36] (2026-06-01)

## [v3.1.35] (2026-05-25)

## [v3.1.34] (2026-05-18)

### PHP WebAssembly

- [PHP.wasm] Fix sqlite_markdown extension loading. ([#3650](https://github.com/WordPress/wordpress-playground/pull/3650))
- [PHP.wasm] Support web JSPI side module ABI exports. ([#3647](https://github.com/WordPress/wordpress-playground/pull/3647))
- [codex] Use wp-extensions markdown editor release. ([#3648](https://github.com/WordPress/wordpress-playground/pull/3648))
- [website] Add php-extension query parameter. ([#3645](https://github.com/WordPress/wordpress-playground/pull/3645))

### Various

#### Personal Playground

- Personal WP: Improve app install dialog. ([#3652](https://github.com/WordPress/wordpress-playground/pull/3652))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk

## [v3.1.33] (2026-05-14)

### PHP WebAssembly

- [PHP.wasm] Export filesystem symbols for PHP side modules. ([#3643](https://github.com/WordPress/wordpress-playground/pull/3643))

### Website

- [php-snippet] Simplify PHP snippet pointer handling. ([#3640](https://github.com/WordPress/wordpress-playground/pull/3640))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.32] (2026-05-14)

### PHP WebAssembly

- Expose SQLite auto-extension symbols to JS ABI. ([#3641](https://github.com/WordPress/wordpress-playground/pull/3641))

### Various

- Export SQLite auto-extension symbols in Node PHP 8.4 JSPI artifact. ([#3642](https://github.com/WordPress/wordpress-playground/pull/3642))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.31] (2026-05-14)

### PHP WebAssembly

- Export SQLite auto-extension symbols for PHP.wasm side modules. ([#3524](https://github.com/WordPress/wordpress-playground/pull/3524))
- [CLI] Load custom PHP.wasm extensions. ([#3616](https://github.com/WordPress/wordpress-playground/pull/3616))
- [CLI] Support staged PHP.wasm side modules. ([#3620](https://github.com/WordPress/wordpress-playground/pull/3620))

### Website

- Fix PHP snippet Run button pointer activation. ([#3639](https://github.com/WordPress/wordpress-playground/pull/3639))
- Fix PHP snippet run controls. ([#3636](https://github.com/WordPress/wordpress-playground/pull/3636))
- Polish PHP snippet run UI. ([#3638](https://github.com/WordPress/wordpress-playground/pull/3638))

### Various

- Simplify personal WP app installer. ([#3623](https://github.com/WordPress/wordpress-playground/pull/3623))
- [DOCS] Running PHPUnit tests using the Playground CLI. ([#3487](https://github.com/WordPress/wordpress-playground/pull/3487))
- [docs] Adding reference to awesome playground page. ([#3499](https://github.com/WordPress/wordpress-playground/pull/3499))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @bgrgicak @fellyph

## [v3.1.30] (2026-05-11)

### Bug Fixes

- Fix PHP-WASM node rebuild Docker context. ([#3608](https://github.com/WordPress/wordpress-playground/pull/3608))

### Various

- Serve index fallback on my.wordpress.net. ([#3611](https://github.com/WordPress/wordpress-playground/pull/3611))

### Contributors

The following contributors merged PRs in this release:

@akirk @chubes4

## [v3.1.29] (2026-05-07)

### Blueprints

- Personal WP: Remove fake browser chrome, improve dependent tab handling. ([#3601](https://github.com/WordPress/wordpress-playground/pull/3601))

### Tools

#### PHP WebAssembly

- [Package] Exclude unused dependencies when building `package.json` files. ([#3232](https://github.com/WordPress/wordpress-playground/pull/3232))

### PHP WebAssembly

- [PHP][Node] Export more side-module symbols to support the SQLite WASM extension (#3605). ([#3605](https://github.com/WordPress/wordpress-playground/pull/3605))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @mho22

## [v3.1.28] (2026-05-05)

### PHP WebAssembly

- Fix saved SQLite site boot. ([#3588](https://github.com/WordPress/wordpress-playground/pull/3588))
- [compile-extension] Fetch Docker assets lazily. ([#3598](https://github.com/WordPress/wordpress-playground/pull/3598))

### Website

- Escape TinyMCE inline CSS in WP editor init. ([#3597](https://github.com/WordPress/wordpress-playground/pull/3597))

### Internal

- [Repo] Cap package labels and infer type labels. ([#3574](https://github.com/WordPress/wordpress-playground/pull/3574))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @JanJakes

## [v3.1.27] (2026-05-04)

## [v3.1.26] (2026-05-03)

### Documentation

- [Docs] how to use @php-wasm/compile-extension from a downstream repo. ([#3595](https://github.com/WordPress/wordpress-playground/pull/3595))

### PHP WebAssembly

- [PHP] Support `extraFiles` for custom PHP extensions. ([#3580](https://github.com/WordPress/wordpress-playground/pull/3580))
- [compile-extension] Emit the new PHPExtensionManifest shape, add --extra-files. ([#3596](https://github.com/WordPress/wordpress-playground/pull/3596))

### Website

- [php-snippet] Highlight PHP snippet reruns. ([#3594](https://github.com/WordPress/wordpress-playground/pull/3594))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.25] (2026-05-03)

### Tools

#### Website

- [Networking] Set curl.cainfo alongside openssl.cafile. ([#3583](https://github.com/WordPress/wordpress-playground/pull/3583))

### Documentation

- [Docs] Treat documentation changelog as CommonMark. ([#3586](https://github.com/WordPress/wordpress-playground/pull/3586))

### PHP WebAssembly

- [PHP.wasm] Export Zend symbols for compiling PHP extensions. ([#3584](https://github.com/WordPress/wordpress-playground/pull/3584))
- [PHP] Limit external extensions to JSPI. ([#3587](https://github.com/WordPress/wordpress-playground/pull/3587))
- [PHP] `@php-wasm/compile-extension` – a workflow for building custom extensions. ([#3582](https://github.com/WordPress/wordpress-playground/pull/3582))

### Website

- [PHP] Don't call prefetchUpdateChecks() when WordPress is disabled. ([#3589](https://github.com/WordPress/wordpress-playground/pull/3589))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.24] (2026-05-01)

## [v3.1.23] (2026-05-01)

### Public API

#### Blueprints

- [Client] Restore bundled type declarations. ([#3576](https://github.com/WordPress/wordpress-playground/pull/3576))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.22] (2026-05-01)

### Blueprints

- Support .git repository URLs. ([#3541](https://github.com/WordPress/wordpress-playground/pull/3541))
- Surface more activation errors from activatePlugin. ([#3549](https://github.com/WordPress/wordpress-playground/pull/3549))

### Tools

- [CLI-util] Replace Xdebug console logs with CLI output. ([#3460](https://github.com/WordPress/wordpress-playground/pull/3460))

#### PHP WebAssembly

- [PHP] Add runtime extensions array API. ([#3569](https://github.com/WordPress/wordpress-playground/pull/3569))
- [PHP] Support custom PHP.wasm extensions. ([#3566](https://github.com/WordPress/wordpress-playground/pull/3566))

#### GitHub integration

- [GitHub Actions] Fix GitHub release missing changelog. ([#3502](https://github.com/WordPress/wordpress-playground/pull/3502))
- [Github actions] Modify the time slot of the `refresh-sqlite-integration` workflow. ([#3510](https://github.com/WordPress/wordpress-playground/pull/3510))

### Documentation

- Docs: Treat changelog as a markdown file. ([#3531](https://github.com/WordPress/wordpress-playground/pull/3531))
- Update documentation blueprint supporting encodeURIComponent URL fragments. ([#3556](https://github.com/WordPress/wordpress-playground/pull/3556))
- [Docs] Link PR preview guide to canonical GitHub plugin pattern; refresh WP alias list. ([#3548](https://github.com/WordPress/wordpress-playground/pull/3548))
- [Docs] Remove GitHub proxy mentions from active documentation. ([#3540](https://github.com/WordPress/wordpress-playground/pull/3540))
- [PHP.wasm] Document bundler configuration for the .dat file import in `@php-wasm/web`. ([#2776](https://github.com/WordPress/wordpress-playground/pull/2776))
- [docs] Replacing info component by compatible handbook element. ([#3496](https://github.com/WordPress/wordpress-playground/pull/3496))

### PHP WebAssembly

- [Asyncify] Fix `fix-asyncify` command. ([#3509](https://github.com/WordPress/wordpress-playground/pull/3509))
- [CLI] Stabilize phpMyAdmin CLI tests. ([#3554](https://github.com/WordPress/wordpress-playground/pull/3554))
- Stabilize file lock test cleanup. ([#3552](https://github.com/WordPress/wordpress-playground/pull/3552))
- [Node] Handle symlinked directories in Node FS mounts. ([#3551](https://github.com/WordPress/wordpress-playground/pull/3551))
- [PHP] Hold pooled workers until streamed responses finish. ([#3553](https://github.com/WordPress/wordpress-playground/pull/3553))
- [PHP] Add `TSRMLS_CC` fallback defines for PHP versions above 7. ([#3512](https://github.com/WordPress/wordpress-playground/pull/3512))
- [PHP] Fix MEMFS symlink crash during PHP runtime rotation. ([#3500](https://github.com/WordPress/wordpress-playground/pull/3500))
- [Web] Fix non-deterministic TLS bridge failures from non-minimal DER serial numbers. ([#3550](https://github.com/WordPress/wordpress-playground/pull/3550))

#### Website

- Add legacy WordPress support on PHP 5.2. ([#3490](https://github.com/WordPress/wordpress-playground/pull/3490))

### Website

- Embeddable PHP code snippets via &lt;php-snippet&gt;. ([#3528](https://github.com/WordPress/wordpress-playground/pull/3528))
- &lt;php-snippet&gt; setup blueprints via <template>. ([#3536](https://github.com/WordPress/wordpress-playground/pull/3536))
- &lt;php-snippet&gt; – display expected output by default. ([#3557](https://github.com/WordPress/wordpress-playground/pull/3557))
- Accept encodeURIComponent-produced blueprint URL fragments. ([#3527](https://github.com/WordPress/wordpress-playground/pull/3527))
- Add AI discoverability: Llms.txt, meta tags, documentation section. ([#3534](https://github.com/WordPress/wordpress-playground/pull/3534))
- Avoid php-snippet progress flash for cached runtimes. ([#3560](https://github.com/WordPress/wordpress-playground/pull/3560))
- Editable &lt;php-snippet&gt; + richer PHP tokenizer. ([#3529](https://github.com/WordPress/wordpress-playground/pull/3529))
- [Docs] Clarify PR preview button documentation for fork PRs. ([#3537](https://github.com/WordPress/wordpress-playground/pull/3537))
- [Web] expected-output in &lt;php-snippet&gt; component. ([#3555](https://github.com/WordPress/wordpress-playground/pull/3555))
- [php-code-snippet] Add wp="none" demo example. ([#3562](https://github.com/WordPress/wordpress-playground/pull/3562))
- [php-snippet] Add non-runnable PHP snippets. ([#3563](https://github.com/WordPress/wordpress-playground/pull/3563))
- [php-snippet] Fix "Progress bar not available" error on code run. ([#3578](https://github.com/WordPress/wordpress-playground/pull/3578))

#### Blueprints

- [Blueprints] support `preferredVersions.wp: False` for PHP-only Playgrounds. ([#3543](https://github.com/WordPress/wordpress-playground/pull/3543))

#### Documentation

- Add error notices and delete confirmation modal to site management. ([#3454](https://github.com/WordPress/wordpress-playground/pull/3454))

### Internal

- Auto-label PRs: Path-based labeler (replaces GitHub Models). ([#3544](https://github.com/WordPress/wordpress-playground/pull/3544))
- Auto-label PRs: Run on drafts too. ([#3542](https://github.com/WordPress/wordpress-playground/pull/3542))

### Various

- Add explicit OPFS flush API. ([#3517](https://github.com/WordPress/wordpress-playground/pull/3517))
- CI: Suggest PR labels once on open via Copilot AI. ([#3532](https://github.com/WordPress/wordpress-playground/pull/3532))
- Docs: Escape MDX braces in changelog body. ([#3533](https://github.com/WordPress/wordpress-playground/pull/3533))
- Docs: Make the PR Preview guide easier to get right on the first try. ([#3525](https://github.com/WordPress/wordpress-playground/pull/3525))
- Register SQLite rc.3 PHP 5.2 rebuild. ([#3577](https://github.com/WordPress/wordpress-playground/pull/3577))
- [CLI] Add --workers=&lt;n|auto&gt; flag to configure worker thread count. ([#3504](https://github.com/WordPress/wordpress-playground/pull/3504))
- [CLI] Pin file-locking test suite to 3 workers. ([#3521](https://github.com/WordPress/wordpress-playground/pull/3521))
- [CLI] make --no-auto-mount actually disable auto-detection on start. ([#3503](https://github.com/WordPress/wordpress-playground/pull/3503))
- [Compilation][#3512] PHP Node and Web. ([#3513](https://github.com/WordPress/wordpress-playground/pull/3513))
- [Compilation][#3512] PHP.wasm Node. ([#3518](https://github.com/WordPress/wordpress-playground/pull/3518))
- [Compilation][#3512] PHP.wasm Web. ([#3526](https://github.com/WordPress/wordpress-playground/pull/3526))
- [Remote] Re-enable client-side media processing via Document-Isolation-Policy. ([#3515](https://github.com/WordPress/wordpress-playground/pull/3515))
- [i18n] Added Gujarati Translation for Blueprints 01-index.md File. ([#3507](https://github.com/WordPress/wordpress-playground/pull/3507))
- [i18n] Adding first translation for Hindi. ([#3475](https://github.com/WordPress/wordpress-playground/pull/3475))
- [i18n] Create index.md and add French text. ([#3167](https://github.com/WordPress/wordpress-playground/pull/3167))
- [i18n] Docs: Add Gujarati translation for intro.md file. ([#3508](https://github.com/WordPress/wordpress-playground/pull/3508))

### Contributors

The following contributors merged PRs in this release:

@adamsilverstein @adamziel @apeatling @beryl-dlg @bgrgicak @fellyph @JanJakes @mho22 @pento @shail-mehta

## [v3.1.21] (2026-04-20)

### PHP WebAssembly

- Add PHP 5.2 WebAssembly builds and runtime support. ([#3501](https://github.com/WordPress/wordpress-playground/pull/3501))

### Various

- [Docs] Update trusted publisher setup instructions. ([#3505](https://github.com/WordPress/wordpress-playground/pull/3505))
- [PHP] Align @php-wasm/\{web,node\}-5-2 with workspace and add READMEs. ([#3506](https://github.com/WordPress/wordpress-playground/pull/3506))

### Contributors

The following contributors merged PRs in this release:

@adamziel @JanJakes

## [v3.1.20] (2026-04-16)

### Tools

#### GitHub integration

- [Github Actions] Fix GitHub release publishing wrong version. ([#3488](https://github.com/WordPress/wordpress-playground/pull/3488))

#### Documentation

- [ xdebug ] Add Xdebug use case examples. ([#3075](https://github.com/WordPress/wordpress-playground/pull/3075))

### Documentation

- [Docs] Removing documentation fragments. ([#3470](https://github.com/WordPress/wordpress-playground/pull/3470))

### PHP WebAssembly

- [PHP] Fix gzip crash – add missing zlib/curl functions to ASYNCIFY_ONLY. ([#3491](https://github.com/WordPress/wordpress-playground/pull/3491))

### Bug Fixes

- Fix Safari failing to make cross-origin HTTP requests. ([#3440](https://github.com/WordPress/wordpress-playground/pull/3440))
- Restore the missing mounts.spec.ts. ([#2478](https://github.com/WordPress/wordpress-playground/pull/2478))

### Reliability

- [php-wasm-node-polyfills] Remove @php-wasm/node-polyfills package. ([#3476](https://github.com/WordPress/wordpress-playground/pull/3476))

### Various

- Remove extraneous file and update package-lock.json. ([#3477](https://github.com/WordPress/wordpress-playground/pull/3477))
- [Docs] Updating asyncify page. ([#3459](https://github.com/WordPress/wordpress-playground/pull/3459))
- [Docs] Updating blueprint bundles page. ([#3465](https://github.com/WordPress/wordpress-playground/pull/3465))
- [i18n] Add Bengali translation for blueprints tutorial pages. ([#3461](https://github.com/WordPress/wordpress-playground/pull/3461))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @fellyph @mho22 @perashanid

## [v3.1.19] (2026-04-13)

### Documentation

- [Docs] Removing heading IDs to make documentation compatible to migrate to org. ([#3466](https://github.com/WordPress/wordpress-playground/pull/3466))

### PHP WebAssembly

- [ xdebug ] Skip paths alongside path mappings in IDE configs. ([#3366](https://github.com/WordPress/wordpress-playground/pull/3366))
- [AI] Add compilation and debugging skills for PHP.wasm. ([#3445](https://github.com/WordPress/wordpress-playground/pull/3445))

### Website

- Add custom error message when artifact is expired. ([#3453](https://github.com/WordPress/wordpress-playground/pull/3453))
- Define DB_NAME via auto-prepend instead of rewriting wp-config.php. ([#3458](https://github.com/WordPress/wordpress-playground/pull/3458))

### Bug Fixes

- Fix broken deploy workflow guards. ([#3479](https://github.com/WordPress/wordpress-playground/pull/3479))

### Various

- Exclude loopback requests from trying to pre-fetch. ([#3305](https://github.com/WordPress/wordpress-playground/pull/3305))
- Skip running irrelevant actions on forks. ([#3473](https://github.com/WordPress/wordpress-playground/pull/3473))
- [Docs] Add `overlay` parameter to Playground URL options. ([#3457](https://github.com/WordPress/wordpress-playground/pull/3457))
- [i18n] Add Bengali translation for blueprints documentation. ([#3462](https://github.com/WordPress/wordpress-playground/pull/3462))
- [i18n] Added Gujarati translation for wp-playground agent skill guide. ([#3333](https://github.com/WordPress/wordpress-playground/pull/3333))

### Contributors

The following contributors merged PRs in this release:

@ashfame @brandonpayton @dd32 @fellyph @JanJakes @mho22 @perashanid @Rima1889

## [v3.1.18] (2026-04-07)

## [v3.1.17] (2026-04-07)

### Enhancements

- [CLI] Fix intermittent ENOTDIR crash when applying post-install mounts. ([#3468](https://github.com/WordPress/wordpress-playground/pull/3468))

### Documentation

- [Docs] Load assets from githubusercontent to make it compatible with handbook. ([#3467](https://github.com/WordPress/wordpress-playground/pull/3467))

### Various

- [cli] Update WordPress version validation to include "beta" as a valid slug. ([#3446](https://github.com/WordPress/wordpress-playground/pull/3446))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph

## [v3.1.16] (2026-04-06)

### Website

- Add WebMCP support to the Playground website. ([#3298](https://github.com/WordPress/wordpress-playground/pull/3298))
- Centralized site management API and expose as window.playgroundSites. ([#3401](https://github.com/WordPress/wordpress-playground/pull/3401))

### Bug Fixes

- Fix phpMyAdmin and Adminer crash on PHP 8.5. ([#3444](https://github.com/WordPress/wordpress-playground/pull/3444))
- [CLI] Fix `--skip-sqlite-setup` false pre-flight database error. ([#3456](https://github.com/WordPress/wordpress-playground/pull/3456))

### Various

- Update SQLite refresh script to support the SQLite monorepo. ([#3452](https://github.com/WordPress/wordpress-playground/pull/3452))
- [i18n] Add Bengali translation for blueprints/05-steps.md. ([#3432](https://github.com/WordPress/wordpress-playground/pull/3432))
- [i18n] ja translations developer architecture Service Workers and Scopes. ([#3431](https://github.com/WordPress/wordpress-playground/pull/3431))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @JanJakes @mho22 @noruzzamans @shimotmk

## [v3.1.15] (2026-03-31)

### PHP WebAssembly

- [PHP] Fix "Controller is already closed" crash in CLI server. ([#3441](https://github.com/WordPress/wordpress-playground/pull/3441))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.14] (2026-03-30)

### PHP WebAssembly

- [Redis] va_arg long to va_arg zend_long for WASM32 ABI compatibility. ([#3417](https://github.com/WordPress/wordpress-playground/pull/3417))

### Internal

- Allow manual trigger for GitHub Release workflow. ([#3430](https://github.com/WordPress/wordpress-playground/pull/3430))
- Create GitHub Release on every npm publish. ([#3429](https://github.com/WordPress/wordpress-playground/pull/3429))
- Update fast-xml-parser to fix Dependabot issue. ([#3422](https://github.com/WordPress/wordpress-playground/pull/3422))

### Bug Fixes

- [Playground CLI] Support overriding WP_DEBUG using define-bool and define-number. ([#3254](https://github.com/WordPress/wordpress-playground/pull/3254))

### Various

- Load SQLite for phpMyAdmin and Adminer using WP configuration. ([#3420](https://github.com/WordPress/wordpress-playground/pull/3420))
- Revert "Update SQLite database path (#3428)". ([#3435](https://github.com/WordPress/wordpress-playground/pull/3435))
- Update SQLite database path. ([#3428](https://github.com/WordPress/wordpress-playground/pull/3428))
- [MCP] Add REST API authentication to request tool. ([#3439](https://github.com/WordPress/wordpress-playground/pull/3439))
- [i18n] Add Bengali translation for blueprints tutorial and guide pages. ([#3412](https://github.com/WordPress/wordpress-playground/pull/3412))
- [i18n] Add French translation for build-your-first-blueprint.md. ([#3358](https://github.com/WordPress/wordpress-playground/pull/3358))
- [i18n] Create index.md and add French translation. ([#3357](https://github.com/WordPress/wordpress-playground/pull/3357))
- [i18n] ja translations developer architecture Iframe-based rendering and PHP Worker Threads. ([#3404](https://github.com/WordPress/wordpress-playground/pull/3404))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @bgrgicak @JanJakes @mho22 @perashanid @shimotmk @wojtekn

## [v3.1.13] (2026-03-23)

### Enhancements

- [CLI] Auto restart with --experimental-wasm-jspi support. ([#3281](https://github.com/WordPress/wordpress-playground/pull/3281))

### PHP WebAssembly

- Fix Emscripten PIPEFS race condition in proc_open. ([#3399](https://github.com/WordPress/wordpress-playground/pull/3399))

### Bug Fixes

- Fix Dependabot exclude paths to match dirs recursively. ([#3426](https://github.com/WordPress/wordpress-playground/pull/3426))

### Performance

- CLI: Add site editor performance benchmark. ([#3408](https://github.com/WordPress/wordpress-playground/pull/3408))

###

- CLI]: Consider it a lint error for CLI to depend on large Playground web packages. ([#3410](https://github.com/WordPress/wordpress-playground/pull/3410))
- Claude] Harden allow/deny lists and clarify dev server behavior. ([#3373](https://github.com/WordPress/wordpress-playground/pull/3373))

### Various

- Bump transitive dependency flatted from 3.4.1 to 3.4.2. ([#3424](https://github.com/WordPress/wordpress-playground/pull/3424))
- Remove unnecessary phpMyAdmin guard. ([#3413](https://github.com/WordPress/wordpress-playground/pull/3413))
- Support blueprint.json in ZIP at root or inside a directory. ([#3223](https://github.com/WordPress/wordpress-playground/pull/3223))
- [Website] Provide better UX for wasm and script download failures. ([#3348](https://github.com/WordPress/wordpress-playground/pull/3348))
- [personal-wp] Add Playwright end-to-end tests. ([#3405](https://github.com/WordPress/wordpress-playground/pull/3405))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @bgrgicak @brandonpayton @wojtekn

## [v3.1.12] (2026-03-16)

### Enhancements

#### Personal Playground

- Remove Google Analytics from personal-wp. ([#3381](https://github.com/WordPress/wordpress-playground/pull/3381))

### Bug Fixes

- Fix: Force x-safari scheme for Linkedin app. ([#3392](https://github.com/WordPress/wordpress-playground/pull/3392))
- Fix: Ignore ERR_STREAM_UNABLE_TO_PIPE in CLI server. ([#3397](https://github.com/WordPress/wordpress-playground/pull/3397))

#### Personal Playground

- [Web] Fix bugs with running personal WP dev server. ([#3391](https://github.com/WordPress/wordpress-playground/pull/3391))

### Various

- Add a notice to open Playground in a separate view. ([#3387](https://github.com/WordPress/wordpress-playground/pull/3387))
- CLI: Simplify and optimize process existence check for temp dir cleanup. ([#3395](https://github.com/WordPress/wordpress-playground/pull/3395))
- Move WP refresh concurrency group to workflow level. ([#3380](https://github.com/WordPress/wordpress-playground/pull/3380))
- Re-enable webkit end-to-end tests. ([#3379](https://github.com/WordPress/wordpress-playground/pull/3379))
- [CLI] Use local phars for php command phar tests. ([#3382](https://github.com/WordPress/wordpress-playground/pull/3382))
- [personal-wp] Adding open-graph My WordPress. ([#3390](https://github.com/WordPress/wordpress-playground/pull/3390))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @brandonpayton @fellyph @zaerl

## [v3.1.11] (2026-03-12)

### Enhancements

- [CLI] `php` command to run PHP scripts. ([#2641](https://github.com/WordPress/wordpress-playground/pull/2641))

### Various

- [PHP] Mount parent directory for file symlinks so **DIR** works. ([#3377](https://github.com/WordPress/wordpress-playground/pull/3377))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.1.10] (2026-03-12)

### Various

- Use deploy keys instead of username/token for workflow pushes to trunk. ([#3374](https://github.com/WordPress/wordpress-playground/pull/3374))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.1.9] (2026-03-11)

### Enhancements

- [MCP] Preserve MCP connection parameters when opening site in new tab. ([#3371](https://github.com/WordPress/wordpress-playground/pull/3371))

### PHP WebAssembly

- [Website] Use `content-type: Application/octet-stream` for CORS proxy requests. ([#3364](https://github.com/WordPress/wordpress-playground/pull/3364))
- [PHP] Recompile PHP.wasm ASYNCIFY with `MAIN_MODULE` set to 2. ([#3335](https://github.com/WordPress/wordpress-playground/pull/3335))

### Various

- Ignore worktree and .claude dirs in .nxignore and .gitignore. ([#3368](https://github.com/WordPress/wordpress-playground/pull/3368))
- Redirect unscoped WP URLs back to scoped WP URLs in service worker. ([#3370](https://github.com/WordPress/wordpress-playground/pull/3370))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @mho22

## [v3.1.8] (2026-03-10)

### Website

- Fix redirect loop on Safari by awaiting cookie store population and re-scoping redirect URLs. ([#3365](https://github.com/WordPress/wordpress-playground/pull/3365))

### Bug Fixes

- Remove ws from root overrides to fix Lerna publish. ([#3367](https://github.com/WordPress/wordpress-playground/pull/3367))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @mho22

## [v3.1.7] (2026-03-10)

## [v3.1.6] (2026-03-10)

### PHP WebAssembly

- [PHP] Call php.mount instead of php.FS.mount in proxyFileSystem. ([#3346](https://github.com/WordPress/wordpress-playground/pull/3346))

### Website

- Support streamed PHP responses in the service worker. ([#3361](https://github.com/WordPress/wordpress-playground/pull/3361))
- [Playground Website] Playground MCP server. ([#3290](https://github.com/WordPress/wordpress-playground/pull/3290))

### Various

- Correct error message formatting in resources.ts. ([#3363](https://github.com/WordPress/wordpress-playground/pull/3363))
- [docs] Adding playwright guide. ([#3360](https://github.com/WordPress/wordpress-playground/pull/3360))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @fellyph @pkevan

## [v3.1.5] (2026-03-09)

### Documentation

- [Docs] Updating run cli demos. ([#2833](https://github.com/WordPress/wordpress-playground/pull/2833))
- [docs] Adding runCLI and git action video to the documentation. ([#3101](https://github.com/WordPress/wordpress-playground/pull/3101))

### PHP WebAssembly

- [Website] Support CURLFile uploads. ([#3341](https://github.com/WordPress/wordpress-playground/pull/3341))
- [tcp-over-fetch] Buffer request body for non-HTTPS fetches. ([#3356](https://github.com/WordPress/wordpress-playground/pull/3356))
- [tcp-over-fetch] Strip Content-Encoding from response headers. ([#3355](https://github.com/WordPress/wordpress-playground/pull/3355))
- [PHP] Recompile PHP.wasm JSPI with `MAIN_MODULE` set to 2. ([#3332](https://github.com/WordPress/wordpress-playground/pull/3332))

### Website

- Allow web deploy from WP update workflow. ([#3343](https://github.com/WordPress/wordpress-playground/pull/3343))

### Various

- Ignore `ERR_STREAM_PREMATURE_CLOSE` in CLI server. ([#3304](https://github.com/WordPress/wordpress-playground/pull/3304))
- Make error logging conditional on WP_DEBUG_LOG. ([#3300](https://github.com/WordPress/wordpress-playground/pull/3300))
- [CORS Proxy] Fix FirewallInterferenceError on local dev server. ([#3353](https://github.com/WordPress/wordpress-playground/pull/3353))
- [Website] Make Google Analytics configurable via environment variable. ([#3322](https://github.com/WordPress/wordpress-playground/pull/3322))
- [Website] Support Git repo URLs in ?plugin= Query API parameter. ([#3339](https://github.com/WordPress/wordpress-playground/pull/3339))
- [docs] Adding cli start command. ([#3239](https://github.com/WordPress/wordpress-playground/pull/3239))

### Contributors

The following contributors merged PRs in this release:

@adamziel @andreilupu @bcotrim @brandonpayton @dd32 @fellyph @JanJakes @mho22

## [v3.1.3] (2026-03-02)

### Tools

- [AI] Add devcontainer configuration. ([#3276](https://github.com/WordPress/wordpress-playground/pull/3276))

### Documentation

- Clarify Document-Isolation-Policy comments in service worker. ([#3319](https://github.com/WordPress/wordpress-playground/pull/3319))

### PHP WebAssembly

- [ xdebug ] Map paths and skip paths with Xdebug 3.5. ([#3115](https://github.com/WordPress/wordpress-playground/pull/3115))
- [PHP] Add `cp` method to Universal PHP. ([#3234](https://github.com/WordPress/wordpress-playground/pull/3234))
- [PHP] Add few more function names and Refactor test files. ([#3287](https://github.com/WordPress/wordpress-playground/pull/3287))

### Website

- [Web] Avoid cross-origin policy errors in editor. ([#3312](https://github.com/WordPress/wordpress-playground/pull/3312))

### Bug Fixes

- Fix /wp-admin blank page when response crosses Comlink worker boundary. ([#3301](https://github.com/WordPress/wordpress-playground/pull/3301))
- [Playground CLI] Return a readable error and hint when given port is already in use. ([#3238](https://github.com/WordPress/wordpress-playground/pull/3238))
- [WordPress Builds] Fix semver crash on two-part WordPress versions. ([#3299](https://github.com/WordPress/wordpress-playground/pull/3299))
- [WordPress Builds] Remove || true artifact in wordpress build. ([#3296](https://github.com/WordPress/wordpress-playground/pull/3296))

### Various

- Add ability to disable save. ([#3271](https://github.com/WordPress/wordpress-playground/pull/3271))
- Correct plugin directory reference in documentation. ([#3323](https://github.com/WordPress/wordpress-playground/pull/3323))
- Move MountDevice type declaration to @wp-playground/storage. ([#3315](https://github.com/WordPress/wordpress-playground/pull/3315))
- Reduce Playground CLI target worker count to five. ([#3308](https://github.com/WordPress/wordpress-playground/pull/3308))
- Update .nvmrc from Node 20 to Node 22. ([#3297](https://github.com/WordPress/wordpress-playground/pull/3297))
- [AI] Symlink .claude/skills to .agents/skills. ([#3293](https://github.com/WordPress/wordpress-playground/pull/3293))
- [docs] Adding skills guide. ([#3282](https://github.com/WordPress/wordpress-playground/pull/3282))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @dd32 @epeicher @fellyph @fredrikekelund @JanJakes @mho22 @n8finch @zaerl

## [v3.1.2] (2026-02-23)

### Tools

- [AI] Add Playground website debugging skill. ([#3278](https://github.com/WordPress/wordpress-playground/pull/3278))
- [AI] Improve `AGENTS.md` configuration. ([#3275](https://github.com/WordPress/wordpress-playground/pull/3275))

### Bug Fixes

- Fix Node.js version for WP rebuilds which require JSPI. ([#3294](https://github.com/WordPress/wordpress-playground/pull/3294))

### Various

- Add streaming support for large file downloads (&gt;2GB). ([#3222](https://github.com/WordPress/wordpress-playground/pull/3222))
- Introduce token-based WP configuration transformer. ([#3264](https://github.com/WordPress/wordpress-playground/pull/3264))
- Suppress Vite warning in dev env. ([#3292](https://github.com/WordPress/wordpress-playground/pull/3292))
- [AI] Add Nx MCP plugin and workspace guidelines to AGENTS.md. ([#3286](https://github.com/WordPress/wordpress-playground/pull/3286))
- [AI] Add path manipulation guidance to AGENTS.md. ([#3291](https://github.com/WordPress/wordpress-playground/pull/3291))

### Contributors

The following contributors merged PRs in this release:

@ashfame @bgrgicak @brandonpayton @epeicher @JanJakes

## [v3.1.1] (2026-02-18)

### Bug Fixes

- [CLI] Eliminate duplicate Playground CLI Ready message. ([#3288](https://github.com/WordPress/wordpress-playground/pull/3288))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.1.0] (2026-02-18)

### Bug Fixes

- [CLI] Fix native file locking for Windows within same multi-threaded architecture. ([#3150](https://github.com/WordPress/wordpress-playground/pull/3150))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.0.54] (2026-02-18)

### Blueprints

- Define $\_SERVER['HTTP_HOST'] in the enableMultisite step. ([#3214](https://github.com/WordPress/wordpress-playground/pull/3214))

### Tools

- Upgrade NX from 21.3.12 to 22.5.1. ([#3279](https://github.com/WordPress/wordpress-playground/pull/3279))
- [AI] Add shared Claude Code settings. ([#3277](https://github.com/WordPress/wordpress-playground/pull/3277))

### Various

- Allow publishing npm packages from non-trunk branches. ([#3285](https://github.com/WordPress/wordpress-playground/pull/3285))
- [docs] Correct "OpenAI" spacing. ([#3280](https://github.com/WordPress/wordpress-playground/pull/3280))
- [i18n] Add Bengali translation for guides/for-plugin-developers.md. ([#3273](https://github.com/WordPress/wordpress-playground/pull/3273))
- [i18n] ja translations developer Limitations. ([#3272](https://github.com/WordPress/wordpress-playground/pull/3272))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bcotrim @bookchiq @JanJakes @noruzzamans @shimotmk

## [v3.0.53] (2026-02-16)

### Various

- Further fixes for selected Node.js versions and related CI errors. ([#3265](https://github.com/WordPress/wordpress-playground/pull/3265))
- Use Node.js 22 in refresh workflows to fix .mts loader errors. ([#3269](https://github.com/WordPress/wordpress-playground/pull/3269))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.0.52] (2026-02-12)

## [v3.0.51] (2026-02-12)

### Bug Fixes

- Fix npm publish by adding glob as a devDependency. ([#3263](https://github.com/WordPress/wordpress-playground/pull/3263))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.50] (2026-02-12)

### PHP WebAssembly

- Upgrade nx 19 → 21 and lerna 7 → 9 to fix publish. ([#3262](https://github.com/WordPress/wordpress-playground/pull/3262))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.49] (2026-02-12)

### Various

- Update NPM packages with vulnerabilities. ([#3261](https://github.com/WordPress/wordpress-playground/pull/3261))

### Contributors

The following contributors merged PRs in this release:

@mho22

## [v3.0.48] (2026-02-11)

### Enhancements

- [CLI] Add --phpmyadmin flag for database management. ([#3224](https://github.com/WordPress/wordpress-playground/pull/3224))

### PHP WebAssembly

- [PHP-wasm] Convert paths to Posix paths during symlink mounting. ([#3253](https://github.com/WordPress/wordpress-playground/pull/3253))

### Website

- Add URL route to open Blueprint Gallery via ?overlay=blueprints. ([#3220](https://github.com/WordPress/wordpress-playground/pull/3220))
- Remove breakpoint helpers, rewrite AI-generated comments. ([#3259](https://github.com/WordPress/wordpress-playground/pull/3259))

### Bug Fixes

- Avoid blueprints package dependency on @php-wasm/web. ([#3257](https://github.com/WordPress/wordpress-playground/pull/3257))

### Various

- Add PHPProcessManager test for request queuing and instance reuse. ([#3233](https://github.com/WordPress/wordpress-playground/pull/3233))
- Add ashfame to workflow maintainers list. ([#3250](https://github.com/WordPress/wordpress-playground/pull/3250))
- Add clarifying comment. ([#3251](https://github.com/WordPress/wordpress-playground/pull/3251))
- Downgrade nvm version to 20.18.3. ([#3260](https://github.com/WordPress/wordpress-playground/pull/3260))
- Revert "Update @types/node and node versions in package.json (#3247)". ([#3256](https://github.com/WordPress/wordpress-playground/pull/3256))
- Switch to a robust check for node env detection. ([#3248](https://github.com/WordPress/wordpress-playground/pull/3248))
- Update @types/node and node versions in package.json. ([#3247](https://github.com/WordPress/wordpress-playground/pull/3247))
- Update NPM packages with vulnerabilities. ([#3241](https://github.com/WordPress/wordpress-playground/pull/3241))
- [Docs] Adding playground for everyone guide. ([#3103](https://github.com/WordPress/wordpress-playground/pull/3103))
- [docs] Updating host own playground page. ([#3242](https://github.com/WordPress/wordpress-playground/pull/3242))
- [docs] Updating screenshots and content from web instance page. ([#3188](https://github.com/WordPress/wordpress-playground/pull/3188))
- [i18n] Add Bengali translation for guides/index.md. ([#3230](https://github.com/WordPress/wordpress-playground/pull/3230))
- [i18n] Add Bengali translation for guides/playground-for-everyone.md. ([#3249](https://github.com/WordPress/wordpress-playground/pull/3249))
- [i18n] Add Bengali translation for guides/wordpress-native-ios-app.md. ([#3231](https://github.com/WordPress/wordpress-playground/pull/3231))
- [i18n] Add Bengali translation for test.md. ([#3229](https://github.com/WordPress/wordpress-playground/pull/3229))
- [i18n] Update translations.md for multiple languages. ([#3177](https://github.com/WordPress/wordpress-playground/pull/3177))
- [i18n] ja translations developer architecture PHP browser-concepts an…. ([#3228](https://github.com/WordPress/wordpress-playground/pull/3228))
- feat: [website] UI Architecture Improvement Plan #3100 - Code Splitting, Modal Registry, and Responsive Design. ([#3109](https://github.com/WordPress/wordpress-playground/pull/3109))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @bgrgicak @bph @brandonpayton @fellyph @JanJakes @mho22 @noruzzamans @Omcodes23 @shimotmk

## [v3.0.47] (2026-02-02)

### Blueprints

- Fix wp-cli step failing on STDERR output with successful exit codes. ([#3210](https://github.com/WordPress/wordpress-playground/pull/3210))

### PHP WebAssembly

- [PHP web] Lower initial memory allocation for PHP instances. ([#3192](https://github.com/WordPress/wordpress-playground/pull/3192))
- [PHPProcessManager] Spawn at most 2 PHP instances. ([#3187](https://github.com/WordPress/wordpress-playground/pull/3187))
- [PHP] Remove `considerPrimary` option from acquirePHPInstance. ([#3191](https://github.com/WordPress/wordpress-playground/pull/3191))

### Website

- Disable pattern picker modal to prevent iOS Safari OOM crashes. ([#3226](https://github.com/WordPress/wordpress-playground/pull/3226))
- Fix Safari PWA cache failures by stripping Range headers. ([#3200](https://github.com/WordPress/wordpress-playground/pull/3200))
- Replace .blob() with .arrayBuffer() to avoid disk space errors. ([#3212](https://github.com/WordPress/wordpress-playground/pull/3212))
- Retry import("main.js") when it fails in Safari. ([#3216](https://github.com/WordPress/wordpress-playground/pull/3216))
- Fix Safari loading stale index.html after deployments. ([#3208](https://github.com/WordPress/wordpress-playground/pull/3208))
- Improve OAuth flow for private GitHub repositories. ([#3181](https://github.com/WordPress/wordpress-playground/pull/3181))

### Internal

- [php-wasm-progress] Add a throttle of 500 milliseconds to the notify function. ([#3198](https://github.com/WordPress/wordpress-playground/pull/3198))

### Bug Fixes

- Fix Bad Gateway and optimize PHP workers. ([#3219](https://github.com/WordPress/wordpress-playground/pull/3219))
- Fix Xdebug hang in packaged Electron apps. ([#3125](https://github.com/WordPress/wordpress-playground/pull/3125))

### Various

- Load SQLite driver from `trunk` instead of `develop`. ([#3206](https://github.com/WordPress/wordpress-playground/pull/3206))
- Translate title and description for 08-examples.md. ([#3166](https://github.com/WordPress/wordpress-playground/pull/3166))
- [Docs] Document git:Directory resource options. ([#3179](https://github.com/WordPress/wordpress-playground/pull/3179))
- [Docs] Update translations and configuration in docusaurus.config.js. ([#3176](https://github.com/WordPress/wordpress-playground/pull/3176))
- [Personal-WP] Port Safari fixes from website package. ([#3221](https://github.com/WordPress/wordpress-playground/pull/3221))
- [Website] Fix Safari failing to import main module after deployments. ([#3215](https://github.com/WordPress/wordpress-playground/pull/3215))
- [Website] Fix plugin-proxy artifact lookup for busy repos. ([#3211](https://github.com/WordPress/wordpress-playground/pull/3211))
- [docs] Enable Bengali at the language switcher dropdown. ([#3207](https://github.com/WordPress/wordpress-playground/pull/3207))
- [i18n] Add Bengali translation for about/launch.md. ([#3183](https://github.com/WordPress/wordpress-playground/pull/3183))
- [i18n] Add Bengali translation for intro.md. ([#3194](https://github.com/WordPress/wordpress-playground/pull/3194))
- [i18n] Add Bengali translation for quick-start-guide.md. ([#3196](https://github.com/WordPress/wordpress-playground/pull/3196))
- [i18n] Add Bengali translation for resources.md. ([#3201](https://github.com/WordPress/wordpress-playground/pull/3201))
- [i18n] Add Bengali translation for web-instance.md. ([#3202](https://github.com/WordPress/wordpress-playground/pull/3202))
- [website] Switch error modal Kapa widget to hcaptcha. ([#3209](https://github.com/WordPress/wordpress-playground/pull/3209))

#### Personal Playground

- [Personal-WP] Fix ?plugin= URL parameter not installing plugins. ([#3218](https://github.com/WordPress/wordpress-playground/pull/3218))
- [Personal-WP] Fix broadcast message loop in tab coordinator. ([#3217](https://github.com/WordPress/wordpress-playground/pull/3217))
- [Personal-WP] Improve recovery mode and add direct OPFS file browser access. ([#3182](https://github.com/WordPress/wordpress-playground/pull/3182))
- [personal-wp] Add app catalog. ([#3173](https://github.com/WordPress/wordpress-playground/pull/3173))
- [personal-wp] Add deployment workflow for my.wordpress.net. ([#3184](https://github.com/WordPress/wordpress-playground/pull/3184))
- [personal-wp] Add multi-tab coordination. ([#3163](https://github.com/WordPress/wordpress-playground/pull/3163))
- [personal-wp] Backup reminder UI. ([#3162](https://github.com/WordPress/wordpress-playground/pull/3162))
- [personal-wp] Fix backup status showing "Infinity days since backup". ([#3213](https://github.com/WordPress/wordpress-playground/pull/3213))
- [personal-wp] Skip CORS proxy for localhost requests. ([#3199](https://github.com/WordPress/wordpress-playground/pull/3199))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @beryl-dlg @epeicher @fellyph @JanJakes @mho22 @noruzzamans

## [v3.0.46] (2026-01-26)

### PHP WebAssembly

- [PHP] Fix PHP web asyncify build socket function exports. ([#3168](https://github.com/WordPress/wordpress-playground/pull/3168))

### Various

- [i18n] Add Bengali translation for about/build.md. ([#3165](https://github.com/WordPress/wordpress-playground/pull/3165))
- [website] Fix broken end-to-end tests because of sqlite db integration update. ([#3172](https://github.com/WordPress/wordpress-playground/pull/3172))

#### Personal Playground

- [personal-wp] Add Health Check recovery. ([#3157](https://github.com/WordPress/wordpress-playground/pull/3157))
- [personal-wp] Introduce a Personal Playground mode. ([#3155](https://github.com/WordPress/wordpress-playground/pull/3155))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @noruzzamans

## [v3.0.45] (2026-01-22)

### Tools

#### PHP WebAssembly

- [PHP] Redis as a dynamic extension for Node.js. ([#3129](https://github.com/WordPress/wordpress-playground/pull/3129))

### PHP WebAssembly

- [PHP] Add php-memcached as a dynamically loadable extension for Node.js. ([#3133](https://github.com/WordPress/wordpress-playground/pull/3133))

### Website

- More reliably relay blueprints to kapa. ([#3153](https://github.com/WordPress/wordpress-playground/pull/3153))

### Bug Fixes

- Fix "Cannot read properties of undefined (reading 'data')" with nx. ([#3151](https://github.com/WordPress/wordpress-playground/pull/3151))

### Various

- Added changes to correct automatically translated text in French for …. ([#3159](https://github.com/WordPress/wordpress-playground/pull/3159))
- Corrections to automattic translation for 08-examples.md. ([#3161](https://github.com/WordPress/wordpress-playground/pull/3161))
- Update lock file in dev-tools. ([#3154](https://github.com/WordPress/wordpress-playground/pull/3154))
- [PHP] Use synchronous connect() for Asyncify builds. ([#3160](https://github.com/WordPress/wordpress-playground/pull/3160))
- [i18n] Add Bengali translation for about/index.md. ([#3149](https://github.com/WordPress/wordpress-playground/pull/3149))
- [i18n] Add Bengali translation for releases.md. ([#3142](https://github.com/WordPress/wordpress-playground/pull/3142))
- [i18n] ja translations developer architecture PHP Filesystem and Asyncify. ([#3141](https://github.com/WordPress/wordpress-playground/pull/3141))

#### Personal Playground

- [website] Refactor out an Overlay component from saved-playgrounds-overlay. ([#3152](https://github.com/WordPress/wordpress-playground/pull/3152))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @beryl-dlg @noruzzamans @shimotmk

## [v3.0.44] (2026-01-20)

### Enhancements

- [CLI] Enable defining WordPress constants via CLI flags. ([#3128](https://github.com/WordPress/wordpress-playground/pull/3128))

### PHP WebAssembly

- [PHP] gethostbyname – native DNS resolution in Node.js builds. ([#2988](https://github.com/WordPress/wordpress-playground/pull/2988))

### Website

- Fix sitemap.xml redirect to wp-sitemap.xml. ([#3140](https://github.com/WordPress/wordpress-playground/pull/3140))

### Internal

- Update CLAUDE.md with Node.js version guidance. ([#3144](https://github.com/WordPress/wordpress-playground/pull/3144))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.43] (2026-01-19)

### Enhancements

- Add CLAUDE.md for AI assistant guidance. ([#3136](https://github.com/WordPress/wordpress-playground/pull/3136))

### PHP WebAssembly

- Remove support for PHP 7.2 and 7.3. ([#3127](https://github.com/WordPress/wordpress-playground/pull/3127))
- [PHP] Add mmap support to proxyFS. ([#3126](https://github.com/WordPress/wordpress-playground/pull/3126))
- [PHP] Cleanup 7.2 and 7.3-specific build code. ([#3137](https://github.com/WordPress/wordpress-playground/pull/3137))

### Website

- Always offer to save the site when unrecognized ?site-slug= is used. ([#3135](https://github.com/WordPress/wordpress-playground/pull/3135))

### Various

- Updating @vitejs/plugin-react to version 5.1.2 in package.json. ([#3110](https://github.com/WordPress/wordpress-playground/pull/3110))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph

## [v3.0.42] (2026-01-15)

### Enhancements

- Clean up CLI output and simplify mount tracking. ([#3122](https://github.com/WordPress/wordpress-playground/pull/3122))

### Various

- [Docs] Updating limitations page. ([#3108](https://github.com/WordPress/wordpress-playground/pull/3108))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph

## [v3.0.41] (2026-01-14)

### Enhancements

- Update Node.js version in .nvmrc to v22.12.0. ([#3114](https://github.com/WordPress/wordpress-playground/pull/3114))
- [CLI] Add high-level `start` command for easy local WordPress development. ([#3040](https://github.com/WordPress/wordpress-playground/pull/3040))
- [CLI] Deprecate `--debug` switch in favor of `--verbosity=debug`. ([#3084](https://github.com/WordPress/wordpress-playground/pull/3084))
- [CLI] `@wp-playground/cli start` persist sites. ([#3119](https://github.com/WordPress/wordpress-playground/pull/3119))

### PHP WebAssembly

- [Node] Improve error messages when dynamic imports fail in Node vm contexts. ([#3121](https://github.com/WordPress/wordpress-playground/pull/3121))
- [PHP] Fix external dynamic imports issue in PHP.wasm Web. ([#3093](https://github.com/WordPress/wordpress-playground/pull/3093))

### Website

- Customizable page title via `?page-title` query parameter. ([#3116](https://github.com/WordPress/wordpress-playground/pull/3116))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph @mho22

## [v3.0.40] (2026-01-12)

### Documentation

- [docs] Replace PNG images with WEBP format for improved performance. ([#3105](https://github.com/WordPress/wordpress-playground/pull/3105))

### Various

- Document how to publish new npm packages. ([#3068](https://github.com/WordPress/wordpress-playground/pull/3068))
- [docs] Updating images from Release page to webp. ([#3107](https://github.com/WordPress/wordpress-playground/pull/3107))
- [i18n] Add Bengali translation for contributor-day.md. ([#3096](https://github.com/WordPress/wordpress-playground/pull/3096))
- [i18n] Add Bengali translation for translations.md. ([#3106](https://github.com/WordPress/wordpress-playground/pull/3106))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph @noruzzamans

## [v3.0.39] (2026-01-07)

### PHP WebAssembly

- [CLI] Fix \_\_dirname not defined error in intl extension. ([#3094](https://github.com/WordPress/wordpress-playground/pull/3094))

### Various

- Gujarati translation: For-plugin-developers documentation. ([#3091](https://github.com/WordPress/wordpress-playground/pull/3091))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @iamsohilvahora

## [v3.0.38] (2026-01-06)

## [v3.0.37] (2026-01-06)

### PHP WebAssembly

- [PHP] Refactor files following up on split PHP.wasm packages. ([#3085](https://github.com/WordPress/wordpress-playground/pull/3085))

### Bug Fixes

- Exclude wordpress-builds/public path in dependabot. ([#3088](https://github.com/WordPress/wordpress-playground/pull/3088))

### Various

- Update `express` dependency to 4.22.0 to fix `qs` security issue. ([#3089](https://github.com/WordPress/wordpress-playground/pull/3089))
- [i18n] Docs: Add Bengali translation for contributor-day-table-lead.md. ([#3087](https://github.com/WordPress/wordpress-playground/pull/3087))

### Contributors

The following contributors merged PRs in this release:

@mho22 @noruzzamans

## [v3.0.36] (2026-01-05)

## [v3.0.35] (2025-12-29)

### PHP WebAssembly

- [PHP] Use platform: "browser" in esbuild configuration for web builds. ([#3083](https://github.com/WordPress/wordpress-playground/pull/3083))

### Internal

- [PHP] Remove unnecessary createRequire() banner from the remaining builds. ([#3081](https://github.com/WordPress/wordpress-playground/pull/3081))

### Various

- [i18n] Translate code md to bangla. ([#3082](https://github.com/WordPress/wordpress-playground/pull/3082))
- [i18n] ja translations developer architecture PHP.js JavaScript module. ([#3080](https://github.com/WordPress/wordpress-playground/pull/3080))

### Contributors

The following contributors merged PRs in this release:

@adamziel @noruzzamans @shimotmk

## [v3.0.34] (2025-12-24)

### PHP WebAssembly

- [PHP] Enable dynamic-import for published CJS packages. ([#3077](https://github.com/WordPress/wordpress-playground/pull/3077))
- [PHP] Remove unnecessary createRequire() from @php-wasm/web build scripts. ([#3076](https://github.com/WordPress/wordpress-playground/pull/3076))

### Website

- Add quick navigation popover to address bar. ([#3070](https://github.com/WordPress/wordpress-playground/pull/3070))
- Add standalone playground block demo page. ([#3071](https://github.com/WordPress/wordpress-playground/pull/3071))

### Internal

- [CI] Extract npm package integration tests to reusable scripts. ([#3078](https://github.com/WordPress/wordpress-playground/pull/3078))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.33] (2025-12-22)

### Website

- Add save status indicator to the toolbar. ([#3067](https://github.com/WordPress/wordpress-playground/pull/3067))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.32] (2025-12-18)

### PHP WebAssembly

- [PHP] Split php-wasm packages into per-PHP-version packages. ([#3062](https://github.com/WordPress/wordpress-playground/pull/3062))

### Website

- Await the iframe load event in `playground.goTo()`. ([#3066](https://github.com/WordPress/wordpress-playground/pull/3066))
- Skip WordPress installation when WordPress files already exist. ([#3065](https://github.com/WordPress/wordpress-playground/pull/3065))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.31] (2025-12-17)

## [v3.0.30] (2025-12-17)

### Documentation

- Rephrase Opcache module injection comments. ([#3053](https://github.com/WordPress/wordpress-playground/pull/3053))

### PHP WebAssembly

- [ Intl ] Parallelize memoizedFetch methods when enabling Intl in PHP.wasm web. ([#3058](https://github.com/WordPress/wordpress-playground/pull/3058))

### Bug Fixes

- Update package lock files in WordPress builds themes to fix current security issues. ([#3057](https://github.com/WordPress/wordpress-playground/pull/3057))

### Contributors

The following contributors merged PRs in this release:

@mho22

## [v3.0.29] (2025-12-17)

### Tools

- Add WordPress Playground DevTools browser extension. ([#3056](https://github.com/WordPress/wordpress-playground/pull/3056))

### Website

- Use a kapa.ai widget for blueprint error troubleshooting. ([#2987](https://github.com/WordPress/wordpress-playground/pull/2987))

### Internal

- Add CI workflow to build and release the DevTools extension. ([#3059](https://github.com/WordPress/wordpress-playground/pull/3059))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk

## [v3.0.28] (2025-12-17)

## [v3.0.27] (2025-12-16)

### Internal

- [Meta] Normalize ws package version override in package.json. ([#3055](https://github.com/WordPress/wordpress-playground/pull/3055))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.26] (2025-12-16)

## [v3.0.25] (2025-12-16)

### Website

- Blueprint Editor: Update the URL when typing. ([#2959](https://github.com/WordPress/wordpress-playground/pull/2959))

### Bug Fixes

- Fix npm trusted publisher by upgrading to Lerna 9 and npm 11.5.1+. ([#3052](https://github.com/WordPress/wordpress-playground/pull/3052))

### Various

- [CI] Fix flaky end-to-end test for blueprint share button. ([#3051](https://github.com/WordPress/wordpress-playground/pull/3051))
- [CI] Restore GH_TOKEN for pushing to protected branch. ([#3049](https://github.com/WordPress/wordpress-playground/pull/3049))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.24] (2025-12-16)

### Website

- Target temporary Playground in Import ZIP, Import from GitHub. Don't overwrite a saved site. ([#2990](https://github.com/WordPress/wordpress-playground/pull/2990))

### Internal

- [CI] Enable trusted publisher-based publishing. ([#3048](https://github.com/WordPress/wordpress-playground/pull/3048))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.23] (2025-12-16)

### Enhancements

- Improve variable name and simplify comment in Document-Isolation-Policy rewriter. ([#3044](https://github.com/WordPress/wordpress-playground/pull/3044))
- [CLI] Define CLI --flags for each command individually. ([#2930](https://github.com/WordPress/wordpress-playground/pull/2930))
- [CLI] Explore spawning new OS processes in CLI spawnProcess. ([#3001](https://github.com/WordPress/wordpress-playground/pull/3001))
- [CLI] Readable commands help message. ([#2927](https://github.com/WordPress/wordpress-playground/pull/2927))
- [CLI] SinglePHPInstanceManager, spawn OS subprocesses in the spawn handler in Blueprint V2 worker. ([#3004](https://github.com/WordPress/wordpress-playground/pull/3004))
- [CLI] Support TERM=dumb. ([#2929](https://github.com/WordPress/wordpress-playground/pull/2929))

### Blueprints

- Don't treat extra output during plugin activation as a failure. ([#2904](https://github.com/WordPress/wordpress-playground/pull/2904))
- Preserve more error information on failed fetch. ([#2946](https://github.com/WordPress/wordpress-playground/pull/2946))
- Support multiline SQL queries in the runSql step. ([#2928](https://github.com/WordPress/wordpress-playground/pull/2928))
- Updated `runPHPWithOptions` example. ([#2986](https://github.com/WordPress/wordpress-playground/pull/2986))
- [ Intl ] Implement Intl in blueprints. ([#2979](https://github.com/WordPress/wordpress-playground/pull/2979))

### Tools

- Correct issues related to unsupported parameter property in strip-only mode. ([#2945](https://github.com/WordPress/wordpress-playground/pull/2945))
- [ xdebug ] Add `--experimental-unsafe-ide-integration` option in PHP.wasm CLI. ([#2947](https://github.com/WordPress/wordpress-playground/pull/2947))

#### PHP WebAssembly

- [ Intl ] Implement Intl in Playground CLI. ([#3011](https://github.com/WordPress/wordpress-playground/pull/3011))
- [ php-wasm ] Disable profiling data file generation at runtime. ([#2998](https://github.com/WordPress/wordpress-playground/pull/2998))
- [PHP] Add php-wasm-cli smoke test for proc_open in CI. ([#3013](https://github.com/WordPress/wordpress-playground/pull/3013))
- [PHP] Require explicit spawn handler for process spawning. ([#3008](https://github.com/WordPress/wordpress-playground/pull/3008))

#### GitHub integration

- Add `mho22` to GitHub workflows actors. ([#3046](https://github.com/WordPress/wordpress-playground/pull/3046))
- Update Lerna from 6.6.2 to 7.1.3 in order to run Release NPM packages Github Action. ([#3038](https://github.com/WordPress/wordpress-playground/pull/3038))
- [Website] Add support for private github repos via git:Directory. ([#2856](https://github.com/WordPress/wordpress-playground/pull/2856))

#### Blueprints

- [Blueprint Editor] Add multiline string editor modal. ([#2962](https://github.com/WordPress/wordpress-playground/pull/2962))
- [Blueprint editor] Blueprint Validation. ([#2967](https://github.com/WordPress/wordpress-playground/pull/2967))

#### Blueprints Builder

- [Website] Add "Copy link" button to Blueprint editor. ([#3029](https://github.com/WordPress/wordpress-playground/pull/3029))

#### Website

- [Website] Blueprint bundle editor. ([#2942](https://github.com/WordPress/wordpress-playground/pull/2942))

### Documentation

- Removed trailing space contained within link text. ([#2911](https://github.com/WordPress/wordpress-playground/pull/2911))
- [Docs] Adding blueprints meta info reference. ([#3026](https://github.com/WordPress/wordpress-playground/pull/3026))
- [Docs] Document how to use Playground CLI as a developer. ([#2925](https://github.com/WordPress/wordpress-playground/pull/2925))
- [Docs] Move XDebug IDE integration closer to the top, explain the DevTools workflow is highly exploratory. ([#2975](https://github.com/WordPress/wordpress-playground/pull/2975))
- [Docs] Updating repository preview info. ([#2890](https://github.com/WordPress/wordpress-playground/pull/2890))
- [Docs] Use pull_request_target in the GitHub action PR Preview doc page. ([#2915](https://github.com/WordPress/wordpress-playground/pull/2915))
- [docs] Removing GitHub proxy references. ([#3009](https://github.com/WordPress/wordpress-playground/pull/3009))
- [docs] Updating resource page. ([#3003](https://github.com/WordPress/wordpress-playground/pull/3003))
- [i18n] ja translations developer architecture. ([#3000](https://github.com/WordPress/wordpress-playground/pull/3000))

### Experiments

#### GitHub integration

- [ playground-storage ] Add `vite-plugin-dts` to Playground Storage. ([#3035](https://github.com/WordPress/wordpress-playground/pull/3035))

#### Website

- [ Vite ] Regroup `ignore-*-imports` Vite plugin inside a vite-extension. ([#2999](https://github.com/WordPress/wordpress-playground/pull/2999))

#### File Synchronization

- [Website] fs-journal: Replace recursion with a loop to stop exceeding the call stack. ([#2912](https://github.com/WordPress/wordpress-playground/pull/2912))

### PHP WebAssembly

- Add file locking integration tests for php-wasm/node. ([#2908](https://github.com/WordPress/wordpress-playground/pull/2908))
- Follow up on PHP 8.5 - Post process with wasm-opt in dynamic extensions. ([#3017](https://github.com/WordPress/wordpress-playground/pull/3017))
- PHP 8.5 support. ([#2950](https://github.com/WordPress/wordpress-playground/pull/2950))
- Remove custom processManager support in PHPRequestHandler. ([#3005](https://github.com/WordPress/wordpress-playground/pull/3005))
- [ Vite ] Regroup `preserve-*-loaders-imports` Vite plugin inside a vite-extension. ([#3002](https://github.com/WordPress/wordpress-playground/pull/3002))
- [ php-wasm ] Add `intl` dynamic extension to @php-wasm/web. ([#2591](https://github.com/WordPress/wordpress-playground/pull/2591))
- [ php-wasm ] Remove static `intl` extension artifacts. ([#2970](https://github.com/WordPress/wordpress-playground/pull/2970))
- [PHP WASM] Transfer ArrayBuffer instead of cloning in PHPResponse serialization. ([#3036](https://github.com/WordPress/wordpress-playground/pull/3036))
- [PHP web] Remove runtimes from internal map after initialization to prevent memory leaks. ([#3023](https://github.com/WordPress/wordpress-playground/pull/3023))
- [PHP.wasm] Upgrade emscripten version from 4.0.5 to 4.0.19. ([#2910](https://github.com/WordPress/wordpress-playground/pull/2910))
- [PHP] Move setImmediate polyfill to loadWebRuntime. ([#3024](https://github.com/WordPress/wordpress-playground/pull/3024))
- [PHP] Upgrade GD to 2.3.3. ([#2944](https://github.com/WordPress/wordpress-playground/pull/2944))

### Website

- Blueprint editor. ([#2815](https://github.com/WordPress/wordpress-playground/pull/2815))
- Correct out of memory issue. ([#3021](https://github.com/WordPress/wordpress-playground/pull/3021))
- Enforce HTTPS in fetchWithCorsProxy(). ([#2901](https://github.com/WordPress/wordpress-playground/pull/2901))
- Rewrite COEP/COOP headers as Document-Isolation-Policy in supporting browsers. ([#3028](https://github.com/WordPress/wordpress-playground/pull/3028))
- Deprecate github-proxy.com with automatic migration to native resources. ([#3007](https://github.com/WordPress/wordpress-playground/pull/3007))
- Improve error reporting. ([#2874](https://github.com/WordPress/wordpress-playground/pull/2874))
- Move dynamic extension files in assets/extensions directory. ([#2984](https://github.com/WordPress/wordpress-playground/pull/2984))
- MySQL admin tool improvements. ([#2971](https://github.com/WordPress/wordpress-playground/pull/2971))
- Prevent Query API defaults from overriding login info provided by the Blueprint. ([#2871](https://github.com/WordPress/wordpress-playground/pull/2871))
- Replace WordPress nightly with trunk. ([#2916](https://github.com/WordPress/wordpress-playground/pull/2916))
- Saved Playgrounds overlay redesign. ([#2985](https://github.com/WordPress/wordpress-playground/pull/2985))
- Stop CSP frame-ancestors from breaking embedded Playgrounds. ([#2980](https://github.com/WordPress/wordpress-playground/pull/2980))
- Updating Run Blueprint button. ([#2953](https://github.com/WordPress/wordpress-playground/pull/2953))
- [Analytics] Track install and error events. ([#1984](https://github.com/WordPress/wordpress-playground/pull/1984))
- [Blueprints] Detect network firewall interference during requests. ([#3031](https://github.com/WordPress/wordpress-playground/pull/3031))

#### Blueprints

- Rewrite scoped URLs when importing a Playground export. ([#2989](https://github.com/WordPress/wordpress-playground/pull/2989))

### Internal

- Add .orig and .rej files to .gitignore for patching leftovers. ([#2981](https://github.com/WordPress/wordpress-playground/pull/2981))
- Disable nx cache. ([#2941](https://github.com/WordPress/wordpress-playground/pull/2941))
- Inject Playground commit ID to the built index.html. ([#2918](https://github.com/WordPress/wordpress-playground/pull/2918))
- [CI] Explore fixing two notoriously flaky tests. ([#2935](https://github.com/WordPress/wordpress-playground/pull/2935))
- [CI] Fix flaky API documentation end-to-end test. ([#2963](https://github.com/WordPress/wordpress-playground/pull/2963))
- [CI] Preserve artifacts from failed API documentation end-to-end tests. ([#2960](https://github.com/WordPress/wordpress-playground/pull/2960))
- [CI] Rebalance unit test groups. ([#2933](https://github.com/WordPress/wordpress-playground/pull/2933))
- [CI] Reduce CLI log output in CI jobs. ([#2934](https://github.com/WordPress/wordpress-playground/pull/2934))
- [CI] Speed up end-to-end tests. ([#2961](https://github.com/WordPress/wordpress-playground/pull/2961))
- [CI] Stabilize flaky CI tests. ([#2931](https://github.com/WordPress/wordpress-playground/pull/2931))
- [Website] Fix flaky phpMyAdmin test. ([#2977](https://github.com/WordPress/wordpress-playground/pull/2977))

### Bug Fixes

- Fix SQLite plugin logging to respect skip option. ([#2924](https://github.com/WordPress/wordpress-playground/pull/2924))
- Fix `runPHPWithOptions` demo. ([#2978](https://github.com/WordPress/wordpress-playground/pull/2978))
- [Docs] Fix API reference. ([#2905](https://github.com/WordPress/wordpress-playground/pull/2905))
- [Docs] Fix documentation site build failures. ([#2913](https://github.com/WordPress/wordpress-playground/pull/2913))

###

- Xdebug ] Relocate `xdebug` into shared library directory. ([#3045](https://github.com/WordPress/wordpress-playground/pull/3045))

### Various

- Add `SQLITE_ENABLE_COLUMN_METADATA` and update SQLite. ([#2948](https://github.com/WordPress/wordpress-playground/pull/2948))
- Add file locking tests for Playground CLI. ([#2920](https://github.com/WordPress/wordpress-playground/pull/2920))
- Add non-blocking F_SETLKW based on F_SETLK. ([#2972](https://github.com/WordPress/wordpress-playground/pull/2972))
- [Blueprints] Add dispose functions in afterEach hooks in tests. ([#2921](https://github.com/WordPress/wordpress-playground/pull/2921))
- [Docs] Updating the resource page and adding new playground videos. ([#2914](https://github.com/WordPress/wordpress-playground/pull/2914))
- [Storage] Fix fileExists() to return true for directories. ([#2968](https://github.com/WordPress/wordpress-playground/pull/2968))
- [Storage] Require explicit recursive flag for mkdir (and tweak the semantics of writeFile and listFiles). ([#2969](https://github.com/WordPress/wordpress-playground/pull/2969))
- [Website] Database panel with Adminer & phpMyAdmin. ([#2926](https://github.com/WordPress/wordpress-playground/pull/2926))
- [i18n] Add contributor day leadership guide in Portuguese. ([#2995](https://github.com/WordPress/wordpress-playground/pull/2995))
- [i18n] complete pt_br translation of blueprints documentation. ([#3015](https://github.com/WordPress/wordpress-playground/pull/3015))
- [i18n] ja translations developer architecture WebAssembly PHP and Compiling PHP. ([#3033](https://github.com/WordPress/wordpress-playground/pull/3033))
- i18n: Full Translation of "For Plugin Developers" to Spanish. ([#2900](https://github.com/WordPress/wordpress-playground/pull/2900))
- i18n: Minor fixes on resources.md Spanish translation. ([#2898](https://github.com/WordPress/wordpress-playground/pull/2898))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @andr3ribeiro @bgrgicak @brandonpayton @epeicher @fellyph @JanJakes @jeffpaul @mho22 @shimotmk @SirLouen @Utsav-Ladani @wojtekn

## [v3.0.22] (2025-11-17)

### Enhancements

#### Boot Flow

- [Boot] Verify permalink structure is actually set. ([#2902](https://github.com/WordPress/wordpress-playground/pull/2902))

### Blueprints

- V1] Rewrite github.com/owner/repo/raw URLs. ([#2892](https://github.com/WordPress/wordpress-playground/pull/2892))

### Documentation

- Document the new GitHub Preview button action. ([#2893](https://github.com/WordPress/wordpress-playground/pull/2893))
- [Docs] Adding link at the documentation sidebar for PR preview link page. ([#2895](https://github.com/WordPress/wordpress-playground/pull/2895))
- [Docs] Documentation Expansion for php-wasm/node. ([#2780](https://github.com/WordPress/wordpress-playground/pull/2780))
- [Docs] Updating sidebar to add Xdebug pages. ([#2881](https://github.com/WordPress/wordpress-playground/pull/2881))

### PHP WebAssembly

- Try avoiding URL.canParse for older version of Safari. ([#2887](https://github.com/WordPress/wordpress-playground/pull/2887))

### Website

- Remove "preview WordPress core branch" feature. ([#2894](https://github.com/WordPress/wordpress-playground/pull/2894))
- Support previewing WordPress and Gutenberg branches, not just PRs. ([#2868](https://github.com/WordPress/wordpress-playground/pull/2868))

### Bug Fixes

- [CLI] Fix null and "latest" WP version resolution and improve unzip error message. ([#2889](https://github.com/WordPress/wordpress-playground/pull/2889))
- [CLI] Fix run-cli leak which was revealed by repeated runCLI() calls during test. ([#2888](https://github.com/WordPress/wordpress-playground/pull/2888))

###

- CLI] Allow API consumers to rely upon option validation and default values. ([#2883](https://github.com/WordPress/wordpress-playground/pull/2883))

### Various

- Minor stylistic and punctuation improvements. ([#2884](https://github.com/WordPress/wordpress-playground/pull/2884))
- Revise error messages and coding guidelines. ([#2879](https://github.com/WordPress/wordpress-playground/pull/2879))
- Update footer labels in localization file. ([#2878](https://github.com/WordPress/wordpress-playground/pull/2878))
- [i18n] Add Japanese translations to Blueprints JSON and the API Client and Mount data. ([#2882](https://github.com/WordPress/wordpress-playground/pull/2882))
- [i18n] Adding Italian translations. ([#2865](https://github.com/WordPress/wordpress-playground/pull/2865))
- [i18n] Create contributor-day-table-lead.md for Gujarati. ([#2866](https://github.com/WordPress/wordpress-playground/pull/2866))
- i18n: Full Translation of "Build" to Spanish. ([#2906](https://github.com/WordPress/wordpress-playground/pull/2906))
- i18n: Minor fixes on web-instance.md Spanish translation. ([#2899](https://github.com/WordPress/wordpress-playground/pull/2899))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph @mehrazmorshed @praful2111 @shimotmk @SirLouen @Successfulsebunya

## [v3.0.21] (2025-11-10)

### Bug Fixes

- Docs: Fix grammar, typos, and formatting issues across documentation. ([#2877](https://github.com/WordPress/wordpress-playground/pull/2877))
- Docs: Fix typo in resources.md. ([#2876](https://github.com/WordPress/wordpress-playground/pull/2876))
- docs: Fix MDN link for Access-Control-Allow-Origin header. ([#2875](https://github.com/WordPress/wordpress-playground/pull/2875))

### Various

- [Docs] Adding ask AI Button. ([#2858](https://github.com/WordPress/wordpress-playground/pull/2858))
- [i18n] Add Japanese translations to Blueprints JSON and the API Client. ([#2873](https://github.com/WordPress/wordpress-playground/pull/2873))

### Contributors

The following contributors merged PRs in this release:

@fellyph @hmbashar @huzaifaalmesbah @shimotmk

## [v3.0.20] (2025-11-06)

### Enhancements

- [CLI] Add --wordpress-install-mode flag. ([#2803](https://github.com/WordPress/wordpress-playground/pull/2803))

### Tools

#### PHP WebAssembly

- [PHP.wasm] Major overhaul of URL rewriting and setting $\_SERVER variables. ([#2864](https://github.com/WordPress/wordpress-playground/pull/2864))

### PHP WebAssembly

- [PHP.wasm] ImageMagick extension. ([#2834](https://github.com/WordPress/wordpress-playground/pull/2834))

### Bug Fixes

- [CLI] Make messaging clearer for errors and Xdebug IDE integration. ([#2869](https://github.com/WordPress/wordpress-playground/pull/2869))

### Various

- [Docs] Add xdebug testing page. ([#2840](https://github.com/WordPress/wordpress-playground/pull/2840))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph

## [v3.0.19] (2025-11-04)

### Enhancements

- [CLI] Support .0 versions, e.g. 6.4.0. ([#2848](https://github.com/WordPress/wordpress-playground/pull/2848))

### Documentation

- [Docs] Remove kapa AI button. ([#2849](https://github.com/WordPress/wordpress-playground/pull/2849))

### PHP WebAssembly

- Fix unmount of nested mounts in PHP runtime hotswap. ([#2859](https://github.com/WordPress/wordpress-playground/pull/2859))

### Website

- Controlled iframe for the latest Guteneberg version. ([#2857](https://github.com/WordPress/wordpress-playground/pull/2857))
- [TCP Proxy] Produce the correct request path in parseHttpRequest(). ([#2852](https://github.com/WordPress/wordpress-playground/pull/2852))

### Bug Fixes

- [CLI] Avoid breaks during Playground boot when `--xdebug` enabled. ([#2835](https://github.com/WordPress/wordpress-playground/pull/2835))
- [CLI] Fix incorrect Xdebug mappings for absolute host paths. ([#2860](https://github.com/WordPress/wordpress-playground/pull/2860))

### Various

- Translate to bangla in contributing index file. ([#2851](https://github.com/WordPress/wordpress-playground/pull/2851))
- [i18n] Add Japanese translations to Playground API Client. ([#2854](https://github.com/WordPress/wordpress-playground/pull/2854))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph @noruzzamans @shimotmk

## [v3.0.18] (2025-10-31)

### PHP WebAssembly

- Remove old, unused .wasm files from @php-wasm/web. ([#2847](https://github.com/WordPress/wordpress-playground/pull/2847))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.0.17] (2025-10-31)

### PHP WebAssembly

- Remove old, unused php-wasm .wasm files. ([#2846](https://github.com/WordPress/wordpress-playground/pull/2846))

### Website

- Remove client package from the list of offline mode assets. ([#2841](https://github.com/WordPress/wordpress-playground/pull/2841))

### Bug Fixes

- [CLI] Fix temp dir cleanup when Playground CLI server is killed. ([#2836](https://github.com/WordPress/wordpress-playground/pull/2836))

### Various

- Translate contributor-badge page to bangla. ([#2843](https://github.com/WordPress/wordpress-playground/pull/2843))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton @noruzzamans

## [v3.0.16] (2025-10-31)

### Enhancements

- [ xdebug ] Add `--experimental-unsafe-ide-integration` option in Playground CLI. ([#2777](https://github.com/WordPress/wordpress-playground/pull/2777))

### Tools

#### PHP WebAssembly

- Add support for AVIF in GD. ([#2814](https://github.com/WordPress/wordpress-playground/pull/2814))

### Documentation

- [Docs] Adding data persistence information. ([#2798](https://github.com/WordPress/wordpress-playground/pull/2798))
- [i18n] Adding cli flags to Portuguese and Spanish. ([#2829](https://github.com/WordPress/wordpress-playground/pull/2829))

### PHP WebAssembly

- [PHP] SOAP extension. ([#2832](https://github.com/WordPress/wordpress-playground/pull/2832))

### Website

- Make saved sites sidebar more narrow. ([#2826](https://github.com/WordPress/wordpress-playground/pull/2826))
- Add refresh button to the left of address bar. ([#2828](https://github.com/WordPress/wordpress-playground/pull/2828))
- Wider site info on smaller breakpoints. ([#2830](https://github.com/WordPress/wordpress-playground/pull/2830))

### Various

- Translate documentation content to Bangla language. ([#2839](https://github.com/WordPress/wordpress-playground/pull/2839))
- [Docs] Updating CLI flags list. ([#2812](https://github.com/WordPress/wordpress-playground/pull/2812))
- [i18n] Adding Luganda structure. ([#2774](https://github.com/WordPress/wordpress-playground/pull/2774))
- [i18n] Create contributor-day.md for Gujarati. ([#2791](https://github.com/WordPress/wordpress-playground/pull/2791))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @Dhruval-678 @fellyph @mho22 @noruzzamans

## [v3.0.15] (2025-10-27)

### Tools

#### Import/Export

- [Blueprints] Use \_SERVER['HTTPS'] in the import step. ([#2802](https://github.com/WordPress/wordpress-playground/pull/2802))

### Website

- Add Playground logo and 'import' menu to the sidebar. ([#2806](https://github.com/WordPress/wordpress-playground/pull/2806))
- Ask for a Playground name before saving. ([#2768](https://github.com/WordPress/wordpress-playground/pull/2768))
- File browser and code editor. ([#2813](https://github.com/WordPress/wordpress-playground/pull/2813))
- Move the sidebar icon to the right. ([#2811](https://github.com/WordPress/wordpress-playground/pull/2811))
- Refresh button icons next to the browser bar. ([#2807](https://github.com/WordPress/wordpress-playground/pull/2807))
- Resizable sidebar. ([#2809](https://github.com/WordPress/wordpress-playground/pull/2809))
- Restore the visible button selection in the sidebar. ([#2804](https://github.com/WordPress/wordpress-playground/pull/2804))
- Retain address bar when opening the sidebar. ([#2808](https://github.com/WordPress/wordpress-playground/pull/2808))

### Various

- [i18n] Add Japanese translations to `remote.html` vs `index.html`. ([#2817](https://github.com/WordPress/wordpress-playground/pull/2817))

### Contributors

The following contributors merged PRs in this release:

@adamziel @shimotmk

## [v3.0.14] (2025-10-21)

### Various

- [i18n] Add Japanese translations to JavaScript API. ([#2800](https://github.com/WordPress/wordpress-playground/pull/2800))

### Contributors

The following contributors merged PRs in this release:

@shimotmk

## [v3.0.13] (2025-10-20)

### Enhancements

- Playground CLI: Print temp dir and mounts when `--verbosity=debug`. ([#2799](https://github.com/WordPress/wordpress-playground/pull/2799))

### Blueprints

- Support creating a local .git directory via git:Directory resource. ([#2787](https://github.com/WordPress/wordpress-playground/pull/2787))
- ensure git:Directory resource returns non-empty-name. ([#2779](https://github.com/WordPress/wordpress-playground/pull/2779))

### Documentation

- [Docs] Adding table lead guide documentation. ([#2708](https://github.com/WordPress/wordpress-playground/pull/2708))
- [docs] Removing deprecated run method reference. ([#2778](https://github.com/WordPress/wordpress-playground/pull/2778))
- [i18n] Updating translation guide for Portuguese and Spanish. ([#2773](https://github.com/WordPress/wordpress-playground/pull/2773))

### Internal

- Document the rationale for setting php.ini values in wordpress/src/boot.ts. ([#2784](https://github.com/WordPress/wordpress-playground/pull/2784))

### Various

- Add some improvements in the Spanish translations. ([#2788](https://github.com/WordPress/wordpress-playground/pull/2788))
- [i18n] Add Japanese translations to Query API. ([#2781](https://github.com/WordPress/wordpress-playground/pull/2781))
- [i18n] Adding French translation to guides/index.md. ([#2790](https://github.com/WordPress/wordpress-playground/pull/2790))
- [i18n] Adding quick start guide and web instance pages in Spanish. ([#2785](https://github.com/WordPress/wordpress-playground/pull/2785))
- [i18n] Fixing typos in French translation of documentation.md. ([#2792](https://github.com/WordPress/wordpress-playground/pull/2792))
- [i18n] Updating Contributor badge and Contributor day pages. ([#2782](https://github.com/WordPress/wordpress-playground/pull/2782))

### Contributors

The following contributors merged PRs in this release:

@adamziel @amieiro @beryl-dlg @brandonpayton @fellyph @shimotmk

## [v3.0.12] (2025-10-13)

### Internal

- [CI] Remove a few predefined runner files before releasing npm packages. ([#2775](https://github.com/WordPress/wordpress-playground/pull/2775))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.11] (2025-10-13)

## [v3.0.10] (2025-10-13)

### Enhancements

- Update form-data npm dependency via package.json overrides. ([#2761](https://github.com/WordPress/wordpress-playground/pull/2761))
- Update sha to 2.4.12. ([#2729](https://github.com/WordPress/wordpress-playground/pull/2729))
- Update tmp package to the latest version. ([#2730](https://github.com/WordPress/wordpress-playground/pull/2730))
- [XDebug Bridge] Read files from VFS when a PHP instance is provided. ([#2722](https://github.com/WordPress/wordpress-playground/pull/2722))

### Blueprints

- Accept branch names and tags in git:Directory resource. ([#2760](https://github.com/WordPress/wordpress-playground/pull/2760))

### Tools

- [CLI] Respond with HTTP 500 response when the request handler throws an error. ([#2715](https://github.com/WordPress/wordpress-playground/pull/2715))

### Documentation

- Add docblock for createInvertedReadableStream. ([#2726](https://github.com/WordPress/wordpress-playground/pull/2726))
- Adding Kapa AI script tag. ([#2727](https://github.com/WordPress/wordpress-playground/pull/2727))
- [Docs] Updating resources page. ([#2771](https://github.com/WordPress/wordpress-playground/pull/2771))
- [i18n] Adding Bengali Structure. ([#2754](https://github.com/WordPress/wordpress-playground/pull/2754))

### PHP WebAssembly

- [ xdebug ] Configure `xdebug` for phpstorm compatibility. ([#2747](https://github.com/WordPress/wordpress-playground/pull/2747))

### Website

- Adding new icons to Playground web instance. ([#2696](https://github.com/WordPress/wordpress-playground/pull/2696))
- Allow remote.html from same origin as Playground client script. ([#2765](https://github.com/WordPress/wordpress-playground/pull/2765))
- Make deployment script more usable for self-hosting. ([#2764](https://github.com/WordPress/wordpress-playground/pull/2764))

### Internal

- Add Dependabot configuration for npm updates. ([#2733](https://github.com/WordPress/wordpress-playground/pull/2733))
- [Meta] Fix package-lock.json after dependabot. ([#2745](https://github.com/WordPress/wordpress-playground/pull/2745))

### Bug Fixes

- Fixing old documentation regarding PHP code examples. ([#2721](https://github.com/WordPress/wordpress-playground/pull/2721))
- [i18n] Fix issue related to link in french translation. ([#2748](https://github.com/WordPress/wordpress-playground/pull/2748))

### Various

- Deploy web app less often to reduce cache invalidation. ([#2762](https://github.com/WordPress/wordpress-playground/pull/2762))
- [Meta] Fix package-lock.json after dependabot. ([#2746](https://github.com/WordPress/wordpress-playground/pull/2746))
- [i18n] Add Japanese translations to APIs overview. ([#2770](https://github.com/WordPress/wordpress-playground/pull/2770))
- [i18n] Add translation to page title in resources.md. ([#2728](https://github.com/WordPress/wordpress-playground/pull/2728))
- [i18n] Adding French translation to intro.md. ([#2724](https://github.com/WordPress/wordpress-playground/pull/2724))
- [i18n] Fixing typos in French translation quick-start-guide.md. ([#2725](https://github.com/WordPress/wordpress-playground/pull/2725))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @brandonpayton @fellyph @mho22 @shimotmk @wojtekn @zaerl

## [v3.0.9] (2025-10-06)

### Tools

- Fix local package repository command running issue. ([#2720](https://github.com/WordPress/wordpress-playground/pull/2720))

### Various

- [i18n] Added Gujarati Translation for Local Development 02-vscode-extension.md File. ([#2718](https://github.com/WordPress/wordpress-playground/pull/2718))
- [i18n] Added Gujarati Translation for Local Development 03-php-wasm-node File. ([#2719](https://github.com/WordPress/wordpress-playground/pull/2719))
- docs: Add browser support information to limitations documentation. ([#2711](https://github.com/WordPress/wordpress-playground/pull/2711))

### Contributors

The following contributors merged PRs in this release:

@getdave @mho22 @shail-mehta

## [v3.0.8] (2025-10-02)

### Documentation

- [i18n] Added Gujarati Translation for Documentation Contributions. ([#2610](https://github.com/WordPress/wordpress-playground/pull/2610))

### Website

- [PHP Playground] Attach client to https://playground.wordpress.net/remote.html. ([#2717](https://github.com/WordPress/wordpress-playground/pull/2717))

### Internal

- Add name to Playground Website and Website extras cli packages. ([#2716](https://github.com/WordPress/wordpress-playground/pull/2716))

### Various

- [i18n] Fixing typos in French translation of quick-start-guide.md. ([#2712](https://github.com/WordPress/wordpress-playground/pull/2712))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @dilipom13

## [v3.0.7] (2025-10-01)

### Tools

#### PHP WebAssembly

- [PHP] Add "ls" and "pwd" CLI commands. ([#2701](https://github.com/WordPress/wordpress-playground/pull/2701))

### Documentation

- Revert Quick guide to the English version. ([#2709](https://github.com/WordPress/wordpress-playground/pull/2709))
- [i18n] Add French translation for quick-start-guide.md. ([#2710](https://github.com/WordPress/wordpress-playground/pull/2710))

### PHP WebAssembly

- Preserve chroot across all worker-managed PHP instances. ([#2704](https://github.com/WordPress/wordpress-playground/pull/2704))
- [PHP] Allow removing CWD during runtime rotation. ([#2714](https://github.com/WordPress/wordpress-playground/pull/2714))
- [PHP] Do not reap() PHP in the worker until the streaming response ends. ([#2703](https://github.com/WordPress/wordpress-playground/pull/2703))
- [PHP] Move registerWorkerListeners() from a specific worker to the parent PHPWorker. ([#2705](https://github.com/WordPress/wordpress-playground/pull/2705))
- [PHP] Support subprocesses in cli() calls. ([#2702](https://github.com/WordPress/wordpress-playground/pull/2702))

### Website

- IDE-like PHP playground. ([#2699](https://github.com/WordPress/wordpress-playground/pull/2699))

### Internal

- [PHP utils] Export splitShellCommand. ([#2706](https://github.com/WordPress/wordpress-playground/pull/2706))

### Bug Fixes

- CORS proxy: Fix custom origin validation during deployment. ([#2698](https://github.com/WordPress/wordpress-playground/pull/2698))

### Various

- [i18] Add French translation for launch.md. ([#2697](https://github.com/WordPress/wordpress-playground/pull/2697))
- [i18n] Add French translation for quick-start-guide.md. ([#2692](https://github.com/WordPress/wordpress-playground/pull/2692))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @brandonpayton @fellyph

## [v3.0.6] (2025-09-29)

### Documentation

- [i18n] Add French translation for resources.md. ([#2680](https://github.com/WordPress/wordpress-playground/pull/2680))

### Website

- [Client] Enable calling playground.runStream() and .cli() from the client. ([#2688](https://github.com/WordPress/wordpress-playground/pull/2688))

### Various

- Update Playground JS API tutorial Link. ([#2685](https://github.com/WordPress/wordpress-playground/pull/2685))
- [i18n] Add Japanese translations to Playground CLI. ([#2683](https://github.com/WordPress/wordpress-playground/pull/2683))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @jdahir0789 @shimotmk

## [v3.0.5] (2025-09-25)

### Bug Fixes

- Playground CLI: Log unhandled rejections and stop them from crashing workers. ([#2682](https://github.com/WordPress/wordpress-playground/pull/2682))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v3.0.4] (2025-09-25)

### Experiments

#### GitHub integration

- [CLI] Polyfill the Buffer class without making it an empty object in CLI. ([#2681](https://github.com/WordPress/wordpress-playground/pull/2681))

### PHP WebAssembly

#### Website

- [Website] Disable curl_share_init by default (to make Composer work). ([#2679](https://github.com/WordPress/wordpress-playground/pull/2679))

### Website

- Resolve the Blueprint declaration for the 'View Blueprint' button. ([#2675](https://github.com/WordPress/wordpress-playground/pull/2675))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.3] (2025-09-23)

### Blueprints

- Replace randomString() with randomFilename() in installAsset(). ([#2677](https://github.com/WordPress/wordpress-playground/pull/2677))

### Documentation

- [Docs] Adding steps to translate documentation with GitHub UI. ([#2666](https://github.com/WordPress/wordpress-playground/pull/2666))
- [i18n] Add French translation for documentation.md. ([#2670](https://github.com/WordPress/wordpress-playground/pull/2670))
- [i18n] Adding Architecture page to Brazilian Portuguese. ([#2667](https://github.com/WordPress/wordpress-playground/pull/2667))

### PHP WebAssembly

- [PHP Worker] listen to all PHP instances events via worker.addEventListener(). ([#2673](https://github.com/WordPress/wordpress-playground/pull/2673))

### Website

#### Blueprints

- Flatten the stored runtime configuration format. ([#2671](https://github.com/WordPress/wordpress-playground/pull/2671))
- Report Blueprint v2 progress. ([#2674](https://github.com/WordPress/wordpress-playground/pull/2674))
- [Blueprints] Separate computing the runtime configuration from compiling a Blueprint. ([#2672](https://github.com/WordPress/wordpress-playground/pull/2672))

### Various

- [i18n] Add Japanese translations to VS Code extension. ([#2668](https://github.com/WordPress/wordpress-playground/pull/2668))
- [i18n] Add Japanese translations to php-wasm/node. ([#2669](https://github.com/WordPress/wordpress-playground/pull/2669))

### Contributors

The following contributors merged PRs in this release:

@adamziel @beryl-dlg @fellyph @shimotmk

## [v3.0.2] (2025-09-22)

### Blueprints

- [Website] Split Playground remote initialization logic into Blueprint-version specific workers. ([#2652](https://github.com/WordPress/wordpress-playground/pull/2652))

### Documentation

- [i18n] Added Gujarati Translation for Local Development 01-wp-now.md file. ([#2664](https://github.com/WordPress/wordpress-playground/pull/2664))

### Website

#### Blueprints

- Add Blueprint v2 handlers (noop). ([#2657](https://github.com/WordPress/wordpress-playground/pull/2657))
- Declare the correct Blueprints v2 types. ([#2655](https://github.com/WordPress/wordpress-playground/pull/2655))
- Isolate resolveBlueprintFromURL() calls. ([#2654](https://github.com/WordPress/wordpress-playground/pull/2654))
- [Client] Expose Blueprints v2 runner via a feature flag. ([#2658](https://github.com/WordPress/wordpress-playground/pull/2658))

### Various

- [i18n] Added Missing Description in Intro and Quick Start Guide Pages for Gujarati Language. ([#2660](https://github.com/WordPress/wordpress-playground/pull/2660))

### Contributors

The following contributors merged PRs in this release:

@adamziel @shail-mehta

## [v3.0.1] (2025-09-19)

### Blueprints

- [Client] Explicit Blueprints v1 handler. ([#2651](https://github.com/WordPress/wordpress-playground/pull/2651))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v3.0.0] (2025-09-19)

### **Breaking Changes**

#### Blueprints

- [Blueprints] Rename Blueprints v1 types, add Blueprint v2 types. ([#2648](https://github.com/WordPress/wordpress-playground/pull/2648))

### Blueprints

- Move Blueprints v1-specific files to v1 subdirectory. ([#2644](https://github.com/WordPress/wordpress-playground/pull/2644))
- Rename BlueprintDeclaration to BlueprintV1Declaration. ([#2645](https://github.com/WordPress/wordpress-playground/pull/2645))
- V1] Use the wordpress-importer plugin for the importWxr step. ([#2640](https://github.com/WordPress/wordpress-playground/pull/2640))

### Documentation

- [i18n] Added Gujarati Translation for 01 What are Blueprints and What you can do with them File. ([#2617](https://github.com/WordPress/wordpress-playground/pull/2617))
- [i18n] Added Gujarati Translation for Local Development Intro.md file. ([#2623](https://github.com/WordPress/wordpress-playground/pull/2623))
- [i18n] Tagalog translations for using blueprints page. ([#2628](https://github.com/WordPress/wordpress-playground/pull/2628))
- [i18n] Tagalog translations of API Consistency. ([#2629](https://github.com/WordPress/wordpress-playground/pull/2629))
- [i18n] Tagalog version of Blueprints/Steps/Shorthands. ([#2630](https://github.com/WordPress/wordpress-playground/pull/2630))

### Experiments

#### PHP WebAssembly

- Playground CLI: Mount /wordpress, /internal, and /tmp dirs within real temporary dir. ([#2446](https://github.com/WordPress/wordpress-playground/pull/2446))

### PHP WebAssembly

- Function mismatch fix in GD jpeg extension for PHP below 8.0. ([#2634](https://github.com/WordPress/wordpress-playground/pull/2634))
- [PHP] Add unit tests for nested mounts. ([#2639](https://github.com/WordPress/wordpress-playground/pull/2639))

### Website

- [WordPress] Separate bootWordPress() from bootRequestHandler(). ([#2650](https://github.com/WordPress/wordpress-playground/pull/2650))

#### Blueprints

- [Blueprints] Log step names without parsing. ([#2649](https://github.com/WordPress/wordpress-playground/pull/2649))

### Bug Fixes

- [Xdebug Bridge] Fix issue if non existent file is read. ([#2625](https://github.com/WordPress/wordpress-playground/pull/2625))

### Reliability

- Fix Playground CLI boot from native dirs on Windows. ([#2642](https://github.com/WordPress/wordpress-playground/pull/2642))

### Various

- Keep wordpress-importer.zip for older versions of Playground. ([#2647](https://github.com/WordPress/wordpress-playground/pull/2647))
- Update build.md. ([#2638](https://github.com/WordPress/wordpress-playground/pull/2638))
- [Documentation] Adding troubleshooting sections for WP-CLI database connections. ([#2333](https://github.com/WordPress/wordpress-playground/pull/2333))
- [i18n] Add Japanese translations to wp-now NPM package. ([#2615](https://github.com/WordPress/wordpress-playground/pull/2615))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akkspros @brandonpayton @fellyph @mho22 @rollybueno @shail-mehta @shimotmk

## [v2.0.22] (2025-09-16)

### Enhancements

- Statically analyzable build. ([#2632](https://github.com/WordPress/wordpress-playground/pull/2632))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v2.0.21] (2025-09-15)

### Enhancements

- [CLI] Build worker thread with stable filenames. ([#2631](https://github.com/WordPress/wordpress-playground/pull/2631))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v2.0.20] (2025-09-15)

### Tools

#### Blueprints

- Fix to ensure that Site Editor templates are associated with the correct taxonomy upon import. ([#2584](https://github.com/WordPress/wordpress-playground/pull/2584))

### PHP WebAssembly

- Translate 'localhost' to 127.0.0.1 in MySQL connections. ([#2627](https://github.com/WordPress/wordpress-playground/pull/2627))
- [PHP] Rebuild with sync fd_close on the web. ([#2620](https://github.com/WordPress/wordpress-playground/pull/2620))

### Website

- [Web Client] Remove onBeforeBlueprint. ([#2622](https://github.com/WordPress/wordpress-playground/pull/2622))

### Internal

- [CI] Do not block CI tests on linter. ([#2619](https://github.com/WordPress/wordpress-playground/pull/2619))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk

## [v2.0.19] (2025-09-11)

### PHP WebAssembly

- [Intl] Correct intl errors during compilation and build. ([#2613](https://github.com/WordPress/wordpress-playground/pull/2613))

### Bug Fixes

- Playground CLI: Skip WP install when using existing WP files. ([#2616](https://github.com/WordPress/wordpress-playground/pull/2616))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @mho22

## [v2.0.18] (2025-09-08)

### Documentation

- Added Gujarati Translation for Code.md File. ([#2606](https://github.com/WordPress/wordpress-playground/pull/2606))
- Tagalog translations of Blueprints -&gt; Blueprint Data Format. ([#2609](https://github.com/WordPress/wordpress-playground/pull/2609))
- [Translations] Adding local environment section to pt-BR. ([#2572](https://github.com/WordPress/wordpress-playground/pull/2572))

### Bug Fixes

- Fixing header from Gujarati translation. ([#2614](https://github.com/WordPress/wordpress-playground/pull/2614))
- [Xdebug Bridge] Fix create hash error in xdebug bridge. ([#2612](https://github.com/WordPress/wordpress-playground/pull/2612))

### Contributors

The following contributors merged PRs in this release:

@fellyph @mho22 @rollybueno @shail-mehta

## [v2.0.17] (2025-09-08)

### Documentation

- Add Japanese translations to Local Development. ([#2604](https://github.com/WordPress/wordpress-playground/pull/2604))

### Various

- Added Gujarati Translation for Blueprints Tutorials Index.md file. ([#2607](https://github.com/WordPress/wordpress-playground/pull/2607))
- Added Gujarati Translation for How to Run Blueprints. ([#2611](https://github.com/WordPress/wordpress-playground/pull/2611))

### Contributors

The following contributors merged PRs in this release:

@shail-mehta @shimotmk

## [v2.0.16] (2025-09-04)

### Enhancements

- Add structured issue templates for bugs, enhancements, and documentation. ([#2571](https://github.com/WordPress/wordpress-playground/pull/2571))
- Allow installing multiple themes via URL, as required by parent/child themes. ([#2581](https://github.com/WordPress/wordpress-playground/pull/2581))

### Blueprints

- Move blueprints.phar to the Blueprints package. ([#2471](https://github.com/WordPress/wordpress-playground/pull/2471))
- Move runBlueprintV2 to the blueprints package. ([#2594](https://github.com/WordPress/wordpress-playground/pull/2594))

### Tools

- [XDebug Bridge] Highlight syntax of php scripts from mime type in Devtools. ([#2566](https://github.com/WordPress/wordpress-playground/pull/2566))
- [XDebug Bridge] Load files in Devtools before running PHP with Xdebug enabled. ([#2527](https://github.com/WordPress/wordpress-playground/pull/2527))

### Documentation

- Added Gujarati Translation for Index.md File. ([#2576](https://github.com/WordPress/wordpress-playground/pull/2576))
- Added Gujarati Translation for JSON API and Function API File. ([#2577](https://github.com/WordPress/wordpress-playground/pull/2577))
- Adding french translation guide. ([#2541](https://github.com/WordPress/wordpress-playground/pull/2541))
- Adding more internal links between pages. ([#2499](https://github.com/WordPress/wordpress-playground/pull/2499))
- Adding reference to multiple theme URL parameter. ([#2593](https://github.com/WordPress/wordpress-playground/pull/2593))
- Adding runCLI section to the Playground CLI page. ([#2583](https://github.com/WordPress/wordpress-playground/pull/2583))
- Updating runCLI demo at wp-playground/cli README file. ([#2553](https://github.com/WordPress/wordpress-playground/pull/2553))
- Updating wp versions blueprints. ([#2573](https://github.com/WordPress/wordpress-playground/pull/2573))
- [Docs] Adding how to contribute to the WordPress Playground. ([#2597](https://github.com/WordPress/wordpress-playground/pull/2597))

### PHP WebAssembly

- Increase file locking safety. ([#2506](https://github.com/WordPress/wordpress-playground/pull/2506))
- [ php-wasm ] Add `intl` dynamic extension to @php-wasm/node ASYNCIFY #2501. ([#2557](https://github.com/WordPress/wordpress-playground/pull/2557))
- [PHP] Expose php.cli() on the web. ([#2590](https://github.com/WordPress/wordpress-playground/pull/2590))
- [PHP] Include CLI SAPI in the web PHP.wasm build. ([#2589](https://github.com/WordPress/wordpress-playground/pull/2589))
- [PHP] Inline rotatePHPRuntime() into the PHP class. ([#2559](https://github.com/WordPress/wordpress-playground/pull/2559))
- [PHP] Rotate the spawn handler in hotSwapPHPRuntime(). ([#2588](https://github.com/WordPress/wordpress-playground/pull/2588))

### Website

- A specific error when a GitHub artifact is not found. ([#2596](https://github.com/WordPress/wordpress-playground/pull/2596))
- Apply base URLs to relative redirection URLs. ([#2595](https://github.com/WordPress/wordpress-playground/pull/2595))

### Various

- Add Japanese translations to Quick Start Guide for Developers. ([#2587](https://github.com/WordPress/wordpress-playground/pull/2587))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @dd32 @fellyph @mho22 @shail-mehta @shimotmk

## [v2.0.15] (2025-09-01)

### Documentation

- Added Gujarati Translation for intro-devs.md file. ([#2574](https://github.com/WordPress/wordpress-playground/pull/2574))

### Experiments

#### File Synchronization

- [Website] Renaming stored Playgrounds. ([#2486](https://github.com/WordPress/wordpress-playground/pull/2486))

### Bug Fixes

- Fix error from adding blank target to external links. ([#2575](https://github.com/WordPress/wordpress-playground/pull/2575))

### Contributors

The following contributors merged PRs in this release:

@adamziel @draganescu @shail-mehta

## [v2.0.14] (2025-08-29)

### PHP WebAssembly

- Add test to verify mount() correctly handles files (closes #503). ([#2564](https://github.com/WordPress/wordpress-playground/pull/2564))
- Use unique tmp.zip filename in unzipFile() to avoid conflicts in async calls. ([#2567](https://github.com/WordPress/wordpress-playground/pull/2567))
- [ php-wasm ] Add `intl` dynamic extension to @php-wasm/node JSPI. ([#2501](https://github.com/WordPress/wordpress-playground/pull/2501))
- [WordPress][CLI] Allow requesting internal URLs via http_request_host_is_external. ([#2569](https://github.com/WordPress/wordpress-playground/pull/2569))

### Various

- Tagalog translations of Blueprints -&gt; Tutorial -> Build Your 1st Blueprint. ([#2546](https://github.com/WordPress/wordpress-playground/pull/2546))

### Contributors

The following contributors merged PRs in this release:

@adamziel @jnealey88 @mho22 @rollybueno

## [v2.0.13] (2025-08-26)

### Enhancements

- [CLI] --site-url option for Playground CLI. ([#2558](https://github.com/WordPress/wordpress-playground/pull/2558))

### Tools

- [XDebug Bridge] Fetch all array keys when inspecting an array. ([#2409](https://github.com/WordPress/wordpress-playground/pull/2409))

### PHP WebAssembly

- [PHP web] Export setErrNo() to make `less` work as pager. ([#2554](https://github.com/WordPress/wordpress-playground/pull/2554))

### Website

- [Web] tolerate empty e.target in addTargetBlankToExternalLinks. ([#2555](https://github.com/WordPress/wordpress-playground/pull/2555))

### Bug Fixes

- Playground CLI: Wire up execution modes for Blueprints v2. ([#2519](https://github.com/WordPress/wordpress-playground/pull/2519))

### Reliability

- [php-wasm-logger] Filter logs by severity in Logger and assign severity based on verbosity argument in CLIs. ([#2436](https://github.com/WordPress/wordpress-playground/pull/2436))

### Various

- Added Gujarati Translation for Index.md file. ([#2550](https://github.com/WordPress/wordpress-playground/pull/2550))
- Use SQLite AST driver also with Blueprints v2. ([#2538](https://github.com/WordPress/wordpress-playground/pull/2538))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @JanJakes @mho22 @shail-mehta

## [v2.0.12] (2025-08-25)

### Enhancements

- Playground CLI: Support --auto-mount=path option. ([#2525](https://github.com/WordPress/wordpress-playground/pull/2525))

### Documentation

- Added Gujarati Translation for Contributor Badge File. ([#2549](https://github.com/WordPress/wordpress-playground/pull/2549))
- Added Gujarati Translation for coding-standards.md file. ([#2507](https://github.com/WordPress/wordpress-playground/pull/2507))
- Japanese translations: Blueprints Unifying assets folder. ([#2536](https://github.com/WordPress/wordpress-playground/pull/2536))
- Updating Translation Documentation Page. ([#2534](https://github.com/WordPress/wordpress-playground/pull/2534))

### Various

- Add Japanese translations to WordPress Playground Developers documentation. ([#2551](https://github.com/WordPress/wordpress-playground/pull/2551))
- Add Japanese translations to WordPress Playground badge. ([#2545](https://github.com/WordPress/wordpress-playground/pull/2545))
- Added Gujarati translation for about, build, test, launch pages. ([#2533](https://github.com/WordPress/wordpress-playground/pull/2533))
- Added Original Comment and Description in Launch.md file. ([#2542](https://github.com/WordPress/wordpress-playground/pull/2542))
- Tagalog translations of Blueprints -&gt; Getting Started. ([#2547](https://github.com/WordPress/wordpress-playground/pull/2547))

### Contributors

The following contributors merged PRs in this release:

@aslamdoctor @brandonpayton @fellyph @rollybueno @sandipr942 @shail-mehta @shimotmk

## [v2.0.11] (2025-08-21)

### Tools

#### Blueprints

- [Blueprints] Use the local worker in Builder in development mode. ([#2495](https://github.com/WordPress/wordpress-playground/pull/2495))

### Documentation

- Adding blueprints documentation description. ([#2524](https://github.com/WordPress/wordpress-playground/pull/2524))

### PHP WebAssembly

- Fix corrupt zip download from Site Editor export. ([#2531](https://github.com/WordPress/wordpress-playground/pull/2531))

### Bug Fixes

- Fix wrong license page within the languages es, pt-BR and ja. ([#2483](https://github.com/WordPress/wordpress-playground/pull/2483))

### Various

- Add Japanese translations to Build your first Blueprint. ([#2529](https://github.com/WordPress/wordpress-playground/pull/2529))
- Add Japanese translations to How to run Blueprints. ([#2526](https://github.com/WordPress/wordpress-playground/pull/2526))
- Added Gujarati Translation for web-instance.md file. ([#2532](https://github.com/WordPress/wordpress-playground/pull/2532))
- Unifying assets folder. ([#2521](https://github.com/WordPress/wordpress-playground/pull/2521))

### Contributors

The following contributors merged PRs in this release:

@aslamdoctor @brandonpayton @fellyph @josevarghese @mho22 @shimotmk

## [v2.0.10] (2025-08-18)

### Documentation

- Add Japanese translations to Blueprints 101 and What are Blueprints?. ([#2511](https://github.com/WordPress/wordpress-playground/pull/2511))
- Adding the documentation meta description to the main folder. ([#2504](https://github.com/WordPress/wordpress-playground/pull/2504))
- Translating fragments documentation and adding Contributor badge page. ([#2503](https://github.com/WordPress/wordpress-playground/pull/2503))
- Add GitDirectoryReference resource documentation. ([#2492](https://github.com/WordPress/wordpress-playground/pull/2492))

### PHP WebAssembly

- Re-enable and fix native file locking tests. ([#2505](https://github.com/WordPress/wordpress-playground/pull/2505))

### Website

#### Documentation

- Fix customize bundle instructions in "Host Own Playground" documentation. ([#2510](https://github.com/WordPress/wordpress-playground/pull/2510))

### Bug Fixes

- Fix: "referrences" should be "references". ([#2514](https://github.com/WordPress/wordpress-playground/pull/2514))

### Various

- Add Japanese documentation meta description to the main folder. ([#2518](https://github.com/WordPress/wordpress-playground/pull/2518))
- Add Japanese translations to Introduction. ([#2489](https://github.com/WordPress/wordpress-playground/pull/2489))
- Add docs-description blueprints tutorial and What are Blueprints?. ([#2512](https://github.com/WordPress/wordpress-playground/pull/2512))
- Added Gujarati Translation for Launch.md file. ([#2480](https://github.com/WordPress/wordpress-playground/pull/2480))
- Added Gujarati Translation for quick-start-guide.md. ([#2494](https://github.com/WordPress/wordpress-playground/pull/2494))
- Adding Contributor Badge page at the documentation. ([#2491](https://github.com/WordPress/wordpress-playground/pull/2491))
- Tagalog translations of Blueprints -&gt; Tutorial -> What are Blueprints?. ([#2520](https://github.com/WordPress/wordpress-playground/pull/2520))
- Translation: Blueprints -&gt; Tutorial -> How to run Blueprints. ([#2522](https://github.com/WordPress/wordpress-playground/pull/2522))
- Updated Typos in contributor-badge.md File. ([#2493](https://github.com/WordPress/wordpress-playground/pull/2493))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @fellyph @juanmaguitar @mukeshpanchal27 @ravigadhiya007 @rollybueno @shail-mehta @shimotmk

## [v2.0.9] (2025-08-11)

### **Breaking Changes**

- [Website] Default demo content. ([#2412](https://github.com/WordPress/wordpress-playground/pull/2412))

### Enhancements

- [PHP Playground] Select WordPress version. ([#2472](https://github.com/WordPress/wordpress-playground/pull/2472))

### Blueprints

- [WordPress] Support auto-login with customize.php as a landing page. ([#2467](https://github.com/WordPress/wordpress-playground/pull/2467))

### Documentation

- Tagalog: Add translations for Blueprints Tutorial. ([#2477](https://github.com/WordPress/wordpress-playground/pull/2477))
- Tagalog: Translations of Blueprints documentation page. ([#2476](https://github.com/WordPress/wordpress-playground/pull/2476))

### Website

- Open external links in a new tab/window. ([#2468](https://github.com/WordPress/wordpress-playground/pull/2468))

### Internal

- Skip flaky end-to-end tests. ([#2475](https://github.com/WordPress/wordpress-playground/pull/2475))

### Various

- Add Japanese translations to Blueprint Examples and Troubleshoot and debug. ([#2474](https://github.com/WordPress/wordpress-playground/pull/2474))

### Contributors

The following contributors merged PRs in this release:

@adamziel @rollybueno @shimotmk @zaerl

## [v2.0.8] (2025-08-07)

### Blueprints

- Fallback to URL-based file name when fetching remote ZIP files. ([#2470](https://github.com/WordPress/wordpress-playground/pull/2470))

### Documentation

- [Docs] Adding Resources, Web instance, and guides pages on Brazilian Portuguese. ([#2351](https://github.com/WordPress/wordpress-playground/pull/2351))
- [Docs] Enabling language switcher. ([#2465](https://github.com/WordPress/wordpress-playground/pull/2465))

### PHP WebAssembly

- Fix resolving mounted symlinks in secondary PHP instances. ([#2444](https://github.com/WordPress/wordpress-playground/pull/2444))
- [XDebug Bridge] List additional ASYNCIFY_ONLY functions to prevent `unreachable` crashes when using Devtools. ([#2454](https://github.com/WordPress/wordpress-playground/pull/2454))

### Website

- [Browser] Do not use the Buffer class in web browsers. ([#2469](https://github.com/WordPress/wordpress-playground/pull/2469))
- Add PHP Playground. ([#2463](https://github.com/WordPress/wordpress-playground/pull/2463))
- Suppress PHP warnings when pre-fetching WordPress updates. ([#2458](https://github.com/WordPress/wordpress-playground/pull/2458))

### Bug Fixes

- Fix invalid filename "&lt;7.4" on Windows. ([#2461](https://github.com/WordPress/wordpress-playground/pull/2461))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph @JanJakes @mho22

## [v2.0.7] (2025-08-05)

### Tools

- [ CLI ] Rename CLI binaries in `@php-wasm/cli` and `@wp-playground/cli`. ([#2441](https://github.com/WordPress/wordpress-playground/pull/2441))

### Documentation

- Updating Docusaurus version from 3.7 to 3.8. ([#2457](https://github.com/WordPress/wordpress-playground/pull/2457))
- [Docs] Adding fixes to broken URLs. ([#2451](https://github.com/WordPress/wordpress-playground/pull/2451))
- [Docs] Bump PHP version to avoid WordPress PHP version Warning. ([#2443](https://github.com/WordPress/wordpress-playground/pull/2443))

### PHP WebAssembly

- Patch the premature "request in progress" semaphore release. ([#2455](https://github.com/WordPress/wordpress-playground/pull/2455))

### Bug Fixes

- Re-enable Playground CLI tests. ([#2445](https://github.com/WordPress/wordpress-playground/pull/2445))

### Various

- Add check for SQLite driver missing in target folder. ([#2440](https://github.com/WordPress/wordpress-playground/pull/2440))
- Adding CLI reference to Playground README. ([#2433](https://github.com/WordPress/wordpress-playground/pull/2433))
- Adding Gujarati Intro documentation. ([#2450](https://github.com/WordPress/wordpress-playground/pull/2450))
- Bump WordPress old version demo to version 6.2.1. ([#2460](https://github.com/WordPress/wordpress-playground/pull/2460))
- Removing blog references on Docusaurus. ([#2456](https://github.com/WordPress/wordpress-playground/pull/2456))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph @mho22 @nikunj8866 @zaerl

## [v2.0.6] (2025-08-04)

### Documentation

- Adding Contribution pages Spanish translation. ([#2431](https://github.com/WordPress/wordpress-playground/pull/2431))

### PHP WebAssembly

- Fix file locking for PROXYFS nodes that wrap NODEFS. ([#2437](https://github.com/WordPress/wordpress-playground/pull/2437))

### Bug Fixes

- Translations: Fix command typo in docs. ([#2449](https://github.com/WordPress/wordpress-playground/pull/2449))

### Various

- Add Japanese translations to Blueprint Bundles and API Consistency. ([#2438](https://github.com/WordPress/wordpress-playground/pull/2438))
- Translations: Clean up version from PR #2336. ([#2448](https://github.com/WordPress/wordpress-playground/pull/2448))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @fellyph @rollybueno @shimotmk @vipul0425

## [v2.0.5] (2025-07-28)

### Bug Fixes

- Fix fcntl() F_GETLK fatal due to undefined flock struct address. ([#2432](https://github.com/WordPress/wordpress-playground/pull/2432))

### Various

- Add Japanese translations to contributing index and sidebar. ([#2434](https://github.com/WordPress/wordpress-playground/pull/2434))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @shimotmk

## [v2.0.4] (2025-07-25)

### Public API

#### Blueprints

- Distribute @wp-playground/client without any package.json dependencies. ([#2426](https://github.com/WordPress/wordpress-playground/pull/2426))

### Tools

- Fix ESLint 9 linting in VSCode. ([#2417](https://github.com/WordPress/wordpress-playground/pull/2417))
- [ xdebug ] Add `--experimental-devtools` option in Playground CLI. ([#2411](https://github.com/WordPress/wordpress-playground/pull/2411))

### PHP WebAssembly

- [PHP] Dispatch request.error for all non-zero-exit request handler errors. ([#2429](https://github.com/WordPress/wordpress-playground/pull/2429))

### Website

- Query Monitor plugin support. ([#2415](https://github.com/WordPress/wordpress-playground/pull/2415))

### Internal

- Skip flaky end-to-end tests in Firefox and Webkit. ([#2425](https://github.com/WordPress/wordpress-playground/pull/2425))

### Bug Fixes

- [Xdebug Bridge] Correct error related to unresolved promises in bridge. ([#2422](https://github.com/WordPress/wordpress-playground/pull/2422))

### Various

- Documentation add sidebar to blueprints bundles. ([#2397](https://github.com/WordPress/wordpress-playground/pull/2397))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @mho22 @shimotmk

## [v2.0.3] (2025-07-24)

### Tools

- [ xdebug ] Add `--experimental-devtools` option in php-wasm CLI. ([#2408](https://github.com/WordPress/wordpress-playground/pull/2408))

### Bug Fixes

- Playground CLI Allow /wordpress subdirs to be mounted before WP install. ([#2382](https://github.com/WordPress/wordpress-playground/pull/2382))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @mho22

## [v2.0.2] (2025-07-23)

### Tools

#### PHP WebAssembly

- [ xdebug ] Bridge DBGP session with CDP server. ([#2402](https://github.com/WordPress/wordpress-playground/pull/2402))

### Internal

- [Build] Preserve optionalDependencies in built package.json. ([#2410](https://github.com/WordPress/wordpress-playground/pull/2410))

###

- Comlink] Throw the original error in the error handler. ([#2407](https://github.com/WordPress/wordpress-playground/pull/2407))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v2.0.1] (2025-07-23)

### Blueprints

- Rewrite paths in the wp-cli step. Improve error reporting. ([#2406](https://github.com/WordPress/wordpress-playground/pull/2406))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v2.0.0] (2025-07-23)

### Enhancements

- [Playground CLI] Improve error reporting. ([#2401](https://github.com/WordPress/wordpress-playground/pull/2401))
- [Playground CLI] Kebab-case yargs options declarations. ([#2399](https://github.com/WordPress/wordpress-playground/pull/2399))

### Blueprints

- Expose Blueprints v2 runner in Playground CLI. ([#2394](https://github.com/WordPress/wordpress-playground/pull/2394))
- Extract Blueprint v1-specific parts of Playground CLI. ([#2392](https://github.com/WordPress/wordpress-playground/pull/2392))
- [Playground CLI] Separate Blueprints v1 and Blueprints v2 code paths. ([#2396](https://github.com/WordPress/wordpress-playground/pull/2396))

### Tools

- [XDebug] Add a mock @php-wasm/xdebug-bridge package. ([#2398](https://github.com/WordPress/wordpress-playground/pull/2398))

### Documentation

- Adding Brazilian Portuguese translation for developer documentation. ([#2391](https://github.com/WordPress/wordpress-playground/pull/2391))

### Website

- [Remote] Use CORS proxy in embedded Playgrounds. ([#2369](https://github.com/WordPress/wordpress-playground/pull/2369))

### Bug Fixes

- CLI: Fix --login option and "landingPage" Blueprint property. ([#2344](https://github.com/WordPress/wordpress-playground/pull/2344))

### Various

- Add Japanese translations to steps and steps shorthands. ([#2386](https://github.com/WordPress/wordpress-playground/pull/2386))
- Add OPCache support. ([#2400](https://github.com/WordPress/wordpress-playground/pull/2400))
- [Node] Gracefully handle connection errors in the outbound network proxy. ([#2370](https://github.com/WordPress/wordpress-playground/pull/2370))

### Contributors

The following contributors merged PRs in this release:

@adamziel @fellyph @shimotmk @zaerl

## [v1.2.3] (2025-07-21)

### Enhancements

- [Playground CLI] Consolidate auto mounting logic. ([#2360](https://github.com/WordPress/wordpress-playground/pull/2360))
- [Playground CLI] Move mounting code to mount.ts. ([#2362](https://github.com/WordPress/wordpress-playground/pull/2362))

### Blueprints

- [CLI] Move Blueprints v2 to Playground CLI package. ([#2364](https://github.com/WordPress/wordpress-playground/pull/2364))

### Public API

#### Blueprints

- [Client] Accept wasm.wordpress.net as an official origin. ([#2368](https://github.com/WordPress/wordpress-playground/pull/2368))

### Tools

- Make PHP 8.3 the default version. ([#2371](https://github.com/WordPress/wordpress-playground/pull/2371))

#### PHP WebAssembly

- Add `--xdebug` option in php-wasm CLI and wp-playground CLI. ([#2346](https://github.com/WordPress/wordpress-playground/pull/2346))

### Documentation

- Adding Playground CLI page and removing wp-now references. ([#2337](https://github.com/WordPress/wordpress-playground/pull/2337))
- Adding pt-br About and Launch Page. ([#2358](https://github.com/WordPress/wordpress-playground/pull/2358))
- Adding three new flags on the CLI README file. ([#2325](https://github.com/WordPress/wordpress-playground/pull/2325))
- Adding video content in Japanese to resources page. ([#2354](https://github.com/WordPress/wordpress-playground/pull/2354))
- Updating web instance page documentation. ([#2365](https://github.com/WordPress/wordpress-playground/pull/2365))

### PHP WebAssembly

- [PHP-wasm Node] Remove unused node creation code from createNodeFsMountHandler. ([#2379](https://github.com/WordPress/wordpress-playground/pull/2379))
- [PHP-wasm] File mounting in NODEFS. ([#2338](https://github.com/WordPress/wordpress-playground/pull/2338))
- [PHP] Improve error logging. ([#2357](https://github.com/WordPress/wordpress-playground/pull/2357))
- [PHP] Isomorphic, reusable spawn handler. ([#2359](https://github.com/WordPress/wordpress-playground/pull/2359))
- [PHP] Refresh the latest PHP versions before recompiling. ([#2372](https://github.com/WordPress/wordpress-playground/pull/2372))
- [php-wasm/universal] Try require() before dynamic imprt in comlink-sync.ts. ([#2363](https://github.com/WordPress/wordpress-playground/pull/2363))

### Website

- Deploy public web app after WP major/beta update. ([#2378](https://github.com/WordPress/wordpress-playground/pull/2378))

### Bug Fixes

- Allow the WP update and changelog workflows to commit to trunk again. ([#2377](https://github.com/WordPress/wordpress-playground/pull/2377))
- Fix failing WP update workflows. ([#2376](https://github.com/WordPress/wordpress-playground/pull/2376))

### Various

- Add Japanese translations to Resources References. ([#2352](https://github.com/WordPress/wordpress-playground/pull/2352))
- Add new logo and open graph image. ([#2350](https://github.com/WordPress/wordpress-playground/pull/2350))
- Adding Portuguese version for Code Standards, Code, and Documentation.. ([#2343](https://github.com/WordPress/wordpress-playground/pull/2343))
- Adding new icons and og:Image for the Playground Web instance. ([#2367](https://github.com/WordPress/wordpress-playground/pull/2367))
- Update Japanese translations to main directory. ([#2375](https://github.com/WordPress/wordpress-playground/pull/2375))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @fellyph @mho22 @shimotmk

## [v1.2.2] (2025-07-14)

### Enhancements

- Add --internal-cookie-store option for Playground CLI. ([#2323](https://github.com/WordPress/wordpress-playground/pull/2323))

### Tools

#### PHP WebAssembly

- [ php-wasm ] Add `xdebug` shared extension to @php-wasm/node ASYNCIFY. ([#2326](https://github.com/WordPress/wordpress-playground/pull/2326))

### Documentation

- Add Japanese translations to Using Blueprints. ([#2330](https://github.com/WordPress/wordpress-playground/pull/2330))
- Add Japanese translations to Blueprint data Format. ([#2340](https://github.com/WordPress/wordpress-playground/pull/2340))
- Adding new videos about WordPress Playground. ([#2348](https://github.com/WordPress/wordpress-playground/pull/2348))
- Translate How to contribute pages to Brazilian Portuguese. ([#2329](https://github.com/WordPress/wordpress-playground/pull/2329))
- Updating Translation Guide. ([#2342](https://github.com/WordPress/wordpress-playground/pull/2342))
- Updating slack channel from #meta-playground to #playground. ([#2345](https://github.com/WordPress/wordpress-playground/pull/2345))

### PHP WebAssembly

- Support multiple workers for NODEFS /wordpress mounts – Asyncify. ([#2317](https://github.com/WordPress/wordpress-playground/pull/2317))
- [PHP] Support non-blocking read streams. ([#2339](https://github.com/WordPress/wordpress-playground/pull/2339))

### Bug Fixes

- Fix: Set an explicit path for docsaurus.config.js. ([#2335](https://github.com/WordPress/wordpress-playground/pull/2335))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @fellyph @mho22 @rollybueno @shimotmk

## [v1.0.38] (2025-05-22)

### Various

- Revert "[ php-wasm ] add Intl support (#150)". ([#154](https://github.com/Automattic/wordpress-playground-private/pull/154))
- Use the new SQLite driver. ([#144](https://github.com/Automattic/wordpress-playground-private/pull/144))
- [ php-wasm ] Add intl support. ([#155](https://github.com/Automattic/wordpress-playground-private/pull/155))
- [ php-wasm ] Intl : Improve integration. ([#159](https://github.com/Automattic/wordpress-playground-private/pull/159))
- [ php-wasm ] add Intl support. ([#150](https://github.com/Automattic/wordpress-playground-private/pull/150))
- [CLI] Enable users to automatically mount their current working directory into Playground. ([#39](https://github.com/Automattic/wordpress-playground-private/pull/39))
- [PHP-wasm Node] Fix Identifier '\_\_filename' has already been declared. ([#143](https://github.com/Automattic/wordpress-playground-private/pull/143))
- [Website] Support data URLs in blueprint-url query parameter. ([#158](https://github.com/Automattic/wordpress-playground-private/pull/158))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @JanJakes @mho22

## [v1.0.37] (2025-05-15)

### Various

- Define `DB_NAME` constant when it's missing. ([#140](https://github.com/Automattic/wordpress-playground-private/pull/140))
- Support limiting files added to self-hosted packages. ([#149](https://github.com/Automattic/wordpress-playground-private/pull/149))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @JanJakes

## [v1.0.36] (2025-05-08)

### Various

- Document mounting OPFS storage _after_ the boot. ([#141](https://github.com/Automattic/wordpress-playground-private/pull/141))
- QUERY_STRING should default to empty string. ([#139](https://github.com/Automattic/wordpress-playground-private/pull/139))
- Remove null steps that are added. ([#135](https://github.com/Automattic/wordpress-playground-private/pull/135))
- [CLI] Fix package entry point path. ([#136](https://github.com/Automattic/wordpress-playground-private/pull/136))

### Contributors

The following contributors merged PRs in this release:

@ashfame @bgrgicak @sejas

## [v1.0.35] (2025-05-08)

## [v1.0.34] (2025-05-08)

### Various

- Document mounting OPFS storage _after_ the boot. ([#141](https://github.com/Automattic/wordpress-playground-private/pull/141))

### Contributors

The following contributors merged PRs in this release:

@ashfame

## [v1.0.33] (2025-05-08)

### Various

- Add MySQL network calls to Asyncify tests. ([#108](https://github.com/Automattic/wordpress-playground-private/pull/108))
- Format the plugin-proxy file. ([#127](https://github.com/Automattic/wordpress-playground-private/pull/127))
- Plugin proxy: Allow all repos from WordPress, Automattic and Woocommerce organizations. ([#128](https://github.com/Automattic/wordpress-playground-private/pull/128))
- QUERY_STRING should default to empty string. ([#139](https://github.com/Automattic/wordpress-playground-private/pull/139))
- Remove null steps that are added. ([#135](https://github.com/Automattic/wordpress-playground-private/pull/135))
- Remove unused dependencies. ([#116](https://github.com/Automattic/wordpress-playground-private/pull/116))
- [CLI] Fix package entry point path. ([#136](https://github.com/Automattic/wordpress-playground-private/pull/136))
- [PHP-wasm Node] Add support for resolving wasm paths in Windows. ([#129](https://github.com/Automattic/wordpress-playground-private/pull/129))
- [PHP-wasm Node] Dynamically mount symlinks. ([#125](https://github.com/Automattic/wordpress-playground-private/pull/125))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @bgrgicak @ingeniumed @sejas

## [v1.0.32] (2025-05-06)

### Various

- Add MySQL network calls to Asyncify tests. ([#108](https://github.com/Automattic/wordpress-playground-private/pull/108))
- Format the plugin-proxy file. ([#127](https://github.com/Automattic/wordpress-playground-private/pull/127))
- Plugin proxy: Allow all repos from WordPress, Automattic and Woocommerce organizations. ([#128](https://github.com/Automattic/wordpress-playground-private/pull/128))
- Remove unused dependencies. ([#116](https://github.com/Automattic/wordpress-playground-private/pull/116))
- [PHP-wasm Node] Add support for resolving wasm paths in Windows. ([#129](https://github.com/Automattic/wordpress-playground-private/pull/129))
- [PHP-wasm Node] Dynamically mount symlinks. ([#125](https://github.com/Automattic/wordpress-playground-private/pull/125))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @ingeniumed

## [v1.0.31] (2025-04-29)

### Bug Fixes

- Fix changelog version order. ([#100](https://github.com/Automattic/wordpress-playground-private/pull/100))
- Fix openssl library paths in php-wasm build. ([#102](https://github.com/Automattic/wordpress-playground-private/pull/102))

### Various

- Add private fork links to the changelog. ([#98](https://github.com/Automattic/wordpress-playground-private/pull/98))
- Allow public access to A8C Playground instance. ([#119](https://github.com/Automattic/wordpress-playground-private/pull/119))
- Make php-wasm and Playground CLI's fast to run with Node.js. ([#107](https://github.com/Automattic/wordpress-playground-private/pull/107))
- Playground CLI: Add `skipSqliteSetup` flag for MySQL support. ([#97](https://github.com/Automattic/wordpress-playground-private/pull/97))
- Prep the WP update workflows to be re-enabled. ([#110](https://github.com/Automattic/wordpress-playground-private/pull/110))
- Support building for additional remote origins. ([#122](https://github.com/Automattic/wordpress-playground-private/pull/122))
- Tweak Blueprint test string to match WP 6.8. ([#117](https://github.com/Automattic/wordpress-playground-private/pull/117))
- Update Nx, Vite, and ESLint dependencies. ([#35](https://github.com/Automattic/wordpress-playground-private/pull/35))
- Upgrade octokit to 3.1.2 to fix vulnerability. ([#106](https://github.com/Automattic/wordpress-playground-private/pull/106))
- Use Node as the Vitest environment. ([#96](https://github.com/Automattic/wordpress-playground-private/pull/96))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton @ivan-ottinger @wojtekn

## [v1.0.30] (2025-04-07)

### Bug Fixes

- Fix changelog workflow and backfill changelog entries from recent versions. ([#83](https://github.com/Automattic/wordpress-playground-private/pull/83))

### Various

- Consider unexpected undefined symbols to be errors. ([#86](https://github.com/Automattic/wordpress-playground-private/pull/86))
- Ignore ca-bundle created by @php-wasm/cli. ([#88](https://github.com/Automattic/wordpress-playground-private/pull/88))
- Support Node.js args to built-script executor. ([#92](https://github.com/Automattic/wordpress-playground-private/pull/92))
- Support quickly testing php-wasm CLI changes with bun. ([#85](https://github.com/Automattic/wordpress-playground-private/pull/85))
- Update Emscripten version to 4.0.5. ([#93](https://github.com/Automattic/wordpress-playground-private/pull/93))
- Update Playground Node version to 20.9.0. ([#89](https://github.com/Automattic/wordpress-playground-private/pull/89))
- Upgrade express to 4.21.2. ([#90](https://github.com/Automattic/wordpress-playground-private/pull/90))
- [PHP-wasm] Use statfs from NODEFS in the Node version. ([#94](https://github.com/Automattic/wordpress-playground-private/pull/94))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton @wojtekn

## [v1.0.29] (2025-03-11)

### Various

- Blueprint bundles. ([#75](https://github.com/Automattic/wordpress-playground-private/pull/75))
- CORS Proxy: fetch() with credentials: "include". ([#66](https://github.com/Automattic/wordpress-playground-private/pull/66))
- Exif support for PHP-wasm. ([#72](https://github.com/Automattic/wordpress-playground-private/pull/72))
- Remove Data Liberation PHP modules. ([#79](https://github.com/Automattic/wordpress-playground-private/pull/79))
- Stop suppressing 64bit integer PHP warnings as 64bit longs are now suppoted. ([#76](https://github.com/Automattic/wordpress-playground-private/pull/76))
- [Blueprints] setSiteLanguage fetch translation package URL from WP.org. ([#81](https://github.com/Automattic/wordpress-playground-private/pull/81))
- [Website] Drop the static &lt;link rel="manifest"&gt; tag and generate one in JavaScript instead. ([#78](https://github.com/Automattic/wordpress-playground-private/pull/78))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v1.0.28] (2025-03-05)

### Various

- 64bit integer support, drop PHP 7.0 and 7.1 support. ([#74](https://github.com/Automattic/wordpress-playground-private/pull/74))
- FS Journal: Handle renaming OPFS files via delete + create (instead of file.move()). ([#64](https://github.com/Automattic/wordpress-playground-private/pull/64))
- GitHub: Cache node_modules per arch to avoid nx error. ([#70](https://github.com/Automattic/wordpress-playground-private/pull/70))
- Merge from public Playground repo. ([#59](https://github.com/Automattic/wordpress-playground-private/pull/59))
- OPFS site creation: Use the same "is this directory a site?" check as the site list. ([#65](https://github.com/Automattic/wordpress-playground-private/pull/65))
- Stop adding source maps to offline assets list. ([#68](https://github.com/Automattic/wordpress-playground-private/pull/68))
- Support mobile access to private Playground instance. ([#73](https://github.com/Automattic/wordpress-playground-private/pull/73))
- TLS-&gt;HTTP Proxy: Support outbound request body. ([#61](https://github.com/Automattic/wordpress-playground-private/pull/61))
- TLS: Only use the server_name extension during server hello. ([#62](https://github.com/Automattic/wordpress-playground-private/pull/62))
- Website: Blueprints as PWAs with a dynamic manifest.json file. ([#67](https://github.com/Automattic/wordpress-playground-private/pull/67))
- Website: Preserve the `mode` query arg when opening OPFS site. ([#63](https://github.com/Automattic/wordpress-playground-private/pull/63))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton

## [v1.0.27] (2025-02-25)

### Bug Fixes

- Fix php-wasm build error for WITH_SOURCEMAPS=yes. ([#44](https://github.com/Automattic/wordpress-playground-private/pull/44))
- Fix php-wasm source map base. ([#46](https://github.com/Automattic/wordpress-playground-private/pull/46))
- Fix private website deployment workflow. ([#57](https://github.com/Automattic/wordpress-playground-private/pull/57))
- Fix up private website deployment workflow after initial commit. ([#29](https://github.com/Automattic/wordpress-playground-private/pull/29))

### Various

- Add WITH_DEBUG option for building php-wasm with DWARF debug info. ([#47](https://github.com/Automattic/wordpress-playground-private/pull/47))
- Add `janjakes` to GitHub workflows actors. ([#33](https://github.com/Automattic/wordpress-playground-private/pull/33))
- Add a dedicated workflow for deploying private playground. ([#28](https://github.com/Automattic/wordpress-playground-private/pull/28))
- Add remote data blocks to the allowlist. ([#30](https://github.com/Automattic/wordpress-playground-private/pull/30))
- Allow ashfame to run self-hosted package release workflow. ([#22](https://github.com/Automattic/wordpress-playground-private/pull/22))
- Allow deploying custom supported domains for CORS proxy. ([#54](https://github.com/Automattic/wordpress-playground-private/pull/54))
- CORS proxy: Make allowed origins configurable. ([#43](https://github.com/Automattic/wordpress-playground-private/pull/43))
- Make further fixes for unreliable end-to-end tests. ([#9](https://github.com/Automattic/wordpress-playground-private/pull/9))
- Move DNS polyfills to a PHP extension and add missing constants. ([#27](https://github.com/Automattic/wordpress-playground-private/pull/27))
- New playground CLI function interface. ([#40](https://github.com/Automattic/wordpress-playground-private/pull/40))
- Replace some hardcoded refs to playground.wordpress.net web app. ([#42](https://github.com/Automattic/wordpress-playground-private/pull/42))
- Restore safety condition for CORS proxy deployment workflow. ([#55](https://github.com/Automattic/wordpress-playground-private/pull/55))
- Revert "Add the launch browser flag to CLI". ([#24](https://github.com/Automattic/wordpress-playground-private/pull/24))
- Revert "Support file URL resources in command line environment". ([#41](https://github.com/Automattic/wordpress-playground-private/pull/41))
- Schedule private deployment and use private environment. ([#37](https://github.com/Automattic/wordpress-playground-private/pull/37))
- Stop assuming CLI stdout is a TTY write stream. ([#51](https://github.com/Automattic/wordpress-playground-private/pull/51))
- Store WordPress site cookies in the browser instead of a custom Cookie Store. ([#20](https://github.com/Automattic/wordpress-playground-private/pull/20))
- Support file URL resources in command line environment. ([#34](https://github.com/Automattic/wordpress-playground-private/pull/34))
- Switch to relative paths in app manifest. ([#36](https://github.com/Automattic/wordpress-playground-private/pull/36))
- Switch to runner with more CPU and RAM. ([#45](https://github.com/Automattic/wordpress-playground-private/pull/45))
- Treat zip files as zip files regardless of file name. ([#58](https://github.com/Automattic/wordpress-playground-private/pull/58))
- Try more Playwright workers since we have a runner with more resources. ([#48](https://github.com/Automattic/wordpress-playground-private/pull/48))
- Update private Playground instance to use dedicated CORS proxy. ([#56](https://github.com/Automattic/wordpress-playground-private/pull/56))
- Use rsync instead of scp in website deploy workflow. ([#26](https://github.com/Automattic/wordpress-playground-private/pull/26))
- Use specified SQLite version also for PHP &lt; 7.4. ([#32](https://github.com/Automattic/wordpress-playground-private/pull/32))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @ingeniumed @JanJakes @zaerl

## [v1.0.26] (2025-02-04)

### Bug Fixes

- Fix workflow for deploying self-hosted packages. ([#6](https://github.com/Automattic/wordpress-playground-private/pull/6))

### Various

- Add the launch browser flag to CLI. ([#18](https://github.com/Automattic/wordpress-playground-private/pull/18))
- [Fix] Zip spec compliance for exported backup file. ([#7](https://github.com/Automattic/wordpress-playground-private/pull/7))

### Contributors

The following contributors merged PRs in this release:

@ashfame @brandonpayton @zaerl

## [v1.0.25] (2025-02-04)

### Various

- Add missing node external to Playground CLI. ([#19](https://github.com/Automattic/wordpress-playground-private/pull/19))
- Add self-hosted package publishing. ([#5](https://github.com/Automattic/wordpress-playground-private/pull/5))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v1.0.24] (2025-02-03)

## [v1.0.23] (2025-01-27)

## [v1.0.22] (2025-01-20)

## [v1.0.21] (2025-01-13)

### Enhancements

- [Data Liberation] Add EPub to Blocks converter. ([#2097](https://github.com/WordPress/wordpress-playground/pull/2097))
- [Data Liberation] Block markup consumers and producers. ([#2121](https://github.com/WordPress/wordpress-playground/pull/2121))
- [Data Liberation] Filesystem entity reader. ([#2125](https://github.com/WordPress/wordpress-playground/pull/2125))
- [Data Liberation] Recognize self-closing blocks in WP_Block_Markup_Processor. ([#2120](https://github.com/WordPress/wordpress-playground/pull/2120))
- [Data Liberation] Refactor Entity Readers class diagram. ([#2096](https://github.com/WordPress/wordpress-playground/pull/2096))

### PHP WebAssembly

- PHP 8.4 support. ([#2038](https://github.com/WordPress/wordpress-playground/pull/2038))
- Rewrote fileToUint8Array function to be also NodeJS/Deno compatible. ([#2117](https://github.com/WordPress/wordpress-playground/pull/2117))
- [PHP] Restore /internal files and Filesystem mounts after hotswapPhpRuntime is called. ([#2119](https://github.com/WordPress/wordpress-playground/pull/2119))

### Bug Fixes

- [CORS Proxy] Support chunked encoding when running in Apache/Nginx/etc. ([#2114](https://github.com/WordPress/wordpress-playground/pull/2114))

### Contributors

The following contributors merged PRs in this release:

@adamziel @mbuella

## [v1.0.20] (2025-01-06)

### Website

- Avoid login issue in deployment end-to-end tests. ([#2065](https://github.com/WordPress/wordpress-playground/pull/2065))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v1.0.19] (2024-12-30)

## [v1.0.18] (2024-12-23)

### Enhancements

- [Data Liberation] Add HTML to Blocks converter. ([#2095](https://github.com/WordPress/wordpress-playground/pull/2095))
- [Data Liberation] Add Markdown parsing libraries. ([#2092](https://github.com/WordPress/wordpress-playground/pull/2092))
- [Data Liberation] Build markdown importer as phar. ([#2094](https://github.com/WordPress/wordpress-playground/pull/2094))
- [Data Liberation] Move Markdown importer to a separate package. ([#2093](https://github.com/WordPress/wordpress-playground/pull/2093))

### Blueprints

- Prevent WSOD when autologin is enabled and a plugin logs a notice. ([#2079](https://github.com/WordPress/wordpress-playground/pull/2079))

### Tools

#### GitHub integration

- [Website] GitHub export modal: Correctly compute the root path when exporting the entire site. ([#2103](https://github.com/WordPress/wordpress-playground/pull/2103))

### Website

- Enable separate source maps for all package builds. ([#2088](https://github.com/WordPress/wordpress-playground/pull/2088))

### Bug Fixes

- Fix README.md typos. ([#2091](https://github.com/WordPress/wordpress-playground/pull/2091))

### Various

- Add small comment about lazy init of WXR reader. ([#2102](https://github.com/WordPress/wordpress-playground/pull/2102))
- [Blueprints] Prevent plugin activation error if plugin redirects during activation or produces an output. ([#2066](https://github.com/WordPress/wordpress-playground/pull/2066))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @zaerl

## [v1.0.17] (2024-12-17)

### Tools

#### Blueprints Builder

- Use transparent CORS proxy in Blueprint Builder. ([#2089](https://github.com/WordPress/wordpress-playground/pull/2089))

### PHP WebAssembly

- Build `@php-wasm` packages as dual ESM + CJS. ([#2087](https://github.com/WordPress/wordpress-playground/pull/2087))

###

- Add ESLint rule to avoid unintentional dependency on @wp-playgrounds/wordpress-builds. ([#2048](https://github.com/WordPress/wordpress-playground/pull/2048))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton

## [v1.0.16] (2024-12-16)

### Enhancements

- Allow Authorization header pass-through with X-Cors-Proxy-Allowed-Request-Headers. ([#2007](https://github.com/WordPress/wordpress-playground/pull/2007))
- [Cors Proxy] Support Transfer-Encoding: Chunked. ([#2077](https://github.com/WordPress/wordpress-playground/pull/2077))
- [Website] Enable CORS proxy for all fetches. ([#2076](https://github.com/WordPress/wordpress-playground/pull/2076))

### Tools

#### Blueprints

- [Blueprints] Preserve the first char of all filenames sourced from GitDirectoryReference. ([#2070](https://github.com/WordPress/wordpress-playground/pull/2070))

#### Import/Export

- [Blueprints] Support Data Liberation importer in the importWxr step. ([#2058](https://github.com/WordPress/wordpress-playground/pull/2058))

### PHP WebAssembly

#### Website

- [Webiste] Switch the CORS Proxy URL to wordpress-playground-cors-proxy.net. ([#2074](https://github.com/WordPress/wordpress-playground/pull/2074))

### Website

- Bugfix: Delist data-liberation-core.phar from the preloaded offline mode assets. ([#2072](https://github.com/WordPress/wordpress-playground/pull/2072))
- Don't show the error reporting modal on the initial load. ([#2068](https://github.com/WordPress/wordpress-playground/pull/2068))
- Prevent the initial flash of "You have no Playgrounds" message. ([#2069](https://github.com/WordPress/wordpress-playground/pull/2069))
- Remove old PR preview HTML files and add redirects to new preview modals. ([#2081](https://github.com/WordPress/wordpress-playground/pull/2081))

### Internal

- [Meta] Remove GitHub Board Automation workflow. ([#2073](https://github.com/WordPress/wordpress-playground/pull/2073))

### Bug Fixes

- Temporary: Skip more CI-only deployment test failures. ([#2071](https://github.com/WordPress/wordpress-playground/pull/2071))

### Various

- Ensure that Site Editor templates are associated with the correct taxonomy. ([#1997](https://github.com/WordPress/wordpress-playground/pull/1997))
- PR Preview: Document and simplify targetParams. ([#2052](https://github.com/WordPress/wordpress-playground/pull/2052))
- Revert "Remove old PR preview HTML files and add redirects to new preview modals". ([#2082](https://github.com/WordPress/wordpress-playground/pull/2082))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ajotka @akirk @brandonpayton @maxschmeling

## [v1.0.15] (2024-12-09)

### Enhancements

- Shorten and simplify path to CORS proxy. ([#2063](https://github.com/WordPress/wordpress-playground/pull/2063))
- Support users choosing how to handle URLs for sites that do not exist. ([#2059](https://github.com/WordPress/wordpress-playground/pull/2059))

### Tools

#### GitHub integration

- Add zaerl to GitHub workflows actors. ([#2041](https://github.com/WordPress/wordpress-playground/pull/2041))

### PHP WebAssembly

- [Networking] Decrypt TLS 1.2 alert messages. ([#2060](https://github.com/WordPress/wordpress-playground/pull/2060))

### Website

- Fix CORS proxy deploy workflow. ([#2049](https://github.com/WordPress/wordpress-playground/pull/2049))
- Nightly build bugfix – ship the actual nightly build, not the latest release. ([#2056](https://github.com/WordPress/wordpress-playground/pull/2056))
- Remove duplicate "Saved Playgrounds" label. ([#2044](https://github.com/WordPress/wordpress-playground/pull/2044))

### Various

- Add deploy workflow for standalone CORS proxy. ([#2022](https://github.com/WordPress/wordpress-playground/pull/2022))
- Restore CORS support to CORS proxy. ([#2023](https://github.com/WordPress/wordpress-playground/pull/2023))
- [Data Liberation] "Fetch from a different URL" button for failed media downloads, Interactivity API support. ([#2040](https://github.com/WordPress/wordpress-playground/pull/2040))
- [Data Liberation] Sync WP_HTML API with WordPress 6.7.1 (and add a new test). ([#2062](https://github.com/WordPress/wordpress-playground/pull/2062))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @zaerl

## [v1.0.14] (2024-12-02)

### Blueprints

- Resolve the latest WordPress version from the API instead of assuming it's the same as the last minified build. ([#2027](https://github.com/WordPress/wordpress-playground/pull/2027))

### Tools

#### Blueprints Builder

- Add installPlugin support for single plugin files. ([#2033](https://github.com/WordPress/wordpress-playground/pull/2033))

### PHP WebAssembly

- Networking: Preserve the content-type header when fetch()-ing. ([#2028](https://github.com/WordPress/wordpress-playground/pull/2028))

### Website

- [Web] Re-enable wp-cron. ([#2039](https://github.com/WordPress/wordpress-playground/pull/2039))

### Various

- [Data Liberation] WP_Stream_Importer: User-driven incremental import. ([#2013](https://github.com/WordPress/wordpress-playground/pull/2013))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton

## [v1.0.13] (2024-11-25)

### Enhancements

- E2E: Disable a flaky deployment test. ([#2016](https://github.com/WordPress/wordpress-playground/pull/2016))
- [Data Liberation] Add WXR import CLI script. ([#2012](https://github.com/WordPress/wordpress-playground/pull/2012))
- [Data Liberation] Re-entrant WP_Stream_Importer. ([#2004](https://github.com/WordPress/wordpress-playground/pull/2004))
- [Data Liberation] wp-admin importer page. ([#2003](https://github.com/WordPress/wordpress-playground/pull/2003))

### Blueprints

- SetSiteLanguage step – download the latest RC translations for Nightly and Beta builds of WordPress. ([#1987](https://github.com/WordPress/wordpress-playground/pull/1987))
- Use the major WordPress version to download RC/beta translations. ([#2017](https://github.com/WordPress/wordpress-playground/pull/2017))

### Tools

#### Pull Request Previewer

- Fix path of PR preview URL in production. ([#2014](https://github.com/WordPress/wordpress-playground/pull/2014))
- Support submitting PR preview modal with ENTER key. ([#2015](https://github.com/WordPress/wordpress-playground/pull/2015))

### Website

- Move WordPress & Gutenberg PR Preview to Playground website. ([#1938](https://github.com/WordPress/wordpress-playground/pull/1938))
- Restore basic element styles for modal dialog content. ([#2021](https://github.com/WordPress/wordpress-playground/pull/2021))

### Bug Fixes

- Fix test.md link. ([#2005](https://github.com/WordPress/wordpress-playground/pull/2005))

### Various

- [Data Liberation] WP_Stream_Importer with support for WXR and Markdown files. ([#1982](https://github.com/WordPress/wordpress-playground/pull/1982))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ajotka @bgrgicak @brandonpayton @StevenDufresne @zaerl

## [v1.0.12] (2024-11-18)

### Website

- [Service Worker] Support redirects to relative URLs in Safari. ([#1978](https://github.com/WordPress/wordpress-playground/pull/1978))

#### Blueprints

- [Query API] Use the exact redirect URL provided in the ?url= query param. ([#1945](https://github.com/WordPress/wordpress-playground/pull/1945))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v1.0.11] (2024-11-11)

## [v1.0.10] (2024-11-08)

### Enhancements

- [CLI] Set debug constants during boot. ([#1983](https://github.com/WordPress/wordpress-playground/pull/1983))

### Bug Fixes

- [CLI] Restore the "login" argument handler. ([#1985](https://github.com/WordPress/wordpress-playground/pull/1985))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak

## [v1.0.9] (2024-11-04)

### Enhancements

- [Data Liberation] Fork humanmade/WordPress-Importer. ([#1968](https://github.com/WordPress/wordpress-playground/pull/1968))
- [Data Liberation] Merge both XML processors into a single WP_XML_Processor. ([#1960](https://github.com/WordPress/wordpress-playground/pull/1960))
- [Data liberation] Add blueprints-library as a submodule. ([#1967](https://github.com/WordPress/wordpress-playground/pull/1967))

### Tools

#### Import/Export

- [Data Liberation] WP_WXR_Reader. ([#1972](https://github.com/WordPress/wordpress-playground/pull/1972))

### Documentation

- Rewrite clone examples to use HTTPS instead of SSH. ([#1963](https://github.com/WordPress/wordpress-playground/pull/1963))

### Website

- Consistent width of settings, logs, and blueprint gallery sidebars. ([#1964](https://github.com/WordPress/wordpress-playground/pull/1964))

### Bug Fixes

- Fix: Import & Export from Github causes reloading the playground even before accept this step. ([#1908](https://github.com/WordPress/wordpress-playground/pull/1908))
- [WordPress build] Only build the latest patch version of WordPress. ([#1955](https://github.com/WordPress/wordpress-playground/pull/1955))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ajotka @bgrgicak

## [v1.0.8] (2024-10-30)

### Enhancements

- [Data liberation] wp_rewrite_urls(). ([#1893](https://github.com/WordPress/wordpress-playground/pull/1893))

### PHP WebAssembly

- [PHP.wasm for Node] Fix php.js import path in the published npm package. ([#1958](https://github.com/WordPress/wordpress-playground/pull/1958))

### Website

- Restore .d.ts files missing from the published @wp-playground/remote npm package. ([#1949](https://github.com/WordPress/wordpress-playground/pull/1949))

### Various

- [Data Liberation] Add XML API, Stream API, WXR URL Rewriter API. ([#1952](https://github.com/WordPress/wordpress-playground/pull/1952))

### Contributors

The following contributors merged PRs in this release:

@adamziel @psrpinto

## [v1.0.7] (2024-10-28)

## [v1.0.6] (2024-10-28)

### Website

- Query API: Preserve multiple ?plugin= query params. ([#1947](https://github.com/WordPress/wordpress-playground/pull/1947))
- [Remote] Enable releasing @wp-playground/remote by making it public. ([#1948](https://github.com/WordPress/wordpress-playground/pull/1948))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v1.0.5] (2024-10-25)

### Enhancements

- [CORS Proxy] Rate-limits IPv6 requests based on /64 subnets, not specific addresses. ([#1923](https://github.com/WordPress/wordpress-playground/pull/1923))

### Blueprints

- Reload after autologin to set login cookies during boot. ([#1914](https://github.com/WordPress/wordpress-playground/pull/1914))
- Skip empty lines in the runSql step. ([#1939](https://github.com/WordPress/wordpress-playground/pull/1939))

### Documentation

- Clarified wp beta to also include rc version. ([#1936](https://github.com/WordPress/wordpress-playground/pull/1936))

### PHP WebAssembly

- Enable CURL in Playground Web. ([#1935](https://github.com/WordPress/wordpress-playground/pull/1935))
- PHP: Implement TLS 1.2 to decrypt https:// and ssl:// traffic and translate it into fetch(). ([#1926](https://github.com/WordPress/wordpress-playground/pull/1926))

### Website

- Hide Settings menu after clicking "Restore from .zip. ([#1904](https://github.com/WordPress/wordpress-playground/pull/1904))
- Publish @wp-playground/remote (types only). ([#1924](https://github.com/WordPress/wordpress-playground/pull/1924))

### Bug Fixes

- CORS Proxy: Index update_at column because it is used for lookup. ([#1931](https://github.com/WordPress/wordpress-playground/pull/1931))
- CORS Proxy: Reject targeting self. ([#1932](https://github.com/WordPress/wordpress-playground/pull/1932))
- Docs: Fix typo. ([#1934](https://github.com/WordPress/wordpress-playground/pull/1934))
- Explicitly request no-cache to discourage WP Cloud from edge caching CORS proxy results. ([#1930](https://github.com/WordPress/wordpress-playground/pull/1930))
- Remove test code added in #1914. ([#1928](https://github.com/WordPress/wordpress-playground/pull/1928))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ajotka @bgrgicak @bph @brandonpayton @ockham @psrpinto

## [v1.0.4] (2024-10-21)

### Enhancements

- Support CORS proxy rate-limiting. ([#1879](https://github.com/WordPress/wordpress-playground/pull/1879))

### Blueprints

- Allow multisites to load wp-admin pages with the landingPage attribute. ([#1913](https://github.com/WordPress/wordpress-playground/pull/1913))

### Tools

#### GitHub integration

- Blueprints: Use `?` instead of `/` to CORS Proxy URLs. ([#1899](https://github.com/WordPress/wordpress-playground/pull/1899))

#### Import/Export

- Kickoff Data Liberation: Let's Build WordPress-first Data Migration Tools. ([#1888](https://github.com/WordPress/wordpress-playground/pull/1888))

### Experiments

#### File Synchronization

- [Remote] Preserve PHP constants when saving a temporary site. ([#1911](https://github.com/WordPress/wordpress-playground/pull/1911))

### Website

- Do not display "You have no Playgrounds" message before loading the site. ([#1912](https://github.com/WordPress/wordpress-playground/pull/1912))
- Fix build error that only appeared during deployment. ([#1896](https://github.com/WordPress/wordpress-playground/pull/1896))
- Fix use of secrets on WP Cloud site. ([#1909](https://github.com/WordPress/wordpress-playground/pull/1909))
- Maintain Query API parameters on temporary Playground settings update. ([#1910](https://github.com/WordPress/wordpress-playground/pull/1910))
- Stop adding all CORS proxy files to website build. ([#1895](https://github.com/WordPress/wordpress-playground/pull/1895))
- Stop responding with default MIME type. ([#1897](https://github.com/WordPress/wordpress-playground/pull/1897))
- Stop short-circuiting web host PHP execution. ([#1898](https://github.com/WordPress/wordpress-playground/pull/1898))
- Fix progress reporting during Playground load. ([#1915](https://github.com/WordPress/wordpress-playground/pull/1915))
- Include CORS proxy with website builds. ([#1880](https://github.com/WordPress/wordpress-playground/pull/1880))
- [Blueprints] Stop escaping landingPage URLs when loading WP Admin. ([#1891](https://github.com/WordPress/wordpress-playground/pull/1891))

### Bug Fixes

#### Boot Flow

- Prefer pretty permalinks like WP install does. ([#1832](https://github.com/WordPress/wordpress-playground/pull/1832))

### Various

- Improve self-host documentation. ([#1884](https://github.com/WordPress/wordpress-playground/pull/1884))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ashfame @bgrgicak @brandonpayton

## [v1.0.3] (2024-10-14)

### Enhancements

- Website: Remove unused React components. ([#1887](https://github.com/WordPress/wordpress-playground/pull/1887))

### Tools

#### Blueprints Builder

- Blueprints sidebar section for single-click Playground presets. ([#1759](https://github.com/WordPress/wordpress-playground/pull/1759))

### Website

- Replace 100vh with 100dvh to fix an "unscrollable" state on mobile devices. ([#1883](https://github.com/WordPress/wordpress-playground/pull/1883))
- Use modal for Site settings form on mobile – mobile Safari l…. ([#1885](https://github.com/WordPress/wordpress-playground/pull/1885))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v1.0.2] (2024-10-09)

### PHP WebAssembly

- PHP.wasm: Load correct php.wasm paths in the built Node.js packages. ([#1877](https://github.com/WordPress/wordpress-playground/pull/1877))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v1.0.1] (2024-10-09)

## [v1.0.0] (2024-10-09)

### Blueprints

- Directory Resources. ([#1793](https://github.com/WordPress/wordpress-playground/pull/1793))
- Login step – handle passwordless autologin via a PHP mu-plugin. ([#1856](https://github.com/WordPress/wordpress-playground/pull/1856))

### Tools

#### Blueprints

- GitDirectoryResource. ([#1858](https://github.com/WordPress/wordpress-playground/pull/1858))
- GitDirectoryResource: Accept "/", "", "." as root paths. ([#1860](https://github.com/WordPress/wordpress-playground/pull/1860))

#### GitHub integration

- Native git support: LsRefs(), sparseCheckout(), GitPathControl. ([#1764](https://github.com/WordPress/wordpress-playground/pull/1764))

#### Website

- Add core-pr and gutenberg-pr Query API parameters. ([#1761](https://github.com/WordPress/wordpress-playground/pull/1761))

### PHP WebAssembly

- Refreshless website deployments – load remote.html using the network-first strategy. ([#1849](https://github.com/WordPress/wordpress-playground/pull/1849))
- JSPI: Pass all unit tests, remove stale PHP builds. ([#1876](https://github.com/WordPress/wordpress-playground/pull/1876))
- [Remote] Remove the "light" PHP.wasm bundle and only ship the "kitchen-sink" build. ([#1861](https://github.com/WordPress/wordpress-playground/pull/1861))

### Website

- Restore the single-click "Edit Settings" flow. ([#1854](https://github.com/WordPress/wordpress-playground/pull/1854))
- Restrict CORS proxy to requests from Playground website origin. ([#1865](https://github.com/WordPress/wordpress-playground/pull/1865))

#### Documentation

- Add /release redirect to WP beta/RC blueprint. ([#1866](https://github.com/WordPress/wordpress-playground/pull/1866))

### Internal

- Make isomorphic-git submodule use https, not ssh. ([#1863](https://github.com/WordPress/wordpress-playground/pull/1863))

### Bug Fixes

- [CLI] Fix `isWordPressInstalled()` in CLI by inlining the auto_login.php in index.ts instead of using import ?raw. ([#1869](https://github.com/WordPress/wordpress-playground/pull/1869))

### Various

- Add documentation around the GPL license and implications for contribution. ([#1776](https://github.com/WordPress/wordpress-playground/pull/1776))
- Allow installing Plugins/Themes into an arbitrary folder. ([#1803](https://github.com/WordPress/wordpress-playground/pull/1803))
- Improve documentation. ([#1862](https://github.com/WordPress/wordpress-playground/pull/1862))
- [Website] Fix "undefined" as className. ([#1870](https://github.com/WordPress/wordpress-playground/pull/1870))

### Contributors

The following contributors merged PRs in this release:

@adamziel @ajotka @bgrgicak @brandonpayton @dd32 @n8finch

## [v0.9.46] (2024-10-07)

### Enhancements

- Webapp upgrade protocol: Disable HTTP caching and reload other browser tabs to prevent fatal errors after new deployments. ([#1822](https://github.com/WordPress/wordpress-playground/pull/1822))

### Documentation

- Docs: Disable localeDropdown until more pages are translated. ([#1824](https://github.com/WordPress/wordpress-playground/pull/1824))
- Docs: Review playground documentation translations page. ([#1826](https://github.com/WordPress/wordpress-playground/pull/1826))
- Docs: Playground PR previews through GitHub actions. ([#1825](https://github.com/WordPress/wordpress-playground/pull/1825))

### Website

- Use site slug as a stable scope. ([#1839](https://github.com/WordPress/wordpress-playground/pull/1839))
- Close Playground Manager by default. ([#1831](https://github.com/WordPress/wordpress-playground/pull/1831))
- Fix go-to-site menu items to reveal site view. ([#1833](https://github.com/WordPress/wordpress-playground/pull/1833))

### Various

- Add Install instructions to the Playwright README. ([#1837](https://github.com/WordPress/wordpress-playground/pull/1837))
- Resolve end-to-end failures. ([#1844](https://github.com/WordPress/wordpress-playground/pull/1844))

### Contributors

The following contributors merged PRs in this release:

@adamziel @akirk @brandonpayton @juanmaguitar

## [v0.9.45] (2024-09-30)

### Blueprints

- Translate GitHub.com file URLs into CORS-accessible raw.githubusercontent.com. ([#1810](https://github.com/WordPress/wordpress-playground/pull/1810))

### Tools

- [UX] Stored Playgrounds (no more data loss), multiple Playgrounds, UI WebApp Redesign. ([#1731](https://github.com/WordPress/wordpress-playground/pull/1731))

### Documentation

- Docs: Translation i18n messages - JSON files. ([#1807](https://github.com/WordPress/wordpress-playground/pull/1807))

### Website

- Prevent creation of two temporary sites. ([#1817](https://github.com/WordPress/wordpress-playground/pull/1817))
- Stop address bar from adding trailing slash to query params. ([#1820](https://github.com/WordPress/wordpress-playground/pull/1820))

### Bug Fixes

- Fix broken Playwright tests. ([#1819](https://github.com/WordPress/wordpress-playground/pull/1819))

### Various

- Add Playwright tests for UI redesign changes. ([#1769](https://github.com/WordPress/wordpress-playground/pull/1769))
- Docs: Contributions to translations. ([#1808](https://github.com/WordPress/wordpress-playground/pull/1808))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @juanmaguitar

## [v0.9.44] (2024-09-24)

### Bug Fixes

- Docs: Fix links intro fr. ([#1795](https://github.com/WordPress/wordpress-playground/pull/1795))

### Various

- Add missing functions required to succesfully connect with MySQL DB. ([#1752](https://github.com/WordPress/wordpress-playground/pull/1752))

### Contributors

The following contributors merged PRs in this release:

@jeroenpf @juanmaguitar

## [v0.9.43] (2024-09-23)

### Documentation

- Docs: Better paths for links. ([#1765](https://github.com/WordPress/wordpress-playground/pull/1765))
- Docs: I18n setup. ([#1766](https://github.com/WordPress/wordpress-playground/pull/1766))
- Docs: Remove the outdated "data rependencies" page. ([#1785](https://github.com/WordPress/wordpress-playground/pull/1785))

### Website

- Fix troubleshoot-and-debug link. ([#1782](https://github.com/WordPress/wordpress-playground/pull/1782))

### Various

- Update link for contributor day. ([#1775](https://github.com/WordPress/wordpress-playground/pull/1775))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @juanmaguitar @n8finch

## [v0.9.42] (2024-09-17)

### PHP WebAssembly

- FS: Use the correct rm/rmdir method when moving files between mounts. ([#1770](https://github.com/WordPress/wordpress-playground/pull/1770))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.41] (2024-09-16)

## [v0.9.40] (2024-09-16)

### Enhancements

- Extend allowable resources available via WordPress/WordPress. ([#1721](https://github.com/WordPress/wordpress-playground/pull/1721))

### Tools

- Update actions/upload-artifact version to 4. ([#1748](https://github.com/WordPress/wordpress-playground/pull/1748))

### Documentation

- Docs/Blueprints resources: Grammar and typo fixes. ([#1741](https://github.com/WordPress/wordpress-playground/pull/1741))

### PHP WebAssembly

- @php-wasm/universal : Add Phar support in php-wasm. ([#1716](https://github.com/WordPress/wordpress-playground/pull/1716))

### Website

- Add the `components` package with PathMappingControl. ([#1608](https://github.com/WordPress/wordpress-playground/pull/1608))

### Bug Fixes

- Fix CLI --skipWordPressSetup option. ([#1760](https://github.com/WordPress/wordpress-playground/pull/1760))

### Reliability

- Improve Playground CLI logging and fix quiet mode. ([#1751](https://github.com/WordPress/wordpress-playground/pull/1751))

### Various

- Docs/Guides: Guides introductions and some minor adjustments. ([#1754](https://github.com/WordPress/wordpress-playground/pull/1754))
- Docs/Guides: Normalized and fixed guides links. ([#1756](https://github.com/WordPress/wordpress-playground/pull/1756))
- Docs/Guides: Providing content for your demo. ([#1747](https://github.com/WordPress/wordpress-playground/pull/1747))
- Docs/Guides: WordPress Playground for plugin developers. ([#1750](https://github.com/WordPress/wordpress-playground/pull/1750))
- Docs/Guides: WordPress Playground for theme developers. ([#1732](https://github.com/WordPress/wordpress-playground/pull/1732))
- Docs: Links redirections. ([#1758](https://github.com/WordPress/wordpress-playground/pull/1758))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @juanmaguitar @mho22 @peterwilsoncc

## [v0.9.39] (2024-09-09)

### Bug Fixes

- Use the correct imports in the generated .d.ts files. ([#1742](https://github.com/WordPress/wordpress-playground/pull/1742))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.38] (2024-09-09)

### Internal

- Fix changelog updates for latest doc structure. ([#1734](https://github.com/WordPress/wordpress-playground/pull/1734))

### Various

- Add support for handling symlinks in the request handler. ([#1724](https://github.com/WordPress/wordpress-playground/pull/1724))
- Docs: Playground block in launch section. ([#1722](https://github.com/WordPress/wordpress-playground/pull/1722))
- documentation - Blueprints - Resources: Highlight installPlugin and installTheme steps and most common resouces for them. ([#1733](https://github.com/WordPress/wordpress-playground/pull/1733))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @jeroenpf @juanmaguitar

## [v0.9.37] (2024-09-05)

### PHP WebAssembly

- Add more asyncify-listed PHP functions to fix Studio crash. ([#1729](https://github.com/WordPress/wordpress-playground/pull/1729))

### Website

- Add initial site info view. ([#1701](https://github.com/WordPress/wordpress-playground/pull/1701))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.36] (2024-09-03)

### Bug Fixes

- Fix logger test for inconsistent short month. ([#1727](https://github.com/WordPress/wordpress-playground/pull/1727))

### Reliability

- Avoid errors due to log message formatting. ([#1726](https://github.com/WordPress/wordpress-playground/pull/1726))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.35] (2024-08-29)

### Enhancements

- Allow specifying a WordPres/WordPress branch and pulling from GitHub. ([#1705](https://github.com/WordPress/wordpress-playground/pull/1705))

### PHP WebAssembly

- Fix: Exit http server on php exit. ([#1714](https://github.com/WordPress/wordpress-playground/pull/1714))

### Various

- Enable networking for WordPress and Gutenberg PR viewers. ([#1715](https://github.com/WordPress/wordpress-playground/pull/1715))

### Contributors

The following contributors merged PRs in this release:

@ironprogrammer @kozer @peterwilsoncc

## [v0.9.34] (2024-08-28)

### PHP WebAssembly

- @php-wasm/node: Publish index.d.ts. ([#1713](https://github.com/WordPress/wordpress-playground/pull/1713))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.33] (2024-08-28)

### Internal

- @php-wasm/util: Publish TypeScript types. ([#1711](https://github.com/WordPress/wordpress-playground/pull/1711))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.32] (2024-08-26)

### Website

- Make the site switcher work again. ([#1698](https://github.com/WordPress/wordpress-playground/pull/1698))
- WebApp Redesign: Interact with sites list via redux. ([#1679](https://github.com/WordPress/wordpress-playground/pull/1679))
- deployment: Fix builder redirect. ([#1696](https://github.com/WordPress/wordpress-playground/pull/1696))

### Bug Fixes

- Docs: Fix typo and replace en dash with hyphen for consistency. ([#1702](https://github.com/WordPress/wordpress-playground/pull/1702))
- Fix broken documentation links. ([#1694](https://github.com/WordPress/wordpress-playground/pull/1694))
- Remove Playground branding from site list. ([#1700](https://github.com/WordPress/wordpress-playground/pull/1700))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @eliot-akira @mirka

## [v0.9.31] (2024-08-20)

### Enhancements

#### Boot Flow

- A boot() method to explicitly initialize the PHP worker. ([#1669](https://github.com/WordPress/wordpress-playground/pull/1669))

### Website

- Fix builder redirect. ([#1693](https://github.com/WordPress/wordpress-playground/pull/1693))

### Internal

- Avoid GH board automation permissions error. ([#1691](https://github.com/WordPress/wordpress-playground/pull/1691))
- Refresh sqlite-database-integration from develop branch. ([#1692](https://github.com/WordPress/wordpress-playground/pull/1692))

### Bug Fixes

#### Boot Flow

- Fix sqlite-database-integration rename fatal. ([#1695](https://github.com/WordPress/wordpress-playground/pull/1695))

#### Documentation

- Docs: Fix links to proper pages. ([#1690](https://github.com/WordPress/wordpress-playground/pull/1690))

### Various

- Documentation structure overhaul. ([#1602](https://github.com/WordPress/wordpress-playground/pull/1602))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @juanmaguitar

## [v0.9.30] (2024-08-19)

### Website

- Ask users to report errors if Playground load fails. ([#1686](https://github.com/WordPress/wordpress-playground/pull/1686))

### Bug Fixes

- Avoid Blueprint schema formatting changes by build. ([#1685](https://github.com/WordPress/wordpress-playground/pull/1685))

### Various

- [Website] Improves the messaging around exporting a zip if needed, when connecting to GitHub. ([#1689](https://github.com/WordPress/wordpress-playground/pull/1689))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton @jonathanbossenger

## [v0.9.29] (2024-08-12)

### Tools

- Add max-len rule. ([#1613](https://github.com/WordPress/wordpress-playground/pull/1613))

### Experiments

#### GitHub integration

- Add site manager view and sidebar. ([#1661](https://github.com/WordPress/wordpress-playground/pull/1661))
- Add sites from the site manager. ([#1680](https://github.com/WordPress/wordpress-playground/pull/1680))

### PHP WebAssembly

- Offline mode end-to-end tests. ([#1648](https://github.com/WordPress/wordpress-playground/pull/1648))

### Website

- Add nice redirects for the new documentation site. ([#1681](https://github.com/WordPress/wordpress-playground/pull/1681))
- Fix site manager button styles. ([#1676](https://github.com/WordPress/wordpress-playground/pull/1676))

### Bug Fixes

- Revert "Offline mode end-to-end tests". ([#1673](https://github.com/WordPress/wordpress-playground/pull/1673))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v0.9.28] (2024-08-05)

### Blueprints

- Add support for loading wpCli without running blueprint steps. ([#1629](https://github.com/WordPress/wordpress-playground/pull/1629))

### Documentation

- Blueprints: Add resetData step to documentation. ([#1658](https://github.com/WordPress/wordpress-playground/pull/1658))
- Docs: Redirect from /docs to https://wordpress.github.io/wordpress-playground. ([#1671](https://github.com/WordPress/wordpress-playground/pull/1671))

### Website

- Suppress unavoidable Deprecated notices - Networking. ([#1660](https://github.com/WordPress/wordpress-playground/pull/1660))
- UI: Explain the Logs modal. ([#1666](https://github.com/WordPress/wordpress-playground/pull/1666))

#### Blueprints

- Precompile Ajv Blueprint validator to avoid CSP issues. ([#1649](https://github.com/WordPress/wordpress-playground/pull/1649))

### Internal

- Reinstantiate Changelog generation in GitHub CI. ([#1657](https://github.com/WordPress/wordpress-playground/pull/1657))

### Various

- Rollback artifact creation to enable downloading a pre-built package …. ([#1624](https://github.com/WordPress/wordpress-playground/pull/1624))
- Update WordPress packages. ([#1672](https://github.com/WordPress/wordpress-playground/pull/1672))
- Update `ws` package version to fix DOS vulnerability. ([#1635](https://github.com/WordPress/wordpress-playground/pull/1635))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @PiotrPress

## [v0.9.27] (2024-07-29)

### Enhancements

- Support offline mode after the first Playground page load. ([#1643](https://github.com/WordPress/wordpress-playground/pull/1643))

### Devrel

- Remove puzzle app package. ([#1642](https://github.com/WordPress/wordpress-playground/pull/1642))

### PHP WebAssembly

- Cache Playground assets to enable offline support. ([#1535](https://github.com/WordPress/wordpress-playground/pull/1535))
- Rotate PHP runtime after runtime crash. ([#1628](https://github.com/WordPress/wordpress-playground/pull/1628))
- Throw error when PHP run() receives no code to run. ([#1646](https://github.com/WordPress/wordpress-playground/pull/1646))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton

## [v0.9.26] (2024-07-22)

### Blueprints

- Add missing blueprints library dep. ([#1640](https://github.com/WordPress/wordpress-playground/pull/1640))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.25] (2024-07-22)

### Tools

- Make sure NPM packages declare dependencies. ([#1639](https://github.com/WordPress/wordpress-playground/pull/1639))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.24] (2024-07-22)

### Bug Fixes

- Fix plugin-proxy response codes. ([#1636](https://github.com/WordPress/wordpress-playground/pull/1636))
- Stop publishing @wp-playground/wordpress-builds package. ([#1637](https://github.com/WordPress/wordpress-playground/pull/1637))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton

## [v0.9.23] (2024-07-22)

### PHP WebAssembly

- Route requests more like a normal web server. ([#1539](https://github.com/WordPress/wordpress-playground/pull/1539))

### Website

- Remove old, unused website deployment workflow. ([#1633](https://github.com/WordPress/wordpress-playground/pull/1633))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.22] (2024-07-19)

### Bug Fixes

- Remove WP 6.2 support after WP 6.6 release. ([#1632](https://github.com/WordPress/wordpress-playground/pull/1632))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.9.21] (2024-07-19)

### Website

- Fix manifest.json URLs. ([#1615](https://github.com/WordPress/wordpress-playground/pull/1615))

### Internal

- Fix joinPaths root edge case. ([#1620](https://github.com/WordPress/wordpress-playground/pull/1620))

### Various

- Disable PHP 7.0 and 7.1 version switcher end-to-end tests. ([#1626](https://github.com/WordPress/wordpress-playground/pull/1626))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton

## [v0.9.20] (2024-07-16)

### Enhancements

#### Boot Flow

- Backfill the assets removed from minified WordPress bundles. ([#1604](https://github.com/WordPress/wordpress-playground/pull/1604))
- Register service worker before spawning the worker thread. ([#1606](https://github.com/WordPress/wordpress-playground/pull/1606))

### Website

- Disable website features that don't work while offline. ([#1607](https://github.com/WordPress/wordpress-playground/pull/1607))
- Generate a list of assets to cache for offline support. ([#1573](https://github.com/WordPress/wordpress-playground/pull/1573))

### Internal

- Build: Ship the default TypeScript .d.ts declaration files, not rollups. ([#1593](https://github.com/WordPress/wordpress-playground/pull/1593))

### Bug Fixes

#### Boot Flow

- Fix recursive calls to backfillStaticFilesRemovedFromMinifiedBuild. ([#1614](https://github.com/WordPress/wordpress-playground/pull/1614))

### Various

- Add/allow import site gutenberg pr. ([#1610](https://github.com/WordPress/wordpress-playground/pull/1610))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @smithjw1

## [v0.9.19] (2024-07-15)

### **Breaking Changes**

- Set web worker startup options with messages instead of query strings. ([#1574](https://github.com/WordPress/wordpress-playground/pull/1574))

### Blueprints

- Add an Import Theme Starter Content step. ([#1521](https://github.com/WordPress/wordpress-playground/pull/1521))
- Add setSiteLanguage step to change the language. ([#1538](https://github.com/WordPress/wordpress-playground/pull/1538))
- Mark shorthand properties as stable, not deprecated. ([#1594](https://github.com/WordPress/wordpress-playground/pull/1594))

### Documentation

- Add Blueprint 101 to Documentation. ([#1556](https://github.com/WordPress/wordpress-playground/pull/1556))

### PHP WebAssembly

#### Website

- Download all WordPress assets on boot. ([#1532](https://github.com/WordPress/wordpress-playground/pull/1532))

### Website

- PHP CORS Proxy. ([#1546](https://github.com/WordPress/wordpress-playground/pull/1546))

### Various

- Revert "Set web worker startup options with messages instead of query strings". ([#1605](https://github.com/WordPress/wordpress-playground/pull/1605))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @bph @dd32

## [v0.9.18] (2024-07-09)

### Website

- Remove the unused isSupportedWordPressVersion export. ([#1592](https://github.com/WordPress/wordpress-playground/pull/1592))

### Internal

- Build: Polyfill \_\_dirname in php-wam/node ESM via banner option. ([#1591](https://github.com/WordPress/wordpress-playground/pull/1591))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.16] (2024-07-09)

### Internal

- Build: Source external deps from package.json. ([#1590](https://github.com/WordPress/wordpress-playground/pull/1590))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.15] (2024-07-09)

### Internal

- Build: Use regular expressions to mark packages as external. ([#1589](https://github.com/WordPress/wordpress-playground/pull/1589))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.14] (2024-07-09)

### Devrel

- Remove Puzzle app from the Playground website. ([#1588](https://github.com/WordPress/wordpress-playground/pull/1588))

### Internal

- Vite build: Mark all imported modules as external to avoid bundling them with released packages. ([#1586](https://github.com/WordPress/wordpress-playground/pull/1586))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v0.9.13] (2024-07-08)

### PHP WebAssembly

- php-wasm/node: Ship as ESM and CJS. ([#1585](https://github.com/WordPress/wordpress-playground/pull/1585))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.12] (2024-07-08)

## [v0.9.11] (2024-07-08)

### PHP WebAssembly

- Build: Treat all dependencies of php-wasm/node as external. ([#1584](https://github.com/WordPress/wordpress-playground/pull/1584))

### Various

- Autopublish npm packages every week. ([#1542](https://github.com/WordPress/wordpress-playground/pull/1542))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.10] (2024-07-08)

### Internal

- Revert "Use NPM for publishing packages instead of Lerna ". ([#1582](https://github.com/WordPress/wordpress-playground/pull/1582))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.9] (2024-07-08)

### Internal

- Use NPM for publishing packages instead of Lerna. ([#1581](https://github.com/WordPress/wordpress-playground/pull/1581))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.9.4] (2024-07-03)

### Documentation

- Update the Blueprint data format doc. ([#1510](https://github.com/WordPress/wordpress-playground/pull/1510))

### Contributors

The following contributors merged PRs in this release:

@ndiego

## [v0.9.3] (2024-07-03)

### Tools

#### Blueprints

- Importing regression fix – support old exported Playground ZIPs. ([#1569](https://github.com/WordPress/wordpress-playground/pull/1569))

### Documentation

- Add GitHub development instructions. ([#1551](https://github.com/WordPress/wordpress-playground/pull/1551))

### Internal

- Meta: GitHub Boards Automation. ([#1549](https://github.com/WordPress/wordpress-playground/pull/1549))
- Meta: GitHub-sourced Mindmap. ([#1559](https://github.com/WordPress/wordpress-playground/pull/1559))

###

- Add cache version number. ([#1541](https://github.com/WordPress/wordpress-playground/pull/1541))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak

## [v0.9.1] (2024-06-26)

### PHP WebAssembly

- Networking access: Fix wp_http_supports() to work without the kitchen-sink extension bundle. ([#1504](https://github.com/WordPress/wordpress-playground/pull/1504))
- Networking: Remove CORS workarounds for WordPress.org API. ([#1511](https://github.com/WordPress/wordpress-playground/pull/1511))
- Backfill remote asset listing when needed. ([#1531](https://github.com/WordPress/wordpress-playground/pull/1531))

### Website

- Remove "small window mode". ([#1540](https://github.com/WordPress/wordpress-playground/pull/1540))
- Detect actual, loaded WP version. ([#1503](https://github.com/WordPress/wordpress-playground/pull/1503))

### Various

- Remove deprecation note from shorthand steps. ([#1507](https://github.com/WordPress/wordpress-playground/pull/1507))
- Remove trailing semicolon from example URL for loading playground with network access. ([#1520](https://github.com/WordPress/wordpress-playground/pull/1520))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bph @brandonpayton @dd32 @oskosk

## [v0.7.20] (2024-05-21)

### **Breaking Changes**

- [Breaking] Refactor PHP.ini management, remove php.setPhpIniPath() and php.setPhpIniEntry(). ([#1423](https://github.com/WordPress/wordpress-playground/pull/1423))

### Enhancements

- CLI: Distinguish between mount and mountBeforeInstall options. ([#1410](https://github.com/WordPress/wordpress-playground/pull/1410))
- CLI: Support fetching WordPress zips from custom URLs. ([#1415](https://github.com/WordPress/wordpress-playground/pull/1415))
- Introduce a new @wp-playground/common package to avoid circular depencies. ([#1387](https://github.com/WordPress/wordpress-playground/pull/1387))
- Website: Ship the SQLite database integration plugin. ([#1418](https://github.com/WordPress/wordpress-playground/pull/1418))

#### Boot Flow

- Playground CLI: Don't create /wordpress/wp-config.php on boot. ([#1407](https://github.com/WordPress/wordpress-playground/pull/1407))

### Blueprints

- Define constants in auto_prepend_file, silence warnings related to redefining those constants. ([#1400](https://github.com/WordPress/wordpress-playground/pull/1400))
- Detect silent failures when activating plugins and theme. ([#1436](https://github.com/WordPress/wordpress-playground/pull/1436))
- Re-activate single-file plugins when enabling a multisite. ([#1435](https://github.com/WordPress/wordpress-playground/pull/1435))
- Throw an error when activating a theme or plugin that doesn't exist. ([#1391](https://github.com/WordPress/wordpress-playground/pull/1391))
- Write sunrise.php to /internal in enableMultisite step. ([#1401](https://github.com/WordPress/wordpress-playground/pull/1401))

### Tools

- Add VSCode branch protection. ([#1408](https://github.com/WordPress/wordpress-playground/pull/1408))
- Show error log if Playground fails to start. ([#1336](https://github.com/WordPress/wordpress-playground/pull/1336))

#### Blueprints

- Unzip: Only delete a temporary zip file after unzipping, do not delete the original zip. ([#1412](https://github.com/WordPress/wordpress-playground/pull/1412))

#### GitHub integration

- GitHub export: Create new commits in your fork when writing to the upstream repo isn't allowed. ([#1392](https://github.com/WordPress/wordpress-playground/pull/1392))

#### Import/Export

- Support wp_crop_image in import wxr. ([#1357](https://github.com/WordPress/wordpress-playground/pull/1357))

### Devrel

- Add puzzle API. ([#1372](https://github.com/WordPress/wordpress-playground/pull/1372))

### Documentation

- Docs: Use step function names instead of TypeScript type names. ([#1373](https://github.com/WordPress/wordpress-playground/pull/1373))
- Updated the GitHub issue link to open in a new tab. ([#1353](https://github.com/WordPress/wordpress-playground/pull/1353))
- Use step id name. ([#1377](https://github.com/WordPress/wordpress-playground/pull/1377))

### Experiments

- Explore: Setup SQLite database integration without creating wp-content/db.php. ([#1382](https://github.com/WordPress/wordpress-playground/pull/1382))

### PHP WebAssembly

- Add shareable extension-to-MIME-type mapping. ([#1355](https://github.com/WordPress/wordpress-playground/pull/1355))
- Document php ini functions. ([#1430](https://github.com/WordPress/wordpress-playground/pull/1430))
- JSPI: Enable the origin trial on Chrome. ([#1346](https://github.com/WordPress/wordpress-playground/pull/1346))
- PHP: Add libjpeg and libwebp support. ([#1393](https://github.com/WordPress/wordpress-playground/pull/1393))
- PHP: Always set the auto_prepend_file php.ini entry, even when the auto_prepend_file.php file exists. ([#1388](https://github.com/WordPress/wordpress-playground/pull/1388))
- PHP: Move internal shared directories to /internal/shared. ([#1386](https://github.com/WordPress/wordpress-playground/pull/1386))
- PHP: Remove mentions of a custom PHP extension. ([#1422](https://github.com/WordPress/wordpress-playground/pull/1422))
- PHP: Remove the MODE_EVAL_CODE execution mode. ([#1433](https://github.com/WordPress/wordpress-playground/pull/1433))
- PHP: Support php.mv() between devices via recursive copy. ([#1411](https://github.com/WordPress/wordpress-playground/pull/1411))
- PHP: Use /internal/shared/php.ini by default. ([#1419](https://github.com/WordPress/wordpress-playground/pull/1419))
- PHP: Use auto_prepend_file to preload mu-plugins (instead of creating them in wp-content/mu-plugins). ([#1366](https://github.com/WordPress/wordpress-playground/pull/1366))

### Website

- Improve log modal styles, a11y, error message wording. ([#1369](https://github.com/WordPress/wordpress-playground/pull/1369))
- Move puzzle app to a Playground package. ([#1385](https://github.com/WordPress/wordpress-playground/pull/1385))
- Add secrets on-demand for more endpoints. ([#1362](https://github.com/WordPress/wordpress-playground/pull/1362))
- Boot: Move WordPress zip extraction logic to a common unzipWordPress() utility. ([#1427](https://github.com/WordPress/wordpress-playground/pull/1427))
- Derive MIME types for PHP served files from shared JSON. ([#1360](https://github.com/WordPress/wordpress-playground/pull/1360))
- Fix constant names for GH export oauth. ([#1378](https://github.com/WordPress/wordpress-playground/pull/1378))
- Playground Boot: Align the boot process between remote.html and CLI. ([#1389](https://github.com/WordPress/wordpress-playground/pull/1389))
- Remote.html: Install WordPress if it isn't installed yet. ([#1425](https://github.com/WordPress/wordpress-playground/pull/1425))
- Remote.html: Preload the SQLite database plugin, but only execute it if there's no custom db.php inside wp-content. ([#1424](https://github.com/WordPress/wordpress-playground/pull/1424))
- Simplify website deployment workflows. ([#1404](https://github.com/WordPress/wordpress-playground/pull/1404))
- Update rsync command to clean up more completely. ([#1361](https://github.com/WordPress/wordpress-playground/pull/1361))

#### Blueprints

- Provide non-gzipped wp-cli.phar file with website build. ([#1406](https://github.com/WordPress/wordpress-playground/pull/1406))
- Simplify runPhpWithZipFunctions() setup. ([#1434](https://github.com/WordPress/wordpress-playground/pull/1434))

### Internal

- Fix changelog automation. ([#1413](https://github.com/WordPress/wordpress-playground/pull/1413))

### Bug Fixes

- Add name to Puzzle package. ([#1443](https://github.com/WordPress/wordpress-playground/pull/1443))
- Fixed images not loading on the page. ([#1352](https://github.com/WordPress/wordpress-playground/pull/1352))
- Restore nightly wordpress build. ([#1437](https://github.com/WordPress/wordpress-playground/pull/1437))

### Reliability

- Disable console logging when running tests. ([#1368](https://github.com/WordPress/wordpress-playground/pull/1368))

###

- Lint: Disable console warnings for paths where they're not useful. ([#1421](https://github.com/WordPress/wordpress-playground/pull/1421))

### Various

- Add links to kitchen sink (PHP extensions), networking. ([#1363](https://github.com/WordPress/wordpress-playground/pull/1363))
- Reorganize and update documentation. ([#1354](https://github.com/WordPress/wordpress-playground/pull/1354))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @flexseth @ironnysh @josevarghese

## [v0.7.15] (2024-04-30)

### Website

- Avoid edge-caching conditionally redirected resources. ([#1351](https://github.com/WordPress/wordpress-playground/pull/1351))
- Fix deploy-time check for file with PHP-handled redirect. ([#1350](https://github.com/WordPress/wordpress-playground/pull/1350))

### Contributors

The following contributors merged PRs in this release:

@brandonpayton

## [v0.7.10] (2024-04-30)

### PHP WebAssembly

- PHP.wasm Node: Revert a part of #1289, do not import a .wasm file. ([#1348](https://github.com/WordPress/wordpress-playground/pull/1348))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.7.5] (2024-04-30)

### Internal

- Meta: Move the minified WordPress to the new `@wp-playground/wordpress-builds` package. ([#1343](https://github.com/WordPress/wordpress-playground/pull/1343))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.7.3] (2024-04-29)

### PHP WebAssembly

- Playground CLI. ([#1289](https://github.com/WordPress/wordpress-playground/pull/1289))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.7.2] (2024-04-29)

### **Breaking Changes**

- PHP: Remove setSapiName, setPhpIniEntry, setPhpIniPath methods from the remote PHP API client. ([#1321](https://github.com/WordPress/wordpress-playground/pull/1321))
- Remove the wp-playground/node package. ([#1323](https://github.com/WordPress/wordpress-playground/pull/1323))

#### PHP WebAssembly

- Breaking: Loopback Request Support. ([#1287](https://github.com/WordPress/wordpress-playground/pull/1287))

### Tools

- Centralize log storage. ([#1315](https://github.com/WordPress/wordpress-playground/pull/1315))

### Documentation

- Link to Installing Nx Globally in the README. ([#1325](https://github.com/WordPress/wordpress-playground/pull/1325))

### PHP WebAssembly

- Add PHPResponse.forHttpCode() shorthand. ([#1322](https://github.com/WordPress/wordpress-playground/pull/1322))
- Asyncify: List ZEND_FETCH_OBJ_R_SPEC_CV_CV_HANDLER. ([#1342](https://github.com/WordPress/wordpress-playground/pull/1342))
- Curl extension for the Node.js build of PHP.wasm. ([#1273](https://github.com/WordPress/wordpress-playground/pull/1273))
- Explore curl support. ([#1133](https://github.com/WordPress/wordpress-playground/pull/1133))
- PHP Process Manager. ([#1301](https://github.com/WordPress/wordpress-playground/pull/1301))
- PHPProcessManager: Clear nextInstance when the concurrency limit is exhausted. ([#1324](https://github.com/WordPress/wordpress-playground/pull/1324))
- Spawn handler: Wrap the program call with try/catch, exit gracefully on error. ([#1320](https://github.com/WordPress/wordpress-playground/pull/1320))

### Website

- Add initial workflow for deploying the website to WP Cloud. ([#1293](https://github.com/WordPress/wordpress-playground/pull/1293))
- Eliminate 404s due to nested files-to-serve-via-php dir. ([#1333](https://github.com/WordPress/wordpress-playground/pull/1333))
- Stop WP rewrite rules from matching files like wp-admin.css. ([#1317](https://github.com/WordPress/wordpress-playground/pull/1317))
- Stop using PHP to serve most static files on WP Cloud. ([#1331](https://github.com/WordPress/wordpress-playground/pull/1331))
- WP Cloud: Relay secrets for error logger. ([#1337](https://github.com/WordPress/wordpress-playground/pull/1337))

#### Documentation

- Document WP Cloud website setup. ([#1338](https://github.com/WordPress/wordpress-playground/pull/1338))

### Reliability

- Add log methods, log handlers, and separate log collection. ([#1264](https://github.com/WordPress/wordpress-playground/pull/1264))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @juanmaguitar @mho22

## [v0.7.1] (2024-04-24)

## [v0.7.0] (2024-04-24)

### **Breaking Changes**

#### PHP WebAssembly

- Breaking: Remove PHPBrowser. ([#1302](https://github.com/WordPress/wordpress-playground/pull/1302))

### Enhancements

- Bump TypeScript to 5.4.5. ([#1299](https://github.com/WordPress/wordpress-playground/pull/1299))
- Semaphore: Add timeout option. ([#1300](https://github.com/WordPress/wordpress-playground/pull/1300))

### Blueprints

- Builder: Fix stuck loader bar. ([#1284](https://github.com/WordPress/wordpress-playground/pull/1284))
- Remove setPhpIniEntry step. ([#1288](https://github.com/WordPress/wordpress-playground/pull/1288))

### Tools

#### GitHub integration

- GitHub: Don't delete all the files when exporting a theme. ([#1308](https://github.com/WordPress/wordpress-playground/pull/1308))
- Urlencode branch name. ([#1275](https://github.com/WordPress/wordpress-playground/pull/1275))

#### Blueprints

- Blueprints builder: Support ?blueprint-url. ([#1309](https://github.com/WordPress/wordpress-playground/pull/1309))

### Documentation

- Use new learning resources in Playground documentation. ([#1276](https://github.com/WordPress/wordpress-playground/pull/1276))

### PHP WebAssembly

- Browser: Remove setSpawnHandler function from the public API. ([#1303](https://github.com/WordPress/wordpress-playground/pull/1303))
- PHP: Add a cwd argument to hotSwapPHPRuntime(). ([#1304](https://github.com/WordPress/wordpress-playground/pull/1304))
- PHP: Remove addServerGlobalEntry() method, accept $\_SERVER as php.run() property. ([#1286](https://github.com/WordPress/wordpress-playground/pull/1286))
- PHPRequestHandler: Add a generic PHP argument. ([#1310](https://github.com/WordPress/wordpress-playground/pull/1310))
- nit: Clean up after node PHP popen() test. ([#1280](https://github.com/WordPress/wordpress-playground/pull/1280))

### Website

- Add more info to crash reports. ([#1253](https://github.com/WordPress/wordpress-playground/pull/1253))
- Memoize fetch() responses when requesting php.wasm. ([#1306](https://github.com/WordPress/wordpress-playground/pull/1306))
- Progress monitoring: Use a custom instantiateWasm handler to avoid monkey-patching WebAssembly.instantiateStreaming. ([#1305](https://github.com/WordPress/wordpress-playground/pull/1305))
- Remove sandbox attribute from iframe. ([#1313](https://github.com/WordPress/wordpress-playground/pull/1313))
- Service Worker: Fetch credentialless to play more nicely with server caches (#1311). ([#1311](https://github.com/WordPress/wordpress-playground/pull/1311))

### Internal

- Automate Changelog generation after each npm release. ([#1312](https://github.com/WordPress/wordpress-playground/pull/1312))
- CI: Fix intermittent documentation build failures. ([#1307](https://github.com/WordPress/wordpress-playground/pull/1307))

### Bug Fixes

- Add styles to ensure `iframes` are responsive. ([#1267](https://github.com/WordPress/wordpress-playground/pull/1267))
- Docs: Fix the Blueprint example of the Gutenberg PR preview. ([#1268](https://github.com/WordPress/wordpress-playground/pull/1268))
- Docs: Move Steps Shorthands to a separate page to fix Steps TOC. ([#1265](https://github.com/WordPress/wordpress-playground/pull/1265))

### Reliability

- Add network error message. ([#1281](https://github.com/WordPress/wordpress-playground/pull/1281))
- Explore logging to a file. ([#1292](https://github.com/WordPress/wordpress-playground/pull/1292))

### Various

- Add PDF to infer mime type list. ([#1298](https://github.com/WordPress/wordpress-playground/pull/1298))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @ironnysh @peeranat-dan

## [v0.6.16] (2024-04-17)

### Blueprints

- Replace set_current_user call with wp_set_current_user to fix a PHP notice. ([#1262](https://github.com/WordPress/playground/pull/1262))

### Tools

- Install themes and plugins using the ReadableStream API. ([#919](https://github.com/WordPress/playground/pull/919))

### Documentation

- Docs: Update WordPress versions used in the documentation, document using older releases. ([#1235](https://github.com/WordPress/playground/pull/1235))

### PHP WebAssembly

- Filter Requests library to use the Fetch handler. ([#1048](https://github.com/WordPress/playground/pull/1048))

- PHP: Handle request errors in PHPRequestHandler, return response code 500. ([#1249](https://github.com/WordPress/playground/pull/1249))
- PHP: Reset exit code before dispatching a request. ([#1251](https://github.com/WordPress/playground/pull/1251))

### Various

- Add documentation for `shorthand` alternatives of Blueprint steps. ([#1261](https://github.com/WordPress/playground/pull/1261))

### Contributors

The following contributors merged PRs in this release:

@adamziel @dd32 @ironnysh @kozer

## [v0.6.15] (2024-04-16)

### Blueprints

- Add ifAlreadyInstalled to installPlugin and installTheme steps. ([#1244](https://github.com/WordPress/playground/pull/1244))
- Support a landingPage value without the initial slash. ([#1227](https://github.com/WordPress/playground/pull/1227))

### PHP WebAssembly

- Investigate OOB: Run unit tests with instrumented PHP 8.0 code. ([#1220](https://github.com/WordPress/playground/pull/1220))
- Unit tests: Restore site-data.spec.ts. ([#1194](https://github.com/WordPress/playground/pull/1194))
- Web PHP: Increase memory limit to 256 M. ([#1232](https://github.com/WordPress/playground/pull/1232))

### Website

- Browser: Display PHP output when Fatal Error is trigerred. ([#1234](https://github.com/WordPress/playground/pull/1234))
- Fix accessibility issues found by Axe. ([#1246](https://github.com/WordPress/playground/pull/1246))
- Request Handler: Urldecode the requested path. ([#1228](https://github.com/WordPress/playground/pull/1228))

### Bug Fixes

- fix: Set required engine version to 18.18.0. ([#1214](https://github.com/WordPress/playground/pull/1214))

### Various

- Blueprints/json example. ([#1188](https://github.com/WordPress/playground/pull/1188))
- Doc: Update 01-index.md. ([#1216](https://github.com/WordPress/playground/pull/1216))
- Move DefineSiteUrlStep doc warning so it displays in documentation. ([#1245](https://github.com/WordPress/playground/pull/1245))
- Updated link to native WordPress importer. ([#1243](https://github.com/WordPress/playground/pull/1243))
- documentation update proposal: Provide more info on features, extensions?. ([#1208](https://github.com/WordPress/playground/pull/1208))
- php-wasm/node: Update express to newest version, and move it to devDependencies. ([#1218](https://github.com/WordPress/playground/pull/1218))

### Contributors

The following contributors merged PRs in this release:

@adamziel @artpi @bph @brandonpayton @eliot-akira @flexseth @ironnysh @kirjavascript

## [v0.6.14] (2024-04-11)

### Bug Fixes

- Revert changes to the documentation build. ([#1226](https://github.com/WordPress/playground/pull/1226))

### Reliability

- Update error modal description label. ([#1224](https://github.com/WordPress/playground/pull/1224))

### Various

- Try memory leak workaround with zeroed mem. ([#1229](https://github.com/WordPress/playground/pull/1229))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton

## [v0.6.13] (2024-04-10)

### PHP WebAssembly

- Try to repro memory out of bounds errors in CI. ([#1199](https://github.com/WordPress/playground/pull/1199))

### Bug Fixes

- Fix docs-site build. ([#1222](https://github.com/WordPress/playground/pull/1222))

### Contributors

The following contributors merged PRs in this release:

@bgrgicak @brandonpayton

## [v0.6.11] (2024-04-09)

### Tools

- Avoid Service Worker update issues on localhost. ([#1209](https://github.com/WordPress/playground/pull/1209))

#### Import/Export

- importWxr: Preserve backslashes in the imported content. ([#1213](https://github.com/WordPress/playground/pull/1213))

### PHP WebAssembly

- Catch DNS errors to avoid unhandled exceptions. ([#1215](https://github.com/WordPress/playground/pull/1215))

- Revert "Avoid partial munmap memory leak". ([#1195](https://github.com/WordPress/playground/pull/1195))
- Try to repro memory out of bounds errors in CI. ([#1198](https://github.com/WordPress/playground/pull/1198))

### Various

- Adjust link to LICENSE file. ([#1210](https://github.com/WordPress/playground/pull/1210))
- Try to reproduce the memory access error with files from 096a017. ([#1212](https://github.com/WordPress/playground/pull/1212))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @emmanuel-ferdman @fluiddot

## [v0.6.10] (2024-04-04)

### Blueprints

- Rename importFile to importWxr, switch to humanmade/WordPress importer. ([#1192](https://github.com/WordPress/playground/pull/1192))

### Tools

#### Blueprints

- Explorations: Stream API. ([#851](https://github.com/WordPress/playground/pull/851))

### PHP WebAssembly

- Avoid partial munmap memory leak. ([#1189](https://github.com/WordPress/playground/pull/1189))

### Website

- Make kitchen sink extension bundle the default. ([#1191](https://github.com/WordPress/playground/pull/1191))

### Bug Fixes

- Fix cross-device mv by switching to copy. ([#846](https://github.com/WordPress/playground/pull/846))

### Contributors

The following contributors merged PRs in this release:

@adamziel @brandonpayton @seanmorris

## [v0.6.9] (2024-04-03)

### Tools

- Devex: Expose window.playground for quick testing and debugging. ([#1125](https://github.com/WordPress/playground/pull/1125))

#### GitHub integration

- Website: Query API options to preconfigure the GitHub export form. ([#1174](https://github.com/WordPress/playground/pull/1174))

### Documentation

- Update the wp-cli step code example. ([#1140](https://github.com/WordPress/playground/pull/1140))

### PHP WebAssembly

- Add PHP iterator and yield support. ([#1181](https://github.com/WordPress/playground/pull/1181))
- Fix fileinfo support. ([#1179](https://github.com/WordPress/playground/pull/1179))
- Fix mbregex support. ([#1155](https://github.com/WordPress/playground/pull/1155))
- PHP.run(): Throw JS exception on runtime error, remove throwOnError flag. ([#1137](https://github.com/WordPress/playground/pull/1137))

### Website

- Add error report modal. ([#1102](https://github.com/WordPress/playground/pull/1102))
- Ensure PromiseRejectionEvent has reason before logging it. ([#1150](https://github.com/WordPress/playground/pull/1150))
- Request handler: Remove everything after # from the URL. ([#1126](https://github.com/WordPress/playground/pull/1126))
- Web: Make the "Apply changes" button work in Playground settings form. ([#1122](https://github.com/WordPress/playground/pull/1122))

#### Plugin proxy

- Allow requests to WordPress.org. ([#1154](https://github.com/WordPress/playground/pull/1154))

### Internal

- Refresh WordPress with the latest SQLite integration plugin. ([#1151](https://github.com/WordPress/playground/pull/1151))

### Bug Fixes

- Fix typo in blueprints/public/schema-readme.md. ([#1134](https://github.com/WordPress/playground/pull/1134))
- Priority: Fix broken link to VS Code extension. ([#1141](https://github.com/WordPress/playground/pull/1141))

### Various

- Docs/update - Add implied step. ([#1144](https://github.com/WordPress/playground/pull/1144))
- Give brandonpayton permission to run Playground GH workflows. ([#1139](https://github.com/WordPress/playground/pull/1139))
- Logger API: Add rate limiting. ([#1142](https://github.com/WordPress/playground/pull/1142))
- Remove `--disable-all` configuration option in PHP compile process. ([#1132](https://github.com/WordPress/playground/pull/1132))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @brandonpayton @flexseth @jblz @mho22

## [v0.6.8] (2024-03-21)

### Blueprints

- Allow optional metadata. ([#1103](https://github.com/WordPress/playground/pull/1103))

### Tools

- Add VSCode Chrome debugging support. ([#1088](https://github.com/WordPress/playground/pull/1088))
- Website: Support Base64-encoding Blueprints passed in the URL. ([#1091](https://github.com/WordPress/playground/pull/1091))

### Documentation

- Docs: Expand Details section. ([#1109](https://github.com/WordPress/playground/pull/1109))
- Update activate-theme.ts to use `themeFolderName`. ([#1119](https://github.com/WordPress/playground/pull/1119))

### PHP WebAssembly

- Blueprints: Explore switching to the PHP implementation. ([#1051](https://github.com/WordPress/playground/pull/1051))
- Explore weird register_shutdown_function behavior. ([#1099](https://github.com/WordPress/playground/pull/1099))
- Fix post_message_to_js memory out of bounds. ([#1114](https://github.com/WordPress/playground/pull/1114))
- Fix shutdown errors. ([#1104](https://github.com/WordPress/playground/pull/1104))
- Fixing build regression [BISON COMPILE]. ([#871](https://github.com/WordPress/playground/pull/871))
- PHP : Set appropriate SCRIPT variables in $\_SERVER superglobal. ([#1092](https://github.com/WordPress/playground/pull/1092))

### Website

- Add logger API. ([#1113](https://github.com/WordPress/playground/pull/1113))
- Add multisite rewrite rules. ([#1083](https://github.com/WordPress/playground/pull/1083))
- Service worker: Improve error reporting in non-secure contexts. ([#1098](https://github.com/WordPress/playground/pull/1098))

### Bug Fixes

- Fix experimental notice in FF ESR. ([#1117](https://github.com/WordPress/playground/pull/1117))
- Fix php bison dep for building on non-arm64 architectures. ([#1115](https://github.com/WordPress/playground/pull/1115))

### Reliability

- Add fatal errror listener. ([#1095](https://github.com/WordPress/playground/pull/1095))

### Various

- Update examples and demos in the documentation. ([#1107](https://github.com/WordPress/playground/pull/1107))

### Contributors

The following contributors merged PRs in this release:

@0aveRyan @adamziel @bgrgicak @brandonpayton @ironnysh @mho22 @seanmorris @StevenDufresne

## [v0.6.7] (2024-03-06)

### Website

- Node polyfills: Only apply them in Node.js, not in web browsers. ([#1089](https://github.com/WordPress/playground/pull/1089))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.6.6] (2024-03-06)

### Website

- Comlink API: Pass the context argument to windowEndpoint, not wrap. ([#1087](https://github.com/WordPress/playground/pull/1087))
- Fix: Playground not starting due to a race condition. ([#1084](https://github.com/WordPress/playground/pull/1084))
- Hide the "This is experimental WordPress" notice on click. ([#1082](https://github.com/WordPress/playground/pull/1082))
- Set the API context when using Comlink.wrap(). ([#1085](https://github.com/WordPress/playground/pull/1085))

### Contributors

The following contributors merged PRs in this release:

@adamziel

## [v0.6.5] (2024-03-05)

### Tools

#### Plugin proxy

- Add Sensei to the allowed repositories for plugin proxy. ([#1079](https://github.com/WordPress/playground/pull/1079))

#### Blueprints

- Snapshot Import Protocol v1. ([#1007](https://github.com/WordPress/playground/pull/1007))

### Internal

- Build the php-wasm/util package as both ESM and CJS. ([#1081](https://github.com/WordPress/playground/pull/1081))

### Reliability

#### Blueprints

- Add unit tests to the mkdir step. ([#1029](https://github.com/WordPress/playground/pull/1029))

### Various

- Website query API: Continue plugin installs on error. ([#605](https://github.com/WordPress/playground/pull/605))

### Contributors

The following contributors merged PRs in this release:

@adamziel @eliot-akira @reimic @renatho

## [v0.6.4] (2024-03-04)

### Enhancements

- Add logging support to Playground. ([#1035](https://github.com/WordPress/playground/pull/1035))

### Blueprints

- PHP Blueprints: Display progress. ([#1077](https://github.com/WordPress/playground/pull/1077))
- Set progress caption and communicate failures in the import file step. ([#1034](https://github.com/WordPress/playground/pull/1034))

### Tools

#### Blueprints

- PHP Blueprints demo page. ([#1070](https://github.com/WordPress/playground/pull/1070))
- PHP: Do not prepend a whitespace when encoding body as multipart form data. ([#1033](https://github.com/WordPress/playground/pull/1033))

### PHP WebAssembly

- Fix response header escaping. ([#1050](https://github.com/WordPress/playground/pull/1050))
- Fix: Networking broken when extra PHP extensions are enabled. ([#1045](https://github.com/WordPress/playground/pull/1045))
- PHP.wasm: Yield 0 bytes read on fd_read failure to improve PHP's fread() and feof() behavior. ([#1053](https://github.com/WordPress/playground/pull/1053))
- PHP: Support $env and $cwd proc_open arguments. ([#1064](https://github.com/WordPress/playground/pull/1064))
- Parse shell commands in createSpawnHandler. ([#1065](https://github.com/WordPress/playground/pull/1065))
- Prototype: Spawning PHP sub-processes in Web Workers. ([#1031](https://github.com/WordPress/playground/pull/1031))
- Spawning PHP sub-processes in Web Workers. ([#1069](https://github.com/WordPress/playground/pull/1069))

### Website

- Add Google Analytics events to Playground. ([#1040](https://github.com/WordPress/playground/pull/1040))
- Fix error on reload site click. ([#1041](https://github.com/WordPress/playground/pull/1041))

### Internal

- Rebuild WordPress every 20 minutes, short-circuit if no new version is found. ([#1061](https://github.com/WordPress/playground/pull/1061))
- Rebuild WordPress within an hour of a beta release. ([#1059](https://github.com/WordPress/playground/pull/1059))

### Bug Fixes

- Fix the login message so it doesn't override another. ([#1044](https://github.com/WordPress/playground/pull/1044))

### Various

- Add arguments to default node spawn method. ([#1037](https://github.com/WordPress/playground/pull/1037))
- Add bgrgicak to deployment allowlists. ([#1057](https://github.com/WordPress/playground/pull/1057))
- Allow for CORS requests to api.wordpress.org to pass. ([#1009](https://github.com/WordPress/playground/pull/1009))
- Default URL rewrites to /index.php. ([#1072](https://github.com/WordPress/playground/pull/1072))
- Remove repository specific Code of Conduct. ([#1038](https://github.com/WordPress/playground/pull/1038))
- Ship WordPress 6.5 beta 1. ([#1036](https://github.com/WordPress/playground/pull/1036))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @dd32 @desrosj @johnbillion @mho22

## [v0.6.3] (2024-02-12)

### Blueprints

- Wp-cli step. ([#1017](https://github.com/WordPress/playground/pull/1017))

### PHP WebAssembly

- Calls proc_open two times in a row. ([#1012](https://github.com/WordPress/playground/pull/1012))
- Experiment: Build PHP with OPFS support. ([#1030](https://github.com/WordPress/playground/pull/1030))
- PHP: Pass request body as UInt8Array. ([#1018](https://github.com/WordPress/playground/pull/1018))

### Contributors

The following contributors merged PRs in this release:

@adamziel @mho22

## [v0.6.2] (2024-02-08)

### PHP WebAssembly

- Networking: Swap Requests transports using the http_api_transports instead of patching the Requests library. ([#1004](https://github.com/WordPress/playground/pull/1004))
- Remove `crypto.randomUUID` dependency in favor of a custom function. ([#1016](https://github.com/WordPress/playground/pull/1016))
- Remove x-request-issuer header on cross-origin requests. ([#1010](https://github.com/WordPress/playground/pull/1010))
- Update wp_http_fetch.php. ([#1002](https://github.com/WordPress/playground/pull/1002))

### Website

- Remote.html: Always install the playground mu-plugin. ([#1005](https://github.com/WordPress/playground/pull/1005))

### Various

- 32bit integer workaround. ([#1014](https://github.com/WordPress/playground/pull/1014))
- Test/hello world blueprint. ([#908](https://github.com/WordPress/playground/pull/908))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bgrgicak @jdevalk @sejas @stoph

## [v0.6.1] (2024-02-05)

### Website

#### Blueprints

- Remove the applyWordPressPatches step, enable the Site Health Plugin. ([#1001](https://github.com/WordPress/playground/pull/1001))

### Various

- Add `crypto` to Polyfills improving Blueprint compatibility for Node. ([#1000](https://github.com/WordPress/playground/pull/1000))

### Contributors

The following contributors merged PRs in this release:

@adamziel @sejas

## [v0.6.0] (2024-02-05)

### Enhancements

- Add wp-cli and code editor examples to the demos page. ([#965](https://github.com/WordPress/playground/pull/965))
- WordPress: Preserve PHP attributes and wp-config.php whitespace. ([#964](https://github.com/WordPress/playground/pull/964))

### Blueprints

- Add enableMultisite step. ([#888](https://github.com/WordPress/playground/pull/888))
- Set_current_user to admin before activating plugins and themes. ([#984](https://github.com/WordPress/playground/pull/984))

### Tools

- Use .zip files instead of .data files for loading WordPress. ([#978](https://github.com/WordPress/playground/pull/978))

#### Blueprints

- Throw on failure. ([#982](https://github.com/WordPress/playground/pull/982))

#### PHP WebAssembly

- Support wp-cli in the browser. ([#957](https://github.com/WordPress/playground/pull/957))

### PHP WebAssembly

- Correcting OOB & Prevent Crash on Saving Large Post. ([#870](https://github.com/WordPress/playground/pull/870))
- Memory leak: Add rotatedPHP to kill and recreate PHP instances after a certain number of requests. ([#990](https://github.com/WordPress/playground/pull/990))
- PHP : Add args and descriptors dynamic arrays in proc open function. ([#969](https://github.com/WordPress/playground/pull/969))
- PHP.wasm: Fix stack overflow in wasm_set_request_body. ([#993](https://github.com/WordPress/playground/pull/993))

### Website

- Add .htaccess file to prevent caching of index.html and enable importing the client.js library. ([#989](https://github.com/WordPress/playground/pull/989))
- Add og meta tags and meta description. ([#980](https://github.com/WordPress/playground/pull/980))
- CORS headers for client/index.js. ([#893](https://github.com/WordPress/playground/pull/893))
- wp-cli: Respect quotes when parsing shell commands. ([#966](https://github.com/WordPress/playground/pull/966))

### Internal

- Remove the interactive block playground. ([#988](https://github.com/WordPress/playground/pull/988))

### Bug Fixes

- Fix "WP-CLI" typos. ([#971](https://github.com/WordPress/playground/pull/971))
- Fix footer styling issue in the "Code is Poetry" in wordpress.github.io/wordpress-playground. ([#959](https://github.com/WordPress/playground/pull/959))
- WordPress build: Add newlines after PHP annotations. ([#986](https://github.com/WordPress/playground/pull/986))

### Various

- Add a blueprint example. ([#946](https://github.com/WordPress/playground/pull/946))
- Add terminal to playground site. ([#161](https://github.com/WordPress/playground/pull/161))
- Match the .nvmrc node version to the changes made in commit ec2605b. ([#972](https://github.com/WordPress/playground/pull/972))
- PHP : Dispatch available descriptor specs in js_open_process function. ([#963](https://github.com/WordPress/playground/pull/963))
- PHP : Give access to command arguments if array type is given in php ^7.4 proc_open function. ([#944](https://github.com/WordPress/playground/pull/944))
- Rebuild WordPress. ([#987](https://github.com/WordPress/playground/pull/987))
- Update the networking disabled error messages in wp-admin for plugins and themes. ([#936](https://github.com/WordPress/playground/pull/936))

### Contributors

The following contributors merged PRs in this release:

@adamziel @bph @ironnysh @marcarmengou @mho22 @rowasc @seanmorris @swissspidy @tyrann0us

## [v0.5.9] - 2021-09-29

### Changed

– **Breaking:** Remoddsaved the PHPBrowser class ([##1302](https://github.com/WordPress/wordpress-playground/pull/1302))

### Added

– Added CHANGELOG.md to keep track of notable changes ([##1302](https://github.com/WordPress/wordpress-playground/pull/1302))

---
title: Playwright आणि WordPress Playground सह E2E टेस्टिंग
slug: /guides/e2e-testing-with-playwright
description: "Playwright आणि Playground CLI वापरून WordPress प्लगइन्स आणि थीम्ससाठी एंड-टू-एंड टेस्ट्स सेट अप करा."
sidebar_class_name: navbar-build-item
---

<!-- End-to-end testing verifies that your WordPress plugin or theme works correctly from a user's perspective — clicking buttons, filling forms, and navigating pages in a real browser. This guide shows how to combine [Playwright](https://playwright.dev/) with the [WordPress Playground CLI](/developers/local-development/wp-playground-cli) to write reliable E2E tests without Docker, databases, or manual setup. -->

एंड-टू-एंड टेस्टिंग हे तपासते की तुमचा WordPress प्लगइन किंवा थीम युजरच्या दृष्टिकोनातून योग्यरित्या काम करतो का — खऱ्या ब्राउझरमध्ये बटणे क्लिक करणे, फॉर्म भरणे आणि पेजेसवर नेव्हिगेट करणे. हे मार्गदर्शक [Playwright](https://playwright.dev/) ला [WordPress Playground CLI](/developers/local-development/wp-playground-cli) सह कसे एकत्र करायचे हे दाखवते, जेणेकरून Docker, डेटाबेस किंवा मॅन्युअल सेटअपशिवाय विश्वासार्ह E2E टेस्ट्स लिहिता येतील.

<div class="callout callout-info">

<!-- This guide assumes familiarity with WordPress plugin or theme development. For an introduction to using Playground in your development workflow, see [WordPress Playground for Plugin Developers](/guides/for-plugin-developers). For Blueprint configuration details, see [Blueprints Getting Started](/blueprints/getting-started). -->

हे मार्गदर्शक गृहीत धरते की तुम्हाला WordPress प्लगइन किंवा थीम डेव्हलपमेंटची ओळख आहे. तुमच्या डेव्हलपमेंट वर्कफ्लोमध्ये Playground वापरण्याच्या ओळखीसाठी, [प्लगइन डेव्हलपर्ससाठी WordPress Playground](/guides/for-plugin-developers) पहा. Blueprint कॉन्फिगरेशनच्या तपशीलांसाठी, [Blueprints सुरुवात करणे](/blueprints/getting-started) पहा.

</div>

<!-- ## Prerequisites -->

## पूर्वतयारी {#prerequisites}

<!--
- **Node.js 20.18** or later
- A WordPress plugin/theme or an entire WordPress site to test
- **Recommended:** enable the `@typescript-eslint/no-floating-promises` ESLint rule to catch missing `await` on async Playwright calls
-->

- **Node.js 20.18** किंवा त्यानंतरची आवृत्ती
- चाचणी करण्यासाठी WordPress प्लगइन/थीम किंवा संपूर्ण WordPress साइट
- **शिफारस:** async Playwright कॉल्सवरील गहाळ `await` पकडण्यासाठी `@typescript-eslint/no-floating-promises` ESLint नियम सक्षम करा

<!-- ## Project setup -->

## प्रोजेक्ट सेटअप {#project-setup}

<!-- ### Install dependencies -->

### डिपेंडन्सीज इन्स्टॉल करा {#install-dependencies}

<!-- From your plugin or theme root directory: -->

तुमच्या प्लगइन किंवा थीमच्या रूट डायरेक्टरीमधून:

```bash
npm init -y
npm install --save-dev @playwright/test @wp-playground/cli
npx playwright install chromium
```

<!-- This installs Playwright as the test runner, the Playground CLI for creating WordPress instances, and the Chromium browser for test execution. -->

हे टेस्ट रनर म्हणून Playwright, WordPress इन्स्टन्सेस तयार करण्यासाठी Playground CLI आणि टेस्ट चालवण्यासाठी Chromium ब्राउझर इन्स्टॉल करते.

<!-- ### Configure Playwright -->

### Playwright कॉन्फिगर करा {#configure-playwright}

<!-- Create a `playwright.config.ts` file in your project root: -->

तुमच्या प्रोजेक्ट रूटमध्ये `playwright.config.ts` फाइल तयार करा:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
	testDir: './tests/e2e',
	fullyParallel: false,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: 1,
	reporter: 'html',
	timeout: 120_000,
	expect: {
		timeout: 30_000,
	},
	use: {
		screenshot: 'only-on-failure',
		trace: 'on-first-retry',
	},
});
```

<!-- WordPress Playground needs more time to start than a typical web app. The 120-second test timeout and 30-second assertion timeout account for WordPress boot time and page loads. Setting `workers: 1` prevents port conflicts when multiple tests share a Playground server. -->

WordPress Playground ला सुरू होण्यासाठी सामान्य वेब अॅपपेक्षा जास्त वेळ लागतो. 120 सेकंदांचा टेस्ट टाइमआउट आणि 30 सेकंदांचा असर्शन टाइमआउट WordPress बूट वेळ आणि पेज लोडसाठी विचारात घेतलेले आहेत. `workers: 1` सेट केल्याने अनेक टेस्ट्स एकच Playground सर्व्हर शेअर करताना पोर्ट कॉन्फ्लिक्ट्स टळतात.

<div class="callout callout-tip">

<!--
**Using baseURL with dynamic ports**

By default, Playground uses port `9400` when it is free. To use a different port, pass `port: [NEW_PORT_NUMBER]` in the `runCLI` options:

Then add `baseURL: "http://localhost:9500"` to the `use` section above. Playwright runs `.spec` and `.test` files by default. Set `testMatch` if your test files use a different naming pattern.
-->

**डायनॅमिक पोर्ट्ससह baseURL वापरणे**

डिफॉल्टनुसार, पोर्ट `9400` मोकळा असल्यास Playground तो वापरते. वेगळा पोर्ट वापरण्यासाठी, `runCLI` पर्यायांमध्ये `port: [NEW_PORT_NUMBER]` द्या:

```typescript
const cli = await runCLI({ command: 'server', port: 9500, blueprint });
```

मग वरील `use` विभागात `baseURL: "http://localhost:9500"` जोडा. Playwright डिफॉल्टनुसार `.spec` आणि `.test` फाइल्स चालवते. तुमच्या टेस्ट फाइल्स वेगळ्या नामकरण पद्धतीच्या असतील तर `testMatch` सेट करा.

</div>

<div class="callout callout-tip">

<!-- The WordPress Playground project uses even longer timeouts (300s test, 60s assertion) for its own tests. Start with the values above and increase if your CI environment is slower. -->

WordPress Playground प्रोजेक्ट स्वतःच्या टेस्ट्ससाठी आणखी मोठे टाइमआउट्स (300 से. टेस्ट, 60 से. असर्शन) वापरतो. वरील मूल्यांपासून सुरुवात करा आणि तुमचे CI वातावरण संथ असेल तर वाढवा.

</div>

<!-- ### First test file -->

### पहिली टेस्ट फाइल {#first-test-file}

<!-- Create `tests/e2e/plugin.spec.ts`: -->

`tests/e2e/plugin.spec.ts` तयार करा:

```typescript
import { test, expect } from '@playwright/test';
import { runCLI, type RunCLIServer } from '@wp-playground/cli';

let cli: RunCLIServer;

test.beforeAll(async () => {
	cli = await runCLI({
		command: 'server',
		blueprint: {
			preferredVersions: { php: '8.3', wp: 'latest' },
			login: true,
		},
	});
});

test.afterAll(async () => {
	await cli?.[Symbol.asyncDispose]();
});

test('WordPress dashboard loads', async ({ page }) => {
	await page.goto(`${cli.serverUrl}/wp-admin/`);
	// WordPress core admin elements lack ARIA roles — CSS selectors are acceptable here
	await expect(page.locator('#wpbody-content')).toBeVisible();
	await expect(page).toHaveTitle(/Dashboard/);
});
```

<!-- Run the test: -->

टेस्ट चालवा:

```bash
npx playwright test
```

<!-- ## Choosing locators -->

## लोकेटर्स निवडणे {#choosing-locators}

<!-- Playwright provides several ways to find elements on the page. Prefer locators that reflect how users see the page, falling back to CSS selectors only when necessary. -->

Playwright पेजवरील एलिमेंट्स शोधण्याचे अनेक मार्ग देते. युजर पेज कसे पाहतात हे दर्शवणाऱ्या लोकेटर्सना प्राधान्य द्या, आणि गरज असेल तेव्हाच CSS सिलेक्टर्सकडे वळा.

<!-- **Locator priority** (most to least preferred): -->

**लोकेटर प्राधान्यक्रम** (सर्वाधिक ते सर्वात कमी पसंतीचे):

<!--
1. `page.getByRole()` — buttons, headings, links, form controls
2. `page.getByLabel()` — form inputs with associated labels
3. `page.getByText()` — visible text content
4. `page.getByTestId()` — elements with `data-testid` attributes you add to your plugin
5. `page.locator()` — CSS or XPath selectors as a last resort
-->

1. `page.getByRole()` — बटणे, हेडिंग्ज, लिंक्स, फॉर्म कंट्रोल्स
2. `page.getByLabel()` — संबंधित लेबल्स असलेले फॉर्म इनपुट्स
3. `page.getByText()` — दिसणारा मजकूर
4. `page.getByTestId()` — तुम्ही तुमच्या प्लगइनमध्ये जोडलेल्या `data-testid` अॅट्रिब्यूट्स असलेले एलिमेंट्स
5. `page.locator()` — शेवटचा पर्याय म्हणून CSS किंवा XPath सिलेक्टर्स

<!-- ### WordPress-specific guidance -->

### WordPress-विशिष्ट मार्गदर्शन {#wordpress-specific-guidance}

<!-- In the WordPress admin, some core elements (admin bar, meta boxes) rely on IDs and CSS classes rather than ARIA roles. However, many elements work well with semantic locators. This means: -->

WordPress अॅडमिनमध्ये, काही कोअर एलिमेंट्स (अॅडमिन बार, मेटा बॉक्सेस) ARIA रोल्सऐवजी ID आणि CSS क्लासेसवर अवलंबून असतात. तरीही, अनेक एलिमेंट्स सिमँटिक लोकेटर्ससह चांगले काम करतात. याचा अर्थ:

<!--
- **Use semantic locators** for buttons, headings, links, form fields, and admin menu items — WordPress renders standard `<button>`, `<input>`, `<a>`, and `<h1>` elements that `getByRole` and `getByLabel` can find.
- **Use `data-testid`** for your own plugin markup — you control the HTML, so add testable attributes.
- **Use CSS selectors** for WordPress core layout elements like `#wpadminbar` or `#wpbody-content` — these lack ARIA alternatives.
-->

- बटणे, हेडिंग्ज, लिंक्स, फॉर्म फील्ड्स आणि अॅडमिन मेनू आयटम्ससाठी **सिमँटिक लोकेटर्स वापरा** — WordPress मानक `<button>`, `<input>`, `<a>` आणि `<h1>` एलिमेंट्स रेंडर करते जे `getByRole` आणि `getByLabel` शोधू शकतात.
- तुमच्या स्वतःच्या प्लगइन मार्कअपसाठी **`data-testid` वापरा** — HTML तुमच्या नियंत्रणात असल्याने, चाचणी करता येणारे अॅट्रिब्यूट्स जोडा.
- `#wpadminbar` किंवा `#wpbody-content` सारख्या WordPress कोअर लेआउट एलिमेंट्ससाठी **CSS सिलेक्टर्स वापरा** — यांना ARIA पर्याय नाहीत.

<!-- ### Same element, three approaches -->

### एकच एलिमेंट, तीन पद्धती {#same-element-three-approaches}

```typescript
// ✅ Preferred: semantic locator (works because WP renders a real <button>)
await page.getByRole('button', { name: 'Save Changes' }).click();

// ⚠️ Acceptable: test ID you added to your plugin markup
await page.getByTestId('save-settings').click();

// ❌ Avoid: brittle CSS selector tied to WordPress markup
await page.locator('#submit').click();
```

<div class="callout callout-tip">

<!--
**Generate locators automatically**

From your plugin or theme root directory, start a Playground server with `npx @wp-playground/cli server --auto-mount --login`. It mounts and activates your project. In a second terminal, run `npx playwright codegen localhost:9400/wp-admin/` to open a browser and record interactions. If the server prints a different port, use that one. Playwright generates locator code as you click, helping you discover which semantic locators work for each element.
-->

**लोकेटर्स आपोआप तयार करा**

तुमच्या प्लगइन किंवा थीमच्या रूट डायरेक्टरीमधून, `npx @wp-playground/cli server --auto-mount --login` ने Playground सर्व्हर सुरू करा. तो तुमचा प्रोजेक्ट माउंट आणि अॅक्टिव्हेट करतो. दुसऱ्या टर्मिनलमध्ये, ब्राउझर उघडून संवाद रेकॉर्ड करण्यासाठी `npx playwright codegen localhost:9400/wp-admin/` चालवा. सर्व्हरने वेगळा पोर्ट दाखवला तर तोच वापरा. तुम्ही क्लिक करता तसा Playwright लोकेटर कोड तयार करतो, ज्यामुळे प्रत्येक एलिमेंटसाठी कोणते सिमँटिक लोकेटर्स चालतात हे शोधण्यास मदत होते.

</div>

<!-- ## Auto-waiting and web-first assertions -->

## ऑटो-वेटिंग आणि वेब-फर्स्ट असर्शन्स {#auto-waiting-and-web-first-assertions}

<!-- Playwright locators wait automatically for elements to appear, become visible, and become actionable. You do not need manual `waitForSelector` calls in most cases. -->

Playwright लोकेटर्स एलिमेंट्स दिसेपर्यंत, दृश्यमान होईपर्यंत आणि कृती करण्यायोग्य होईपर्यंत आपोआप थांबतात. बहुतेक प्रसंगी तुम्हाला मॅन्युअल `waitForSelector` कॉल्सची गरज नसते.

<!-- ### Web-first assertions -->

### वेब-फर्स्ट असर्शन्स {#web-first-assertions}

<!-- Web-first assertions auto-retry until the condition passes or the timeout expires. Always prefer them over manual checks: -->

वेब-फर्स्ट असर्शन्स अट पूर्ण होईपर्यंत किंवा टाइमआउट संपेपर्यंत आपोआप पुन्हा प्रयत्न करतात. मॅन्युअल तपासण्यांपेक्षा त्यांना नेहमी प्राधान्य द्या:

```typescript
// ✅ Web-first assertion (auto-retries until visible or timeout)
await expect(page.getByText('Settings saved')).toBeVisible();

// ❌ Manual check (no retry — flaky if the element appears after a delay)
expect(await page.getByText('Settings saved').isVisible()).toBe(true);
```

<!-- ### Soft assertions -->

### सॉफ्ट असर्शन्स {#soft-assertions}

<!-- Use `expect.soft()` to check multiple things on one page without stopping at the first failure. All failures appear in the test report: -->

पहिल्या अपयशावर न थांबता एका पेजवर अनेक गोष्टी तपासण्यासाठी `expect.soft()` वापरा. सर्व अपयशे टेस्ट रिपोर्टमध्ये दिसतात:

```typescript
await expect.soft(page.getByLabel('API Key')).toHaveValue('test-key-123');
await expect.soft(page.getByText('Settings saved')).toBeVisible();
await expect.soft(page.getByRole('heading', { level: 1 })).toContainText('Settings');
```

<!-- ## Writing tests -->

## टेस्ट्स लिहिणे {#writing-tests}

<!-- ### Starting a Playground server -->

### Playground सर्व्हर सुरू करणे {#starting-a-playground-server}

<!-- The `runCLI` function starts a local Playground server and returns an object with `serverUrl` (the URL string) and `server` (the HTTP server instance). When your tests finish, call `[Symbol.asyncDispose]()` on the returned object to stop the server and clean up its resources. Pass a Blueprint to configure the WordPress instance: -->

`runCLI` फंक्शन स्थानिक Playground सर्व्हर सुरू करते आणि `serverUrl` (URL स्ट्रिंग) व `server` (HTTP सर्व्हर इन्स्टन्स) असलेला ऑब्जेक्ट परत करते. तुमच्या टेस्ट्स संपल्यावर, सर्व्हर थांबवण्यासाठी आणि त्याची संसाधने साफ करण्यासाठी परत मिळालेल्या ऑब्जेक्टवर `[Symbol.asyncDispose]()` कॉल करा. WordPress इन्स्टन्स कॉन्फिगर करण्यासाठी Blueprint द्या:

```typescript
const cli = await runCLI({
	command: 'server',
	blueprint: {
		preferredVersions: { php: '8.3', wp: 'latest' },
		login: true,
		steps: [
			{
				step: 'installPlugin',
				pluginData: {
					resource: 'wordpress.org/plugins',
					slug: 'woocommerce',
				},
			},
		],
	},
});
```

<!-- #### Server lifecycle: shared vs. per-test -->

#### सर्व्हर लाइफसायकल: शेअर्ड विरुद्ध प्रत्येक टेस्टसाठी {#server-lifecycle-shared-vs-per-test}

<!-- **Shared server (`beforeAll`/`afterAll`)** — one Playground instance serves all tests in a describe block. Faster, but tests can affect each other: -->

**शेअर्ड सर्व्हर (`beforeAll`/`afterAll`)** — एक Playground इन्स्टन्स describe ब्लॉकमधील सर्व टेस्ट्सना सेवा देतो. जलद, पण टेस्ट्स एकमेकांवर परिणाम करू शकतात:

```typescript
test.describe('Plugin settings', () => {
	test.beforeAll(async () => {
		cli = await runCLI({ command: 'server', blueprint });
	});
	test.afterAll(async () => {
		await cli?.[Symbol.asyncDispose]();
	});
	// Tests share the same WordPress instance
});
```

<!-- **Per-test server (`beforeEach`/`afterEach`)** — each test gets a fresh instance. Slower, but fully isolated: -->

**प्रत्येक टेस्टसाठी सर्व्हर (`beforeEach`/`afterEach`)** — प्रत्येक टेस्टला नवीन इन्स्टन्स मिळतो. संथ, पण पूर्णपणे वेगळा:

```typescript
test.beforeEach(async () => {
	cli = await runCLI({ command: 'server', blueprint });
});
test.afterEach(async () => {
	await cli?.[Symbol.asyncDispose]();
});
```

<!-- Use shared servers when tests only read state (checking pages render). Use per-test servers when tests modify state (creating posts, changing settings). -->

टेस्ट्स फक्त स्थिती वाचत असतील (पेजेस रेंडर होतात का ते तपासणे) तेव्हा शेअर्ड सर्व्हर्स वापरा. टेस्ट्स स्थिती बदलत असतील (पोस्ट्स तयार करणे, सेटिंग्ज बदलणे) तेव्हा प्रत्येक टेस्टसाठी स्वतंत्र सर्व्हर्स वापरा.

<!-- ### Using Blueprints as test fixtures -->

### Blueprints टेस्ट फिक्स्चर्स म्हणून वापरणे {#using-blueprints-as-test-fixtures}

<!-- Blueprints define the WordPress state each test scenario needs. Here are common patterns: -->

Blueprints प्रत्येक टेस्ट परिस्थितीला आवश्यक असलेली WordPress स्थिती परिभाषित करतात. येथे सामान्य पॅटर्न्स आहेत:

<!-- #### Installing a plugin from wordpress.org -->

#### wordpress.org वरून प्लगइन इन्स्टॉल करणे {#installing-a-plugin-from-wordpressorg}

```typescript
const blueprint = {
	preferredVersions: { php: '8.3', wp: 'latest' },
	login: true,
	steps: [
		{
			step: 'installPlugin',
			pluginData: {
				resource: 'wordpress.org/plugins',
				slug: 'contact-form-7',
			},
		},
	],
};
```

<!-- #### Installing a local plugin -->

#### स्थानिक प्लगइन इन्स्टॉल करणे {#installing-a-local-plugin}

<!-- Mount your local plugin directory into the Playground instance: -->

तुमची स्थानिक प्लगइन डायरेक्टरी Playground इन्स्टन्समध्ये माउंट करा:

```typescript
const cli = await runCLI({
	command: 'server',
	mount: [
		{
			hostPath: './',
			vfsPath: '/wordpress/wp-content/plugins/my-plugin',
		},
	],
	blueprint: {
		preferredVersions: { php: '8.3', wp: 'latest' },
		login: true,
		steps: [
			{
				step: 'activatePlugin',
				pluginPath: 'my-plugin/my-plugin.php',
			},
		],
	},
});
```

<!-- This maps your current directory to the plugin path inside WordPress, then activates the plugin. Changes to your local files are reflected immediately. The user can set the `autoMount` property to identify plugins and themes, but the `mount` property will provide more control to the user to set different folders in the project. -->

हे तुमची सध्याची डायरेक्टरी WordPress मधील प्लगइन पाथशी मॅप करते आणि नंतर प्लगइन अॅक्टिव्हेट करते. तुमच्या स्थानिक फाइल्समधील बदल त्वरित दिसतात. प्लगइन्स आणि थीम्स ओळखण्यासाठी युजर `autoMount` प्रॉपर्टी सेट करू शकतो, पण `mount` प्रॉपर्टी प्रोजेक्टमधील वेगवेगळे फोल्डर्स सेट करण्यासाठी युजरला अधिक नियंत्रण देते.

<!-- #### Setting options and creating content -->

#### पर्याय सेट करणे आणि कंटेंट तयार करणे {#setting-options-and-creating-content}

```typescript
const blueprint = {
	login: true,
	steps: [
		{
			step: 'setSiteOptions',
			options: {
				blogname: 'Test Site',
				permalink_structure: '/%postname%/',
			},
		},
		{
			step: 'runPHP',
			code: `<?php
        require '/wordpress/wp-load.php';
        wp_insert_post([
          'post_title' => 'Test Post',
          'post_content' => '<!-- wp:paragraph --><p>Hello World</p><!-- /wp:paragraph -->',
          'post_status' => 'publish',
        ]);
      `,
		},
	],
};
```

<div class="callout callout-tip">

<!-- Use the [Playground Step Library](https://akirk.github.io/playground-step-library/) or [Pootle Playground](https://pootleplayground.com/) to prototype your Blueprint configuration visually before adding it to your test code. -->

तुमच्या टेस्ट कोडमध्ये जोडण्यापूर्वी Blueprint कॉन्फिगरेशनचा दृश्य स्वरूपात प्रोटोटाइप करण्यासाठी [Playground Step Library](https://akirk.github.io/playground-step-library/) किंवा [Pootle Playground](https://pootleplayground.com/) वापरा.

</div>

<!-- ### Testing WordPress admin pages -->

### WordPress अॅडमिन पेजेसची चाचणी {#testing-wordpress-admin-pages}

<!-- Navigate to admin pages and interact with the WordPress UI: -->

अॅडमिन पेजेसवर नेव्हिगेट करा आणि WordPress UI शी संवाद साधा:

```typescript
test('plugin settings page saves options', async ({ page }) => {
	await page.goto(`${cli.serverUrl}/wp-admin/options-general.php?page=my-plugin`);

	await page.getByLabel('API Key').fill('test-key-123');
	await page.getByRole('button', { name: 'Save Changes' }).click();

	await expect(page.getByText('Settings saved')).toBeVisible();
	await expect(page.getByLabel('API Key')).toHaveValue('test-key-123');
});
```

<!-- #### Handling common admin UI elements -->

#### सामान्य अॅडमिन UI एलिमेंट्स हाताळणे {#handling-common-admin-ui-elements}

```typescript
// Dismiss WordPress admin notices (WP adds aria-label to dismiss buttons)
await page.getByRole('button', { name: 'Dismiss this notice' }).first().click();

// Wait for admin bar to load — no ARIA role available, use locator
await page.locator('#wpadminbar').waitFor();

// Navigate via admin menu
await page.getByRole('link', { name: 'My Plugin' }).first().click();
```

<!-- ### Testing the front end -->

### फ्रंट एंडची चाचणी {#testing-the-front-end}

```typescript
test('plugin shortcode renders on front end', async ({ page }) => {
	// Navigate to a page with the shortcode
	await page.goto(`${cli.serverUrl}/?p=2`);

	// Recommend: add data-testid="my-plugin-widget" to your plugin markup
	await expect(page.getByTestId('my-plugin-widget')).toBeVisible();
	await expect(page.getByTestId('my-plugin-widget')).toContainText('Expected content');
	// Or use CSS if you don't control the markup:
	// await expect(page.locator(".my-plugin-widget")).toBeVisible();
});

test('theme displays post correctly', async ({ page }) => {
	await page.goto(`${cli.serverUrl}/test-post/`);

	await expect(page.getByRole('heading', { level: 1 })).toContainText('Test Post');
	await expect(page.getByText('Hello World', { exact: true })).toBeVisible();
});
```

<!-- ## Page Object Model pattern -->

## Page Object Model पॅटर्न {#page-object-model-pattern}

<!-- The Page Object Model (POM) wraps page interactions into reusable classes. This reduces duplication and makes tests easier to maintain when your plugin UI changes. -->

Page Object Model (POM) पेज इंटरॅक्शन्सना पुन्हा वापरता येणाऱ्या क्लासेसमध्ये गुंडाळते. यामुळे पुनरावृत्ती कमी होते आणि तुमचा प्लगइन UI बदलल्यावर टेस्ट्सची देखभाल करणे सोपे होते.

```typescript
// tests/e2e/pages/plugin-settings.ts
import { type Page, type Locator, expect } from '@playwright/test';

export class PluginSettingsPage {
	readonly page: Page;
	readonly apiKeyInput: Locator;
	readonly saveButton: Locator;
	readonly successNotice: Locator;

	constructor(page: Page) {
		this.page = page;
		this.apiKeyInput = page.getByLabel('API Key');
		this.saveButton = page.getByRole('button', { name: 'Save Changes' });
		this.successNotice = page.getByText('Settings saved');
	}

	async goto(baseUrl: string) {
		await this.page.goto(`${baseUrl}/wp-admin/options-general.php?page=my-plugin`);
	}

	async setApiKey(key: string) {
		await this.apiKeyInput.fill(key);
		await this.saveButton.click();
	}

	async expectSaved() {
		await expect(this.successNotice).toBeVisible();
	}
}
```

<!-- Use the POM in tests: -->

टेस्ट्समध्ये POM वापरा:

```typescript
import { PluginSettingsPage } from './pages/plugin-settings';

test('save plugin settings', async ({ page }) => {
	const settings = new PluginSettingsPage(page);
	await settings.goto(cli.serverUrl);
	await settings.setApiKey('test-key-123');
	await settings.expectSaved();
});
```

<!-- The Playground project uses this pattern with a `WebsitePage` class that provides methods like `goto()`, `wordpress()`, and `getSiteTitle()` — encapsulating navigation and WordPress-specific interactions. -->

Playground प्रोजेक्ट हा पॅटर्न `WebsitePage` क्लाससह वापरतो, जो `goto()`, `wordpress()` आणि `getSiteTitle()` सारख्या मेथड्स देतो — नेव्हिगेशन आणि WordPress-विशिष्ट इंटरॅक्शन्स एकत्र गुंडाळून.

<!-- ## Testing across PHP and WordPress versions -->

## PHP आणि WordPress आवृत्त्यांमध्ये चाचणी {#testing-across-php-and-wordpress-versions}

<!-- Parameterized tests cover multiple version combinations without duplicating test code: -->

पॅरामीटराइज्ड टेस्ट्स टेस्ट कोडची पुनरावृत्ती न करता अनेक आवृत्ती संयोजने कव्हर करतात:

```typescript
const versionMatrix = [
	{ php: '8.1', wp: '6.5' },
	{ php: '8.2', wp: '6.7' },
	{ php: '8.3', wp: 'latest' },
] as const;

for (const { php, wp } of versionMatrix) {
	test.describe(`PHP ${php} + WP ${wp}`, () => {
		let versionCli: RunCLIServer;

		test.beforeAll(async () => {
			versionCli = await runCLI({
				command: 'server',
				mount: [
					{
						hostPath: './',
						vfsPath: '/wordpress/wp-content/plugins/my-plugin',
					},
				],
				blueprint: {
					preferredVersions: { php, wp },
					login: true,
					steps: [
						{
							step: 'activatePlugin',
							pluginPath: 'my-plugin/my-plugin.php',
						},
					],
				},
			});
		});

		test('admin page loads without errors', async ({ page }) => {
			await page.goto(`${versionCli.serverUrl}/wp-admin/options-general.php?page=my-plugin`);
			// WordPress core elements use CSS selectors — no ARIA roles available
			await expect(page.locator('.error')).not.toBeVisible();
			await expect(page.locator('#wpbody-content')).toBeVisible();
		});

		test('front-end output renders', async ({ page }) => {
			await page.goto(versionCli.serverUrl);
			await expect(page.getByTestId('my-plugin-widget')).toBeVisible();
		});

		test.afterAll(async () => {
			await versionCli?.[Symbol.asyncDispose]();
		});
	});
}
```

<!-- The `preferredVersions` property in the Blueprint controls which PHP and WordPress versions the Playground instance uses. Supported ranges: PHP 7.4–8.5, WordPress 6.3 and later, plus `latest`, `nightly`, and `beta`. For type-safe PHP version values, use the `SupportedPHPVersion` type from `@php-wasm/universal`. -->

Blueprint मधील `preferredVersions` प्रॉपर्टी Playground इन्स्टन्स कोणत्या PHP आणि WordPress आवृत्त्या वापरतो हे नियंत्रित करते. सपोर्टेड श्रेणी: PHP 7.4–8.5, WordPress 6.3 आणि त्यानंतरच्या, तसेच `latest`, `nightly` आणि `beta`. टाइप-सेफ PHP आवृत्ती मूल्यांसाठी, `@php-wasm/universal` मधील `SupportedPHPVersion` टाइप वापरा.

<!-- ## Running tests in CI/CD -->

## CI/CD मध्ये टेस्ट्स चालवणे {#running-tests-in-cicd}

<!-- ### GitHub Actions -->

### GitHub Actions {#github-actions}

<!-- Create `.github/workflows/e2e-tests.yml`: -->

`.github/workflows/e2e-tests.yml` तयार करा:

```yaml
name: E2E Tests

on:
    push:
        branches: [main]
    pull_request:
        branches: [main]

jobs:
    e2e:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v4

            - uses: actions/setup-node@v4
              with:
                  node-version: 20
                  cache: 'npm'

            - name: Install dependencies
              run: npm ci

            - name: Cache Playwright browsers
              uses: actions/cache@v4
              id: playwright-cache
              with:
                  path: ~/.cache/ms-playwright
                  key: playwright-${{ hashFiles('package-lock.json') }}

            - name: Install Playwright browsers
              if: steps.playwright-cache.outputs.cache-hit != 'true'
              run: npx playwright install chromium --with-deps

            - name: Run E2E tests
              run: npx playwright test

            - name: Upload test report
              uses: actions/upload-artifact@v4
              if: ${{ !cancelled() }}
              with:
                  name: playwright-report
                  path: playwright-report/
                  retention-days: 30
```

<!-- This workflow installs dependencies, downloads Chromium, runs the tests, and uploads the HTML report as an artifact. The `--with-deps` flag installs system libraries Chromium needs on Ubuntu. -->

हा वर्कफ्लो डिपेंडन्सीज इन्स्टॉल करतो, Chromium डाउनलोड करतो, टेस्ट्स चालवतो आणि HTML रिपोर्ट आर्टिफॅक्ट म्हणून अपलोड करतो. `--with-deps` फ्लॅग Ubuntu वर Chromium ला लागणाऱ्या सिस्टम लायब्ररीज इन्स्टॉल करतो.

<div class="callout callout-tip">

<!--
**Sharding for faster CI**

Split tests across multiple CI jobs with Playwright's built-in sharding:

Create three parallel jobs in your workflow matrix, each running a different shard. This reduces total CI time proportionally.
-->

**जलद CI साठी शार्डिंग**

Playwright च्या अंगभूत शार्डिंगसह टेस्ट्स अनेक CI जॉब्समध्ये विभागा:

```bash
npx playwright test --shard=1/3
npx playwright test --shard=2/3
npx playwright test --shard=3/3
```

तुमच्या वर्कफ्लो मॅट्रिक्समध्ये तीन समांतर जॉब्स तयार करा, प्रत्येक वेगळा शार्ड चालवेल. यामुळे एकूण CI वेळ प्रमाणात कमी होतो.

</div>

<div class="callout callout-info">

<!-- For manual PR testing alongside automated E2E tests, see [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview). -->

स्वयंचलित E2E टेस्ट्ससोबत मॅन्युअल PR चाचणीसाठी, [GitHub Actions सह PR प्रीव्ह्यू बटणे जोडणे](/guides/github-action-pr-preview) पहा.

</div>

<!-- ## Troubleshooting -->

## ट्रबलशूटिंग {#troubleshooting}

<!-- **Timeout errors** — Increase `timeout` in `playwright.config.ts`. WordPress boot time varies by environment. CI runners often need 120–180 seconds. -->

**टाइमआउट एरर्स** — `playwright.config.ts` मधील `timeout` वाढवा. WordPress बूट वेळ वातावरणानुसार बदलतो. CI रनर्सना अनेकदा 120–180 सेकंद लागतात.

<!-- **Port conflicts** — Let Playground auto-assign ports. Do not hardcode port numbers in your configuration. The `serverUrl` property returns the correct URL. -->

**पोर्ट कॉन्फ्लिक्ट्स** — Playground ला पोर्ट्स आपोआप नेमू द्या. तुमच्या कॉन्फिगरेशनमध्ये पोर्ट क्रमांक हार्डकोड करू नका. `serverUrl` प्रॉपर्टी योग्य URL परत करते.

<!-- **Browser not found** — Run `npx playwright install chromium` to download the browser binary. On CI, add `--with-deps` for system libraries. -->

**ब्राउझर सापडला नाही** — ब्राउझर बायनरी डाउनलोड करण्यासाठी `npx playwright install chromium` चालवा. CI वर, सिस्टम लायब्ररीजसाठी `--with-deps` जोडा.

<!-- **WordPress not loading** — Check your Blueprint syntax against the [Blueprint schema](https://playground.wordpress.net/blueprint-schema.json). Invalid steps fail silently in some cases. -->

**WordPress लोड होत नाही** — तुमची Blueprint सिंटॅक्स [Blueprint स्कीमा](https://playground.wordpress.net/blueprint-schema.json) शी पडताळा. अवैध स्टेप्स काही प्रसंगी शांतपणे अयशस्वी होतात.

<!-- **Tests pass locally but fail in CI** — CI runners have less memory and CPU. Increase timeouts, reduce parallel workers, and ensure `workers: 1` in the config. -->

**टेस्ट्स स्थानिक पातळीवर पास होतात पण CI मध्ये अयशस्वी होतात** — CI रनर्सकडे कमी मेमरी आणि CPU असते. टाइमआउट्स वाढवा, समांतर वर्कर्स कमी करा आणि कॉन्फिगमध्ये `workers: 1` असल्याची खात्री करा.

<!-- ## Debugging tests -->

## टेस्ट्स डीबग करणे {#debugging-tests}

<!-- When a test fails, Playwright provides several tools to investigate: -->

टेस्ट अयशस्वी झाल्यावर, तपासणीसाठी Playwright अनेक टूल्स देते:

<!-- **Playwright Inspector** — step through tests interactively with a built-in debugger: -->

**Playwright Inspector** — अंगभूत डीबगरसह टेस्ट्समधून इंटरॅक्टिव्हली स्टेप-बाय-स्टेप जा:

```bash
npx playwright test --debug
```

<!-- **Trace viewer** — inspect a timeline of actions, DOM snapshots, and network requests from a failed test. With `trace: "on-first-retry"` in the config above, Playwright records a trace when it retries a failed test, which happens only in CI (`retries: 2`). It saves `trace.zip` in that test's folder under `test-results/`. To record traces locally, run `npx playwright test --trace on`. To open a trace, replace `<test-folder>` in this command with that folder's name: -->

**ट्रेस व्ह्यूअर** — अयशस्वी टेस्टमधील कृतींची टाइमलाइन, DOM स्नॅपशॉट्स आणि नेटवर्क रिक्वेस्ट्स तपासा. वरील कॉन्फिगमध्ये `trace: "on-first-retry"` असल्याने, Playwright अयशस्वी टेस्ट पुन्हा चालवताना ट्रेस रेकॉर्ड करते, जे फक्त CI मध्ये (`retries: 2`) घडते. ते `test-results/` खालील त्या टेस्टच्या फोल्डरमध्ये `trace.zip` सेव्ह करते. स्थानिक पातळीवर ट्रेस रेकॉर्ड करण्यासाठी, `npx playwright test --trace on` चालवा. ट्रेस उघडण्यासाठी, या कमांडमधील `<test-folder>` त्या फोल्डरच्या नावाने बदला:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

<!-- **UI mode** — run tests in a visual interface where you can watch, filter, and re-run them: -->

**UI मोड** — दृश्य इंटरफेसमध्ये टेस्ट्स चालवा, जिथे तुम्ही त्या पाहू, फिल्टर करू आणि पुन्हा चालवू शकता:

```bash
npx playwright test --ui
```

<!-- **Screenshot on failure** — the `screenshot: "only-on-failure"` setting in the config saves a screenshot whenever a test fails. Find screenshots in the `test-results/` directory. -->

**अपयशावर स्क्रीनशॉट** — कॉन्फिगमधील `screenshot: "only-on-failure"` सेटिंग टेस्ट अयशस्वी होईल तेव्हा स्क्रीनशॉट सेव्ह करते. स्क्रीनशॉट्स `test-results/` डायरेक्टरीमध्ये मिळतील.

<div class="callout callout-tip">

<!-- Combine `--debug` with a specific test file to focus your investigation: `npx playwright test tests/e2e/settings.spec.ts --debug` -->

तुमची तपासणी केंद्रित करण्यासाठी `--debug` ला विशिष्ट टेस्ट फाइलसह एकत्र करा: `npx playwright test tests/e2e/settings.spec.ts --debug`

</div>

<!-- ## Next steps -->

## पुढील पायऱ्या {#next-steps}

<!--
- [WordPress Playground CLI documentation](/developers/local-development/wp-playground-cli) — full CLI reference
- [Playwright documentation](https://playwright.dev/docs/intro) — test writing guide and API reference
- [Blueprints reference](/blueprints/steps) — all available Blueprint steps
- [Adding PR Preview Buttons](/guides/github-action-pr-preview) — combine automated tests with manual PR previews
-->

- [WordPress Playground CLI डॉक्युमेंटेशन](/developers/local-development/wp-playground-cli) — संपूर्ण CLI संदर्भ
- [Playwright डॉक्युमेंटेशन](https://playwright.dev/docs/intro) — टेस्ट लिहिण्याचे मार्गदर्शक आणि API संदर्भ
- [Blueprints संदर्भ](/blueprints/steps) — सर्व उपलब्ध Blueprint स्टेप्स
- [PR प्रीव्ह्यू बटणे जोडणे](/guides/github-action-pr-preview) — स्वयंचलित टेस्ट्स मॅन्युअल PR प्रीव्ह्यूजसह एकत्र करा

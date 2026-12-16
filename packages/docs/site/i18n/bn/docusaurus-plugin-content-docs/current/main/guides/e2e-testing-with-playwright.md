---
title: Playwright এবং WordPress Playground দিয়ে E2E টেস্টিং
slug: /guides/e2e-testing-with-playwright
description: Playwright এবং Playground CLI ব্যবহার করে WordPress প্লাগইন ও থিমের জন্য এন্ড-টু-এন্ড টেস্ট সেট আপ করুন।
sidebar_class_name: navbar-build-item
---

<!--
End-to-end testing verifies that your WordPress plugin or theme works correctly from a user's perspective — clicking buttons, filling forms, and navigating pages in a real browser. This guide shows how to combine [Playwright](https://playwright.dev/) with the [WordPress Playground CLI](/developers/local-development/wp-playground-cli) to write reliable E2E tests without Docker, databases, or manual setup.
-->

এন্ড-টু-এন্ড টেস্টিং যাচাই করে যে আপনার WordPress প্লাগইন বা থিম বাস্তব ব্রাউজারে ব্যবহারকারীর দৃষ্টিভঙ্গি থেকে—যেমন বাটনে ক্লিক করা, ফর্ম পূরণ করা এবং বিভিন্ন পেজে নেভিগেট করার সময়—সঠিকভাবে কাজ করছে কি না। এই গাইডে দেখানো হয়েছে কীভাবে Docker, আলাদা ডাটাবেজ বা ম্যানুয়াল সেটআপ ছাড়াই নির্ভরযোগ্য E2E টেস্ট লেখার জন্য [Playwright](https://playwright.dev/)-কে [WordPress Playground CLI](/developers/local-development/wp-playground-cli)-এর সাথে একত্রে ব্যবহার করবেন।

<!--
<div class="callout callout-info">

This guide assumes familiarity with WordPress plugin or theme development. For an introduction to using Playground in your development workflow, see [WordPress Playground for Plugin Developers](/guides/for-plugin-developers). For Blueprint configuration details, see [Blueprints Getting Started](/blueprints/getting-started).

</div>
-->

<div class="callout callout-info">

এই গাইডে ধরে নেওয়া হয়েছে যে WordPress প্লাগইন বা থিম ডেভেলপমেন্ট সম্পর্কে আপনার প্রাথমিক ধারণা রয়েছে। আপনার ডেভেলপমেন্ট ওয়ার্কফ্লোতে Playground ব্যবহারের পরিচিতির জন্য [প্লাগইন ডেভেলপারদের জন্য WordPress Playground](/guides/for-plugin-developers) দেখুন। ব্লুপ্রিন্ট কনফিগারেশনের বিস্তারিত জানতে [ব্লুপ্রিন্ট দিয়ে শুরু করা](/blueprints/getting-started) দেখুন।

</div>

<!--
## Prerequisites
-->

## পূর্বশর্তসমূহ {#prerequisites}

<!--
- **Node.js 20.18** or later
- A WordPress plugin/theme or an entire WordPress site to test
- **Recommended:** enable the `@typescript-eslint/no-floating-promises` ESLint rule to catch missing `await` on async Playwright calls
-->

- **Node.js 20.18** বা তার পরবর্তী সংস্করণ
- টেস্ট করার জন্য একটি WordPress প্লাগইন/থিম অথবা সম্পূর্ণ একটি WordPress সাইট
- **সুপারিশকৃত:** অ্যাসিঙ্ক (async) Playwright কলগুলোতে বাদ পড়া `await` ধরতে `@typescript-eslint/no-floating-promises` ESLint নিয়মটি চালু রাখুন

<!--
## Project setup
-->

## প্রজেক্ট সেটআপ {#project-setup}

<!--
### Install dependencies
-->

### ডিপেন্ডেন্সি ইনস্টল করা {#install-dependencies}

<!--
From your plugin or theme root directory:
-->

আপনার প্লাগইন বা থিমের রুট ডিরেক্টরি থেকে নিচের কমান্ডগুলো চালান:

```bash
npm init -y
npm install --save-dev @playwright/test @wp-playground/cli
npx playwright install chromium
```

<!--
This installs Playwright as the test runner, the Playground CLI for creating WordPress instances, and the Chromium browser for test execution.
-->

এটি টেস্ট রানার হিসেবে Playwright, WordPress ইনস্ট্যান্স তৈরি করার জন্য Playground CLI এবং টেস্ট চালানোর জন্য Chromium ব্রাউজার ইনস্টল করে।

<!--
### Configure Playwright
-->

### Playwright কনফিগার করা {#configure-playwright}

<!--
Create a `playwright.config.ts` file in your project root:
-->

আপনার প্রজেক্টের রুটে একটি `playwright.config.ts` ফাইল তৈরি করুন:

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

<!--
WordPress Playground needs more time to start than a typical web app. The 120-second test timeout and 30-second assertion timeout account for WordPress boot time and page loads. Setting `workers: 1` prevents port conflicts when multiple tests share a Playground server.
-->

একটি সাধারণ ওয়েব অ্যাপের তুলনায় WordPress Playground চালু হতে কিছুটা বেশি সময় নেয়। WordPress বুট হওয়া এবং পেজ লোডের সময় বিবেচনায় রেখে এখানে 120 সেকেন্ডের টেস্ট টাইমআউট এবং 30 সেকেন্ডের অ্যাসার্শন টাইমআউট দেওয়া হয়েছে। একাধিক টেস্ট যখন একটি Playground সার্ভার শেয়ার করে, তখন `workers: 1` সেট করলে পোর্ট সংক্রান্ত দ্বন্দ্ব (port conflict) এড়ানো যায়।

<div class="callout callout-tip">

<!--
**Using baseURL with dynamic ports**

By default, Playground uses port `9400` when it is free. To use a different port, pass `port: [NEW_PORT_NUMBER]` in the `runCLI` options:
-->

**ডায়নামিক পোর্টের সাথে baseURL ব্যবহার করা**

ডিফল্টভাবে পোর্ট `9400` ফাঁকা থাকলে Playground সেটি ব্যবহার করে। ভিন্ন কোনো পোর্ট ব্যবহার করতে চাইলে `runCLI` অপশনের মধ্যে `port: [NEW_PORT_NUMBER]` পাস করুন:

```typescript
const cli = await runCLI({ command: 'server', port: 9500, blueprint });
```

<!--
Then add `baseURL: "http://localhost:9500"` to the `use` section above. Playwright runs `.spec` and `.test` files by default. Set `testMatch` if your test files use a different naming pattern.
-->

এরপর উপরের `use` সেকশনে `baseURL: "http://localhost:9500"` যোগ করুন। Playwright ডিফল্টভাবে `.spec` এবং `.test` ফাইলগুলো চালায়। আপনার টেস্ট ফাইলগুলোর নামকরণ ভিন্ন ধরনের হলে `testMatch` সেট করুন।

</div>

<!--
<div class="callout callout-tip">

The WordPress Playground project uses even longer timeouts (300s test, 60s assertion) for its own tests. Start with the values above and increase if your CI environment is slower.

</div>
-->

<div class="callout callout-tip">

WordPress Playground প্রজেক্ট নিজেদের টেস্টের জন্য আরও দীর্ঘ টাইমআউট (300s টেস্ট, 60s অ্যাসার্শন) ব্যবহার করে। উপরের মানগুলো দিয়ে শুরু করুন এবং আপনার CI এনভায়রনমেন্ট ধীরগতির হলে সেগুলো বাড়িয়ে নিন।

</div>

<!--
### First test file
-->

### প্রথম টেস্ট ফাইল {#first-test-file}

<!--
Create `tests/e2e/plugin.spec.ts`:
-->

`tests/e2e/plugin.spec.ts` তৈরি করুন:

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

<!--
Run the test:
-->

টেস্টটি চালান:

```bash
npx playwright test
```

<!--
## Choosing locators
-->

## লোকেটর নির্বাচন {#choosing-locators}

<!--
Playwright provides several ways to find elements on the page. Prefer locators that reflect how users see the page, falling back to CSS selectors only when necessary.

**Locator priority** (most to least preferred):

1. `page.getByRole()` — buttons, headings, links, form controls
2. `page.getByLabel()` — form inputs with associated labels
3. `page.getByText()` — visible text content
4. `page.getByTestId()` — elements with `data-testid` attributes you add to your plugin
5. `page.locator()` — CSS or XPath selectors as a last resort
-->

পেজে কোনো এলিমেন্ট খুঁজে পাওয়ার জন্য Playwright বেশ কয়েকটি উপায় দেয়। ব্যবহারকারীরা যেভাবে পেজটি দেখেন তার সাথে সামঞ্জস্যপূর্ণ লোকেটরগুলোকে অগ্রাধিকার দিন এবং কেবল একান্ত প্রয়োজনেই CSS সিলেক্টর ব্যবহার করুন।

**লোকেটর অগ্রাধিকার** (সবচেয়ে বেশি পছন্দের থেকে কম পছন্দের ক্রমানুসারে):

1. `page.getByRole()` — বাটন, হেডিং, লিংক ও ফর্ম কন্ট্রোল
2. `page.getByLabel()` — লেবেলযুক্ত ফর্ম ইনপুট
3. `page.getByText()` — দৃশ্যমান টেক্সট কনটেন্ট
4. `page.getByTestId()` — আপনার প্লাগইনে যোগ করা `data-testid` অ্যাট্রিবিউটযুক্ত এলিমেন্ট
5. `page.locator()` — শেষ উপায় হিসেবে CSS বা XPath সিলেক্টর

<!--
### WordPress-specific guidance
-->

### WordPress-নির্দিষ্ট নির্দেশনা {#wordpress-specific-guidance}

<!--
In the WordPress admin, some core elements (admin bar, meta boxes) rely on IDs and CSS classes rather than ARIA roles. However, many elements work well with semantic locators. This means:

- **Use semantic locators** for buttons, headings, links, form fields, and admin menu items — WordPress renders standard `<button>`, `<input>`, `<a>`, and `<h1>` elements that `getByRole` and `getByLabel` can find.
- **Use `data-testid`** for your own plugin markup — you control the HTML, so add testable attributes.
- **Use CSS selectors** for WordPress core layout elements like `#wpadminbar` or `#wpbody-content` — these lack ARIA alternatives.
-->

WordPress অ্যাডমিনে কিছু কোর এলিমেন্ট (অ্যাডমিন বার, মেটা বক্স) ARIA রোলের বদলে ID এবং CSS ক্লাসের ওপর নির্ভর করে। তবে অধিকাংশ এলিমেন্টই সিম্যান্টিক লোকেটরের সাথে ভালোভাবে কাজ করে। এর অর্থ হলো:

- বাটন, হেডিং, লিংক, ফর্ম ফিল্ড এবং অ্যাডমিন মেনু আইটেমের জন্য **সিম্যান্টিক লোকেটর ব্যবহার করুন** — WordPress সাধারণ `<button>`, `<input>`, `<a>` এবং `<h1>` এলিমেন্ট রেন্ডার করে, যেগুলো `getByRole` ও `getByLabel` সহজেই খুঁজে পায়।
- আপনার নিজের প্লাগইন মার্কআপের জন্য **`data-testid` ব্যবহার করুন** — যেহেতু HTML আপনার নিয়ন্ত্রণে থাকে, তাই টেস্টযোগ্য অ্যাট্রিবিউট যোগ করুন।
- `#wpadminbar` বা `#wpbody-content`-এর মতো WordPress কোর লেআউট এলিমেন্টের জন্য **CSS সিলেক্টর ব্যবহার করুন** — এগুলোর কোনো ARIA বিকল্প নেই।

<!--
### Same element, three approaches
-->

### একই এলিমেন্ট, তিনটি পদ্ধতি {#same-element-three-approaches}

```typescript
// ✅ Preferred: semantic locator (works because WP renders a real <button>)
await page.getByRole('button', { name: 'Save Changes' }).click();

// ⚠️ Acceptable: test ID you added to your plugin markup
await page.getByTestId('save-settings').click();

// ❌ Avoid: brittle CSS selector tied to WordPress markup
await page.locator('#submit').click();
```

<!--
<div class="callout callout-tip">

**Generate locators automatically**

From your plugin or theme root directory, start a Playground server with `npx @wp-playground/cli server --auto-mount --login`. It mounts and activates your project. In a second terminal, run `npx playwright codegen localhost:9400/wp-admin/` to open a browser and record interactions. If the server prints a different port, use that one. Playwright generates locator code as you click, helping you discover which semantic locators work for each element.

</div>
-->

<div class="callout callout-tip">

**স্বয়ংক্রিয়ভাবে লোকেটর তৈরি করা**

আপনার প্লাগইন বা থিমের রুট ডিরেক্টরি থেকে `npx @wp-playground/cli server --auto-mount --login` কমান্ড দিয়ে একটি Playground সার্ভার চালু করুন। এটি আপনার প্রজেক্টটিকে মাউন্ট ও সক্রিয় করে দেবে। এরপর দ্বিতীয় একটি টার্মিনালে `npx playwright codegen localhost:9400/wp-admin/` চালিয়ে ব্রাউজার খুলুন এবং ইন্টারঅ্যাকশন রেকর্ড করুন। সার্ভার ভিন্ন কোনো পোর্ট দেখালে সেই পোর্টটি ব্যবহার করুন। আপনি ক্লিক করার সাথে সাথেই Playwright লোকেটর কোড তৈরি করে দেবে, যা প্রতিটি এলিমেন্টের জন্য কোন সিম্যান্টিক লোকেটর কাজ করে তা বুঝতে সাহায্য করবে।

</div>

<!--
## Auto-waiting and web-first assertions
-->

## অটো-ওয়েটিং এবং ওয়েব-ফার্স্ট অ্যাসার্শন {#auto-waiting-and-web-first-assertions}

<!--
Playwright locators wait automatically for elements to appear, become visible, and become actionable. You do not need manual `waitForSelector` calls in most cases.
-->

Playwright লোকেটরগুলো কোনো এলিমেন্ট পেজে আসা, দৃশ্যমান হওয়া এবং ক্রিয়াশীল হওয়ার জন্য স্বয়ংক্রিয়ভাবে অপেক্ষা করে। অধিকাংশ ক্ষেত্রেই আপনার আলাদা করে ম্যানুয়াল `waitForSelector` কল করার প্রয়োজন হয় না।

<!--
### Web-first assertions
-->

### ওয়েব-ফার্স্ট অ্যাসার্শন {#web-first-assertions}

<!--
Web-first assertions auto-retry until the condition passes or the timeout expires. Always prefer them over manual checks:
-->

শর্ত পূরণ না হওয়া বা টাইমআউট শেষ না হওয়া পর্যন্ত ওয়েব-ফার্স্ট অ্যাসার্শনগুলো স্বয়ংক্রিয়ভাবে পুনরায় চেষ্টা (auto-retry) করতে থাকে। ম্যানুয়াল যাচাইয়ের চেয়ে সব সময় এগুলোকে অগ্রাধিকার দিন:

```typescript
// ✅ Web-first assertion (auto-retries until visible or timeout)
await expect(page.getByText('Settings saved')).toBeVisible();

// ❌ Manual check (no retry — flaky if the element appears after a delay)
expect(await page.getByText('Settings saved').isVisible()).toBe(true);
```

<!--
### Soft assertions
-->

### সফট অ্যাসার্শন {#soft-assertions}

<!--
Use `expect.soft()` to check multiple things on one page without stopping at the first failure. All failures appear in the test report:
-->

প্রথম ব্যর্থতাতেই থেমে না গিয়ে একই পেজে একাধিক বিষয় যাচাই করতে `expect.soft()` ব্যবহার করুন। সব ব্যর্থতাই টেস্ট রিপোর্টে প্রদর্শিত হবে:

```typescript
await expect.soft(page.getByLabel('API Key')).toHaveValue('test-key-123');
await expect.soft(page.getByText('Settings saved')).toBeVisible();
await expect.soft(page.getByRole('heading', { level: 1 })).toContainText('Settings');
```

<!--
## Writing tests
-->

## টেস্ট লেখা {#writing-tests}

<!--
### Starting a Playground server
-->

### Playground সার্ভার চালু করা {#starting-a-playground-server}

<!--
The `runCLI` function starts a local Playground server and returns an object with `serverUrl` (the URL string) and `server` (the HTTP server instance). When your tests finish, call `[Symbol.asyncDispose]()` on the returned object to stop the server and clean up its resources. Pass a Blueprint to configure the WordPress instance:
-->

`runCLI` ফাংশনটি একটি লোকাল Playground সার্ভার চালু করে এবং `serverUrl` (URL স্ট্রিং) ও `server` (HTTP সার্ভার ইনস্ট্যান্স) যুক্ত একটি অবজেক্ট রিটার্ন করে। টেস্ট শেষ হলে সার্ভার বন্ধ করতে এবং রিসোর্স পরিষ্কার করতে রিটার্ন করা অবজেক্টের ওপর `[Symbol.asyncDispose]()` কল করুন। WordPress ইনস্ট্যান্স কনফিগার করতে একটি ব্লুপ্রিন্ট পাস করুন:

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

<!--
#### Server lifecycle: shared vs. per-test
-->

#### সার্ভার লাইফসাইকেল: শেয়ার্ড বনাম প্রতি-টেস্ট {#server-lifecycle-shared-vs-per-test}

<!--
**Shared server (`beforeAll`/`afterAll`)** — one Playground instance serves all tests in a describe block. Faster, but tests can affect each other:
-->

**শেয়ার্ড সার্ভার (`beforeAll`/`afterAll`)** — একটি describe ব্লকের সব টেস্টের জন্য একই Playground ইনস্ট্যান্স ব্যবহৃত হয়। এটি দ্রুততর, তবে একটি টেস্ট অন্য টেস্টকে প্রভাবিত করতে পারে:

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

<!--
**Per-test server (`beforeEach`/`afterEach`)** — each test gets a fresh instance. Slower, but fully isolated:
-->

**প্রতি-টেস্ট সার্ভার (`beforeEach`/`afterEach`)** — প্রতিটি টেস্টের জন্য একেবারে নতুন একটি ইনস্ট্যান্স তৈরি হয়। এটি তুলনামূলক ধীরগতির, তবে প্রতিটি টেস্ট সম্পূর্ণ আলাদা থাকে:

```typescript
test.beforeEach(async () => {
	cli = await runCLI({ command: 'server', blueprint });
});
test.afterEach(async () => {
	await cli?.[Symbol.asyncDispose]();
});
```

<!--
Use shared servers when tests only read state (checking pages render). Use per-test servers when tests modify state (creating posts, changing settings).
-->

টেস্টগুলো যখন কেবল বর্তমান অবস্থা পড়ে (যেমন পেজ রেন্ডার হচ্ছে কি না তা দেখা), তখন শেয়ার্ড সার্ভার ব্যবহার করুন। আর টেস্টগুলো যখন কোনো অবস্থা পরিবর্তন করে (যেমন পোস্ট তৈরি করা বা সেটিংস বদলানো), তখন প্রতি-টেস্ট সার্ভার ব্যবহার করুন।

<!--
### Using Blueprints as test fixtures
-->

### টেস্ট ফিক্সচার হিসেবে ব্লুপ্রিন্ট ব্যবহার করা {#using-blueprints-as-test-fixtures}

<!--
Blueprints define the WordPress state each test scenario needs. Here are common patterns:
-->

প্রতিটি টেস্ট সিনারিওর জন্য WordPress-এর কী অবস্থা প্রয়োজন, ব্লুপ্রিন্ট তা নির্ধারণ করে। নিচে কিছু প্রচলিত প্যাটার্ন দেওয়া হলো:

<!--
#### Installing a plugin from wordpress.org
-->

#### wordpress.org থেকে প্লাগইন ইনস্টল করা {#installing-a-plugin-from-wordpressorg}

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

<!--
#### Installing a local plugin
-->

#### লোকাল প্লাগইন ইনস্টল করা {#installing-a-local-plugin}

<!--
Mount your local plugin directory into the Playground instance:
-->

আপনার লোকাল প্লাগইন ডিরেক্টরিটি Playground ইনস্ট্যান্সের ভেতরে মাউন্ট করুন:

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

<!--
This maps your current directory to the plugin path inside WordPress, then activates the plugin. Changes to your local files are reflected immediately. The user can set the `autoMount` property to identify plugins and themes, but the `mount` property will provide more control to the user to set different folders in the project.
-->

এটি আপনার বর্তমান ডিরেক্টরিকে WordPress-এর ভেতরের প্লাগইন পাথে ম্যাপ করে এবং তারপর প্লাগইনটি সক্রিয় করে। লোকাল ফাইলে করা যেকোনো পরিবর্তন তাৎক্ষণিকভাবে প্রতিফলিত হয়। ব্যবহারকারী প্লাগইন ও থিম শনাক্ত করার জন্য `autoMount` প্রপার্টি সেট করতে পারেন, তবে প্রজেক্টের বিভিন্ন ফোল্ডার নির্ধারণ করার ক্ষেত্রে `mount` প্রপার্টি ব্যবহারকারীকে আরও বেশি নিয়ন্ত্রণ দেয়।

<!--
#### Setting options and creating content
-->

#### অপশন সেট করা এবং কনটেন্ট তৈরি করা {#setting-options-and-creating-content}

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

<!--
<div class="callout callout-tip">

Use the [Playground Step Library](https://akirk.github.io/playground-step-library/) or [Pootle Playground](https://pootleplayground.com/) to prototype your Blueprint configuration visually before adding it to your test code.

</div>
-->

<div class="callout callout-tip">

আপনার টেস্ট কোডে যোগ করার আগে ব্লুপ্রিন্ট কনফিগারেশন ভিজ্যুয়ালি প্রোটোটাইপ করে দেখতে [Playground Step Library](https://akirk.github.io/playground-step-library/) বা [Pootle Playground](https://pootleplayground.com/) ব্যবহার করুন।

</div>

<!--
### Testing WordPress admin pages
-->

### WordPress অ্যাডমিন পেজ টেস্ট করা {#testing-wordpress-admin-pages}

<!--
Navigate to admin pages and interact with the WordPress UI:
-->

অ্যাডমিন পেজগুলোতে যান এবং WordPress UI-এর সাথে ইন্টারঅ্যাক্ট করুন:

```typescript
test('plugin settings page saves options', async ({ page }) => {
	await page.goto(`${cli.serverUrl}/wp-admin/options-general.php?page=my-plugin`);

	await page.getByLabel('API Key').fill('test-key-123');
	await page.getByRole('button', { name: 'Save Changes' }).click();

	await expect(page.getByText('Settings saved')).toBeVisible();
	await expect(page.getByLabel('API Key')).toHaveValue('test-key-123');
});
```

<!--
#### Handling common admin UI elements
-->

#### সাধারণ অ্যাডমিন UI এলিমেন্ট সামলানো {#handling-common-admin-ui-elements}

```typescript
// Dismiss WordPress admin notices (WP adds aria-label to dismiss buttons)
await page.getByRole('button', { name: 'Dismiss this notice' }).first().click();

// Wait for admin bar to load — no ARIA role available, use locator
await page.locator('#wpadminbar').waitFor();

// Navigate via admin menu
await page.getByRole('link', { name: 'My Plugin' }).first().click();
```

<!--
### Testing the front end
-->

### ফ্রন্ট এন্ড টেস্ট করা {#testing-the-front-end}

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

<!--
## Page Object Model pattern
-->

## Page Object Model প্যাটার্ন {#page-object-model-pattern}

<!--
The Page Object Model (POM) wraps page interactions into reusable classes. This reduces duplication and makes tests easier to maintain when your plugin UI changes.
-->

Page Object Model (POM) পেজের ইন্টারঅ্যাকশনগুলোকে পুনর্ব্যবহারযোগ্য ক্লাসে গুছিয়ে রাখে। এতে কোডের পুনরাবৃত্তি কমে এবং আপনার প্লাগইনের UI বদলালেও টেস্টগুলো রক্ষণাবেক্ষণ করা সহজ হয়।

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

<!--
Use the POM in tests:
-->

টেস্টের মধ্যে POM ব্যবহার করুন:

```typescript
import { PluginSettingsPage } from './pages/plugin-settings';

test('save plugin settings', async ({ page }) => {
	const settings = new PluginSettingsPage(page);
	await settings.goto(cli.serverUrl);
	await settings.setApiKey('test-key-123');
	await settings.expectSaved();
});
```

<!--
The Playground project uses this pattern with a `WebsitePage` class that provides methods like `goto()`, `wordpress()`, and `getSiteTitle()` — encapsulating navigation and WordPress-specific interactions.
-->

Playground প্রজেক্ট এই প্যাটার্নটি একটি `WebsitePage` ক্লাসের মাধ্যমে ব্যবহার করে, যেখানে `goto()`, `wordpress()` এবং `getSiteTitle()`-এর মতো মেথড থাকে—যা নেভিগেশন ও WordPress-নির্দিষ্ট ইন্টারঅ্যাকশনগুলোকে আলাদাভাবে গুছিয়ে রাখে।

<!--
## Testing across PHP and WordPress versions
-->

## PHP ও WordPress-এর বিভিন্ন সংস্করণে টেস্টিং {#testing-across-php-and-wordpress-versions}

<!--
Parameterized tests cover multiple version combinations without duplicating test code:
-->

প্যারামিটারাইজড টেস্টের মাধ্যমে টেস্ট কোডের পুনরাবৃত্তি ছাড়াই একাধিক সংস্করণের সমন্বয় (combination) কভার করা যায়:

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

<!--
The `preferredVersions` property in the Blueprint controls which PHP and WordPress versions the Playground instance uses. Supported ranges: PHP 7.4–8.5, WordPress 6.3 and later, plus `latest`, `nightly`, and `beta`. For type-safe PHP version values, use the `SupportedPHPVersion` type from `@php-wasm/universal`.
-->

ব্লুপ্রিন্টের `preferredVersions` প্রপার্টি নির্ধারণ করে Playground ইনস্ট্যান্সটি কোন PHP ও WordPress সংস্করণ ব্যবহার করবে। সমর্থিত পরিসীমা: PHP 7.4–8.5, WordPress 6.3 এবং পরবর্তী সংস্করণসমূহ, এ ছাড়া `latest`, `nightly` ও `beta`। টাইপ-সেফ PHP সংস্করণের মানের জন্য `@php-wasm/universal` থেকে `SupportedPHPVersion` টাইপটি ব্যবহার করুন।

<!--
## Running tests in CI/CD
-->

## CI/CD-তে টেস্ট চালানো {#running-tests-in-cicd}

<!--
### GitHub Actions
-->

### GitHub Actions {#github-actions}

<!--
Create `.github/workflows/e2e-tests.yml`:
-->

`.github/workflows/e2e-tests.yml` তৈরি করুন:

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

<!--
This workflow installs dependencies, downloads Chromium, runs the tests, and uploads the HTML report as an artifact. The `--with-deps` flag installs system libraries Chromium needs on Ubuntu.
-->

এই ওয়ার্কফ্লোটি ডিপেন্ডেন্সি ইনস্টল করে, Chromium ডাউনলোড করে, টেস্টগুলো চালায় এবং আর্টিফ্যাক্ট হিসেবে HTML রিপোর্ট আপলোড করে। `--with-deps` ফ্ল্যাগটি Ubuntu-তে Chromium-এর জন্য প্রয়োজনীয় সিস্টেম লাইব্রেরিগুলো ইনস্টল করে।

<div class="callout callout-tip">

<!--
**Sharding for faster CI**

Split tests across multiple CI jobs with Playwright's built-in sharding:
-->

**দ্রুততর CI-এর জন্য শার্ডিং**

Playwright-এর বিল্ট-ইন শার্ডিং ব্যবহার করে টেস্টগুলোকে একাধিক CI জবে ভাগ করে নিন:

```bash
npx playwright test --shard=1/3
npx playwright test --shard=2/3
npx playwright test --shard=3/3
```

<!--
Create three parallel jobs in your workflow matrix, each running a different shard. This reduces total CI time proportionally.
-->

আপনার ওয়ার্কফ্লো ম্যাট্রিক্সে তিনটি সমান্তরাল জব তৈরি করুন, যেখানে প্রতিটি জব আলাদা একটি শার্ড চালাবে। এতে মোট CI সময় আনুপাতিক হারে কমে যায়।

</div>

<!--
<div class="callout callout-info">

For manual PR testing alongside automated E2E tests, see [Adding PR Preview Buttons with GitHub Actions](/guides/github-action-pr-preview).

</div>
-->

<div class="callout callout-info">

স্বয়ংক্রিয় E2E টেস্টের পাশাপাশি ম্যানুয়াল PR টেস্টিংয়ের জন্য [GitHub Actions দিয়ে PR প্রিভিউ বাটন যোগ করা](/guides/github-action-pr-preview) দেখুন।

</div>

<!--
## Troubleshooting
-->

## সমস্যা সমাধান {#troubleshooting}

<!--
**Timeout errors** — Increase `timeout` in `playwright.config.ts`. WordPress boot time varies by environment. CI runners often need 120–180 seconds.

**Port conflicts** — Let Playground auto-assign ports. Do not hardcode port numbers in your configuration. The `serverUrl` property returns the correct URL.

**Browser not found** — Run `npx playwright install chromium` to download the browser binary. On CI, add `--with-deps` for system libraries.

**WordPress not loading** — Check your Blueprint syntax against the [Blueprint schema](https://playground.wordpress.net/blueprint-schema.json). Invalid steps fail silently in some cases.

**Tests pass locally but fail in CI** — CI runners have less memory and CPU. Increase timeouts, reduce parallel workers, and ensure `workers: 1` in the config.
-->

**টাইমআউট এরর** — `playwright.config.ts`-এ `timeout` বাড়িয়ে দিন। এনভায়রনমেন্ট ভেদে WordPress বুট হওয়ার সময় কমবেশি হতে পারে। CI রানারগুলোতে প্রায়ই 120–180 সেকেন্ড সময় প্রয়োজন হয়।

**পোর্ট সংক্রান্ত দ্বন্দ্ব (Port conflicts)** — Playground-কে নিজে থেকেই পোর্ট নির্ধারণ করতে দিন। আপনার কনফিগারেশনে পোর্ট নম্বর হার্ডকোড করবেন না। `serverUrl` প্রপার্টি সঠিক URL রিটার্ন করে।

**ব্রাউজার পাওয়া যায়নি** — ব্রাউজার বাইনারি ডাউনলোড করতে `npx playwright install chromium` চালান। CI-তে সিস্টেম লাইব্রেরির জন্য `--with-deps` যোগ করুন।

**WordPress লোড হচ্ছে না** — [Blueprint স্কিমা](https://playground.wordpress.net/blueprint-schema.json)-এর সাথে আপনার ব্লুপ্রিন্ট সিনট্যাক্স মিলিয়ে যাচাই করুন। কিছু ক্ষেত্রে অবৈধ ধাপ (invalid step) কোনো ত্রুটি না দেখিয়েই নিঃশব্দে ব্যর্থ হয়।

**টেস্ট লোকালি পাস করে কিন্তু CI-তে ব্যর্থ হয়** — CI রানারগুলোতে মেমোরি ও CPU কম থাকে। তাই টাইমআউট বাড়ান, সমান্তরাল ওয়ার্কার কমান এবং কনফিগে `workers: 1` নিশ্চিত করুন।

<!--
## Debugging tests
-->

## টেস্ট ডিবাগ করা {#debugging-tests}

<!--
When a test fails, Playwright provides several tools to investigate:
-->

কোনো টেস্ট ব্যর্থ হলে সমস্যাটি অনুসন্ধানের জন্য Playwright বেশ কয়েকটি টুল দেয়:

<!--
**Playwright Inspector** — step through tests interactively with a built-in debugger:
-->

**Playwright Inspector** — বিল্ট-ইন ডিবাগারের মাধ্যমে ইন্টারঅ্যাক্টিভভাবে ধাপে ধাপে টেস্ট চালিয়ে দেখুন:

```bash
npx playwright test --debug
```

<!--
**Trace viewer** — inspect a timeline of actions, DOM snapshots, and network requests from a failed test. With `trace: "on-first-retry"` in the config above, Playwright records a trace when it retries a failed test, which happens only in CI (`retries: 2`). It saves `trace.zip` in that test's folder under `test-results/`. To record traces locally, run `npx playwright test --trace on`. To open a trace, replace `<test-folder>` in this command with that folder's name:
-->

**Trace viewer** — ব্যর্থ হওয়া কোনো টেস্টের অ্যাকশনের টাইমলাইন, DOM স্ন্যাপশট এবং নেটওয়ার্ক রিকোয়েস্ট পরীক্ষা করুন। উপরের কনফিগে `trace: "on-first-retry"` থাকায় Playwright তখনই একটি ট্রেস রেকর্ড করে যখন সেটি কোনো ব্যর্থ টেস্ট পুনরায় চালায়—যা কেবল CI-তে ঘটে (`retries: 2`)। এটি `test-results/`-এর অধীনে ওই টেস্টের ফোল্ডারে `trace.zip` সংরক্ষণ করে। লোকালি ট্রেস রেকর্ড করতে `npx playwright test --trace on` চালান। ট্রেস খুলতে নিচের কমান্ডে `<test-folder>`-এর জায়গায় ওই ফোল্ডারের নাম বসান:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

<!--
**UI mode** — run tests in a visual interface where you can watch, filter, and re-run them:
-->

**UI মোড** — একটি ভিজ্যুয়াল ইন্টারফেসে টেস্টগুলো চালান, যেখানে আপনি সেগুলো দেখতে, ফিল্টার করতে এবং পুনরায় চালাতে পারবেন:

```bash
npx playwright test --ui
```

<!--
**Screenshot on failure** — the `screenshot: "only-on-failure"` setting in the config saves a screenshot whenever a test fails. Find screenshots in the `test-results/` directory.
-->

**ব্যর্থ হলে স্ক্রিনশট** — কনফিগের `screenshot: "only-on-failure"` সেটিংটি প্রতিবার কোনো টেস্ট ব্যর্থ হলে একটি স্ক্রিনশট সংরক্ষণ করে। স্ক্রিনশটগুলো `test-results/` ডিরেক্টরিতে পাওয়া যাবে।

<!--
<div class="callout callout-tip">

Combine `--debug` with a specific test file to focus your investigation: `npx playwright test tests/e2e/settings.spec.ts --debug`

</div>
-->

<div class="callout callout-tip">

নির্দিষ্ট একটি টেস্ট ফাইলে আপনার অনুসন্ধান সীমাবদ্ধ রাখতে `--debug`-এর সাথে ফাইলের পাথ যুক্ত করুন: `npx playwright test tests/e2e/settings.spec.ts --debug`

</div>

<!--
## Next steps
-->

## পরবর্তী ধাপসমূহ {#next-steps}

<!--
- [WordPress Playground CLI documentation](/developers/local-development/wp-playground-cli) — full CLI reference
- [Playwright documentation](https://playwright.dev/docs/intro) — test writing guide and API reference
- [Blueprints reference](/blueprints/steps) — all available Blueprint steps
- [Adding PR Preview Buttons](/guides/github-action-pr-preview) — combine automated tests with manual PR previews
-->

- [WordPress Playground CLI ডকুমেন্টেশন](/developers/local-development/wp-playground-cli) — সম্পূর্ণ CLI রেফারেন্স
- [Playwright ডকুমেন্টেশন](https://playwright.dev/docs/intro) — টেস্ট লেখার গাইড ও API রেফারেন্স
- [Blueprints রেফারেন্স](/blueprints/steps) — উপলব্ধ সকল ব্লুপ্রিন্ট ধাপ
- [PR প্রিভিউ বাটন যোগ করা](/guides/github-action-pr-preview) — ম্যানুয়াল PR প্রিভিউয়ের সাথে স্বয়ংক্রিয় টেস্ট একত্রিত করা

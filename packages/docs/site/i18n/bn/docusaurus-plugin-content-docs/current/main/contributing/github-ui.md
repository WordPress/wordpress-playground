---
slug: /contributing/github-ui
title: GitHub ওয়েব ইন্টারফেসের মাধ্যমে কন্ট্রিবিউট করুন
description: লোকাল ডেভেলপমেন্ট এনভায়রনমেন্ট সেটআপ না করেই সরাসরি GitHub-এ কীভাবে Playground ডকুমেন্টেশন এডিট করবেন তা শিখুন।
---

<!--
# Contribute with the GitHub web interface
-->

# GitHub ওয়েব ইন্টারফেসের মাধ্যমে কন্ট্রিবিউট করুন {#contribute-with-the-github-web-interface}

<!--
You can improve Playground documentation directly on GitHub. This is useful for typo fixes, small clarifications, and translation updates when you do not want to clone the repository or set up a local development environment.

Before you start, sign in to GitHub and identify the documentation page you want to change.
-->

আপনি সরাসরি GitHub-এ Playground ডকুমেন্টেশন উন্নত করতে পারেন। যখন আপনি রিপোজিটরি ক্লোন করতে বা লোকাল ডেভেলপমেন্ট এনভায়রনমেন্ট সেটআপ করতে চান না, তখন বানান ভুল সংশোধন, ছোটখাটো স্পষ্টীকরণ এবং অনুবাদ আপডেটের জন্য এটি খুবই কার্যকর।

শুরু করার আগে GitHub-এ সাইন ইন করুন এবং আপনি যে ডকুমেন্টেশন পেজটি পরিবর্তন করতে চান তা চিহ্নিত করুন।

<!--
## When to use this workflow
-->

## কখন এই ওয়ার্কফ্লো ব্যবহার করবেন {#when-to-use-this-workflow}

<!--
The GitHub web interface is a good fit for:

- Fixing typos.
- Clarifying a sentence or paragraph.
- Updating links.
- Improving an existing translation.
- Adding a short documentation page.

For larger changes, updates that need local preview, or changes that affect code, use the local workflow in [Documentation contributions](/contributing/documentation) or [Code contributions](/contributing/code).
-->

GitHub ওয়েব ইন্টারফেস নিচের কাজগুলোর জন্য উপযুক্ত:

- বানান ভুল সংশোধন করা।
- কোনো বাক্য বা অনুচ্ছেদ আরও স্পষ্ট করা।
- লিংক আপডেট করা।
- বিদ্যমান কোনো অনুবাদের মান উন্নত করা।
- সংক্ষিপ্ত একটি ডকুমেন্টেশন পেজ যোগ করা।

বড় পরিবর্তনের জন্য, যেসব আপডেটে লোকাল প্রিভিউ প্রয়োজন হয়, অথবা কোডকে প্রভাবিত করে এমন পরিবর্তনের জন্য [ডকুমেন্টেশন কন্ট্রিবিউশন](/contributing/documentation) অথবা [কোড কন্ট্রিবিউশন](/contributing/code)-এর লোকাল ওয়ার্কফ্লো ব্যবহার করুন।

<!--
## Find the documentation file
-->

## ডকুমেন্টেশন ফাইলটি খুঁজুন {#find-the-documentation-file}

<!--
Most English documentation pages live in the [`packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) directory.

Translated documentation lives in [`packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n). For more details about translation file paths, see [Contributions to translations](/contributing/translations).

For existing pages, the fastest way to find the source file is from the documentation site:

1. Open the documentation page you want to update.
2. Select the **Edit this page** link near the bottom of the page.
3. GitHub opens the source file for that page.

You can also browse the repository directly:

1. Open the [WordPress Playground repository](https://github.com/WordPress/wordpress-playground).
2. Browse to the relevant documentation directory.
3. Select the file that matches the page you want to update.

The screenshots below use translation files as examples, but the same GitHub controls apply to English documentation files.
-->

অধিকাংশ ইংরেজি ডকুমেন্টেশন পেজ [`packages/docs/site/docs`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/docs) ডিরেক্টরিতে থাকে।

অনূদিত ডকুমেন্টেশন [`packages/docs/site/i18n`](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/docs/site/i18n) ডিরেক্টরিতে থাকে। অনুবাদ ফাইলের পাথ সম্পর্কে আরও বিস্তারিত জানতে [অনুবাদ কন্ট্রিবিউশন](/contributing/translations) দেখুন।

বিদ্যমান পেজগুলোর জন্য সোর্স ফাইল খুঁজে পাওয়ার সবচেয়ে দ্রুত উপায় হলো ডকুমেন্টেশন সাইট থেকে সরাসরি যাওয়া:

1. আপনি যে ডকুমেন্টেশন পেজটি আপডেট করতে চান তা খুলুন।
2. পেজের নিচের দিকে **Edit this page** লিংকটি সিলেক্ট করুন।
3. GitHub ওই পেজের সোর্স ফাইলটি খুলে দেবে।

আপনি চাইলে সরাসরি রিপোজিটরি থেকেও খুঁজে নিতে পারেন:

1. [WordPress Playground রিপোজিটরি](https://github.com/WordPress/wordpress-playground) খুলুন।
2. সংশ্লিষ্ট ডকুমেন্টেশন ডিরেক্টরিতে যান।
3. আপনি যে পেজটি আপডেট করতে চান তার সাথে মিল থাকা ফাইলটি সিলেক্ট করুন।

নিচের স্ক্রিনশটগুলোতে অনুবাদ ফাইলকে উদাহরণ হিসেবে ব্যবহার করা হয়েছে, তবে ইংরেজি ডকুমেন্টেশন ফাইলের ক্ষেত্রেও একই GitHub কন্ট্রোল প্রযোজ্য।

<!--
## Edit an existing page
-->

## বিদ্যমান একটি পেজ এডিট করুন {#edit-an-existing-page}

<!--
1. Open the file in GitHub.
2. Select the pencil icon to edit the file.
3. If GitHub asks you to fork the repository, follow the prompt. This creates a copy under your GitHub account.
4. Make your changes in the editor.

![Editing a documentation file in GitHub](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editing-translations.webp)

GitHub's web editor is best for small, focused changes. If your update is large or needs local preview, use the local workflow in [Documentation contributions](/contributing/documentation).
-->

1. GitHub-এ ফাইলটি খুলুন।
2. ফাইলটি এডিট করতে পেন্সিল আইকনটি সিলেক্ট করুন।
3. GitHub যদি আপনাকে রিপোজিটরি ফর্ক করতে বলে, তাহলে প্রম্পটটি অনুসরণ করুন। এতে আপনার GitHub অ্যাকাউন্টের অধীনে একটি কপি তৈরি হবে।
4. এডিটরে আপনার পরিবর্তনগুলো করুন।

![GitHub-এ একটি ডকুমেন্টেশন ফাইল এডিট করা](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editing-translations.webp)

GitHub-এর ওয়েব এডিটর ছোট ও নির্দিষ্ট পরিবর্তনের জন্য সবচেয়ে ভালো। আপনার আপডেট বড় হলে বা লোকাল প্রিভিউয়ের প্রয়োজন হলে [ডকুমেন্টেশন কন্ট্রিবিউশন](/contributing/documentation)-এর লোকাল ওয়ার্কফ্লো ব্যবহার করুন।

<!--
## Add a new page
-->

## নতুন একটি পেজ যোগ করুন {#add-a-new-page}

<!--
1. Open the directory where the new page should live.
2. Select **Add file** and then **Create new file**.
3. Enter the file name. You can create folders by typing the folder name followed by `/`.
4. Add the page content.
5. Mention where the page should appear in the documentation sidebar when you open the pull request.
   If you are comfortable editing another file, you can also add the page to
   [`packages/docs/site/sidebars.js`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/docs/site/sidebars.js).

![Creating a new documentation file in GitHub](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/adding-file-github-ui.webp)

For new English documentation pages, add front matter at the top of the file:
-->

1. নতুন পেজটি যে ডিরেক্টরিতে থাকবে সেটি খুলুন।
2. **Add file** এবং এরপর **Create new file** সিলেক্ট করুন।
3. ফাইলের নাম লিখুন। ফোল্ডারের নামের পর `/` লিখে আপনি ফোল্ডারও তৈরি করতে পারেন।
4. পেজের বিষয়বস্তু যোগ করুন।
5. পুল রিকোয়েস্ট খোলার সময় ডকুমেন্টেশন সাইডবারের কোথায় পেজটি দেখানো উচিত তা উল্লেখ করুন। আপনি যদি অন্য একটি ফাইল এডিট করতে স্বচ্ছন্দ হন, তাহলে [`packages/docs/site/sidebars.js`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/docs/site/sidebars.js)-এও পেজটি যোগ করতে পারেন।

![GitHub-এ একটি নতুন ডকুমেন্টেশন ফাইল তৈরি করা](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/adding-file-github-ui.webp)

নতুন ইংরেজি ডকুমেন্টেশন পেজের জন্য ফাইলের শুরুতে front matter যোগ করুন:

```markdown
---
slug: /example-page
title: Example page
description: A short description of the page.
---
```

<!--
For new translated pages, mirror the English file path in the matching language directory. For example,
a French translation of `packages/docs/site/docs/main/contributing/documentation.md` belongs in
`packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md`.
Keep the original English content in a comment above the translation so reviewers can compare the text.
-->

নতুন অনূদিত পেজগুলোর জন্য সংশ্লিষ্ট ভাষার ডিরেক্টরিতে ইংরেজি ফাইলের পাথটি অনুরূপভাবে অনুসরণ করুন। উদাহরণস্বরূপ, `packages/docs/site/docs/main/contributing/documentation.md`-এর ফরাসি অনুবাদ `packages/docs/site/i18n/fr/docusaurus-plugin-content-docs/current/main/contributing/documentation.md` পাথে থাকবে। মূল ইংরেজি বিষয়বস্তু অনুবাদের ওপরে একটি কমেন্টে রাখুন যাতে রিভিউয়াররা লেখাটি মিলিয়ে দেখতে পারেন।

<!--
## Review your changes
-->

## আপনার পরিবর্তনগুলো পর্যালোচনা করুন {#review-your-changes}

<!--
Before submitting, use the **Preview** tab in GitHub to check basic Markdown formatting. This is not
a full Docusaurus preview, so also review links and images carefully. For screenshots, use the raw
GitHub URL of the committed image so it also loads in the WordPress.org handbook.

![Editing content in the GitHub web editor](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editor-github-ui.webp)

Look for:

- Headings in the right order.
- Working links.
- Lists and code blocks that render correctly.
- A focused change that is easy to review.
-->

জমা দেওয়ার আগে সাধারণ Markdown ফরম্যাটিং পরীক্ষা করতে GitHub-এ **Preview** ট্যাবটি ব্যবহার করুন। এটি পূর্ণাঙ্গ Docusaurus প্রিভিউ নয়, তাই লিংক এবং ছবিগুলোও ভালোভাবে যাচাই করে নিন। স্ক্রিনশটের জন্য কমিট করা ছবির raw GitHub URL ব্যবহার করুন যাতে এটি WordPress.org হ্যান্ডবুকেও ঠিকমতো লোড হয়।

![GitHub ওয়েব এডিটরে বিষয়বস্তু এডিট করা](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/contributing/editor-github-ui.webp)

এসব বিষয় যাচাই করুন:

- হেডিংগুলো সঠিক ক্রমে আছে কিনা।
- লিংকগুলো সঠিকভাবে কাজ করছে কিনা।
- তালিকা ও কোড ব্লকগুলো ঠিকভাবে রেন্ডার হচ্ছে কিনা।
- পরিবর্তনটি সুনির্দিষ্ট এবং রিভিউ করা সহজ কিনা।

<!--
## Propose the change
-->

## পরিবর্তনের প্রস্তাব দিন {#propose-the-change}

<!--
1. Select the **Commit changes...** button above the editor to open the commit dialog.
2. In the dialog, enter a short commit message in the **Commit message** field, such as `Fix typo in documentation guide`.
3. Add a short description if the change needs context.
4. If prompted, select the option to create a new branch for the commit.
5. Select **Propose changes**.
6. On the next page, select **Create pull request**.
-->

1. কমিট ডায়ালগ খুলতে এডিটরের ওপরের **Commit changes...** বাটনটি সিলেক্ট করুন।
2. ডায়ালগে থাকা **Commit message** ফিল্ডে একটি সংক্ষিপ্ত কমিট বার্তা লিখুন, যেমন `Fix typo in documentation guide`।
3. পরিবর্তনের জন্য প্রেক্ষাপট প্রয়োজন হলে একটি সংক্ষিপ্ত বিবরণ যোগ করুন।
4. প্রম্পট করা হলে কমিটের জন্য একটি নতুন ব্রাঞ্চ তৈরি করার অপশনটি সিলেক্ট করুন।
5. **Propose changes** সিলেক্ট করুন।
6. পরবর্তী পেজে গিয়ে **Create pull request** সিলেক্ট করুন।

<!--
## What happens next
-->

## এরপর কী হয় {#what-happens-next}

<!--
A maintainer will review your pull request. They may ask for changes before merging it.

If you are contributing translations, you can also request a review in the `#polyglots` or `#playground` channel in [Make WordPress Slack](https://make.wordpress.org/chat/).
-->

একজন মেইনটেইনার আপনার পুল রিকোয়েস্টটি রিভিউ করবেন। মার্জ করার আগে তারা কিছু পরিবর্তনের অনুরোধ করতে পারেন।

আপনি যদি অনুবাদে কন্ট্রিবিউট করে থাকেন, তাহলে [Make WordPress Slack](https://make.wordpress.org/chat/)-এর `#polyglots` বা `#playground` চ্যানেলেও রিভিউয়ের অনুরোধ জানাতে পারেন।

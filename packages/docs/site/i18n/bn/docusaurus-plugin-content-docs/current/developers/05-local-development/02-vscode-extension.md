---
title: VS Code-এর জন্য WordPress Playground
description: Apache বা MySQL চালু না করেই লোকালভাবে কোনো প্লাগইন বা থিম তৈরি করতে VS Code-এর WordPress Playground এক্সটেনশন ব্যবহার করুন।
slug: /developers/local-development/vscode-extension
---

<!--
# VS Code extension
-->

# ভিএস কোড (VS Code) এক্সটেনশন {#vs-code-extension}

<!--
Start a zero-setup development environment using the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=WordPressPlayground.wordpress-playground), and develop your plugin or theme locally without installing Apache or MySQL.
-->

[VS Code এক্সটেনশন](https://marketplace.visualstudio.com/items?itemName=WordPressPlayground.wordpress-playground) ব্যবহার করে কোনো জটিল সেটআপ ছাড়াই একটি ডেভেলপমেন্ট এনভায়রনমেন্ট শুরু করুন, এবং Apache বা MySQL ইনস্টল না করেই লোকালভাবে আপনার প্লাগইন বা থিম তৈরি করুন।

<!--
Key Features:
-->

মূল বৈশিষ্ট্যসমূহ:

<!--
- **Integrated Development**: Develop WordPress sites directly within VS Code.
- **Ease of Use**: Simplifies the development workflow with integrated tools.
-->

- **সমন্বিত ডেভেলপমেন্ট (Integrated Development)**: সরাসরি VS Code-এর ভেতরেই ওয়ার্ডপ্রেস সাইট তৈরি ও পরিচালনা করুন।
- **ব্যবহারে সহজ**: সমন্বিত টুলসের মাধ্যমে ডেভেলপমেন্টের কাজের প্রক্রিয়াকে সহজ করে তোলে।

<!--
<div class="callout callout-info">

**Documentation**

The VS Code extension is maintained in a different GitHub repository, [Playground Tools](https://github.com/WordPress/playground-tools/). You can find the latest documentation in the [dedicated README file](https://github.com/WordPress/playground-tools/blob/trunk/packages/vscode-extension/README.md).

</div>
-->

<div class="callout callout-info">

**ডকুমেন্টেশন**

VS Code এক্সটেনশনটি একটি ভিন্ন গিটহাব রেপোজিটরিতে রক্ষণাবেক্ষণ করা হয়, যা হলো [Playground Tools](https://github.com/WordPress/playground-tools/)। আপনি এর [নির্দিষ্ট README ফাইলে](https://github.com/WordPress/playground-tools/blob/trunk/packages/vscode-extension/README.md) সর্বশেষ ডকুমেন্টেশন দেখতে পাবেন।

</div>

<!--
## Installation and Usage
-->

<a id="ইনস্টলেশন-এবং-ব্যবহার"></a>

## ইনস্টলেশন এবং ব্যবহার {#installation-and-usage}

<!--
1.  **Install the Extension**: Search for “WordPress Playground” in the VS Code extensions marketplace and install it.
2.  **Setup**: Follow the setup instructions provided in the extension to configure your development environment.
3.  **Develop and Debug**: Use the integrated tools to develop and debug your WordPress site.
-->

1. **এক্সটেনশনটি ইনস্টল করুন**: VS Code-এর এক্সটেনশন মার্কেটপ্লেসে "WordPress Playground" লিখে অনুসন্ধান করুন এবং এটি ইনস্টল করুন।
2. **সেটআপ**: আপনার ডেভেলপমেন্ট এনভায়রনমেন্ট কনফিগার করতে এক্সটেনশনে দেওয়া সেটআপ নির্দেশিকা অনুসরণ করুন।
3. **ডেভেলপ এবং ডিবাগ**: আপনার ওয়ার্ডপ্রেস সাইট ডেভেলপ ও ডিবাগ করতে ইন্টিগ্রেটেড টুলস ব্যবহার করুন।

<!--
The extension ships with a portable WebAssembly version of PHP and sets up WordPress to use SQLite. Once installed, click the WordPress icon in the VS Code Activity Bar, then click the **Start WordPress Server** button:
-->

এই এক্সটেনশনটিতে PHP-এর একটি পোর্টেবল WebAssembly সংস্করণ রয়েছে এবং এটি SQLite ব্যবহার করার জন্য ওয়ার্ডপ্রেস সেট আপ করে। ইনস্টল করার পর, VS Code-এর Activity Bar-এ থাকা WordPress আইকনে ক্লিক করুন, তারপর **Start WordPress Server** বোতামে ক্লিক করুন:

<!--
![Start WordPress Server button in the VS Code extension](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/start-wordpress-server.webp)
-->

![VS Code এক্সটেনশনে Start WordPress Server বোতাম](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/start-wordpress-server.webp)

---
title: পরিচিতি
slug: /blueprints
id: introduction
description: ব্লুপ্রিন্ট ডকুমেন্টেশনের মূল পরিচিতি। ডকুমেন্টেশনের গঠন জানুন এবং প্রধান সেকশনগুলো খুঁজে নিন।
---

import BlueprintExample from '@site/src/components/Blueprints/BlueprintExample.mdx';

<!--
# Blueprints Docs
-->

# ব্লুপ্রিন্ট ডকস {#blueprints-docs}

<!--
<div class="callout callout-tip">

Check the [Blueprints Gallery](https://wordpress.github.io/blueprints/) to explore real-world code examples of using WordPress Playground to launch a WordPress site with a variety of setups.

</div>
-->

<div class="callout callout-tip">

বিভিন্ন ধরনের সেটআপে WordPress সাইট চালু করতে WordPress Playground ব্যবহারের বাস্তব কোড উদাহরণ দেখতে [Blueprints Gallery](https://wordpress.github.io/blueprints/) ঘুরে দেখুন।

</div>

<!--
Hi! Welcome to WordPress Playground Blueprints documentation.

Blueprints are JSON files for setting up your very own WordPress Playground instance. This subsite (Blueprints Docs) is where you will find all the information you need to use Blueprints.
-->

হ্যালো! WordPress Playground ব্লুপ্রিন্ট ডকুমেন্টেশনে স্বাগতম।

ব্লুপ্রিন্ট হলো আপনার নিজস্ব WordPress Playground ইনস্ট্যান্স সেটআপ করার জন্য JSON ফাইল। ব্লুপ্রিন্ট ব্যবহার করার জন্য প্রয়োজনীয় সব তথ্য আপনি এই সাবসাইটে (Blueprints Docs) পাবেন।

<!--
<p class="docs-hubs">The WordPress Playground documentation is distributed across four separate hubs (subsites):</p>

- [**Documentation**](/) – Introduction to WP Playground, starter guides and your entry point to WP Playground Docs.
- 👉 [**Blueprints**](/blueprints) (you're here) – Blueprints are JSON files for setting up your WordPress Playground instance. Learn about their possibilities from this Blueprints docs hub.
- [**Developers**](/developers) – WordPress Playground was created as a programmable tool. Discover all the things you can do with it from your code in the Developers docs hub.
- [**API Reference**](/api) – All the APIs exposed by WordPress Playground
-->

<p class="docs-hubs">WordPress Playground ডকুমেন্টেশন চারটি আলাদা হাবে (সাবসাইট) বিভক্ত:</p>

- [**Documentation**](/) – WP Playground-এর পরিচিতি, প্রাথমিক গাইড এবং WP Playground ডকসে আপনার প্রবেশদ্বার।
- 👉 [**Blueprints**](/blueprints) (আপনি এখানে আছেন) – ব্লুপ্রিন্ট হলো আপনার WordPress Playground ইনস্ট্যান্স সেটআপ করার জন্য JSON ফাইল। এই Blueprints ডকস হাব থেকে ব্লুপ্রিন্টের নানা সম্ভাবনা সম্পর্কে জানুন।
- [**Developers**](/developers) – WordPress Playground-কে একটি প্রোগ্রামেবল টুল হিসেবে তৈরি করা হয়েছে। Developers ডকস হাব থেকে জানুন কোডের মাধ্যমে এটি ব্যবহার করে কী কী করা যায়।
- [**API Reference**](/api) – WordPress Playground দ্বারা উন্মুক্ত করা সব API

<!--
## Navigating the Blueprints documentation hub

This docs hub is focused on Blueprints info and is divided into the following major sections:
-->

## ব্লুপ্রিন্ট ডকুমেন্টেশন হাব ঘুরে দেখা {#navigating-the-blueprints-documentation-hub}

এই ডকস হাবটি ব্লুপ্রিন্ট সম্পর্কিত তথ্যের ওপর কেন্দ্র করে তৈরি এবং নিচের প্রধান সেকশনগুলোতে বিভক্ত:

<!--
- [Getting started with Blueprints](/blueprints/getting-started): Quick Start Guide to setting up a WordPress Playground instance using Blueprint JSON files.
-->

- [ব্লুপ্রিন্ট নিয়ে শুরু করা](/blueprints/getting-started): ব্লুপ্রিন্ট JSON ফাইল ব্যবহার করে একটি WordPress Playground ইনস্ট্যান্স সেটআপ করার দ্রুত-শুরু গাইড।

<!--
- [Tutorial - Blueprints 101](/blueprints/tutorial) - Blueprints API crash course. The tutorial will guide you through the complete process of creating a blueprint that loads a theme and plugin (among other things).
-->

- [টিউটোরিয়াল - ব্লুপ্রিন্ট ১০১](/blueprints/tutorial) - ব্লুপ্রিন্ট API-এর সংক্ষিপ্ত কোর্স। এই টিউটোরিয়াল আপনাকে (অন্যান্য বিষয়ের পাশাপাশি) একটি থিম এবং প্লাগইন লোড করে এমন একটি ব্লুপ্রিন্ট তৈরির সম্পূর্ণ প্রক্রিয়া দেখাবে।

<!--
- [Blueprint data Format](/blueprints/data-format): Blueprint JSON files define your Playground instance with various properties. This section highlights the key properties you need to know.
-->

- [ব্লুপ্রিন্ট ডেটা ফরম্যাট](/blueprints/data-format): ব্লুপ্রিন্ট JSON ফাইলগুলো বিভিন্ন প্রোপার্টি ব্যবহার করে আপনার Playground ইনস্ট্যান্স সংজ্ঞায়িত করে। এই সেকশনে আপনার জানা প্রয়োজন এমন মূল প্রোপার্টিগুলো তুলে ধরা হয়েছে।

<!--
- [Using Blueprints](/blueprints/using-blueprints): Learn in this section different ways to use Blueprints.
-->

- [ব্লুপ্রিন্ট ব্যবহার করা](/blueprints/using-blueprints): এই সেকশনে ব্লুপ্রিন্ট ব্যবহারের বিভিন্ন উপায় সম্পর্কে জানুন।

<!--
- [Steps](/blueprints/steps): API Reference of all the available steps that can be set in a blueprint to run tasks such as login, plugin/theme activation, file operations, and more.
-->

- [স্টেপসমূহ](/blueprints/steps): লগইন, প্লাগইন/থিম সক্রিয়করণ, ফাইল অপারেশন এবং আরও নানা কাজ চালানোর জন্য ব্লুপ্রিন্টে সেট করা যায় এমন সব স্টেপের API রেফারেন্স।

<!--
- [Blueprint Bundles](/blueprints/bundles): Learn how to create and use Blueprint bundles - self-contained packages that include a Blueprint and all its resources.
-->

- [ব্লুপ্রিন্ট বান্ডেল](/blueprints/bundles): কীভাবে ব্লুপ্রিন্ট বান্ডেল তৈরি এবং ব্যবহার করবেন তা জানুন—এগুলো হলো স্বয়ংসম্পূর্ণ প্যাকেজ, যেখানে একটি ব্লুপ্রিন্ট ও তার সব রিসোর্স অন্তর্ভুক্ত থাকে।

<!--
- [Examples](/blueprints/examples): Compilation of Blueprint examples for various WordPress Playground setups, including installing themes/plugins, running PHP code, enabling features, and loading specific WordPress versions.
-->

- [উদাহরণসমূহ](/blueprints/examples): থিম/প্লাগইন ইনস্টল করা, PHP কোড চালানো, ফিচার সক্রিয় করা এবং নির্দিষ্ট WordPress সংস্করণ লোড করাসহ বিভিন্ন WordPress Playground সেটআপের জন্য ব্লুপ্রিন্ট উদাহরণের সংকলন।

<!--
- [Troubleshoot and debug Blueprints](/blueprints/troubleshoot-and-debug): Tips and tools for troubleshooting and debugging Blueprints.
-->

- [ব্লুপ্রিন্ট সমস্যা সমাধান ও ডিবাগিং](/blueprints/troubleshoot-and-debug): ব্লুপ্রিন্টের সমস্যা সমাধান ও ডিবাগ করার জন্য টিপস এবং টুলস।

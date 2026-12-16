---
title: ইউনিভার্সাল প্যাকেজসমূহ
slug: /developers/architecture/universal-packages
description: ওয়ার্ডপ্রেস প্লেগ্রাউন্ডে ইউনিভার্সাল প্যাকেজ কী, এগুলো কেন গুরুত্বপূর্ণ এবং কীভাবে শুধু ব্রাউজার বা শুধু Node.js-নির্ভর অনুমান এড়িয়ে চলবেন তা জানুন।
---

<!--
# Universal packages
-->

# ইউনিভার্সাল প্যাকেজসমূহ {#universal-packages}

<!--
Many WordPress Playground packages are designed to be universal, also known as isomorphic. In this context, a universal package can run in more than one JavaScript environment, most commonly the browser and Node.js, without changing its public API.
-->

অনেক ওয়ার্ডপ্রেস প্লেগ্রাউন্ড প্যাকেজ ইউনিভার্সাল (universal) হিসেবে ডিজাইন করা হয়েছে, যা আইসোমরফিক (isomorphic) নামেও পরিচিত। এই প্রসঙ্গে, একটি ইউনিভার্সাল প্যাকেজ তার পাবলিক API পরিবর্তন না করেই একাধিক JavaScript এনভায়রনমেন্টে—সবচেয়ে সাধারণত ব্রাউজার এবং Node.js-এ—চলতে পারে।

<!--
This matters because Playground is used in many places:

- In the browser at [playground.wordpress.net](https://playground.wordpress.net/).
- In embedded iframes controlled through the JavaScript API.
- In Node.js tools such as `@wp-playground/cli`.
- In build, test, and automation workflows.
-->

এটি গুরুত্বপূর্ণ কারণ Playground অনেক জায়গায় ব্যবহৃত হয়:

- ব্রাউজারে [playground.wordpress.net](https://playground.wordpress.net/)-এ।
- JavaScript API-এর মাধ্যমে নিয়ন্ত্রিত এমবেডেড iframe-গুলোতে।
- `@wp-playground/cli`-এর মতো Node.js টুলগুলোতে।
- বিল্ড, টেস্ট এবং অটোমেশন ওয়ার্কফ্লোতে।

<!--
When a package stays universal, the same feature can be reused across those environments. For example, code that prepares a Blueprint, validates a PHP version, or runs PHP through `UniversalPHP` can be shared by browser apps, CLI tools, tests, and documentation examples.
-->

যখন একটি প্যাকেজ ইউনিভার্সাল থাকে, তখন ওই সব এনভায়রনমেন্ট জুড়ে একই ফিচার পুনরায় ব্যবহার করা যায়। উদাহরণস্বরূপ, যে কোড একটি Blueprint প্রস্তুত করে, একটি PHP ভার্সন যাচাই করে, অথবা `UniversalPHP`-এর মাধ্যমে PHP চালায়, তা ব্রাউজার অ্যাপ, CLI টুল, টেস্ট এবং ডকুমেন্টেশনের উদাহরণগুলোতে শেয়ার করা যায়।

<!--
## Tradeoffs
-->

## সুবিধা ও সীমাবদ্ধতা {#tradeoffs}

<!--
Universal code is more portable, but it also has to avoid APIs that only exist in one runtime.

Browser-only APIs include:

- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker APIs

Node.js-only APIs include:

- `fs`
- `path`
- `process`
- `Buffer`
- Native Node.js streams

Using these APIs directly can make a package harder to reuse. A browser app that imports `fs`, or a Node.js script that references `document`, will fail unless a bundler, polyfill, or adapter fills the gap.
-->

ইউনিভার্সাল কোড বেশি পোর্টেবল (portable), তবে এতে এমন API-গুলো এড়িয়ে চলতে হয় যেগুলো কেবল একটি রানটাইমে বিদ্যমান থাকে।

শুধু ব্রাউজার-ভিত্তিক API-গুলোর মধ্যে রয়েছে:

- `window`
- `document`
- `DOMParser`
- `localStorage`
- Service Worker API-সমূহ

শুধু Node.js-ভিত্তিক API-গুলোর মধ্যে রয়েছে:

- `fs`
- `path`
- `process`
- `Buffer`
- নেটিভ Node.js স্ট্রিমসমূহ

সরাসরি এই API-গুলো ব্যবহার করলে একটি প্যাকেজ পুনরায় ব্যবহার করা কঠিন হয়ে পড়তে পারে। যে ব্রাউজার অ্যাপ `fs` ইমপোর্ট করে, অথবা যে Node.js স্ক্রিপ্ট `document` রেফারেন্স করে, তা ব্যর্থ হবে যদি না কোনো বান্ডলার, পলিফিল (polyfill) বা অ্যাডাপ্টার সেই ঘাটতি পূরণ করে।

<!--
## Patterns for universal code
-->

## ইউনিভার্সাল কোডের প্যাটার্নসমূহ {#patterns-for-universal-code}

<!--
Prefer platform-neutral APIs when possible:

- Use `fetch`, `URL`, `URLSearchParams`, `TextEncoder`, and `TextDecoder` when they fit the task.
- Accept data as arguments instead of reading it from the DOM or file system inside shared code.
- Put browser-specific or Node.js-specific code behind a small adapter.
- Keep environment detection near the edge of the package, not scattered through shared logic.

For example, a shared package can accept a file-like object or a URL instead of reading directly from `document.querySelector()` or `fs.readFileSync()`. The browser entry point can collect the file from an input element, while the Node.js entry point can read it from disk and pass the same kind of data to the shared function.

For a concrete example of how Playground splits shared APIs from platform adapters, see [PHP.wasm packages](/developers/architecture/php-wasm-packages).
-->

সম্ভব হলে প্ল্যাটফর্ম-নিরপেক্ষ API ব্যবহারকে অগ্রাধিকার দিন:

- কাজের সাথে মানানসই হলে `fetch`, `URL`, `URLSearchParams`, `TextEncoder` এবং `TextDecoder` ব্যবহার করুন।
- শেয়ার্ড কোডের ভেতর থেকে DOM বা ফাইল সিস্টেম থেকে ডেটা পড়ার বদলে আর্গুমেন্ট হিসেবে ডেটা গ্রহণ করুন।
- ব্রাউজার-নির্দিষ্ট বা Node.js-নির্দিষ্ট কোড একটি ছোট অ্যাডাপ্টারের পেছনে রাখুন।
- এনভায়রনমেন্ট শনাক্তকরণ প্যাকেজের প্রান্তে রাখুন, শেয়ার্ড লজিকের মধ্যে ছড়িয়ে দেবেন না।

উদাহরণস্বরূপ, একটি শেয়ার্ড প্যাকেজ সরাসরি `document.querySelector()` বা `fs.readFileSync()` থেকে পড়ার পরিবর্তে একটি ফাইল-সদৃশ অবজেক্ট বা URL গ্রহণ করতে পারে। ব্রাউজার এন্ট্রি পয়েন্ট একটি ইনপুট এলিমেন্ট থেকে ফাইলটি সংগ্রহ করতে পারে, আর Node.js এন্ট্রি পয়েন্ট ডিস্ক থেকে সেটি পড়ে শেয়ার্ড ফাংশনে একই ধরনের ডেটা পাঠাতে পারে।

Playground কীভাবে শেয়ার্ড API-গুলোকে প্ল্যাটফর্ম অ্যাডাপ্টার থেকে আলাদা করে তার একটি বাস্তব উদাহরণের জন্য [PHP.wasm প্যাকেজসমূহ](/developers/architecture/php-wasm-packages) দেখুন।

<!--
## Examples
-->

## উদাহরণসমূহ {#examples}

<!--
A universal helper can build a Playground URL from a Blueprint object because it only needs JavaScript objects and URL APIs:
-->

একটি ইউনিভার্সাল হেল্পার Blueprint অবজেক্ট থেকে একটি Playground URL তৈরি করতে পারে, কারণ এর জন্য কেবল JavaScript অবজেক্ট এবং URL API-ই প্রয়োজন হয়:

```ts
export function blueprintToUrl(blueprint: Record<string, unknown>): string {
	const url = new URL('https://playground.wordpress.net/');
	url.hash = encodeURIComponent(JSON.stringify(blueprint));
	return url.toString();
}
```

<!--
A browser-specific helper is not universal because it reads from the DOM:
-->

একটি ব্রাউজার-নির্দিষ্ট হেল্পার ইউনিভার্সাল নয়, কারণ এটি DOM থেকে পড়ে:

```ts
export function getBlueprintFromTextarea() {
	return JSON.parse(document.querySelector('textarea')?.value || '{}');
}
```

<!--
A Node.js-specific helper is not universal because it reads from the local file system:
-->

একটি Node.js-নির্দিষ্ট হেল্পার ইউনিভার্সাল নয়, কারণ এটি লোকাল ফাইল সিস্টেম থেকে পড়ে:

```ts
import { readFileSync } from 'fs';

export function getBlueprintFromFile(filePath: string) {
	return JSON.parse(readFileSync(filePath, 'utf8'));
}
```

<!--
Both non-universal examples can still be useful. The key is to keep them in browser or Node.js entry points, and keep the core package logic portable where reuse across Playground environments is expected.
-->

নন-ইউনিভার্সাল উভয় উদাহরণই উপযোগী হতে পারে। মূল বিষয় হলো এগুলোকে ব্রাউজার বা Node.js এন্ট্রি পয়েন্টে রাখা, এবং যেখানে Playground এনভায়রনমেন্টগুলো জুড়ে পুনরায় ব্যবহারের প্রত্যাশা করা হয় সেখানে কোর প্যাকেজ লজিককে পোর্টেবল রাখা।

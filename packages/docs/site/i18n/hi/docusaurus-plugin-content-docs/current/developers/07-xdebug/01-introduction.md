---
title: WordPress Playground में Xdebug से डीबग करना
slug: /developers/xdebug/introduction
description: Xdebug, Chrome DevTools और IDE इंटीग्रेशन की मदद से WordPress Playground में WebAssembly पर चल रहे PHP कोड को डीबग करें।
---

<!-- # Debugging with Xdebug in WordPress Playground -->

# WordPress Playground में Xdebug से डीबग करना

<!-- Xdebug is a debugging extension for PHP that lets you set breakpoints, inspect variables, and step through your code. WordPress Playground includes Xdebug in the WebAssembly-compiled PHP that Playground CLI runs, so you can debug WordPress code with Chrome DevTools or your IDE. -->

Xdebug, PHP का एक डीबगिंग एक्सटेंशन है, जिससे आप ब्रेकपॉइंट लगा सकते हैं, वेरिएबल की जाँच कर सकते हैं और अपने कोड को एक-एक स्टेप करके चला सकते हैं। Playground CLI, WebAssembly में कंपाइल किए गए PHP को चलाता है। WordPress Playground ने इस PHP में Xdebug शामिल किया है, ताकि आप Chrome DevTools या अपने IDE से WordPress कोड डीबग कर सकें।

<!-- ## Why Xdebug matters for PHP WASM -->

## PHP WASM के लिए Xdebug क्यों ज़रूरी है {#why-xdebug-matters-for-php-wasm}

<!-- Debugging PHP code in WebAssembly is different from debugging traditional PHP. Without Xdebug, you can inspect values using functions such as `var_dump()` and `error_log()`. Xdebug gives you a proper debugger with breakpoints, variable inspection, and call stack navigation. These are the same tools you'd use when debugging PHP on a regular server. -->

WebAssembly में PHP कोड को डीबग करना, पारंपरिक PHP को डीबग करने से अलग है। Xdebug के बिना आप `var_dump()` और `error_log()` जैसे फ़ंक्शन से वैल्यू की जाँच कर सकते हैं। Xdebug आपको ब्रेकपॉइंट, वेरिएबल की जाँच और कॉल स्टैक नेविगेशन वाला असली डीबगर देता है। ये वही टूल हैं जिनका उपयोग आप किसी सामान्य सर्वर पर PHP डीबग करते समय करते हैं।

<!-- ## Xdebug on WordPress Playground -->

## WordPress Playground पर Xdebug {#xdebug-on-wordpress-playground}

<!-- For a quick start, check the [getting started with Xdebug guide](/developers/xdebug/xdebug-getting-started). -->

जल्दी शुरू करने के लिए [Xdebug के साथ शुरुआत करने की गाइड](/developers/xdebug/xdebug-getting-started) देखें।

<!-- You'll learn to: -->

आप ये सीखेंगे:

<!-- - Start Playground CLI with Xdebug enabled
- Debug a WordPress hook in a sample plugin with VS Code or PhpStorm
- Try the experimental Chrome DevTools debugger -->

- Xdebug चालू करके Playground CLI शुरू करना
- VS Code या PhpStorm में एक सैंपल प्लगइन के WordPress हुक को डीबग करना
- प्रायोगिक Chrome DevTools डीबगर आज़माना

<!-- ## Two debugging approaches -->

## डीबग करने के दो तरीके {#two-debugging-approaches}

<!-- WordPress Playground supports two ways to debug with Xdebug: -->

WordPress Playground में Xdebug से डीबग करने के दो तरीके उपलब्ध हैं:

<!-- **Chrome DevTools** (experimental): Debug directly in your browser without any IDE setup. Great for quick debugging sessions or when you want to see everything in one place. -->

**Chrome DevTools** (प्रायोगिक): बिना किसी IDE सेटअप के सीधे अपने ब्राउज़र में डीबग करें। छोटे डीबगिंग सेशन के लिए, या जब आप सब कुछ एक ही जगह देखना चाहें, तब यह अच्छा विकल्प है।

<!-- **IDE integration**: Use VS Code or PhpStorm with full IDE features, including code navigation, project-wide search, and advanced breakpoint conditions. Better for complex debugging scenarios. -->

**IDE इंटीग्रेशन**: VS Code या PhpStorm को उनके सभी IDE फ़ीचर के साथ उपयोग करें, जैसे कोड नेविगेशन, पूरे प्रोजेक्ट में खोज और एडवांस्ड ब्रेकपॉइंट कंडीशन। जटिल डीबगिंग स्थितियों के लिए यह बेहतर है।

<!-- ## What you'll need -->

## आपको क्या चाहिए {#what-youll-need}

<!-- - Node.js installed
- Chrome or Chromium browser (for DevTools debugging)
- Visual Studio Code or PhpStorm (for IDE debugging, optional)
- Basic familiarity with WordPress plugin development -->

- स्थापित Node.js
- Chrome या Chromium ब्राउज़र (DevTools से डीबग करने के लिए)
- Visual Studio Code या PhpStorm (IDE से डीबग करने के लिए, वैकल्पिक)
- WordPress प्लगइन डेवलपमेंट की बुनियादी जानकारी

<!-- **Next**: [Getting Started with Xdebug →](/developers/xdebug/xdebug-getting-started) -->

**अगला**: [Xdebug के साथ शुरुआत →](/developers/xdebug/xdebug-getting-started)

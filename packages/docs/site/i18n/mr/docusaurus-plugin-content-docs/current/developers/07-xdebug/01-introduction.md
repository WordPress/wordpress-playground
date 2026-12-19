---
title: वर्डप्रेस प्लेग्राउंडमध्ये Xdebug सह डीबगिंग
slug: /developers/xdebug/introduction
description: Xdebug, Chrome DevTools आणि IDE इंटिग्रेशन वापरून वर्डप्रेस प्लेग्राउंडमध्ये WebAssembly मध्ये चालणारा PHP कोड डीबग करा.
---

# वर्डप्रेस प्लेग्राउंडमध्ये Xdebug सह डीबगिंग

<!--
# Debugging with Xdebug in WordPress Playground
-->

Xdebug हे PHP साठीचे डीबगिंग एक्स्टेन्शन आहे, जे आपल्याला ब्रेकपॉइंट्स सेट करू देते, व्हेरिएबल्स तपासू देते आणि आपल्या कोडमधून एकेक पाऊल पुढे जाऊ देते. प्लेग्राउंड CLI चालवत असलेल्या WebAssembly-कंपाईल्ड PHP मध्ये वर्डप्रेस प्लेग्राउंडने Xdebug समाविष्ट केले आहे, त्यामुळे आपण Chrome DevTools किंवा आपल्या IDE ने वर्डप्रेस कोड डीबग करू शकता.

<!--
Xdebug is a debugging extension for PHP that lets you set breakpoints, inspect variables, and step through your code. WordPress Playground includes Xdebug in the WebAssembly-compiled PHP that Playground CLI runs, so you can debug WordPress code with Chrome DevTools or your IDE.
-->

## PHP WASM साठी Xdebug का महत्त्वाचे आहे {#why-xdebug-matters-for-php-wasm}

<!--
## Why Xdebug matters for PHP WASM
-->

WebAssembly मधील PHP कोड डीबग करणे पारंपरिक PHP डीबग करण्यापेक्षा वेगळे आहे. Xdebug शिवाय आपण `var_dump()` आणि `error_log()` सारखी फंक्शन्स वापरून व्हॅल्यूज तपासू शकता. Xdebug आपल्याला ब्रेकपॉइंट्स, व्हेरिएबल तपासणी आणि कॉल स्टॅक नेव्हिगेशन असलेला खराखुरा डीबगर देतो. नेहमीच्या सर्व्हरवर PHP डीबग करताना आपण हीच साधने वापरता.

<!--
Debugging PHP code in WebAssembly is different from debugging traditional PHP. Without Xdebug, you can inspect values using functions such as `var_dump()` and `error_log()`. Xdebug gives you a proper debugger with breakpoints, variable inspection, and call stack navigation. These are the same tools you'd use when debugging PHP on a regular server.
-->

## वर्डप्रेस प्लेग्राउंडवर Xdebug {#xdebug-on-wordpress-playground}

<!--
## Xdebug on WordPress Playground
-->

झटपट सुरुवात करण्यासाठी [Xdebug सुरुवात मार्गदर्शक](/developers/xdebug/xdebug-getting-started) पाहा.

<!--
For a quick start, check the [getting started with Xdebug guide](/developers/xdebug/xdebug-getting-started).
-->

आपण हे शिकाल:

<!--
You'll learn to:
-->

- Xdebug सक्षम करून प्लेग्राउंड CLI सुरू करणे
- VS Code किंवा PhpStorm वापरून नमुना प्लगईनमधील वर्डप्रेस हुक डीबग करणे
- प्रायोगिक Chrome DevTools डीबगर वापरून पाहणे

<!--
- Start Playground CLI with Xdebug enabled
- Debug a WordPress hook in a sample plugin with VS Code or PhpStorm
- Try the experimental Chrome DevTools debugger
-->

## डीबगिंगचे दोन दृष्टिकोन {#two-debugging-approaches}

<!--
## Two debugging approaches
-->

वर्डप्रेस प्लेग्राउंड Xdebug सह डीबग करण्याच्या दोन पद्धतींना समर्थन देते:

<!--
WordPress Playground supports two ways to debug with Xdebug:
-->

**Chrome DevTools** (प्रायोगिक): कोणत्याही IDE सेटअपशिवाय थेट आपल्या ब्राउझरमध्ये डीबग करा. झटपट डीबगिंग सत्रांसाठी किंवा सर्वकाही एकाच ठिकाणी पाहायचे असल्यास उत्तम.

**IDE इंटिग्रेशन**: कोड नेव्हिगेशन, प्रोजेक्ट-व्यापी शोध आणि प्रगत ब्रेकपॉइंट अटी यांसह IDE ची संपूर्ण वैशिष्ट्ये वापरण्यासाठी VS Code किंवा PhpStorm वापरा. गुंतागुंतीच्या डीबगिंग परिस्थितींसाठी अधिक चांगले.

<!--
**Chrome DevTools** (experimental): Debug directly in your browser without any IDE setup. Great for quick debugging sessions or when you want to see everything in one place.

**IDE integration**: Use VS Code or PhpStorm with full IDE features, including code navigation, project-wide search, and advanced breakpoint conditions. Better for complex debugging scenarios.
-->

## आपल्याला काय लागेल {#what-youll-need}

<!--
## What you'll need
-->

- Node.js इन्स्टॉल केलेले
- Chrome किंवा Chromium ब्राउझर (DevTools डीबगिंगसाठी)
- Visual Studio Code किंवा PhpStorm (IDE डीबगिंगसाठी, ऐच्छिक)
- वर्डप्रेस प्लगईन डेव्हलपमेंटची प्राथमिक ओळख

<!--
- Node.js installed
- Chrome or Chromium browser (for DevTools debugging)
- Visual Studio Code or PhpStorm (for IDE debugging, optional)
- Basic familiarity with WordPress plugin development
-->

**पुढे**: [Xdebug सह सुरुवात →](/developers/xdebug/xdebug-getting-started)

<!--
**Next**: [Getting Started with Xdebug →](/developers/xdebug/xdebug-getting-started)
-->

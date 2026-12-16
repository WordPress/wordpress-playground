---
title: प्लेग्राउंड वर्डप्रेस कसे चालवते
description: ब्राउझर्स आणि Node.js मध्ये वर्डप्रेस प्लेग्राउंड SQLite सह PHP WebAssembly वर वर्डप्रेस कसे चालवते ते पाहा. दोन्ही बिल्ड्सची तुलना करा.
slug: /developers/architecture/wordpress
---

# वर्डप्रेस सपोर्ट

<!--
# WordPress support
-->

वर्डप्रेस हे PHP ॲप्लिकेशन असल्याने PHP WebAssembly वर चालू शकते. मात्र, त्यात काही मर्यादा आहेत.

<!--
WordPress, as a PHP application, can run on PHP WebAssembly. However, there are a few caveats.
-->

## SQLite {#sqlite}

<!--
## SQLite
-->

सर्वप्रथम, वर्डप्रेसला MySQL लागते. मात्र, ब्राउझरमध्ये चालवता येईल अशी MySQL ची WebAssembly आवृत्ती नाही. म्हणून वर्डप्रेस प्लेग्राउंड PHP सोबत [नेटिव्ह SQLite ड्रायव्हर](https://www.php.net/manual/en/ref.pdo-sqlite.php) देते आणि SQLite वर अवलंबून राहते.

<!--
First, WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground, therefore, ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite.
-->

पण वर्डप्रेस वेगळ्या डेटाबेसवर कसे चालू शकते?

<!--
But how can WordPress run on a different database?
-->

पडद्यामागे, अधिकृत [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) प्लगईन सर्व MySQL क्वेरीज मध्येच अडवते आणि त्या SQLite च्या भाषेत पुन्हा लिहिते. 2.0 रिलीझसोबत [वर्डप्रेस प्लेग्राउंडमधील अनुभवावर आधारित नवीन भाषांतर स्तर](https://github.com/WordPress/sqlite-database-integration/pull/9) येतो, ज्यामुळे SQLite वरील वर्डप्रेस वर्डप्रेस युनिट टेस्ट सूटच्या 99% टेस्ट्स पास करते.

<!--
Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite.
-->

## ब्राउझरमधील वर्डप्रेस {#wordpress-in-the-browser}

<!--
## WordPress in the browser
-->

आपण ब्राउझरमध्ये वर्डप्रेसचा कोणताही बिल्ड वापरू शकता. सोयीसाठी आणि डेटा ट्रान्सफरचा आकार कमी करण्यासाठी, वर्डप्रेस प्लेग्राउंड काही [मिनिफाय केलेल्या वर्डप्रेस रिलीझेस](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) देते, ज्या आपण ब्राउझरमध्ये वापरू शकता.

<!--
You can use any WordPress build in the browser. For convenience and to reduce the data transfer size, WordPress Playground ships a few [minified WordPress releases](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) that you can use in the browser.
-->

## Node.js मधील वर्डप्रेस {#wordpress-in-nodejs}

<!--
## WordPress in Node.js
-->

Node.js मध्ये, आपल्याला सहसा डिस्कवरील डिरेक्टरीमधून [वर्डप्रेस माउंट करायचे](/developers/architecture/wasm-php-filesystem) असेल.

<!--
In Node.js, you'll typically want to [mount WordPress](/developers/architecture/wasm-php-filesystem) from a disk directory.
-->

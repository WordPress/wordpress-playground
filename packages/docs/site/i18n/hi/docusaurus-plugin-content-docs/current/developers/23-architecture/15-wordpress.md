---
title: WordPress सपोर्ट
slug: /developers/architecture/wordpress
---

<!-- # WordPress support -->

# WordPress सपोर्ट

<!-- WordPress, as a PHP application, can run on PHP WebAssembly. However, there are a few caveats. -->

WordPress एक PHP ऐप्लिकेशन है, इसलिए यह PHP WebAssembly पर चल सकता है। हालाँकि, इसमें कुछ बातों का ध्यान रखना पड़ता है।

<!-- ## SQLite -->

## SQLite {#sqlite}

<!-- First, WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground, therefore, ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

पहली बात, WordPress को MySQL चाहिए। लेकिन MySQL का ऐसा कोई WebAssembly वर्ज़न नहीं है जिसे आप ब्राउज़र में चला सकें। इसलिए WordPress Playground, PHP के साथ [नेटिव SQLite ड्राइवर](https://www.php.net/manual/en/ref.pdo-sqlite.php) देता है और SQLite पर निर्भर रहता है।

<!-- But how can WordPress run on a different database? -->

लेकिन WordPress किसी दूसरे डेटाबेस पर कैसे चल सकता है?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

पर्दे के पीछे, आधिकारिक [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) प्लगइन सभी MySQL क्वेरी को बीच में रोककर उन्हें SQLite की भाषा में दोबारा लिखता है। इसकी 2.0 रिलीज़ में [WordPress Playground के अनुभव से बनी एक नई ट्रांसलेशन लेयर](https://github.com/WordPress/sqlite-database-integration/pull/9) आई है, जिसकी मदद से SQLite पर चलने वाला WordPress, WordPress यूनिट टेस्ट सूट के 99% टेस्ट पास कर लेता है।

<!-- ## WordPress in the browser -->

## ब्राउज़र में WordPress {#wordpress-in-the-browser}

<!-- You can use any WordPress build in the browser. For convenience and to reduce the data transfer size, WordPress Playground ships a few [minified WordPress releases](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) that you can use in the browser. -->

आप ब्राउज़र में WordPress का कोई भी बिल्ड इस्तेमाल कर सकते हैं। सुविधा के लिए और डेटा ट्रांसफ़र का साइज़ कम करने के लिए, WordPress Playground कुछ [छोटी की गई (minified) WordPress रिलीज़](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) देता है, जिन्हें आप ब्राउज़र में इस्तेमाल कर सकते हैं।

<!-- ## WordPress in Node.js -->

## Node.js में WordPress {#wordpress-in-nodejs}

<!-- In Node.js, you'll typically want to [mount WordPress](/developers/architecture/wasm-php-filesystem) from a disk directory. -->

Node.js में, आम तौर पर आप डिस्क की किसी डायरेक्टरी से [WordPress माउंट](/developers/architecture/wasm-php-filesystem) करना चाहेंगे।

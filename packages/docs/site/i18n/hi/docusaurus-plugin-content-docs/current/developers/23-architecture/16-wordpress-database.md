---
title: यह कैसे काम करता है?
---

<!-- ## Database is supported via MySQL\<\-\>SQLite translation layer -->

## डेटाबेस MySQL\<\-\>SQLite ट्रांसलेशन लेयर के ज़रिए सपोर्ट होता है {#database-is-supported-via-mysql-sqlite-translation-layer}

<!-- WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground therefore ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

WordPress को MySQL चाहिए। लेकिन MySQL का ऐसा कोई WebAssembly वर्ज़न नहीं है जिसे आप ब्राउज़र में चला सकें। इसलिए WordPress Playground, PHP के साथ [नेटिव SQLite ड्राइवर](https://www.php.net/manual/en/ref.pdo-sqlite.php) देता है और SQLite पर निर्भर रहता है।

<!-- But how can WordPress run on a different database? -->

लेकिन WordPress किसी दूसरे डेटाबेस पर कैसे चल सकता है?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

पर्दे के पीछे, आधिकारिक [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) प्लगइन सभी MySQL क्वेरी को बीच में रोककर उन्हें SQLite की भाषा में दोबारा लिखता है। इसकी 2.0 रिलीज़ में [WordPress Playground के अनुभव से बनी एक नई ट्रांसलेशन लेयर](https://github.com/WordPress/sqlite-database-integration/pull/9) आई है, जिसकी मदद से SQLite पर चलने वाला WordPress, WordPress यूनिट टेस्ट सूट के 99% टेस्ट पास कर लेता है।

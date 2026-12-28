---
title: हे कसे काम करते?
description: SQLite Database Integration प्लगईन प्लेग्राउंडमध्ये वर्डप्रेसच्या डेटाबेस क्वेरीजचे MySQL मधून SQLite मध्ये भाषांतर कसे करते ते पाहा.
---

## डेटाबेसचा सपोर्ट MySQL\<\-\>SQLite भाषांतर स्तराद्वारे दिला जातो {#database-is-supported-via-mysql-sqlite-translation-layer}

<!--
## Database is supported via MySQL\<\-\>SQLite translation layer
-->

वर्डप्रेसला MySQL लागते. मात्र, ब्राउझरमध्ये चालवता येईल अशी MySQL ची WebAssembly आवृत्ती नाही. म्हणून वर्डप्रेस प्लेग्राउंड PHP सोबत [नेटिव्ह SQLite ड्रायव्हर](https://www.php.net/manual/en/ref.pdo-sqlite.php) देते आणि SQLite वर अवलंबून राहते.

<!--
WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground therefore ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite.
-->

पण वर्डप्रेस वेगळ्या डेटाबेसवर कसे चालू शकते?

<!--
But how can WordPress run on a different database?
-->

पडद्यामागे, अधिकृत [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) प्लगईन सर्व MySQL क्वेरीज मध्येच अडवते आणि त्या SQLite च्या भाषेत पुन्हा लिहिते. 2.0 रिलीझसोबत [वर्डप्रेस प्लेग्राउंडमधील अनुभवावर आधारित नवीन भाषांतर स्तर](https://github.com/WordPress/sqlite-database-integration/pull/9) येतो, ज्यामुळे SQLite वरील वर्डप्रेस वर्डप्रेस युनिट टेस्ट सूटच्या 99% टेस्ट्स पास करते.

<!--
Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite.
-->

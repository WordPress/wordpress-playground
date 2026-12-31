---
title: તે કેવી રીતે કામ કરે છે?
description: જુઓ કે પ્લેગ્રાઉન્ડમાં SQLite Database Integration પ્લગિન વર્ડપ્રેસની ડેટાબેઝ ક્વેરીને MySQL માંથી SQLite માં કેવી રીતે ફેરવે છે.
---

<!-- ## Database is supported via MySQL\<\-\>SQLite translation layer -->

## MySQL\<\-\>SQLite ટ્રાન્સલેશન લેયર દ્વારા ડેટાબેઝ સપોર્ટ {#database-is-supported-via-mysql-sqlite-translation-layer}

<!-- WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground therefore ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

વર્ડપ્રેસને MySQL ની જરૂર પડે છે. પરંતુ MySQL નું એવું કોઈ WebAssembly વર્ઝન નથી જેને તમે બ્રાઉઝરમાં ચલાવી શકો. તેથી વર્ડપ્રેસ પ્લેગ્રાઉન્ડ PHP ને [નેટિવ SQLite ડ્રાઇવર](https://www.php.net/manual/en/ref.pdo-sqlite.php) સાથે આપે છે અને SQLite પર આધાર રાખે છે.

<!-- But how can WordPress run on a different database? -->

પરંતુ વર્ડપ્રેસ અલગ ડેટાબેઝ પર કેવી રીતે ચાલી શકે?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

પડદા પાછળ, સત્તાવાર [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) પ્લગિન બધી MySQL ક્વેરીને અટકાવે છે અને તેને SQLite ની ભાષામાં ફરીથી લખે છે. વર્ઝન 2.0 માં [વર્ડપ્રેસ પ્લેગ્રાઉન્ડના અનુભવ પરથી બનેલું નવું ટ્રાન્સલેશન લેયર](https://github.com/WordPress/sqlite-database-integration/pull/9) સામેલ છે, જેની મદદથી SQLite પર ચાલતું વર્ડપ્રેસ તેના યુનિટ ટેસ્ટ સ્યુટના 99% ટેસ્ટ પાસ કરે છે.

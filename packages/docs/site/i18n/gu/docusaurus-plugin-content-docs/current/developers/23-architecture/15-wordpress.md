---
title: પ્લેગ્રાઉન્ડ વર્ડપ્રેસ કેવી રીતે ચલાવે છે
description: જુઓ કે વર્ડપ્રેસ પ્લેગ્રાઉન્ડ બ્રાઉઝર અને Node.js માં SQLite સાથે PHP WebAssembly પર વર્ડપ્રેસ કેવી રીતે ચલાવે છે. બંને બિલ્ડની સરખામણી કરો.
slug: /developers/architecture/wordpress
---

<!-- # WordPress support -->

# વર્ડપ્રેસ સપોર્ટ

<!-- WordPress, as a PHP application, can run on PHP WebAssembly. However, there are a few caveats. -->

વર્ડપ્રેસ એક PHP એપ્લિકેશન હોવાથી PHP WebAssembly પર ચાલી શકે છે. જોકે, કેટલીક બાબતો ધ્યાનમાં રાખવી જરૂરી છે.

<!-- ## SQLite -->

## SQLite {#sqlite}

<!-- First, WordPress requires MySQL. However, there isn't a WebAssembly version of MySQL you could run in the browser. WordPress Playground, therefore, ships PHP with the [native SQLite driver](https://www.php.net/manual/en/ref.pdo-sqlite.php) and leans on SQLite. -->

પહેલી વાત એ કે વર્ડપ્રેસને MySQL ની જરૂર પડે છે. પરંતુ MySQL નું એવું કોઈ WebAssembly વર્ઝન નથી જેને તમે બ્રાઉઝરમાં ચલાવી શકો. તેથી વર્ડપ્રેસ પ્લેગ્રાઉન્ડ PHP ને [નેટિવ SQLite ડ્રાઇવર](https://www.php.net/manual/en/ref.pdo-sqlite.php) સાથે આપે છે અને SQLite પર આધાર રાખે છે.

<!-- But how can WordPress run on a different database? -->

પરંતુ વર્ડપ્રેસ અલગ ડેટાબેઝ પર કેવી રીતે ચાલી શકે?

<!-- Behind the scenes, the official [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) plugin intercepts all MySQL queries and rewrites them in SQLite dialect. The 2.0 release ships [a new WordPress Playground-informed translation layer](https://github.com/WordPress/sqlite-database-integration/pull/9) that allows WordPress on SQLite to pass 99% of the WordPress unit test suite. -->

પડદા પાછળ, સત્તાવાર [SQLite Database Integration](https://github.com/WordPress/sqlite-database-integration) પ્લગિન બધી MySQL ક્વેરીને અટકાવે છે અને તેને SQLite ની ભાષામાં ફરીથી લખે છે. વર્ઝન 2.0 માં [વર્ડપ્રેસ પ્લેગ્રાઉન્ડના અનુભવ પરથી બનેલું નવું ટ્રાન્સલેશન લેયર](https://github.com/WordPress/sqlite-database-integration/pull/9) સામેલ છે, જેની મદદથી SQLite પર ચાલતું વર્ડપ્રેસ તેના યુનિટ ટેસ્ટ સ્યુટના 99% ટેસ્ટ પાસ કરે છે.

<!-- ## WordPress in the browser -->

## બ્રાઉઝરમાં વર્ડપ્રેસ {#wordpress-in-the-browser}

<!-- You can use any WordPress build in the browser. For convenience and to reduce the data transfer size, WordPress Playground ships a few [minified WordPress releases](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) that you can use in the browser. -->

તમે બ્રાઉઝરમાં કોઈપણ વર્ડપ્રેસ બિલ્ડનો ઉપયોગ કરી શકો છો. સુવિધા માટે અને ડેટા ટ્રાન્સફરનું કદ ઘટાડવા માટે, વર્ડપ્રેસ પ્લેગ્રાઉન્ડ કેટલીક [મિનિફાઇડ વર્ડપ્રેસ રિલીઝ](https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/wordpress-builds) સાથે આવે છે, જેનો તમે બ્રાઉઝરમાં ઉપયોગ કરી શકો છો.

<!-- ## WordPress in Node.js -->

## Node.js માં વર્ડપ્રેસ {#wordpress-in-nodejs}

<!-- In Node.js, you'll typically want to [mount WordPress](/developers/architecture/wasm-php-filesystem) from a disk directory. -->

Node.js માં, સામાન્ય રીતે તમે ડિસ્ક પરની ડિરેક્ટરીમાંથી [વર્ડપ્રેસ માઉન્ટ](/developers/architecture/wasm-php-filesystem) કરશો.

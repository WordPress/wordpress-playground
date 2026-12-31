---
title: PHP ની વર્ચ્યુઅલ ફાઇલસિસ્ટમ
description: JavaScript વડે PHP ની વર્ચ્યુઅલ ફાઇલસિસ્ટમમાં ફોલ્ડર બનાવો, ફાઇલો વાંચો અને લખો, તથા Node.js દ્વારા લોકલ ફોલ્ડર માઉન્ટ કરો.
slug: /developers/architecture/wasm-php-filesystem
---

<!-- # PHP Filesystem -->

# PHP ફાઇલસિસ્ટમ

<!-- The PHP module has its own filesystem separate from your computer's filesystem. It is provided by [Emscripten's FS library](https://emscripten.org/docs/api_reference/Filesystem-API.html) and the default API is low-level and cumbersome to use. The `PHP` JavaScript class shipped with WordPress Playground wraps it with a more convenient higher-level API. -->

PHP મોડ્યુલની પોતાની ફાઇલસિસ્ટમ હોય છે, જે તમારા કમ્પ્યુટરની ફાઇલસિસ્ટમથી અલગ છે. તે [Emscripten ની FS લાઇબ્રેરી](https://emscripten.org/docs/api_reference/Filesystem-API.html) દ્વારા મળે છે, અને તેનું મૂળભૂત API લો-લેવલ અને વાપરવામાં મુશ્કેલ છે. વર્ડપ્રેસ પ્લેગ્રાઉન્ડ સાથે આવતો `PHP` JavaScript ક્લાસ તેને વધુ સરળ, હાઇ-લેવલ API માં આવરી લે છે.

<!-- In general, WordPress Playground uses an in-memory virtual filesystem. -->

સામાન્ય રીતે, વર્ડપ્રેસ પ્લેગ્રાઉન્ડ ઇન-મેમરી વર્ચ્યુઅલ ફાઇલસિસ્ટમનો ઉપયોગ કરે છે.

<!-- However, in Node.js, you can also mount a real directory from the host filesystem into the PHP filesystem. -->

જોકે, Node.js માં તમે હોસ્ટ ફાઇલસિસ્ટમની વાસ્તવિક ડિરેક્ટરીને પણ PHP ફાઇલસિસ્ટમમાં માઉન્ટ કરી શકો છો.

<!-- Here's how to interact with the filesystem in WordPress Playground: -->

વર્ડપ્રેસ પ્લેગ્રાઉન્ડમાં ફાઇલસિસ્ટમ સાથે આ રીતે કામ કરી શકાય છે:

```js
// Recursively create a /var/www directory
php.mkdir('/var/www');

console.log(php.fileExists('/var/www/file.txt'));
// false

php.writeFile('/var/www/file.txt', 'Hello from the filesystem!');

console.log(php.fileExists('/var/www/file.txt'));
// true

console.log(php.readFileAsText('/var/www/file.txt'));
// "Hello from the filesystem!"

// Delete the file:
php.unlink('/var/www/file.txt');
```

<!-- For more details, consult the `PHP` class directly. It has some great documentation strings. -->

વધુ વિગતો માટે, સીધો `PHP` ક્લાસ જુઓ. તેમાં ખૂબ સારી ડોક્યુમેન્ટેશન સ્ટ્રિંગ્સ છે.

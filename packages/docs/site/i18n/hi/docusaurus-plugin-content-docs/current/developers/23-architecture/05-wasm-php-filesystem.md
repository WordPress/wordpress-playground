---
title: PHP फ़ाइल सिस्टम
slug: /developers/architecture/wasm-php-filesystem
---

<!-- # PHP Filesystem -->

# PHP फ़ाइल सिस्टम

<!-- The PHP module has its own filesystem separate from your computer's filesystem. It is provided by [Emscripten's FS library](https://emscripten.org/docs/api_reference/Filesystem-API.html) and the default API is low-level and cumbersome to use. The `PHP` JavaScript class shipped with WordPress Playground wraps it with a more convenient higher-level API. -->

PHP मॉड्यूल का अपना फ़ाइल सिस्टम होता है, जो आपके कंप्यूटर के फ़ाइल सिस्टम से अलग है। यह [Emscripten की FS लाइब्रेरी](https://emscripten.org/docs/api_reference/Filesystem-API.html) से आता है, और इसका डिफ़ॉल्ट API लो-लेवल है और इस्तेमाल करने में झंझट भरा है। WordPress Playground के साथ आने वाली `PHP` JavaScript क्लास इसे एक ज़्यादा सुविधाजनक, हाई-लेवल API में रैप करती है।

<!-- In general, WordPress Playground uses an in-memory virtual filesystem. -->

आम तौर पर WordPress Playground मेमोरी में चलने वाला एक वर्चुअल फ़ाइल सिस्टम इस्तेमाल करता है।

<!-- However, in Node.js, you can also mount a real directory from the host filesystem into the PHP filesystem. -->

हालाँकि, Node.js में आप होस्ट फ़ाइल सिस्टम की कोई असली डायरेक्टरी भी PHP फ़ाइल सिस्टम में माउंट कर सकते हैं।

<!-- Here's how to interact with the filesystem in WordPress Playground: -->

WordPress Playground में फ़ाइल सिस्टम के साथ ऐसे काम करें:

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

ज़्यादा जानकारी के लिए सीधे `PHP` क्लास देखें। उसमें काफ़ी अच्छे डॉक्यूमेंटेशन स्ट्रिंग हैं।

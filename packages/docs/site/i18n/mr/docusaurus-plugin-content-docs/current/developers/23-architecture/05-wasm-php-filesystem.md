---
title: PHP व्हर्च्युअल फाईलसिस्टिम
description: JavaScript वापरून PHP च्या व्हर्च्युअल फाईलसिस्टिममध्ये फोल्डर्स तयार करा, फाईल्स वाचा व लिहा, आणि Node.js द्वारे लोकल फोल्डर्स माउंट करा.
slug: /developers/architecture/wasm-php-filesystem
---

# PHP फाईलसिस्टिम

<!--
# PHP Filesystem
-->

PHP मॉड्यूलची स्वतःची फाईलसिस्टिम असते, जी आपल्या कॉम्प्युटरच्या फाईलसिस्टिमपेक्षा वेगळी असते. ती [Emscripten च्या FS लायब्ररी](https://emscripten.org/docs/api_reference/Filesystem-API.html) द्वारे पुरवली जाते आणि तिचा डीफॉल्ट API खालच्या स्तरावरील व वापरण्यास किचकट आहे. वर्डप्रेस प्लेग्राउंडसोबत येणारा `PHP` JavaScript क्लास त्याला अधिक सोयीस्कर, उच्च-स्तरीय API ने गुंडाळतो.

<!--
The PHP module has its own filesystem separate from your computer's filesystem. It is provided by [Emscripten's FS library](https://emscripten.org/docs/api_reference/Filesystem-API.html) and the default API is low-level and cumbersome to use. The `PHP` JavaScript class shipped with WordPress Playground wraps it with a more convenient higher-level API.
-->

सर्वसाधारणपणे, वर्डप्रेस प्लेग्राउंड इन-मेमरी व्हर्च्युअल फाईलसिस्टिम वापरते.

<!--
In general, WordPress Playground uses an in-memory virtual filesystem.
-->

मात्र, Node.js मध्ये आपण होस्ट फाईलसिस्टिममधील खरी डिरेक्टरीही PHP फाईलसिस्टिममध्ये माउंट करू शकता.

<!--
However, in Node.js, you can also mount a real directory from the host filesystem into the PHP filesystem.
-->

वर्डप्रेस प्लेग्राउंडमध्ये फाईलसिस्टिमसोबत असे काम करता येते:

<!--
Here's how to interact with the filesystem in WordPress Playground:
-->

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

अधिक तपशीलांसाठी थेट `PHP` क्लास पाहा. त्यात उत्तम डॉक्युमेन्टेशन स्ट्रिंग्ज आहेत.

<!--
For more details, consult the `PHP` class directly. It has some great documentation strings.
-->

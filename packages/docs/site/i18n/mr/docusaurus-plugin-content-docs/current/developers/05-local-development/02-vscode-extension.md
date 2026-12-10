---
title: VS Code एक्स्टेंशन
slug: /developers/local-development/vscode-extension
---

# VS Code एक्स्टेंशन {#vs-code-extension}

<!--
# VS Code extension
-->

[VS Code एक्स्टेंशन](https://marketplace.visualstudio.com/items?itemName=WordPressPlayground.wordpress-playground) वापरून कोणत्याही सेटअपशिवाय डेव्हलपमेंट एन्व्हायर्नमेंट सुरू करा, आणि Apache किंवा MySQL इन्स्टॉल न करता आपला प्लगईन किंवा थिम लोकल पद्धतीने डेव्हलप करा.

<!--
Start a zero-setup development environment using the [VS Code extension](https://marketplace.visualstudio.com/items?itemName=WordPressPlayground.wordpress-playground), and develop your plugin or theme locally without installing Apache or MySQL.
-->

मुख्य वैशिष्ट्ये:

- **एकात्मिक डेव्हलपमेंट**: वर्डप्रेस साईट्स थेट VS Code मध्येच डेव्हलप करा.
- **वापरण्यास सोपे**: एकात्मिक साधनांसह डेव्हलपमेंट वर्कफ्लो सोपा करते.

<!--
Key Features:

- **Integrated Development**: Develop WordPress sites directly within VS Code.
- **Ease of Use**: Simplifies the development workflow with integrated tools.
-->

<div class="callout callout-info">

**डॉक्युमेन्टेशन**

VS Code एक्स्टेंशनची देखभाल [प्लेग्राउंड टूल्स](https://github.com/WordPress/playground-tools/) ह्या वेगळ्या GitHub रिपॉझिटरीमध्ये केली जाते. नवीनतम डॉक्युमेन्टेशन आपल्याला [स्वतंत्र README फाईलमध्ये](https://github.com/WordPress/playground-tools/blob/trunk/packages/vscode-extension/README.md) मिळेल.

</div>

<!--
<div class="callout callout-info">

**Documentation**

The VS Code extension is maintained in a different GitHub repository, [Playground Tools](https://github.com/WordPress/playground-tools/). You can find the latest documentation in the [dedicated README file](https://github.com/WordPress/playground-tools/blob/trunk/packages/vscode-extension/README.md).

</div>
-->

## इन्स्टॉलेशन आणि वापर {#installation-and-usage}

<!--
## Installation and Usage
-->

1.  **एक्स्टेंशन इन्स्टॉल करा**: VS Code एक्स्टेंशन्स मार्केटप्लेसमध्ये “WordPress Playground” शोधा आणि ते इन्स्टॉल करा.
2.  **सेटअप**: आपले डेव्हलपमेंट एन्व्हायर्नमेंट कॉनफिगर करण्यासाठी एक्स्टेंशनमध्ये दिलेल्या सेटअप सूचनांचे पालन करा.
3.  **डेव्हलप आणि डीबग करा**: आपली वर्डप्रेस साईट डेव्हलप आणि डीबग करण्यासाठी एकात्मिक साधने वापरा.

<!--
1.  **Install the Extension**: Search for “WordPress Playground” in the VS Code extensions marketplace and install it.
2.  **Setup**: Follow the setup instructions provided in the extension to configure your development environment.
3.  **Develop and Debug**: Use the integrated tools to develop and debug your WordPress site.
-->

ह्या एक्स्टेंशनसोबत PHP ची पोर्टेबल WebAssembly आवृत्ती येते आणि ते वर्डप्रेस SQLite वापरण्यासाठी सेट करते. इन्स्टॉल झाल्यावर, VS Code च्या Activity Bar मधील वर्डप्रेस आयकॉनवर क्लिक करा, आणि नंतर **Start WordPress Server** बटणावर क्लिक करा:

<!--
The extension ships with a portable WebAssembly version of PHP and sets up WordPress to use SQLite. Once installed, click the WordPress icon in the VS Code Activity Bar, then click the **Start WordPress Server** button:
-->

![VS Code एक्स्टेंशनमधील Start WordPress Server बटण](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/start-wordpress-server.webp)

<!--
![Start WordPress Server button in the VS Code extension](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/start-wordpress-server.webp)
-->

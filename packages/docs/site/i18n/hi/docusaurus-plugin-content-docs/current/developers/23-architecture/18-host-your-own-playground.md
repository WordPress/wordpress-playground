---
title: अपना Playground होस्ट करें
slug: /developers/architecture/host-your-own-playground
---

<!-- # Host your own Playground -->

# अपना Playground होस्ट करें

<!-- You can host the Playground on your own domain instead of `playground.wordpress.net`. -->

आप Playground को `playground.wordpress.net` की जगह अपने डोमेन पर होस्ट कर सकते हैं।

<!-- This is useful for having full control over its content and behavior, as well as removing dependency on a third-party server. It can provide a more customized user experience, for example: a playground with preinstalled plugins and themes, default site settings, or demo content. -->

इससे आपको इसके कंटेंट और व्यवहार पर पूरा कंट्रोल मिलता है, और किसी थर्ड-पार्टी सर्वर पर निर्भरता खत्म होती है। इससे आप यूज़र को अपने हिसाब से बना अनुभव भी दे सकते हैं, जैसे पहले से इंस्टॉल किए गए प्लगइन और थीम, डिफ़ॉल्ट साइट सेटिंग्स या डेमो कंटेंट वाला Playground।

<!-- ## Before you start -->

## शुरू करने से पहले {#before-you-start}

<!-- Self-hosting Playground gives you full control, but requires understanding a few key concepts: -->

Playground को खुद होस्ट करने से आपको पूरा कंट्रोल मिलता है, लेकिन इसके लिए कुछ मुख्य बातें समझनी होंगी:

<!-- ### What to expect -->

### क्या उम्मीद करें {#what-to-expect}

<!--
- **Initial setup complexity**: Building and deploying Playground involves multiple steps. Allow time for troubleshooting during your first deployment.
- **Static file hosting**: Playground is primarily static files (HTML, JS, WASM) with minimal server-side requirements.
- **Browser-based execution**: All WordPress processing happens in the user's browser via WebAssembly. Your server only delivers files.
-->

- **शुरुआती सेटअप थोड़ा पेचीदा है**: Playground को बिल्ड और डिप्लॉय करने में कई कदम होते हैं। पहली बार डिप्लॉय करते समय समस्याएँ सुलझाने के लिए समय रखें।
- **स्टैटिक फ़ाइल होस्टिंग**: Playground मुख्य रूप से स्टैटिक फ़ाइलें (HTML, JS, WASM) है, और सर्वर की तरफ़ बहुत कम चीज़ें चाहिए।
- **ब्राउज़र में एक्ज़िक्यूशन**: WordPress का सारा काम यूज़र के ब्राउज़र में WebAssembly के ज़रिए होता है। आपका सर्वर सिर्फ़ फ़ाइलें भेजता है।

<!-- ### Performance considerations -->

### परफ़ॉर्मेंस से जुड़ी बातें {#performance-considerations}

<!-- Loading times depend on several factors: -->

लोड होने का समय कई बातों पर निर्भर करता है:

<!--
| Factor            | Impact                                                              | Optimization                                |
| ----------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| **Plugin size**   | Large plugins (e.g., WooCommerce) can take 30-60 seconds to install | Pre-install plugins in your WordPress build |
| **Network speed** | WASM files are ~15-30MB                                             | Use CDN with proper caching headers         |
| **Browser**       | Chrome/Edge perform best; Safari uses fallback mechanisms           | Test across browsers                        |
| **Device**        | Mobile devices load slower than desktop                             | Warn mobile users about longer load times   |
-->

| बात                 | असर                                                                     | ऑप्टिमाइज़ेशन                                           |
| ------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------- |
| **प्लगइन का साइज़** | बड़े प्लगइन (जैसे WooCommerce) इंस्टॉल होने में 30-60 सेकंड ले सकते हैं | प्लगइन को अपने WordPress बिल्ड में पहले से इंस्टॉल करें |
| **नेटवर्क स्पीड**   | WASM फ़ाइलें लगभग 15-30MB की होती हैं                                   | सही कैशिंग हेडर के साथ CDN इस्तेमाल करें                |
| **ब्राउज़र**        | Chrome/Edge सबसे अच्छा चलते हैं; Safari फ़ॉलबैक तरीके इस्तेमाल करता है  | अलग-अलग ब्राउज़र में टेस्ट करें                         |
| **डिवाइस**          | मोबाइल डिवाइस डेस्कटॉप से धीरे लोड होते हैं                             | मोबाइल यूज़र को ज़्यादा लोडिंग समय के बारे में बताएँ    |

<!-- ### Browser compatibility -->

### ब्राउज़र कम्पैटिबिलिटी {#browser-compatibility}

<!-- Playground works across modern browsers, but with some differences: -->

Playground आधुनिक ब्राउज़र में चलता है, लेकिन कुछ अंतरों के साथ:

<!--
| Browser         | Status              | Notes                                                                              |
| --------------- | ------------------- | ---------------------------------------------------------------------------------- |
| Chrome/Edge     | ✅ Best performance | Full support for all features                                                      |
| Firefox         | ✅ Good             | Reliable performance                                                               |
| Safari          | ✅ Good             | Recent improvements significantly enhanced reliability                             |
| Mobile browsers | ⚠️ Limited          | Works, but with higher memory usage, and a 4G connection can impact the experience |
-->

| ब्राउज़र        | स्थिति                    | नोट्स                                                                            |
| --------------- | ------------------------- | -------------------------------------------------------------------------------- |
| Chrome/Edge     | ✅ सबसे अच्छी परफ़ॉर्मेंस | सभी फ़ीचर पूरी तरह सपोर्ट होते हैं                                               |
| Firefox         | ✅ अच्छा                  | भरोसेमंद परफ़ॉर्मेंस                                                             |
| Safari          | ✅ अच्छा                  | हाल के सुधारों से भरोसेमंदी काफ़ी बढ़ी है                                        |
| मोबाइल ब्राउज़र | ⚠️ सीमित                  | चलता है, लेकिन मेमोरी ज़्यादा लगती है, और 4G कनेक्शन पर अनुभव पर असर पड़ सकता है |

<!-- **Technical note**: Safari uses MessagePorts instead of SharedArrayBuffer for streaming responses. This fallback works reliably but adds slight overhead compared to Chrome/Edge. -->

**तकनीकी नोट**: स्ट्रीमिंग रिस्पॉन्स के लिए Safari, SharedArrayBuffer की जगह MessagePorts इस्तेमाल करता है। यह फ़ॉलबैक भरोसे से काम करता है, लेकिन Chrome/Edge के मुकाबले थोड़ा अतिरिक्त भार जोड़ता है।

<!-- ## Usage -->

## इस्तेमाल {#usage}

<!-- A self-hosted Playground can be embedded as an iframe. -->

खुद होस्ट किए गए Playground को iframe के रूप में एम्बेड किया जा सकता है।

```html
<iframe src="https://my-playground.com"></iframe>
```

<!-- Or dynamically loaded by passing the remote URL to the [Playground Client](/developers/apis/javascript-api/playground-api-client). -->

या [Playground Client](/developers/apis/javascript-api/playground-api-client) को रिमोट URL देकर इसे डायनैमिक रूप से लोड किया जा सकता है।

```ts
import { startPlaygroundWeb } from '@wp-playground/client';

const iframe = document.createElement('iframe');
document.body.append(iframe);

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://my-playground.com/remote.html`,
});
```

<!-- ## Static assets -->

## स्टैटिक एसेट {#static-assets}

<!--
Build the browser website from source to host it on your own domain. This does
not require a GitHub Actions artifact. The `@wp-playground/client` npm package
connects your app to an already hosted browser runtime. The
`@wp-playground/cli` npm package runs WordPress locally with Node.js. Neither
installs the browser website and its Dock.
-->

इसे अपने डोमेन पर होस्ट करने के लिए ब्राउज़र वेबसाइट को सोर्स से बिल्ड करें। इसके लिए GitHub Actions आर्टिफ़ैक्ट की ज़रूरत नहीं है। `@wp-playground/client` npm पैकेज आपके ऐप को पहले से होस्ट किए गए ब्राउज़र रनटाइम से जोड़ता है। `@wp-playground/cli` npm पैकेज Node.js के साथ WordPress को लोकल चलाता है। इनमें से कोई भी ब्राउज़र वेबसाइट और उसका Dock इंस्टॉल नहीं करता।

<!-- ### Download the standalone build -->

### स्टैंडअलोन बिल्ड डाउनलोड करें {#download-the-standalone-build}

<!--
Sign in to GitHub and open a recent successful run of the
[Deploy Playground website workflow](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml).
Download `playground-website` from **Artifacts**. Unzip the download, then extract
`wasm-wordpress-net.tar.gz`. Serve the contents of
`dist/packages/playground/wasm-wordpress-net` as your site root.
-->

GitHub में साइन इन करें और [Deploy Playground website वर्कफ़्लो](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml) का हाल का कोई सफल रन खोलें। **Artifacts** से `playground-website` डाउनलोड करें। डाउनलोड को अनज़िप करें, फिर `wasm-wordpress-net.tar.gz` को एक्सट्रैक्ट करें। `dist/packages/playground/wasm-wordpress-net` के कंटेंट को अपनी साइट के रूट के रूप में सर्व करें।

<!--
The standalone build uses root-relative asset paths and serves the Playground app
and WordPress from the same origin (except when served from
`playground.localhost`, where WordPress is served from `wp.playground.localhost`,
so your server must serve that hostname too). For a public instance that runs
untrusted plugins or Blueprints, WordPress scripts can read saved files on the app
origin. Use a separate WordPress origin to reduce exposure, as described in the
[split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).
If the artifact has expired or you need custom build settings,
[build locally](#build-locally).
-->

स्टैंडअलोन बिल्ड रूट से शुरू होने वाले (root-relative) एसेट पाथ इस्तेमाल करता है और Playground ऐप और WordPress को एक ही ओरिजिन से सर्व करता है (सिवाय तब, जब इसे `playground.localhost` से सर्व किया जाए: तब WordPress `wp.playground.localhost` से सर्व होता है, इसलिए आपके सर्वर को वह होस्टनेम भी सर्व करना होगा)। जिस पब्लिक इंस्टेंस में भरोसे से बाहर के (untrusted) प्लगइन या Blueprints चलते हैं, उसमें WordPress की स्क्रिप्ट ऐप ओरिजिन पर सेव की गई फ़ाइलें पढ़ सकती हैं। जोखिम कम करने के लिए WordPress के लिए अलग ओरिजिन इस्तेमाल करें, जैसा [स्प्लिट-ओरिजिन डिप्लॉयमेंट गाइड](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md) में बताया गया है। अगर आर्टिफ़ैक्ट की समय-सीमा खत्म हो गई है या आपको अपनी बिल्ड सेटिंग्स चाहिए, तो [लोकल बिल्ड करें](#build-locally)।

<!--
The workflow builds the artifact only on `trunk` and requires the deployment
secrets. Manual runs require an authorized maintainer or the GitHub Actions bot.
-->

वर्कफ़्लो यह आर्टिफ़ैक्ट सिर्फ़ `trunk` पर बनाता है और इसके लिए डिप्लॉयमेंट सीक्रेट्स चाहिए। मैन्युअल रन सिर्फ़ अधिकृत मेंटेनर या GitHub Actions बॉट कर सकते हैं।

<!-- ### Build locally -->

### लोकल बिल्ड करें {#build-locally}

<!--
Create a shallow clone of the Playground repository or your own fork. The
command below uses the latest development source on `trunk`. To pin the
Playground source to a specific version, replace `trunk` with a tag from the
[releases page](https://github.com/WordPress/wordpress-playground/releases).
The tag does not make the build reproducible: the build downloads
`wp-cli.phar` from the `wp-cli/builds` repository's `gh-pages` branch, which
can change between builds.
-->

Playground रिपॉज़िटरी या अपने फ़ोर्क का शैलो क्लोन बनाएँ। नीचे दी गई कमांड `trunk` पर मौजूद नया डेवलपमेंट सोर्स इस्तेमाल करती है। Playground सोर्स को किसी खास वर्ज़न पर रखने के लिए, `trunk` की जगह [रिलीज़ पेज](https://github.com/WordPress/wordpress-playground/releases) से कोई टैग लिखें। टैग से बिल्ड हर बार एक जैसा (reproducible) नहीं हो जाता: बिल्ड `wp-cli/builds` रिपॉज़िटरी की `gh-pages` ब्रांच से `wp-cli.phar` डाउनलोड करता है, जो दो बिल्ड के बीच बदल सकती है।

```sh
git clone -b trunk --single-branch --depth 1 --recurse-submodules https://github.com/WordPress/wordpress-playground.git
```

<!-- Enter the `wordpress-playground` directory. -->

`wordpress-playground` डायरेक्टरी में जाएँ।

```sh
cd wordpress-playground
```

<!--
Use the Node.js version in `.nvmrc`. The commands below require
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to be installed.
`nvm install` installs and activates the required Node.js version. If you use
another version manager, install and activate the version in `.nvmrc` with it
instead. Then install the locked dependencies:
-->

`.nvmrc` में दिया गया Node.js वर्ज़न इस्तेमाल करें। नीचे की कमांड के लिए [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) इंस्टॉल होना चाहिए। `nvm install` ज़रूरी Node.js वर्ज़न इंस्टॉल और चालू करता है। अगर आप कोई दूसरा वर्ज़न मैनेजर इस्तेमाल करते हैं, तो उसी से `.nvmrc` वाला वर्ज़न इंस्टॉल और चालू करें। फिर लॉक की गई डिपेंडेंसी इंस्टॉल करें:

```sh
nvm install
npm ci
```

<!--
Before building, leave `PLAYGROUND_APP_ORIGIN` and `VITE_WORDPRESS_SITE_URL` unset to serve
the Playground app and its WordPress pages from the same origin. For a public
instance that runs untrusted plugins or Blueprints, use a separate WordPress
origin to reduce exposure. This does not fully protect saved files or native
directory handles. See the [split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).
-->

बिल्ड करने से पहले, `PLAYGROUND_APP_ORIGIN` और `VITE_WORDPRESS_SITE_URL` को सेट न करें, ताकि Playground ऐप और उसके WordPress पेज एक ही ओरिजिन से सर्व हों। जिस पब्लिक इंस्टेंस में भरोसे से बाहर के प्लगइन या Blueprints चलते हैं, उसमें जोखिम कम करने के लिए WordPress के लिए अलग ओरिजिन इस्तेमाल करें। इससे सेव की गई फ़ाइलें या नेटिव डायरेक्टरी हैंडल पूरी तरह सुरक्षित नहीं होते। [स्प्लिट-ओरिजिन डिप्लॉयमेंट गाइड](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md) देखें।

<!--
For a same-origin build, run the following in a POSIX-compatible shell, such
as Bash or Zsh:
-->

एक ही ओरिजिन वाले बिल्ड के लिए, नीचे दी गई कमांड किसी POSIX-कम्पैटिबल शेल में चलाएँ, जैसे Bash या Zsh:

```sh
unset PLAYGROUND_APP_ORIGIN VITE_WORDPRESS_SITE_URL
npm run build:website
```

<!-- This command internally runs the `nx` task `build:wasm-wordpress-net`. It copies the built assets from packages `remote` and `website` into a new folder at the following path: -->

यह कमांड अंदर ही अंदर `nx` टास्क `build:wasm-wordpress-net` चलाती है। यह `remote` और `website` पैकेज से बने एसेट को इस पाथ पर एक नए फ़ोल्डर में कॉपी करती है:

```
dist/packages/playground/wasm-wordpress-net
```

<!-- Serve the contents of this folder as your site root. -->

इस फ़ोल्डर के कंटेंट को अपनी साइट के रूट के रूप में सर्व करें।

<!--
This builds the files you serve. It does not make every Playground feature
independent of external services. For example, production builds use the
project's CORS proxy for requests that the browser cannot make directly,
unless you set `CORS_PROXY_URL` at build time.
-->

इससे वे फ़ाइलें बनती हैं जिन्हें आप सर्व करते हैं। इससे Playground का हर फ़ीचर बाहरी सेवाओं से आज़ाद नहीं हो जाता। उदाहरण के लिए, प्रोडक्शन बिल्ड उन रिक्वेस्ट के लिए प्रोजेक्ट का CORS प्रॉक्सी इस्तेमाल करते हैं जिन्हें ब्राउज़र सीधे नहीं भेज सकता, जब तक कि आप बिल्ड के समय `CORS_PROXY_URL` सेट न करें।

<!-- ### Verify the local build -->

### लोकल बिल्ड जाँचें {#verify-the-local-build}

<!--
With PHP installed, run this command from the `wordpress-playground`
directory to serve the built files locally:
-->

अगर PHP इंस्टॉल है, तो बनी हुई फ़ाइलों को लोकल सर्व करने के लिए `wordpress-playground` डायरेक्टरी से यह कमांड चलाएँ:

```sh
php -S localhost:9999 -t dist/packages/playground/wasm-wordpress-net
```

<!--
Open [http://localhost:9999/](http://localhost:9999/) in your browser. Confirm that:

1. The WordPress welcome page and Playground Dock appear.
2. Entering `/wp-admin/` in the Dock's address field opens the WordPress Dashboard.
3. The WordPress iframe URL, inspected with your browser's developer tools,
   starts with `http://localhost:9999/scope:`. The app and WordPress should use
   the same scheme, hostname, and port, rather than `wpsandbox.wordpress.net`.
-->

अपने ब्राउज़र में [http://localhost:9999/](http://localhost:9999/) खोलें। जाँचें कि:

1. WordPress का वेलकम पेज और Playground Dock दिखते हैं।
2. Dock के एड्रेस फ़ील्ड में `/wp-admin/` लिखने पर WordPress Dashboard खुलता है।
3. ब्राउज़र के डेवलपर टूल से देखा गया WordPress iframe का URL `http://localhost:9999/scope:` से शुरू होता है। ऐप और WordPress को एक ही स्कीम, होस्टनेम और पोर्ट इस्तेमाल करने चाहिए, न कि `wpsandbox.wordpress.net`।

<!--
Stop the server with `Ctrl+C`. This server is for local verification only.
Use HTTPS when deploying to a public domain; service workers can run over
HTTP on loopback addresses such as `127.0.0.1`.
-->

`Ctrl+C` से सर्वर बंद करें। यह सर्वर सिर्फ़ लोकल जाँच के लिए है। पब्लिक डोमेन पर डिप्लॉय करते समय HTTPS इस्तेमाल करें; service worker लूपबैक एड्रेस, जैसे `127.0.0.1`, पर HTTP के साथ चल सकते हैं।

<!--
When reporting a test result, include the output of `git rev-parse HEAD`,
`node --version`, and `npm --version`, along with the browser version and
the command used to serve the files.
-->

टेस्ट का नतीजा बताते समय `git rev-parse HEAD`, `node --version` और `npm --version` का आउटपुट, ब्राउज़र का वर्ज़न और फ़ाइलें सर्व करने के लिए इस्तेमाल की गई कमांड भी शामिल करें।

<!-- ## Summary of included files -->

## शामिल फ़ाइलों का सारांश {#summary-of-included-files}

<!--
The static assets include:

- Data and WASM files for all available PHP and WordPress versions
- `remote.html` - the core of Playground
- `index.html` - the shell, or browser chrome
- Web Worker script
-->

स्टैटिक एसेट में ये शामिल हैं:

- सभी उपलब्ध PHP और WordPress वर्ज़न की डेटा और WASM फ़ाइलें
- `remote.html` - Playground का मुख्य हिस्सा
- `index.html` - शेल, यानी ब्राउज़र का बाहरी ढाँचा (chrome)
- Web Worker स्क्रिप्ट

<!-- You can deploy the content of the folder to your server using SSH, such as `scp` or `rsync`. -->

आप फ़ोल्डर का कंटेंट SSH के ज़रिए, जैसे `scp` या `rsync` से, अपने सर्वर पर डिप्लॉय कर सकते हैं।

<!--
It is a static site, except for these dynamic aspects.

- Apache server directive `.htaccess` file from the package `remote`
-->

यह एक स्टैटिक साइट है, सिवाय इन डायनैमिक हिस्सों के।

- पैकेज `remote` की Apache सर्वर डायरेक्टिव वाली `.htaccess` फ़ाइल

<!-- For these to work, you need a server environment with Apache and PHP installed. -->

इनके काम करने के लिए, आपको Apache और PHP इंस्टॉल किया हुआ सर्वर एनवायरनमेंट चाहिए।

<!-- ## NGINX configuration -->

## NGINX कॉन्फ़िगरेशन {#nginx-configuration}

<!-- As an alternative to Apache, here is an example of using NGINX to serve the Playground. -->

Apache के विकल्प के रूप में, यहाँ Playground को सर्व करने के लिए NGINX इस्तेमाल करने का एक उदाहरण है।

<div class="callout callout-info">

<!-- **Refer to the source file** -->

**सोर्स फ़ाइल देखें**

<!-- The example may be outdated. Please check [the source file](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) for the latest version. -->

यह उदाहरण पुराना हो सकता है। सबसे नए वर्ज़न के लिए कृपया [सोर्स फ़ाइल](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) देखें।

</div>

<!-- The combined Apache `.htaccess` file looks like this. -->

मिली-जुली Apache `.htaccess` फ़ाइल ऐसी दिखती है।

```htaccess
AddType application/wasm .wasm
```

<!-- An equivalent in NGINX. -->

NGINX में इसका बराबर रूप।

```nginx
location ~* .wasm$ {
  types {
    application/wasm wasm;
  }
}
```

<!-- You may need to adjust the above according to server specifics, particularly how to invoke PHP for the path `/plugin-proxy`. -->

आपको अपने सर्वर के हिसाब से ऊपर दिए गए कॉन्फ़िगरेशन में बदलाव करने पड़ सकते हैं, खास तौर पर `/plugin-proxy` पाथ के लिए PHP कैसे चलाया जाए।

<!-- [Caddy web server](https://caddyserver.com) doesn't require any special config to work. -->

[Caddy वेब सर्वर](https://caddyserver.com) को काम करने के लिए किसी खास कॉन्फ़िगरेशन की ज़रूरत नहीं होती।

<!-- ## Customize bundled data -->

## बंडल किए गए डेटा को कस्टमाइज़ करें {#customize-bundled-data}

<!-- The file `wp.zip` is a bundle of all the files for the virtual file system in Playground. There's a data file for each available WordPress version. -->

`wp.zip` फ़ाइल, Playground के वर्चुअल फ़ाइल सिस्टम की सभी फ़ाइलों का बंडल है। हर उपलब्ध WordPress वर्ज़न के लिए एक डेटा फ़ाइल होती है।

<!-- The package at `packages/playground/wordpress-builds` is responsible for building these data files. -->

`packages/playground/wordpress-builds` पैकेज ये डेटा फ़ाइलें बनाता है।

<!-- Edit the build script in `Dockerfile` to create a custom bundle that includes preinstalled plugins or content. -->

पहले से इंस्टॉल किए गए प्लगइन या कंटेंट वाला कस्टम बंडल बनाने के लिए `Dockerfile` में बिल्ड स्क्रिप्ट बदलें।

<!-- To rebuild the WordPress builds after customizing the `Dockerfile`, run the following command: -->

`Dockerfile` बदलने के बाद WordPress बिल्ड दोबारा बनाने के लिए, यह कमांड चलाएँ:

```
npm run rebuild:wordpress-builds
```

<!-- This builds the WordPress releases bundled with Playground. `trunk` (also called `nightly`) is not built here: Playground downloads it from GitHub as it is, so it doesn't get your `Dockerfile` changes. -->

यह Playground के साथ आने वाली WordPress रिलीज़ बिल्ड करता है। `trunk` (जिसे `nightly` भी कहते हैं) यहाँ बिल्ड नहीं होता: Playground उसे GitHub से जैसा है वैसा ही डाउनलोड करता है, इसलिए उसमें आपके `Dockerfile` बदलाव नहीं आते।

<!-- To rebuild the website to include the custom WordPress builds, follow the instructions [here](#build-locally). -->

कस्टम WordPress बिल्ड को वेबसाइट में शामिल करने के लिए वेबसाइट दोबारा बिल्ड करें, इसके लिए [यहाँ](#build-locally) दिए गए निर्देश देखें।

<!-- ### Install plugins -->

### प्लगइन इंस्टॉल करें {#install-plugins}

<!-- Here's an example of installing plugins for the data bundle. -->

डेटा बंडल के लिए प्लगइन इंस्टॉल करने का एक उदाहरण यह है।

<!-- Add it to the `php` stage (`FROM php:8.0-cli AS php`), after the `COPY --from=emscripten` line and before the section titled `Strip whitespaces from PHP files`. That image includes `curl` but not `unzip`, so the example installs `unzip` first. `set -eu` stops the build if a download or an extraction fails. -->

इसे `php` स्टेज (`FROM php:8.0-cli AS php`) में, `COPY --from=emscripten` लाइन के बाद और `Strip whitespaces from PHP files` नाम वाले सेक्शन से पहले रखें। इस इमेज में `curl` है, पर `unzip` नहीं, इसलिए उदाहरण पहले `unzip` इंस्टॉल करता है। अगर कोई डाउनलोड या एक्सट्रैक्शन फ़ेल हो, तो `set -eu` बिल्ड को रोक देता है।

```docker
# === Preinstall plugins ===

# The php:8.0-cli image includes curl but not unzip.
RUN apt-get update && \
    apt-get install -y --no-install-recommends unzip && \
    rm -rf /var/lib/apt/lists/*

# Download each plugin, extract it, and create its entry file in the mu-plugins root.
RUN set -eu; \
    mkdir -p wordpress/wp-content/mu-plugins; \
    cd wordpress/wp-content/mu-plugins; \
    for plugin_name in example-plugin-1 example-plugin-2; do \
      curl -fL "https://downloads.wordpress.org/plugin/$plugin_name.latest-stable.zip" -o "$plugin_name.zip"; \
      unzip -q "$plugin_name.zip"; \
      rm "$plugin_name.zip"; \
      echo "<?php require_once __DIR__.'/$plugin_name/$plugin_name.php';" > "$plugin_name.php"; \
    done
```

<!-- The loader line assumes each plugin's main file has the same name as its folder, such as `example-plugin-1/example-plugin-1.php`. Some plugins use another name: Hello Dolly's main file is `hello-dolly/hello.php`. For those, change the `require_once` path to the plugin's main file. -->

लोडर वाली लाइन मानकर चलती है कि हर प्लगइन की मुख्य फ़ाइल का नाम उसके फ़ोल्डर जैसा ही है, जैसे `example-plugin-1/example-plugin-1.php`। कुछ प्लगइन दूसरा नाम इस्तेमाल करते हैं: Hello Dolly की मुख्य फ़ाइल `hello-dolly/hello.php` है। ऐसे प्लगइन के लिए `require_once` का पाथ उसकी मुख्य फ़ाइल पर बदलें।

<!-- You can download plugins from URLs other than the WordPress plugin directory, or use Git to pull them from elsewhere. -->

आप WordPress प्लगइन डायरेक्टरी के अलावा दूसरे URL से भी प्लगइन डाउनलोड कर सकते हैं, या Git से कहीं और से ला सकते हैं।

<!-- It's also possible to copy from a local folder. For example, before the second `RUN`: -->

किसी लोकल फ़ोल्डर से कॉपी करना भी संभव है। उदाहरण के लिए, दूसरे `RUN` से पहले:

```
COPY ./build-assets/*.zip /root/
```

<!-- Then put the plugin zip files in `build-assets`. In this case, you may want to add their paths to `.gitignore`. -->

फिर प्लगइन की zip फ़ाइलें `build-assets` में रखें। इस स्थिति में, आप उनके पाथ `.gitignore` में जोड़ना चाह सकते हैं।

<!-- `COPY` only puts the ZIP files in `/root`. To install them, extract them in the plugin `RUN` instead of downloading them. Name each ZIP after the plugin's folder (for example, rename `my-private-plugin.1.2.zip` to `my-private-plugin.zip`), because the loop uses that name for the archive, the folder, and the loader. The `test -f` line stops the build if the main file isn't where the loader expects it: -->

`COPY` सिर्फ़ ZIP फ़ाइलों को `/root` में रखता है। उन्हें इंस्टॉल करने के लिए, प्लगइन वाले `RUN` में उन्हें डाउनलोड करने की जगह एक्सट्रैक्ट करें। हर ZIP का नाम प्लगइन के फ़ोल्डर के नाम पर रखें (उदाहरण के लिए, `my-private-plugin.1.2.zip` का नाम बदलकर `my-private-plugin.zip` करें), क्योंकि लूप इसी नाम को आर्काइव, फ़ोल्डर और लोडर तीनों के लिए इस्तेमाल करता है। अगर मुख्य फ़ाइल वहाँ नहीं है जहाँ लोडर उसे ढूँढता है, तो `test -f` वाली लाइन बिल्ड को रोक देती है:

```docker
RUN set -eu; \
    mkdir -p wordpress/wp-content/mu-plugins; \
    cd wordpress/wp-content/mu-plugins; \
    for plugin_name in my-private-plugin; do \
      unzip -q "/root/$plugin_name.zip"; \
      test -f "$plugin_name/$plugin_name.php"; \
      echo "<?php require_once __DIR__.'/$plugin_name/$plugin_name.php';" > "$plugin_name.php"; \
    done
```

<!-- If a plugin's main file has another name, such as Hello Dolly's `hello-dolly/hello.php`, use that path in both the `test -f` line and the `require_once` line. Otherwise `test -f` checks a file that doesn't exist and stops the build. -->

अगर किसी प्लगइन की मुख्य फ़ाइल का नाम अलग है, जैसे Hello Dolly की `hello-dolly/hello.php`, तो वही पाथ `test -f` वाली लाइन और `require_once` वाली लाइन, दोनों में इस्तेमाल करें। वरना `test -f` ऐसी फ़ाइल ढूँढेगा जो मौजूद नहीं है और बिल्ड रुक जाएगा।

<!-- ### Import content -->

### कंटेंट इम्पोर्ट करें {#import-content}

<!-- Here's an example of importing content. -->

कंटेंट इम्पोर्ट करने का एक उदाहरण यह है।

```docker
# === Demo content ===

COPY ./build-assets/content.xml /root/
RUN cd wordpress ; \
     echo "Importing content.."; \
    ../wp-cli.phar --allow-root import /root/content.xml --authors=create
```

<!-- This assumes that you have put a WXR export file named `content.xml` in the folder `build-assets`. You can add its path to `.gitignore`. -->

यह मानकर चलता है कि आपने `content.xml` नाम की एक WXR एक्सपोर्ट फ़ाइल `build-assets` फ़ोल्डर में रखी है। आप इसका पाथ `.gitignore` में जोड़ सकते हैं।

<!-- ## Production deployment checklist -->

## प्रोडक्शन डिप्लॉयमेंट चेकलिस्ट {#production-deployment-checklist}

<!-- Before going live, verify your self-hosted Playground meets these requirements: -->

लाइव जाने से पहले, जाँच लें कि आपका खुद होस्ट किया गया Playground इन ज़रूरतों को पूरा करता है:

<!-- ### Server configuration -->

### सर्वर कॉन्फ़िगरेशन {#server-configuration}

<!--
- [ ] **MIME types**: Ensure `.wasm` files are served with `application/wasm` content type
- [ ] **CORS headers**: If embedding cross-origin, configure appropriate CORS headers
- [ ] **Caching**: Set long cache times for WASM and static assets (they're versioned)
- [ ] **Compression**: Enable gzip/brotli for faster file transfers
- [ ] **HTTPS**: Required for service workers and some browser features
-->

- [ ] **MIME टाइप**: पक्का करें कि `.wasm` फ़ाइलें `application/wasm` कंटेंट टाइप के साथ सर्व हों
- [ ] **CORS हेडर**: अगर दूसरे ओरिजिन पर एम्बेड कर रहे हैं, तो सही CORS हेडर कॉन्फ़िगर करें
- [ ] **कैशिंग**: WASM और स्टैटिक एसेट के लिए लंबा कैश समय सेट करें (वे वर्ज़न वाले होते हैं)
- [ ] **कम्प्रेशन**: फ़ाइलें जल्दी भेजने के लिए gzip/brotli चालू करें
- [ ] **HTTPS**: service worker और ब्राउज़र के कुछ फ़ीचर के लिए ज़रूरी

<!-- ### Performance optimization -->

### परफ़ॉर्मेंस ऑप्टिमाइज़ेशन {#performance-optimization}

<!--
- [ ] **CDN**: Serve static assets from a CDN for faster global delivery
- [ ] **Pre-installed plugins**: Bundle frequently-used plugins in your WordPress build
- [ ] **Limit additional downloads**: Minimize runtime plugin installations (by blueprints, for example)
-->

- [ ] **CDN**: दुनिया भर में तेज़ी से पहुँचाने के लिए स्टैटिक एसेट CDN से सर्व करें
- [ ] **पहले से इंस्टॉल प्लगइन**: अक्सर इस्तेमाल होने वाले प्लगइन अपने WordPress बिल्ड में बंडल करें
- [ ] **अतिरिक्त डाउनलोड सीमित रखें**: रनटाइम पर प्लगइन इंस्टॉल करना कम से कम रखें (उदाहरण के लिए Blueprints से)

<!-- ## Troubleshooting -->

## समस्या का समाधान {#troubleshooting}

<!-- ### Common issues and solutions -->

### आम समस्याएँ और उनके समाधान {#common-issues-and-solutions}

<!-- #### Playground fails to load or shows blank screen -->

#### Playground लोड नहीं होता या खाली स्क्रीन दिखती है {#playground-fails-to-load-or-shows-blank-screen}

<!-- **Possible causes:** -->

**संभावित कारण:**

<!--
- Server doesn't serve WASM files with correct MIME type
- Deployment missing required files
- JavaScript errors in browser console
-->

- सर्वर WASM फ़ाइलों को सही MIME टाइप के साथ सर्व नहीं करता
- डिप्लॉयमेंट में ज़रूरी फ़ाइलें नहीं हैं
- ब्राउज़र कंसोल में JavaScript एरर

<!-- **Solutions:** -->

**समाधान:**

<!--
1. Check browser console for errors (F12 → Console tab)
2. Verify `.wasm` files return `application/wasm` content type
3. Verify you deployed all build files
-->

1. एरर के लिए ब्राउज़र कंसोल देखें (F12 → Console टैब)
2. जाँचें कि `.wasm` फ़ाइलें `application/wasm` कंटेंट टाइप लौटाती हैं
3. जाँचें कि आपने बिल्ड की सभी फ़ाइलें डिप्लॉय की हैं

<!-- #### Slow initial loading (30+ seconds) -->

#### शुरुआती लोडिंग धीमी है (30+ सेकंड) {#slow-initial-loading-30-seconds}

<!-- **Possible causes:** -->

**संभावित कारण:**

<!--
- Installing large plugins at runtime
- Missing CDN or caching configuration
- User on slow network connection
-->

- रनटाइम पर बड़े प्लगइन इंस्टॉल करना
- CDN या कैशिंग कॉन्फ़िगरेशन न होना
- यूज़र का नेटवर्क कनेक्शन धीमा होना

<!-- **Solutions:** -->

**समाधान:**

<!--
1. Pre-install plugins in your WordPress build instead of runtime installation
2. Configure CDN with proper caching headers
3. Show loading indicators to set user expectations
-->

1. रनटाइम पर इंस्टॉल करने के बजाय प्लगइन अपने WordPress बिल्ड में पहले से इंस्टॉल करें
2. सही कैशिंग हेडर के साथ CDN कॉन्फ़िगर करें
3. यूज़र को सही उम्मीद देने के लिए लोडिंग इंडिकेटर दिखाएँ

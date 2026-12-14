---
title: वर्डप्रेस प्लेग्राउंड स्वतः होस्ट करणे
description: वर्डप्रेस प्लेग्राउंड आपल्या डोमेनवर होस्ट करा. स्टँडअलोन बिल्ड डिप्लॉय करा, NGINX कॉनफिगर करा, आणि प्लगईन्स किंवा टेस्ट डेटा बंडल करा.
slug: /developers/architecture/host-your-own-playground
---

# आपले स्वतःचे प्लेग्राउंड होस्ट करा

<!--
# Host your own Playground
-->

आपण `playground.wordpress.net` ऐवजी आपल्या स्वतःच्या डोमेनवर प्लेग्राउंड होस्ट करू शकता.

<!--
You can host the Playground on your own domain instead of `playground.wordpress.net`.
-->

त्यातील मजकूर आणि वर्तन ह्यांवर पूर्ण नियंत्रण मिळवण्यासाठी, तसेच तृतीय-पक्ष सर्व्हरवरील अवलंबित्व दूर करण्यासाठी हे उपयुक्त आहे. ह्यामुळे अधिक कस्टमाइझ केलेला युजर अनुभव देता येतो, उदाहरणार्थ: आधीच इन्स्टॉल केलेले प्लगईन्स आणि थीम्स, डीफॉल्ट साईट सेटिंग्ज, किंवा डेमो मजकूर असलेले प्लेग्राउंड.

<!--
This is useful for having full control over its content and behavior, as well as removing dependency on a third-party server. It can provide a more customized user experience, for example: a playground with preinstalled plugins and themes, default site settings, or demo content.
-->

## सुरू करण्यापूर्वी {#before-you-start}

<!--
## Before you start
-->

प्लेग्राउंड स्वतः होस्ट केल्याने आपल्याला पूर्ण नियंत्रण मिळते, पण त्यासाठी काही मुख्य संकल्पना समजून घेणे आवश्यक आहे:

<!--
Self-hosting Playground gives you full control, but requires understanding a few key concepts:
-->

### काय अपेक्षित आहे {#what-to-expect}

<!--
### What to expect
-->

- **सुरुवातीच्या सेटअपची गुंतागुंत**: प्लेग्राउंड बिल्ड आणि डिप्लॉय करण्यात अनेक पायऱ्या आहेत. पहिल्या डिप्लॉयमेंटदरम्यान समस्यानिवारणासाठी वेळ राखून ठेवा.
- **स्टॅटिक फाईल होस्टिंग**: प्लेग्राउंड मुख्यतः स्टॅटिक फाईल्स (HTML, JS, WASM) आहे, आणि त्याच्या सर्व्हर-साइड गरजा अगदी कमी आहेत.
- **ब्राउझरमध्ये एक्झिक्युशन**: वर्डप्रेसचे सर्व प्रोसेसिंग WebAssembly द्वारे युजरच्या ब्राउझरमध्येच होते. आपला सर्व्हर फक्त फाईल्स पोहोचवतो.

<!--
- **Initial setup complexity**: Building and deploying Playground involves multiple steps. Allow time for troubleshooting during your first deployment.
- **Static file hosting**: Playground is primarily static files (HTML, JS, WASM) with minimal server-side requirements.
- **Browser-based execution**: All WordPress processing happens in the user's browser via WebAssembly. Your server only delivers files.
-->

### कार्यक्षमतेबाबत विचार {#performance-considerations}

<!--
### Performance considerations
-->

लोड होण्याचा वेळ अनेक घटकांवर अवलंबून असतो:

<!--
Loading times depend on several factors:
-->

| घटक               | परिणाम                                                                      | ऑप्टिमायझेशन                                        |
| ----------------- | --------------------------------------------------------------------------- | --------------------------------------------------- |
| **प्लगईनचा आकार** | मोठे प्लगईन्स (उदा. WooCommerce) इन्स्टॉल होण्यास 30-60 सेकंद लागू शकतात      | प्लगईन्स आपल्या वर्डप्रेस बिल्डमध्ये आधीच इन्स्टॉल करा |
| **नेटवर्कचा वेग** | WASM फाईल्स ~15-30MB च्या असतात                                             | योग्य कॅशिंग हेडर्ससह CDN वापरा                     |
| **ब्राउझर**       | Chrome/Edge सर्वोत्तम चालतात; Safari पर्यायी यंत्रणा वापरते                  | वेगवेगळ्या ब्राउझर्सवर टेस्ट करा                    |
| **उपकरण**         | मोबाइल उपकरणांवर डेस्कटॉपपेक्षा हळू लोड होते                                | मोबाइल युजर्सना जास्त लोडिंग वेळेबाबत सूचना द्या     |

<!--
| Factor            | Impact                                                              | Optimization                                |
| ----------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| **Plugin size**   | Large plugins (e.g., WooCommerce) can take 30-60 seconds to install | Pre-install plugins in your WordPress build |
| **Network speed** | WASM files are ~15-30MB                                             | Use CDN with proper caching headers         |
| **Browser**       | Chrome/Edge perform best; Safari uses fallback mechanisms           | Test across browsers                        |
| **Device**        | Mobile devices load slower than desktop                             | Warn mobile users about longer load times   |
-->

### ब्राउझर सुसंगतता {#browser-compatibility}

<!--
### Browser compatibility
-->

प्लेग्राउंड आधुनिक ब्राउझर्सवर चालते, पण त्यात काही फरक आहेत:

<!--
Playground works across modern browsers, but with some differences:
-->

| ब्राउझर             | स्थिती                 | टिप्पणी                                                                            |
| ------------------- | ---------------------- | ---------------------------------------------------------------------------------- |
| Chrome/Edge         | ✅ सर्वोत्तम कार्यक्षमता | सर्व वैशिष्ट्यांना पूर्ण सपोर्ट                                                     |
| Firefox             | ✅ चांगले               | विश्वासार्ह कार्यक्षमता                                                            |
| Safari              | ✅ चांगले               | अलीकडील सुधारणांमुळे विश्वासार्हता लक्षणीयरीत्या वाढली आहे                          |
| मोबाइल ब्राउझर्स    | ⚠️ मर्यादित             | चालते, पण मेमरीचा वापर जास्त असतो, आणि 4G कनेक्शनमुळे अनुभवावर परिणाम होऊ शकतो      |

<!--
| Browser         | Status              | Notes                                                                              |
| --------------- | ------------------- | ---------------------------------------------------------------------------------- |
| Chrome/Edge     | ✅ Best performance | Full support for all features                                                      |
| Firefox         | ✅ Good             | Reliable performance                                                               |
| Safari          | ✅ Good             | Recent improvements significantly enhanced reliability                             |
| Mobile browsers | ⚠️ Limited          | Works, but with higher memory usage, and a 4G connection can impact the experience |
-->

**तांत्रिक टीप**: स्ट्रीमिंग रिस्पॉन्सेससाठी Safari, SharedArrayBuffer ऐवजी MessagePorts वापरते. ही पर्यायी पद्धत विश्वासार्हपणे काम करते, पण Chrome/Edge च्या तुलनेत थोडा अतिरिक्त भार टाकते.

<!--
**Technical note**: Safari uses MessagePorts instead of SharedArrayBuffer for streaming responses. This fallback works reliably but adds slight overhead compared to Chrome/Edge.
-->

## वापर {#usage}

<!--
## Usage
-->

स्वतः होस्ट केलेले प्लेग्राउंड iframe म्हणून एम्बेड करता येते.

<!--
A self-hosted Playground can be embedded as an iframe.
-->

```html
<iframe src="https://my-playground.com"></iframe>
```

किंवा [प्लेग्राउंड क्लायंट](/developers/apis/javascript-api/playground-api-client) ला रिमोट URL देऊन ते डायनॅमिकली लोड करता येते.

<!--
Or dynamically loaded by passing the remote URL to the [Playground Client](/developers/apis/javascript-api/playground-api-client).
-->

```ts
import { startPlaygroundWeb } from '@wp-playground/client';

const iframe = document.createElement('iframe');
document.body.append(iframe);

const client = await startPlaygroundWeb({
	iframe,
	remoteUrl: `https://my-playground.com/remote.html`,
});
```

## स्टॅटिक ॲसेट्स {#static-assets}

<!--
## Static assets
-->

ब्राउझर वेबसाईट आपल्या स्वतःच्या डोमेनवर होस्ट करण्यासाठी ती सोर्समधून बिल्ड करा. ह्यासाठी GitHub Actions आर्टिफॅक्टची गरज नाही. `@wp-playground/client` npm पॅकेज आपले ॲप आधीच होस्ट केलेल्या ब्राउझर रनटाइमशी जोडते. `@wp-playground/cli` npm पॅकेज Node.js वापरून वर्डप्रेस लोकल पातळीवर चालवते. ह्यांपैकी कोणतेही पॅकेज ब्राउझर वेबसाईट आणि तिचा Dock इन्स्टॉल करत नाही.

<!--
Build the browser website from source to host it on your own domain. This does
not require a GitHub Actions artifact. The `@wp-playground/client` npm package
connects your app to an already hosted browser runtime. The
`@wp-playground/cli` npm package runs WordPress locally with Node.js. Neither
installs the browser website and its Dock.
-->

### स्टँडअलोन बिल्ड डाउनलोड करा {#download-the-standalone-build}

<!--
### Download the standalone build
-->

GitHub मध्ये साइन इन करा आणि [Deploy Playground website वर्कफ्लो](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml) चा अलीकडचा यशस्वी रन उघडा. **Artifacts** मधून `playground-website` डाउनलोड करा. डाउनलोड केलेली फाईल अनझिप करा, आणि मग `wasm-wordpress-net.tar.gz` एक्स्ट्रॅक्ट करा. `dist/packages/playground/wasm-wordpress-net` मधील मजकूर आपल्या साईटचा रूट म्हणून सर्व्ह करा.

<!--
Sign in to GitHub and open a recent successful run of the
[Deploy Playground website workflow](https://github.com/WordPress/wordpress-playground/actions/workflows/deploy-website.yml).
Download `playground-website` from **Artifacts**. Unzip the download, then extract
`wasm-wordpress-net.tar.gz`. Serve the contents of
`dist/packages/playground/wasm-wordpress-net` as your site root.
-->

स्टँडअलोन बिल्ड रूट-सापेक्ष ॲसेट पाथ्स वापरतो आणि प्लेग्राउंड ॲप व वर्डप्रेस एकाच ओरिजिनवरून सर्व्ह करतो (`playground.localhost` वरून सर्व्ह केले जात असेल तेव्हा अपवाद: तेव्हा वर्डप्रेस `wp.playground.localhost` वरून सर्व्ह केले जाते, त्यामुळे आपल्या सर्व्हरने तो होस्टनेमही सर्व्ह केला पाहिजे). अविश्वसनीय प्लगईन्स किंवा ब्लूप्रिंट्स चालवणाऱ्या सार्वजनिक इन्स्टन्ससाठी, वर्डप्रेस स्क्रिप्ट्स ॲप ओरिजिनवरील सेव्ह केलेल्या फाईल्स वाचू शकतात. हा धोका कमी करण्यासाठी, [स्प्लिट-ओरिजिन डिप्लॉयमेंट मार्गदर्शकात](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md) सांगितल्याप्रमाणे वर्डप्रेससाठी वेगळा ओरिजिन वापरा. आर्टिफॅक्टची मुदत संपली असल्यास किंवा आपल्याला कस्टम बिल्ड सेटिंग्ज हव्या असल्यास, [लोकल पातळीवर बिल्ड करा](#build-locally).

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

हे वर्कफ्लो आर्टिफॅक्ट फक्त `trunk` वरच बिल्ड करते आणि त्यासाठी डिप्लॉयमेंट सीक्रेट्स आवश्यक असतात. हाताने चालवलेल्या रन्ससाठी अधिकृत मेन्टेनर किंवा GitHub Actions बॉट आवश्यक आहे.

<!--
The workflow builds the artifact only on `trunk` and requires the deployment
secrets. Manual runs require an authorized maintainer or the GitHub Actions bot.
-->

### लोकल पातळीवर बिल्ड करा {#build-locally}

<!--
### Build locally
-->

प्लेग्राउंड रिपॉझिटरीचे किंवा आपल्या स्वतःच्या फोर्कचे shallow clone तयार करा. खालील कमांड `trunk` वरील नवीनतम डेव्हलपमेंट सोर्स वापरते. प्लेग्राउंड सोर्स एखाद्या विशिष्ट आवृत्तीवर निश्चित करण्यासाठी, `trunk` ऐवजी [रिलीझेस पृष्ठावरील](https://github.com/WordPress/wordpress-playground/releases) टॅग वापरा. टॅगमुळे बिल्ड पुन्हा तसाच तयार होईल असे नाही: बिल्ड `wp-cli/builds` रिपॉझिटरीच्या `gh-pages` ब्रँचमधून `wp-cli.phar` डाउनलोड करतो, जे दोन बिल्ड्सदरम्यान बदलू शकते.

<!--
Create a shallow clone of the Playground repository or your own fork. The
command below uses the latest development source on `trunk`. To pin the
Playground source to a specific version, replace `trunk` with a tag from the
[releases page](https://github.com/WordPress/wordpress-playground/releases).
The tag does not make the build reproducible: the build downloads
`wp-cli.phar` from the `wp-cli/builds` repository's `gh-pages` branch, which
can change between builds.
-->

```sh
git clone -b trunk --single-branch --depth 1 --recurse-submodules https://github.com/WordPress/wordpress-playground.git
```

`wordpress-playground` डिरेक्टरीमध्ये जा.

<!--
Enter the `wordpress-playground` directory.
-->

```sh
cd wordpress-playground
```

`.nvmrc` मधील Node.js आवृत्ती वापरा. खालील कमांड्ससाठी [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) इन्स्टॉल केलेले असणे आवश्यक आहे. `nvm install` आवश्यक Node.js आवृत्ती इन्स्टॉल करून ती सक्रिय करते. आपण दुसरा व्हर्जन मॅनेजर वापरत असल्यास, त्याऐवजी त्याच्याद्वारे `.nvmrc` मधील आवृत्ती इन्स्टॉल करून सक्रिय करा. त्यानंतर लॉक केलेल्या डिपेंडन्सीज इन्स्टॉल करा:

<!--
Use the Node.js version in `.nvmrc`. The commands below require
[nvm](https://github.com/nvm-sh/nvm#installing-and-updating) to be installed.
`nvm install` installs and activates the required Node.js version. If you use
another version manager, install and activate the version in `.nvmrc` with it
instead. Then install the locked dependencies:
-->

```sh
nvm install
npm ci
```

बिल्ड करण्यापूर्वी, प्लेग्राउंड ॲप आणि त्याची वर्डप्रेस पृष्ठे एकाच ओरिजिनवरून सर्व्ह करण्यासाठी `PLAYGROUND_APP_ORIGIN` आणि `VITE_WORDPRESS_SITE_URL` सेट न करता तसेच ठेवा. अविश्वसनीय प्लगईन्स किंवा ब्लूप्रिंट्स चालवणाऱ्या सार्वजनिक इन्स्टन्ससाठी, धोका कमी करण्यासाठी वर्डप्रेससाठी वेगळा ओरिजिन वापरा. ह्यामुळे सेव्ह केलेल्या फाईल्स किंवा नेटिव्ह डिरेक्टरी हँडल्स पूर्णपणे सुरक्षित होत नाहीत. [स्प्लिट-ओरिजिन डिप्लॉयमेंट मार्गदर्शक](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md) पाहा.

<!--
Before building, leave `PLAYGROUND_APP_ORIGIN` and `VITE_WORDPRESS_SITE_URL` unset to serve
the Playground app and its WordPress pages from the same origin. For a public
instance that runs untrusted plugins or Blueprints, use a separate WordPress
origin to reduce exposure. This does not fully protect saved files or native
directory handles. See the [split-origin deployment guide](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/website-deployment/wordpress-frame/README.md).
-->

एकाच ओरिजिनच्या बिल्डसाठी, Bash किंवा Zsh सारख्या POSIX-सुसंगत शेलमध्ये पुढील कमांड्स चालवा:

<!--
For a same-origin build, run the following in a POSIX-compatible shell, such
as Bash or Zsh:
-->

```sh
unset PLAYGROUND_APP_ORIGIN VITE_WORDPRESS_SITE_URL
npm run build:website
```

ही कमांड अंतर्गतपणे `build:wasm-wordpress-net` हे `nx` टास्क चालवते. ती `remote` आणि `website` पॅकेजेसमधील बिल्ड झालेले ॲसेट्स पुढील पाथवरील नवीन फोल्डरमध्ये कॉपी करते:

<!--
This command internally runs the `nx` task `build:wasm-wordpress-net`. It copies the built assets from packages `remote` and `website` into a new folder at the following path:
-->

```
dist/packages/playground/wasm-wordpress-net
```

ह्या फोल्डरमधील मजकूर आपल्या साईटचा रूट म्हणून सर्व्ह करा.

<!--
Serve the contents of this folder as your site root.
-->

ह्यामुळे आपण सर्व्ह करणार असलेल्या फाईल्स बिल्ड होतात. ह्यामुळे प्लेग्राउंडचे प्रत्येक वैशिष्ट्य बाह्य सेवांपासून स्वतंत्र होत नाही. उदाहरणार्थ, ब्राउझर थेट करू शकत नसलेल्या रिक्वेस्ट्ससाठी प्रॉडक्शन बिल्ड्स प्रोजेक्टचा CORS प्रॉक्सी वापरतात, जोपर्यंत आपण बिल्डच्या वेळी `CORS_PROXY_URL` सेट करत नाही.

<!--
This builds the files you serve. It does not make every Playground feature
independent of external services. For example, production builds use the
project's CORS proxy for requests that the browser cannot make directly,
unless you set `CORS_PROXY_URL` at build time.
-->

### लोकल बिल्ड तपासा {#verify-the-local-build}

<!--
### Verify the local build
-->

PHP इन्स्टॉल केलेले असल्यास, बिल्ड झालेल्या फाईल्स लोकल पातळीवर सर्व्ह करण्यासाठी `wordpress-playground` डिरेक्टरीमधून ही कमांड चालवा:

<!--
With PHP installed, run this command from the `wordpress-playground`
directory to serve the built files locally:
-->

```sh
php -S localhost:9999 -t dist/packages/playground/wasm-wordpress-net
```

आपल्या ब्राउझरमध्ये [http://localhost:9999/](http://localhost:9999/) उघडा. पुढील गोष्टींची खात्री करा:

1. वर्डप्रेसचे स्वागत पृष्ठ आणि प्लेग्राउंड Dock दिसतात.
2. Dock च्या ॲड्रेस फील्डमध्ये `/wp-admin/` टाकल्यावर वर्डप्रेस डॅशबोर्ड उघडतो.
3. आपल्या ब्राउझरच्या डेव्हलपर टूल्सने तपासलेली वर्डप्रेस iframe ची URL `http://localhost:9999/scope:` ने सुरू होते. ॲप आणि वर्डप्रेस यांनी `wpsandbox.wordpress.net` ऐवजी एकच स्कीम, होस्टनेम आणि पोर्ट वापरले पाहिजे.

<!--
Open [http://localhost:9999/](http://localhost:9999/) in your browser. Confirm that:

1. The WordPress welcome page and Playground Dock appear.
2. Entering `/wp-admin/` in the Dock's address field opens the WordPress Dashboard.
3. The WordPress iframe URL, inspected with your browser's developer tools,
   starts with `http://localhost:9999/scope:`. The app and WordPress should use
   the same scheme, hostname, and port, rather than `wpsandbox.wordpress.net`.
-->

`Ctrl+C` वापरून सर्व्हर थांबवा. हा सर्व्हर फक्त लोकल तपासणीसाठी आहे. सार्वजनिक डोमेनवर डिप्लॉय करताना HTTPS वापरा; `127.0.0.1` सारख्या loopback पत्त्यांवर सर्व्हिस वर्कर्स HTTP वरही चालू शकतात.

<!--
Stop the server with `Ctrl+C`. This server is for local verification only.
Use HTTPS when deploying to a public domain; service workers can run over
HTTP on loopback addresses such as `127.0.0.1`.
-->

टेस्टचा निकाल कळवताना, ब्राउझरची आवृत्ती आणि फाईल्स सर्व्ह करण्यासाठी वापरलेल्या कमांडसोबत `git rev-parse HEAD`, `node --version` आणि `npm --version` यांचे आउटपुटही द्या.

<!--
When reporting a test result, include the output of `git rev-parse HEAD`,
`node --version`, and `npm --version`, along with the browser version and
the command used to serve the files.
-->

## समाविष्ट फाईल्सचा सारांश {#summary-of-included-files}

<!--
## Summary of included files
-->

स्टॅटिक ॲसेट्समध्ये पुढील गोष्टींचा समावेश आहे:

- उपलब्ध सर्व PHP आणि वर्डप्रेस आवृत्त्यांसाठीच्या डेटा आणि WASM फाईल्स
- `remote.html` - प्लेग्राउंडचा गाभा
- `index.html` - शेल, किंवा ब्राउझरचे बाह्य आवरण (chrome)
- Web Worker स्क्रिप्ट

<!--
The static assets include:

- Data and WASM files for all available PHP and WordPress versions
- `remote.html` - the core of Playground
- `index.html` - the shell, or browser chrome
- Web Worker script
-->

`scp` किंवा `rsync` सारख्या SSH साधनांचा वापर करून आपण फोल्डरमधील मजकूर आपल्या सर्व्हरवर डिप्लॉय करू शकता.

<!--
You can deploy the content of the folder to your server using SSH, such as `scp` or `rsync`.
-->

पुढील डायनॅमिक बाबी वगळता ही एक स्टॅटिक साईट आहे.

- `remote` पॅकेजमधील Apache सर्व्हर डायरेक्टिव्ह `.htaccess` फाईल

<!--
It is a static site, except for these dynamic aspects.

- Apache server directive `.htaccess` file from the package `remote`
-->

हे काम करण्यासाठी, आपल्याला Apache आणि PHP इन्स्टॉल केलेले सर्व्हर वातावरण लागेल.

<!--
For these to work, you need a server environment with Apache and PHP installed.
-->

## NGINX कॉनफिगरेशन {#nginx-configuration}

<!--
## NGINX configuration
-->

Apache ला पर्याय म्हणून, प्लेग्राउंड सर्व्ह करण्यासाठी NGINX वापरण्याचे हे एक उदाहरण आहे.

<!--
As an alternative to Apache, here is an example of using NGINX to serve the Playground.
-->

<div class="callout callout-info">

**सोर्स फाईल पाहा**

<!--
**Refer to the source file**
-->

हे उदाहरण जुने झालेले असू शकते. नवीनतम आवृत्तीसाठी कृपया [सोर्स फाईल](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) पाहा.

<!--
The example may be outdated. Please check [the source file](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/playground/remote/.htaccess) for the latest version.
-->

</div>

एकत्रित Apache `.htaccess` फाईल अशी दिसते.

<!--
The combined Apache `.htaccess` file looks like this.
-->

```htaccess
AddType application/wasm .wasm
```

NGINX मधील त्याच्या समतुल्य कॉनफिगरेशन.

<!--
An equivalent in NGINX.
-->

```nginx
location ~* .wasm$ {
  types {
    application/wasm wasm;
  }
}
```

आपल्या सर्व्हरच्या वैशिष्ट्यांनुसार, विशेषतः `/plugin-proxy` पाथसाठी PHP कसे कॉल करायचे ह्यानुसार, आपल्याला वरील कॉनफिगरेशनमध्ये बदल करावे लागू शकतात.

<!--
You may need to adjust the above according to server specifics, particularly how to invoke PHP for the path `/plugin-proxy`.
-->

[Caddy वेब सर्व्हर](https://caddyserver.com) काम करण्यासाठी कोणतेही विशेष कॉनफिगरेशन लागत नाही.

<!--
[Caddy web server](https://caddyserver.com) doesn't require any special config to work.
-->

## बंडल केलेला डेटा कस्टमाइझ करा {#customize-bundled-data}

<!--
## Customize bundled data
-->

`wp.zip` फाईल प्लेग्राउंडमधील व्हर्च्युअल फाईलसिस्टिमसाठीच्या सर्व फाईल्सचे बंडल आहे. उपलब्ध प्रत्येक वर्डप्रेस आवृत्तीसाठी एक डेटा फाईल असते.

<!--
The file `wp.zip` is a bundle of all the files for the virtual file system in Playground. There's a data file for each available WordPress version.
-->

`packages/playground/wordpress-builds` येथील पॅकेज ह्या डेटा फाईल्स बिल्ड करण्यासाठी जबाबदार आहे.

<!--
The package at `packages/playground/wordpress-builds` is responsible for building these data files.
-->

आधीच इन्स्टॉल केलेले प्लगईन्स किंवा मजकूर असलेले कस्टम बंडल तयार करण्यासाठी `Dockerfile` मधील बिल्ड स्क्रिप्ट संपादित करा.

<!--
Edit the build script in `Dockerfile` to create a custom bundle that includes preinstalled plugins or content.
-->

`Dockerfile` कस्टमाइझ केल्यानंतर वर्डप्रेस बिल्ड्स पुन्हा बिल्ड करण्यासाठी, पुढील कमांड चालवा:

<!--
To rebuild the WordPress builds after customizing the `Dockerfile`, run the following command:
-->

```
npm run rebuild:wordpress-builds
```

ह्यामुळे प्लेग्राउंडसोबत बंडल केलेल्या वर्डप्रेस रिलीझेस बिल्ड होतात. `trunk` (ह्याला `nightly` असेही म्हणतात) येथे बिल्ड होत नाही: प्लेग्राउंड ते GitHub वरून जसे आहे तसे डाउनलोड करते, त्यामुळे त्यात आपले `Dockerfile` मधील बदल येत नाहीत.

<!--
This builds the WordPress releases bundled with Playground. `trunk` (also called `nightly`) is not built here: Playground downloads it from GitHub as it is, so it doesn't get your `Dockerfile` changes.
-->

कस्टम वर्डप्रेस बिल्ड्स समाविष्ट करण्यासाठी वेबसाईट पुन्हा बिल्ड करायची असल्यास, [येथील](#build-locally) सूचनांचे पालन करा.

<!--
To rebuild the website to include the custom WordPress builds, follow the instructions [here](#build-locally).
-->

### प्लगईन्स इन्स्टॉल करा {#install-plugins}

<!--
### Install plugins
-->

डेटा बंडलसाठी प्लगईन्स इन्स्टॉल करण्याचे हे एक उदाहरण आहे.

<!--
Here's an example of installing plugins for the data bundle.
-->

हे `php` स्टेजमध्ये (`FROM php:8.0-cli AS php`), `COPY --from=emscripten` ओळीनंतर आणि `Strip whitespaces from PHP files` शीर्षक असलेल्या विभागापूर्वी जोडा. त्या इमेजमध्ये `curl` आहे पण `unzip` नाही, त्यामुळे हे उदाहरण आधी `unzip` इन्स्टॉल करते. डाउनलोड किंवा एक्स्ट्रॅक्शन अयशस्वी झाल्यास `set -eu` बिल्ड थांबवते.

<!--
Add it to the `php` stage (`FROM php:8.0-cli AS php`), after the `COPY --from=emscripten` line and before the section titled `Strip whitespaces from PHP files`. That image includes `curl` but not `unzip`, so the example installs `unzip` first. `set -eu` stops the build if a download or an extraction fails.
-->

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

लोडरची ओळ गृहीत धरते की प्रत्येक प्लगईनच्या मुख्य फाईलचे नाव त्याच्या फोल्डरच्या नावासारखेच आहे, उदाहरणार्थ `example-plugin-1/example-plugin-1.php`. काही प्लगईन्स वेगळे नाव वापरतात: Hello Dolly ची मुख्य फाईल `hello-dolly/hello.php` आहे. अशा प्लगईन्ससाठी, `require_once` पाथ प्लगईनच्या मुख्य फाईलनुसार बदला.

<!--
The loader line assumes each plugin's main file has the same name as its folder, such as `example-plugin-1/example-plugin-1.php`. Some plugins use another name: Hello Dolly's main file is `hello-dolly/hello.php`. For those, change the `require_once` path to the plugin's main file.
-->

आपण वर्डप्रेस प्लगईन डिरेक्टरीव्यतिरिक्त इतर URLs वरूनही प्लगईन्स डाउनलोड करू शकता, किंवा इतर ठिकाणांहून ते आणण्यासाठी Git वापरू शकता.

<!--
You can download plugins from URLs other than the WordPress plugin directory, or use Git to pull them from elsewhere.
-->

लोकल फोल्डरमधून कॉपी करणेही शक्य आहे. उदाहरणार्थ, दुसऱ्या `RUN` पूर्वी:

<!--
It's also possible to copy from a local folder. For example, before the second `RUN`:
-->

```
COPY ./build-assets/*.zip /root/
```

त्यानंतर प्लगईनच्या zip फाईल्स `build-assets` मध्ये ठेवा. अशा वेळी, आपण त्यांचे पाथ्स `.gitignore` मध्ये जोडू शकता.

<!--
Then put the plugin zip files in `build-assets`. In this case, you may want to add their paths to `.gitignore`.
-->

`COPY` फक्त ZIP फाईल्स `/root` मध्ये ठेवते. त्या इन्स्टॉल करण्यासाठी, त्या डाउनलोड करण्याऐवजी प्लगईनच्या `RUN` मध्ये एक्स्ट्रॅक्ट करा. प्रत्येक ZIP ला प्लगईनच्या फोल्डरचे नाव द्या (उदाहरणार्थ, `my-private-plugin.1.2.zip` चे नाव बदलून `my-private-plugin.zip` करा), कारण लूप आर्काइव्ह, फोल्डर आणि लोडरसाठी तेच नाव वापरतो. मुख्य फाईल लोडरला अपेक्षित ठिकाणी नसल्यास `test -f` ओळ बिल्ड थांबवते:

<!--
`COPY` only puts the ZIP files in `/root`. To install them, extract them in the plugin `RUN` instead of downloading them. Name each ZIP after the plugin's folder (for example, rename `my-private-plugin.1.2.zip` to `my-private-plugin.zip`), because the loop uses that name for the archive, the folder, and the loader. The `test -f` line stops the build if the main file isn't where the loader expects it:
-->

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

एखाद्या प्लगईनच्या मुख्य फाईलचे नाव वेगळे असल्यास, जसे Hello Dolly चे `hello-dolly/hello.php`, तर तो पाथ `test -f` ओळ आणि `require_once` ओळ ह्या दोन्हींमध्ये वापरा. नाहीतर `test -f` अस्तित्वात नसलेली फाईल तपासेल आणि बिल्ड थांबवेल.

<!--
If a plugin's main file has another name, such as Hello Dolly's `hello-dolly/hello.php`, use that path in both the `test -f` line and the `require_once` line. Otherwise `test -f` checks a file that doesn't exist and stops the build.
-->

### मजकूर इम्पोर्ट करा {#import-content}

<!--
### Import content
-->

मजकूर इम्पोर्ट करण्याचे हे एक उदाहरण आहे.

<!--
Here's an example of importing content.
-->

```docker
# === Demo content ===

COPY ./build-assets/content.xml /root/
RUN cd wordpress ; \
     echo "Importing content.."; \
    ../wp-cli.phar --allow-root import /root/content.xml --authors=create
```

हे गृहीत धरते की आपण `content.xml` नावाची WXR एक्सपोर्ट फाईल `build-assets` फोल्डरमध्ये ठेवली आहे. आपण तिचा पाथ `.gitignore` मध्ये जोडू शकता.

<!--
This assumes that you have put a WXR export file named `content.xml` in the folder `build-assets`. You can add its path to `.gitignore`.
-->

## प्रॉडक्शन डिप्लॉयमेंट चेकलिस्ट {#production-deployment-checklist}

<!--
## Production deployment checklist
-->

लाइव्ह जाण्यापूर्वी, आपले स्वतः होस्ट केलेले प्लेग्राउंड ह्या आवश्यकता पूर्ण करते आहे ह्याची खात्री करा:

<!--
Before going live, verify your self-hosted Playground meets these requirements:
-->

### सर्व्हर कॉनफिगरेशन {#server-configuration}

<!--
### Server configuration
-->

- [ ] **MIME types**: `.wasm` फाईल्स `application/wasm` कंटेंट टाइपसह सर्व्ह होत आहेत ह्याची खात्री करा
- [ ] **CORS हेडर्स**: क्रॉस-ओरिजिन एम्बेड करत असल्यास, योग्य CORS हेडर्स कॉनफिगर करा
- [ ] **कॅशिंग**: WASM आणि स्टॅटिक ॲसेट्ससाठी दीर्घ कॅश वेळ सेट करा (त्या आवृत्तीनिहाय असतात)
- [ ] **कॉम्प्रेशन**: फाईल्स जलद पोहोचवण्यासाठी gzip/brotli सक्षम करा
- [ ] **HTTPS**: सर्व्हिस वर्कर्स आणि ब्राउझरच्या काही वैशिष्ट्यांसाठी आवश्यक

<!--
- [ ] **MIME types**: Ensure `.wasm` files are served with `application/wasm` content type
- [ ] **CORS headers**: If embedding cross-origin, configure appropriate CORS headers
- [ ] **Caching**: Set long cache times for WASM and static assets (they're versioned)
- [ ] **Compression**: Enable gzip/brotli for faster file transfers
- [ ] **HTTPS**: Required for service workers and some browser features
-->

### कार्यक्षमतेचे ऑप्टिमायझेशन {#performance-optimization}

<!--
### Performance optimization
-->

- [ ] **CDN**: जगभरात जलद पोहोचवण्यासाठी स्टॅटिक ॲसेट्स CDN वरून सर्व्ह करा
- [ ] **आधीच इन्स्टॉल केलेले प्लगईन्स**: वारंवार वापरले जाणारे प्लगईन्स आपल्या वर्डप्रेस बिल्डमध्ये बंडल करा
- [ ] **अतिरिक्त डाउनलोड्स मर्यादित ठेवा**: रनटाइमला होणारी प्लगईन इन्स्टॉलेशन्स (उदाहरणार्थ, ब्लूप्रिंट्सद्वारे) कमीत कमी ठेवा

<!--
- [ ] **CDN**: Serve static assets from a CDN for faster global delivery
- [ ] **Pre-installed plugins**: Bundle frequently-used plugins in your WordPress build
- [ ] **Limit additional downloads**: Minimize runtime plugin installations (by blueprints, for example)
-->

## समस्यानिवारण {#troubleshooting}

<!--
## Troubleshooting
-->

### सामान्य समस्या आणि उपाय {#common-issues-and-solutions}

<!--
### Common issues and solutions
-->

#### प्लेग्राउंड लोड होत नाही किंवा रिकामी स्क्रीन दिसते {#playground-fails-to-load-or-shows-blank-screen}

<!--
#### Playground fails to load or shows blank screen
-->

**संभाव्य कारणे:**

- सर्व्हर WASM फाईल्स योग्य MIME type सह सर्व्ह करत नाही
- डिप्लॉयमेंटमध्ये आवश्यक फाईल्स नाहीत
- ब्राउझर कन्सोलमध्ये JavaScript एरर्स

<!--
**Possible causes:**

- Server doesn't serve WASM files with correct MIME type
- Deployment missing required files
- JavaScript errors in browser console
-->

**उपाय:**

1. ब्राउझर कन्सोलमध्ये एरर्स तपासा (F12 → Console टॅब)
2. `.wasm` फाईल्स `application/wasm` कंटेंट टाइप परत देत आहेत ह्याची खात्री करा
3. आपण बिल्डच्या सर्व फाईल्स डिप्लॉय केल्या आहेत ह्याची खात्री करा

<!--
**Solutions:**

1. Check browser console for errors (F12 → Console tab)
2. Verify `.wasm` files return `application/wasm` content type
3. Verify you deployed all build files
-->

#### सुरुवातीचे लोडिंग धीमे (30+ सेकंद) {#slow-initial-loading-30-seconds}

<!--
#### Slow initial loading (30+ seconds)
-->

**संभाव्य कारणे:**

- रनटाइमला मोठे प्लगईन्स इन्स्टॉल करणे
- CDN किंवा कॅशिंग कॉनफिगरेशन नसणे
- युजरचे नेटवर्क कनेक्शन धीमे असणे

<!--
**Possible causes:**

- Installing large plugins at runtime
- Missing CDN or caching configuration
- User on slow network connection
-->

**उपाय:**

1. रनटाइमला इन्स्टॉल करण्याऐवजी प्लगईन्स आपल्या वर्डप्रेस बिल्डमध्ये आधीच इन्स्टॉल करा
2. योग्य कॅशिंग हेडर्ससह CDN कॉनफिगर करा
3. युजर्सना काय अपेक्षित आहे ते कळावे म्हणून लोडिंग इंडिकेटर्स दाखवा

<!--
**Solutions:**

1. Pre-install plugins in your WordPress build instead of runtime installation
2. Configure CDN with proper caching headers
3. Show loading indicators to set user expectations
-->

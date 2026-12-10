---
title: प्लेग्राउंड CLI
slug: /developers/local-development/wp-playground-cli
---

# प्लेग्राउंड CLI {#playground-cli}

<!--
# Playground CLI
-->

[@wp-playground/cli](https://www.npmjs.com/package/@wp-playground/cli) हे वर्डप्रेस डेव्हलपमेंट आणि टेस्टिंगची प्रक्रिया सोपी करणारे कमांड-लाइन साधन आहे.
प्लेग्राउंड CLI प्लगईन, थिम किंवा वर्डप्रेस इन्स्टॉलेशन असलेली डिरेक्टरी आपोआप माउंट (auto-mount) करू शकते. मात्र आपल्याला अधिक लवचिकता हवी असल्यास, आपले लोकल एन्व्हायर्नमेंट आपल्या गरजेनुसार बनवण्यासाठी CLI माउंट पर्यायही पुरवते.

<!--
[@wp-playground/cli](https://www.npmjs.com/package/@wp-playground/cli) is a command-line tool that simplifies the WordPress development and testing flow.
Playground CLI supports auto-mounting a directory with a plugin, theme, or WordPress installation. But if you need flexibility, the CLI supports mount options to personalize your local environment.
-->

**मुख्य वैशिष्ट्ये:**

<!--
**Key features:**
-->

- **झटपट सेटअप**: काही सेकंदांत लोकल वर्डप्रेस एन्व्हायर्नमेंट सेट करा.
- **लवचिकता**: वेगवेगळ्या परिस्थितींनुसार कॉनफिगरेशन करता येते.
- **सोपे एन्व्हायर्नमेंट**: कोणतेही अतिरिक्त कॉनफिगरेशन नाही, फक्त सुसंगत Node आवृत्ती असली की आपण ते वापरायला तयार.

<!--
- **Quick Setup**: Set up a local WordPress environment in seconds.
- **Flexibility**: Allows for configuration to adapt to different scenarios.
- **Simple Environment**: No extra configuration, just a compatible Node version, and you are ready to use it.
-->

वर्डप्रेस लोकल पद्धतीने चालवण्यासाठी प्लेग्राउंड CLI मध्ये दोन मुख्य कमांड्स आहेत:

<!--
The Playground CLI includes two main commands for running WordPress locally:
-->

- **`start`** (सोपी): आपल्या प्रोजेक्टचा प्रकार आपोआप ओळखते, सेशन्सदरम्यान साईट्स जतन करते आणि ब्राउझर आपोआप उघडते.
- **`server`** (प्रगत): कॉनफिगरेशनवर पूर्ण मॅन्युअल नियंत्रण देते. कस्टम सेटअप्स, CI/CD पाइपलाइन्स किंवा बारीकसारीक नियंत्रण हवे असताना सर्वोत्तम.

<!--
- **`start`** (Simplified): Auto-detects your project type, persists sites between sessions, and opens a browser automatically.
- **`server`** (Advanced): Provides full manual control over configuration. Best for custom setups, CI/CD pipelines, or when you need fine-grained control.
-->

## आवश्यकता {#requirements}

<!--
## Requirements
-->

प्लेग्राउंड CLI साठी Node.js 24.18 किंवा त्यापुढील आवृत्ती आवश्यक आहे. आपण ती [Node.js वेबसाईटवरून](https://nodejs.org/en/download) डाउनलोड करू शकता.

<!--
The Playground CLI requires Node.js 24.18 or higher. You can download it from the [Node.js website](https://nodejs.org/en/download).
-->

## झटपट सुरुवात {#quickstart}

<!--
## Quickstart
-->

प्लेग्राउंड CLI चालवण्यासाठी कमांड लाइन उघडा आणि खालीलपैकी एक कमांड वापरा:

<!--
To run the Playground CLI, open a command line and use one of the following commands:
-->

### `start` वापरणे (सोपी पद्धत) {#using-start-simplified}

<!--
### Using `start` (Simplified)
-->

सुरुवात करण्याचा सर्वात सोपा मार्ग म्हणजे `start` कमांड. ती आपल्या प्रोजेक्टचा प्रकार आपोआप ओळखते, आपली साईट जतन करते आणि ब्राउझर उघडते:

<!--
The `start` command is the easiest way to get started. It automatically detects your project type, persists your site, and opens the browser:
-->

```bash
npx @wp-playground/cli@latest start
```

प्लगईन किंवा थिम डिरेक्टरीमध्ये चालवल्यास, `start` आपला प्रोजेक्ट आपोआप माउंट करते:

<!--
When run inside a plugin or theme directory, `start` automatically mounts your project:
-->

```bash
cd my-plugin
npx @wp-playground/cli@latest start
```

**`server` पेक्षा मुख्य फरक:**

<!--
**Key differences from `server`:**
-->

- ऑटो-लॉगिन डीफाॅल्टनुसार सक्षम असते
- ब्राउझर आपोआप उघडते
- डीफाॅल्टनुसार प्रोजेक्ट आपोआप माउंट करते

<!--
- Auto-login is enabled by default
- Opens browser automatically
- Auto-mounts the project by default
-->

### `server` वापरणे (प्रगत पद्धत) {#using-server-advanced}

<!--
### Using `server` (Advanced)
-->

`server` कमांड कॉनफिगरेशनवर पूर्ण नियंत्रण देते:

<!--
The `server` command provides full control over configuration:
-->

```bash
npx @wp-playground/cli@latest server
```

![कार्यरत प्लेग्राउंड CLI](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/npx-wp-playground-server.gif)

<!--
![Playground CLI in Action](https://raw.githubusercontent.com/WordPress/wordpress-playground/refs/heads/trunk/packages/docs/site/static/img/developers/npx-wp-playground-server.gif)
-->

### वर्डप्रेस आणि PHP आवृत्ती निवडणे {#choosing-a-wordpress-and-php-version}

<!--
### Choosing a WordPress and PHP Version
-->

डीफाॅल्टनुसार, CLI वर्डप्रेसची नवीनतम स्थिर आवृत्ती आणि PHP 8.3 लोड करते. आपल्या पसंतीच्या आवृत्त्या ठरवण्यासाठी `--wp=<version>` आणि `--php=<version>` फ्लॅग्स वापरा:

<!--
By default, the CLI loads the latest stable version of WordPress and PHP 8.3. To specify your preferred versions, use the `--wp=<version>` and `--php=<version>` flags:
-->

```bash
npx @wp-playground/cli@latest server --wp=6.8 --php=8.4
```

### ब्लूप्रिंट्स लोड करणे {#loading-blueprints}

<!--
### Loading Blueprints
-->

प्लेग्राउंड CLI सह डेव्हलपमेंटचा अनुभव आणखी चांगला करण्याचा एक मार्ग म्हणजे [ब्लूप्रिंट्स](/blueprints/getting-started/) सोबत इंटिग्रेशन. ब्लूप्रिंट्सच्या मदतीने डेव्हलपर्स आपल्या वर्डप्रेस प्लेग्राउंड इन्स्टन्सेसची सुरुवातीची स्थिती कॉनफिगर करू शकतात.

<!--
One way to take your Playground CLI development experience to the next level is to integrate with [Blueprints](/blueprints/getting-started/). Blueprints let developers configure the initial state of their WordPress Playground instances.
-->

`--blueprint=<blueprint-address>` फ्लॅग वापरून, डेव्हलपर्स कस्टम सुरुवातीच्या स्थितीसह प्लेग्राउंड चालवू शकतात. हे करण्यासाठी आपण खालील उदाहरण वापरू.

<!--
Using the `--blueprint=<blueprint-address>` flag, developers can run a Playground with a custom initial state. We’ll use the example below to do this.
-->

**(my-blueprint.json)**

<!--
**(my-blueprint.json)**
-->

```json
{
	"landingPage": "/wp-admin/",
	"login": true,
	"plugins": ["hello-dolly", "https://raw.githubusercontent.com/adamziel/blueprints/trunk/docs/assets/hello-from-the-dashboard.zip"]
}
```

ब्लूप्रिंट लोड करणारी CLI कमांड:

<!--
CLI command that loads the Blueprint:
-->

```bash
npx @wp-playground/cli@latest server --blueprint=my-blueprint.json
```

#### CLI 3.1.64 आणि 3.1.65 मध्ये login स्टेपनंतर कॉन्स्टंट्स गायब होणे {#missing-constants-after-a-login-step-in-cli-3164-and-3165}

<!--
#### Missing constants after a login step in CLI 3.1.64 and 3.1.65
-->

CLI 3.1.64 आणि 3.1.65 मध्ये, अनेक workers सह `login` नंतर `defineWpConfigConsts` चालवल्यास `SQLITE_JOURNAL_MODE` सह काही कॉन्स्टंट्स हरवू शकतात. CLI 3.1.66 मध्ये हे दुरुस्त केले आहे, त्यामुळे शक्य असल्यास अपग्रेड करा. जुन्या आवृत्तीवर, `server` कमांड `--workers=1` सह चालवा. अनेक workers हवे असल्यास, ते कॉन्स्टंट्स `wp-config.php` मध्ये लिहिण्यासाठी `defineWpConfigConsts` स्टेपवर `"method": "rewrite-wp-config"` सेट करा. तपशीलांसाठी [SQLite करप्शन रिपोर्ट](https://github.com/WordPress/wordpress-playground/issues/4615) पाहा.

<!--
In CLI 3.1.64 and 3.1.65, running `login` followed by `defineWpConfigConsts` with multiple workers can lose constants, including `SQLITE_JOURNAL_MODE`. CLI 3.1.66 fixes this, so upgrade if you can. On an older version, run the `server` command with `--workers=1`. If you need multiple workers, set `"method": "rewrite-wp-config"` on the `defineWpConfigConsts` step to write those constants to `wp-config.php`. See the [SQLite corruption report](https://github.com/WordPress/wordpress-playground/issues/4615) for details.
-->

### फोल्डर्स मॅन्युअली माउंट करणे {#mounting-folders-manually}

<!--
### Mounting folders manually
-->

काही प्रोजेक्ट्सना कस्टम सेटअप लागतो, उदाहरणार्थ ऑटो-माउंट आपल्या प्रोजेक्टचा प्रकार ओळखू शकत नाही तेव्हा. अशा वेळी, आपला प्रोजेक्ट कुठे माउंट करायचा हे प्लेग्राउंड CLI ला सांगण्यासाठी `--mount` फ्लॅग वापरा. हे उदाहरण सध्याची डिरेक्टरी प्लगईन म्हणून माउंट करते:

<!--
Some projects need a custom setup, for example when auto-mount does not detect your project type. In this case, use the `--mount` flag to tell Playground CLI where to mount your project. This example mounts the current directory as a plugin:
-->

```bash
npx @wp-playground/cli@latest server --mount=.:/wordpress/wp-content/plugins/MY-PLUGIN-DIRECTORY
```

### वर्डप्रेस इन्स्टॉलेशनपूर्वी माउंट करणे {#mounting-before-wordpress-installation}

<!--
### Mounting before WordPress installation
-->

वर्डप्रेस इन्स्टॉलेशन सुरू होण्यापूर्वी आपल्या वर्डप्रेस प्रोजेक्टच्या फाईल्स माउंट करण्याचा विचार करा. प्लेग्राउंडची बूट प्रक्रिया आपल्या पद्धतीने बदलायची असल्यास ही पद्धत उपयुक्त आहे, कारण त्यामुळे प्लेग्राउंडला `WP-CLI` शी जोडता येते. `--mount-before-install` फ्लॅग ह्या प्रक्रियेला सपोर्ट करतो.

<!--
Consider mounting your WordPress project files before the WordPress installation begins. This approach is beneficial if you want to override the Playground boot process, as it can help connect Playground with `WP-CLI`. The `--mount-before-install` flag supports this process.
-->

```bash
npx @wp-playground/cli@latest server --mount-before-install=.:/wordpress/
```

<div class="callout callout-info">

Windows वर `/host/path:/vfs/path` ह्या पाथ स्वरूपामुळे समस्या येऊ शकतात. त्या सोडवण्यासाठी `--mount-dir` आणि `--mount-dir-before-install` फ्लॅग्स वापरा. ह्या फ्लॅग्समध्ये होस्ट आणि व्हर्च्युअल फाईल सिस्टिम पाथ्स `"/host/path"` `"/vfs/path"` ह्या पर्यायी स्वरूपात देता येतात.

</div>

<!--
<div class="callout callout-info">

On Windows, the path format `/host/path:/vfs/path` can cause issues. To resolve this, use the flags `--mount-dir` and `--mount-dir-before-install`. These flags let you specify host and virtual file system paths in an alternative format: `"/host/path"` `"/vfs/path"`.

</div>
-->

### `server` मोडमधील डेटा पर्सिस्टन्स आणि SQLite चे स्थान समजून घेणे {#understanding-data-persistence-and-sqlite-location-in-server-mode}

<!--
### Understanding Data Persistence and SQLite Location in `server` mode
-->

डीफाॅल्टनुसार, प्लेग्राउंड CLI वर्डप्रेस फाईल्स आणि SQLite डेटाबेस **आपल्या ऑपरेटिंग सिस्टिमवरील तात्पुरत्या डिरेक्टरीज** मध्ये साठवते:

<!--
By default, Playground CLI stores WordPress files and the SQLite database in **temporary directories on your operating system**:
-->

```
<OS-TEMP-DIR>/node-playground-cli-site-<id>/
├── wordpress/         # WordPress installation
├── internal/          # Playground runtime config
├── tools/             # Playground tools
├── tmp/               # Temporary PHP files
└── home/              # Home directory for the PHP runtime
```

**आपली टेम्प डिरेक्टरी शोधणे:**

<!--
**Finding Your Temp Directory:**
-->

प्रत्यक्ष स्थान आपल्या OS वर अवलंबून असते (ही उदाहरणे किंवा सामान्य शक्यता आहेत):

<!--
The actual location depends on your OS (these are examples or common possibilities):
-->

- **macOS/Linux**: `/tmp/` किंवा `/private/var/folders/` मध्ये असू शकते (सिस्टिमनुसार बदलते)
- **Windows**: `C:\Users\<username>\AppData\Local\Temp\`

<!--
- **macOS/Linux**: May be under `/tmp/` or `/private/var/folders/` (varies by system)
- **Windows**: `C:\Users\<username>\AppData\Local\Temp\`
-->

वापरली जाणारी अचूक टेम्प डिरेक्टरी पाहण्यासाठी, CLI `--verbosity=debug` फ्लॅगसह चालवा:

<!--
To see the exact temp directory path being used, run the CLI with the `--verbosity=debug` flag:
-->

```bash
npx @wp-playground/cli@latest server --verbosity=debug
```

ह्यामुळे साधारण असे आउटपुट दिसेल:

<!--
This will output something like:
-->

```
Native temp dir for VFS root:
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC
Mount before WP install: /home ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/home
Mount before WP install: /tmp ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/tmp
Mount before WP install: /tools ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/tools
Mount before WP install: /wordpress ->
/private/var/folders/c8/mwz12ycx4s509056kby3hk180000gn/T/node-playground-cli-site-62926--62926-yQNOdvJVIgYC/wordpress
```

**SQLite डेटाबेस कुठे साठवला जातो?**

<!--
**Where is the SQLite Database Stored?**
-->

डेटाबेसचे स्थान आपण काय माउंट करता ह्यावर अवलंबून असते:

<!--
The database location depends on what you mount:
-->

- **संपूर्ण वर्डप्रेस डिरेक्टरी ऑटो-माउंट केल्यास**:
    - डेटाबेस डिरेक्टरी: `<your-local-project>/wp-content/database/`
    - ✅ आपल्या प्रोजेक्ट फोल्डरमध्ये **लोकल पद्धतीने जतन होतो**

<!--
- **Auto-mounting a full WordPress directory**:
    - Database directory: `<your-local-project>/wp-content/database/`
    - ✅ **Persisted locally** in your project folder
-->

- **wp-content डिरेक्टरी ऑटो-माउंट केल्यास**:
    - ऑटो-माउंट `wp-content` मधील प्रत्येक आयटम स्वतंत्रपणे माउंट करते, त्यामुळे `<your-local-project>/wp-content/database/` फोल्डर आधीच अस्तित्वात असेल तरच डेटाबेस तिथे जतन होतो
    - ⚠️ अन्यथा, डेटाबेस तात्पुरत्या डिरेक्टरीमध्ये तयार होतो आणि **सर्व्हर थांबल्यावर नष्ट होतो**

<!--
- **Auto-mounting a wp-content directory**:
    - Auto-mount mounts each item inside `wp-content` separately, so the database persists in `<your-local-project>/wp-content/database/` only if that folder already exists
    - ⚠️ Otherwise, the database is created in the temporary directory and is **lost when the server stops**
-->

- **फक्त प्लगईन/थिम ऑटो-माउंट केल्यास**:
    - डेटाबेस डिरेक्टरी: `<OS-TEMP-DIR>/node-playground-cli-site-<id>/wordpress/wp-content/database/`
    - ⚠️ **सर्व्हर थांबल्यावर नष्ट होतो** (तात्पुरत्या डिरेक्टरीज साफ केल्या जातात)

<!--
- **Auto-mounting plugin/theme only**:
    - Database directory: `<OS-TEMP-DIR>/node-playground-cli-site-<id>/wordpress/wp-content/database/`
    - ⚠️ **Lost when server stops** (temp directories are cleaned up)
-->

- **कस्टम माउंट्स**: डेटाबेसचे स्थान आपल्या माउंट कॉनफिगरेशननुसार ठरते

<!--
- **Custom mounts**: Database location follows your mount configuration
-->

**आपोआप साफसफाई:**
प्लेग्राउंड CLI पुढील तात्पुरत्या डिरेक्टरीज आपोआप काढून टाकते:

<!--
**Automatic Cleanup:**
Playground CLI automatically removes temp directories that are:
-->

- 2 दिवसांपेक्षा जुन्या
- कोणत्याही चालू प्रोसेसशी आता संबंधित नसलेल्या

<!--
- Older than 2 days
- No longer associated with a running process
-->

**शिफारस:** प्लगईन्स किंवा थिम्स डेव्हलप करताना आपला कोड आणि डेटाबेस दोन्ही जतन व्हावेत ह्यासाठी, फक्त प्लगईन किंवा थिम डिरेक्टरी माउंट करण्याऐवजी `--mount-before-install` वापरून इन्स्टॉलेशनपूर्वी संपूर्ण `wp-content` डिरेक्टरी माउंट करा.

<!--
**Recommendation:** To persist both your code and database when developing plugins or themes, mount the entire `wp-content` directory before installation with `--mount-before-install`, instead of mounting only the plugin or theme directory.
-->

**उदाहरण: पर्सिस्टन्ससाठी wp-content माउंट करणे**

<!--
**Example: Mounting wp-content for persistence**
-->

```bash
# Mount wp-content before installation so the database is written there
cd my-wordpress-project
npx @wp-playground/cli@latest server --mount-before-install=./wp-content:/wordpress/wp-content
```

### `start` मोडमधील डेटा पर्सिस्टन्स {#data-persistence-in-start-mode}

<!--
### Data Persistence in `start` mode
-->

जेव्हा `start` वर्डप्रेस रूट डिरेक्टरी व्यवस्थापित करते, तेव्हा प्लेग्राउंड CLI आपली वर्डप्रेस साईट एका स्वतंत्र डिरेक्टरीमध्ये **आपोआप जतन करते**:

<!--
When `start` manages the WordPress root directory, Playground CLI
**automatically persists** your WordPress site in a dedicated directory:
-->

```
~/.wordpress-playground/sites/<path-hash>/
├── wp-admin/
├── wp-content/
├── wp-includes/
└── wp-config.php
```

ही डिरेक्टरी म्हणजेच वर्डप्रेस रूट आहे.

<!--
This directory is the WordPress root itself.
-->

`<path-hash>` कमांडच्या सध्याच्या वर्किंग डिरेक्टरीवरून ठरवला जातो. त्यामुळे प्रत्येक प्रोजेक्ट डिरेक्टरीमधून `start` चालवल्यावर वेगवेगळे प्रोजेक्ट्स एकमेकांपासून वेगळे राहतात.

<!--
The `<path-hash>` is derived from the command's current working directory.
This ensures isolation between different projects when you run `start` from each
project directory.
-->

#### पर्सिस्टन्सचे वर्तन {#persistence-behavior}

<!--
#### Persistence behavior
-->

- **डीफाॅल्ट (वर्डप्रेस रूट माउंट नसताना)**: वर्डप्रेस फाईल्स आणि डेटाबेस `~/.wordpress-playground/sites/<path-hash>/` मध्ये जतन होतात; मात्र आपल्या प्रोजेक्टमधून माउंट केलेला मजकूर, ज्यात आधीपासून असलेला आणि ऑटो-माउंट केलेला `wp-content/database/` फोल्डरही येतो, त्याला अपवाद आहे (खालील डेटाबेस यादी पाहा). CLI रीस्टार्ट केल्यावरही बदल टिकून राहतात.
- **संपूर्ण वर्डप्रेस डिरेक्टरी किंवा स्पष्टपणे दिलेला `/wordpress` माउंट**: `~/.wordpress-playground/sites/<path-hash>/` मधील आपोआप पर्सिस्टन्स वगळले जाते. माउंट केलेली वर्डप्रेस डिरेक्टरीच कायमस्वरूपी स्टोअर असते.

<!--
- **Default (no WordPress root mount)**: WordPress files and database persist in `~/.wordpress-playground/sites/<path-hash>/`, except content mounted from your project, including an existing auto-mounted `wp-content/database/` folder (see the database list below). Changes survive between CLI restarts.
- **Full WordPress directory or explicit `/wordpress` mount**: Automatic persistence in `~/.wordpress-playground/sites/<path-hash>/` is skipped. The mounted WordPress directory is the persistent store.
-->

डेटाबेसचे स्थान आपल्या कॉनफिगरेशनवर अवलंबून असते:

<!--
The database location depends on your configuration:
-->

- **डीफाॅल्ट (आपोआप पर्सिस्टन्स)**:
    - डेटाबेस डिरेक्टरी: `~/.wordpress-playground/sites/<path-hash>/wp-content/database/`
    - सेशन्सदरम्यान **आपोआप जतन होतो**
- **आधीच `database/` फोल्डर असलेली `wp-content` डिरेक्टरी ऑटो-माउंट केल्यास**:
    - डेटाबेस डिरेक्टरी: `<your-local-project>/wp-content/database/`
    - `~/.wordpress-playground/sites/<path-hash>/` मध्ये नव्हे, तर **आपल्या प्रोजेक्ट फोल्डरमध्ये जतन होतो**
- **संपूर्ण वर्डप्रेस डिरेक्टरी किंवा स्पष्टपणे दिलेला `/wordpress` माउंट**:
    - डेटाबेस: माउंट केलेल्या वर्डप्रेस डिरेक्टरीनुसार
    - **त्या माउंट केलेल्या डिरेक्टरीमध्ये जतन होतो**

<!--
- **Default (automatic persistence)**:
    - Database directory: `~/.wordpress-playground/sites/<path-hash>/wp-content/database/`
    - **Persisted automatically** between sessions
- **Auto-mounting a `wp-content` directory that already has a `database/` folder**:
    - Database directory: `<your-local-project>/wp-content/database/`
    - **Persisted in your project folder**, not in `~/.wordpress-playground/sites/<path-hash>/`
- **Full WordPress directory or explicit `/wordpress` mount**:
    - Database: Follows the mounted WordPress directory
    - **Persisted in that mounted directory**
-->

#### जतन केलेली साईट रीसेट करणे {#resetting-a-persisted-site}

<!--
#### Resetting a persisted site
-->

नव्याने सुरुवात करण्यासाठी, `start` कमांडसह `--reset` फ्लॅग वापरा:

<!--
To start fresh, use the `--reset` flag with the `start` command:
-->

```bash
npx @wp-playground/cli@latest start --reset
```

`--reset` केव्हा वापरावे:

<!--
Use `--reset` when:
-->

- आपल्याला स्वच्छ वर्डप्रेस इन्स्टॉलेशन हवे असताना
- आपण नव्या इन्स्टॉलेशनच्या परिस्थितींची टेस्टिंग करत असताना
- आपल्या साईटचा डेटा बिघडला किंवा विसंगत झाला असताना

<!--
- You want a clean WordPress installation
- You are testing fresh installation scenarios
- Your site data became corrupted or inconsistent
-->

<div class="callout callout-info">

`--reset` फ्लॅग फक्त `start` सोबत काम करतो. `server` कमांड साईट तात्पुरत्या डिरेक्टरीमध्ये ठेवते, जी सर्व्हर थांबल्यावर काढून टाकली जाते. आपण स्वतःची `/wordpress` डिरेक्टरी माउंट केली असल्यास, ती डिरेक्टरी मॅन्युअली डिलीट किंवा पूर्ववत करा. `--reset` फक्त `~/.wordpress-playground/sites/<path-hash>/` मधील साईट डिरेक्टरी काढून टाकतो. आपल्या प्रोजेक्टमधून ऑटो-माउंट केलेला `wp-content/database/` फोल्डर रीसेट होत नाही.

</div>

<!--
<div class="callout callout-info">

The `--reset` flag works only with `start`. The `server` command keeps the site in a temporary directory that is removed after the server stops. If you mount your own `/wordpress` directory, delete or restore that directory manually. `--reset` removes only the site directory in `~/.wordpress-playground/sites/<path-hash>/`. A `wp-content/database/` folder auto-mounted from your project is not reset.

</div>
-->

## wp-now वरून स्थलांतर {#migrating-from-wp-now}

<!--
## Migrating from wp-now
-->

डेप्रिकेटेड `@wp-now/wp-now` पॅकेज सर्वात थेट `start` कमांडशी जुळते:

<!--
The deprecated `@wp-now/wp-now` package maps most directly to the `start`
command:
-->

| wp-now                                                  | प्लेग्राउंड CLI                                                    |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |

<!--
| wp-now                                                  | Playground CLI                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| `npx @wp-now/wp-now start`                              | `npx @wp-playground/cli@latest start`                              |
| `npx @wp-now/wp-now start --path=./plugin`              | `cd ./plugin && npx @wp-playground/cli@latest start`               |
| `npx @wp-now/wp-now start --wp=6.8 --php=8.3`           | `npx @wp-playground/cli@latest start --wp=6.8 --php=8.3`           |
| `npx @wp-now/wp-now start --blueprint=./blueprint.json` | `npx @wp-playground/cli@latest start --blueprint=./blueprint.json` |
| `npx @wp-now/wp-now start --skip-browser`               | `npx @wp-playground/cli@latest start --skip-browser`               |
| `npx @wp-now/wp-now start --reset`                      | `npx @wp-playground/cli@latest start --reset`                      |
-->

कार्यपद्धतीतील मुख्य बदल म्हणजे जतन केलेली साईट कुठे राहते:

<!--
The main workflow change is where the saved site lives:
-->

- `wp-now` मध्ये, `--path=./plugin` प्रोजेक्ट आणि जतन केलेली साईट दोन्ही निवडत असे.
- प्लेग्राउंड CLI मध्ये, `start` सध्याच्या डिरेक्टरीसाठी साईट जतन करते. सर्वात जवळच्या वर्तनासाठी, आधी `cd` करून प्रोजेक्टमध्ये जा आणि मग `start` चालवा.
- प्लेग्राउंड CLI आपल्यासाठी वर्डप्रेस तयार करते, तेव्हा ते वर्डप्रेस फाईल्स `~/.wordpress-playground/sites/<path-hash>/` मध्ये ठेवते.
- आपण ते संपूर्ण वर्डप्रेस डिरेक्टरीवर चालवल्यास, किंवा `/wordpress` वर डिरेक्टरी माउंट केल्यास, ती डिरेक्टरीच वर्डप्रेस साईट असते. बदल तिथेच लिहिले जातात.
- `start --path=./plugin` अजूनही तो फोल्डर माउंट करते, पण त्यामुळे `./plugin` ही जतन केलेली साईट बनत नाही. आपण ज्या डिरेक्टरीमधून कमांड चालवली, जतन केलेली साईट तिचीच असते.

<!--
- With `wp-now`, `--path=./plugin` picked the project and the saved site.
- With Playground CLI, `start` saves the site for the current directory. For
  the closest match, `cd` into the project first, then run `start`.
- When Playground CLI creates WordPress for you, it keeps the WordPress files
  in `~/.wordpress-playground/sites/<path-hash>/`.
- If you run it on a full WordPress directory, or mount a directory at
  `/wordpress`, that directory is the WordPress site. Changes are written
  there.
- `start --path=./plugin` still mounts that folder, but it does not make
  `./plugin` the saved site. The saved site still belongs to the directory
  where you ran the command.
-->

परिचित wp-now सारख्या कार्यपद्धतीसाठी `start` वापरा. माउंट्स, स्टोरेज किंवा ऑटोमेशन स्वतः स्पष्टपणे ठरवायचे असेल तेव्हाच `server` वापरा.

<!--
Use `start` for the familiar wp-now-style flow. Use `server` only when you want
to spell out mounts, storage, or automation yourself.
-->

## कमांड आणि आर्ग्युमेंट्स {#command-and-arguments}

<!--
## Command and Arguments
-->

प्लेग्राउंड CLI सोपे आणि कॉनफिगर करता येण्याजोगे आहे. आपल्या विशिष्ट वर्डप्रेस सेटअपनुसार आपण ते सेट करू शकता. प्लेग्राउंड CLI सह आपण पुढील टॉप-लेव्हल कमांड्स वापरू शकता:

<!--
Playground CLI is simple and configurable. You can set it up according
to your unique WordPress setup. With the Playground CLI, you can use the following top-level commands:
-->

- **`start`**: (सोपी) प्रोजेक्टची आपोआप ओळख, साईट पर्सिस्टन्स आणि ब्राउझर उघडण्यासह लोकल वर्डप्रेस सर्व्हर सुरू करते.
- **`server`**: (प्रगत) कॉनफिगरेशनवर पूर्ण मॅन्युअल नियंत्रणासह लोकल वर्डप्रेस सर्व्हर सुरू करते.
- **`run-blueprint`**: वेब सर्व्हर सुरू न करता ब्लूप्रिंट फाईल चालवते.
- **`build-snapshot`**: ब्लूप्रिंटच्या आधारे वर्डप्रेस साईटचा ZIP स्नॅपशॉट तयार करते.
- **`php`**: प्लेग्राउंडच्या PHP रनटाइममध्ये PHP स्क्रिप्ट किंवा कमांड चालवते.

<!--
- **`start`**: (Simplified) Starts a local WordPress server with automatic project detection, site persistence, and browser opening.
- **`server`**: (Advanced) Starts a local WordPress server with full manual control over configuration.
- **`run-blueprint`**: Executes a Blueprint file without starting a web server.
- **`build-snapshot`**: Builds a ZIP snapshot of a WordPress site based on a Blueprint.
- **`php`**: Runs a PHP script or command in the Playground PHP runtime.
-->

`start` कमांड पुढील सामान्य ऐच्छिक आर्ग्युमेंट्सना सपोर्ट करते. संपूर्ण यादीसाठी `npx @wp-playground/cli@latest start --help` चालवा:

<!--
The `start` command supports these common optional arguments. Run
`npx @wp-playground/cli@latest start --help` for the full list:
-->

- `--path=<path>`: प्रोजेक्ट डिरेक्टरीचा पाथ. डीफाॅल्टनुसार सध्याची वर्किंग डिरेक्टरी.
- `--wp=<version>`: वापरायची वर्डप्रेस आवृत्ती. डीफाॅल्टनुसार नवीनतम.
- `--php=<version>`: वापरायची PHP आवृत्ती. डीफाॅल्टनुसार PHP 8.3.
- `--port=<port>`: सर्व्हर ज्या पोर्टवर ऐकेल तो क्रमांक. उपलब्ध असल्यास डीफाॅल्टनुसार 9400.
- `--blueprint=<path>`: चालवायची ब्लूप्रिंट: लोकल `.json` फाईल, `.zip` बंडल, `blueprint.json` असलेली डिरेक्टरी, किंवा http(s) URL.
- `--login`: वापरकर्त्याला आपोआप प्रशासक म्हणून लॉग ईन करते. डीफाॅल्टनुसार true.
- `--skip-browser`: साईट आपल्या डीफाॅल्ट ब्राउझरमध्ये उघडू नका.
- `--reset`: जतन केलेली साईट डिलीट करून नव्याने सुरुवात करा. डीफाॅल्टनुसार false.
- `--no-auto-mount`: प्रोजेक्टची आपोआप ओळख बंद करते.
- `--codespaces-public-port`: GitHub Codespaces मध्ये फॉरवर्ड केलेला पोर्ट सार्वजनिक करते, ज्यामुळे URL असलेल्या कोणालाही GitHub वर लॉग ईन न करता साईट उघडता येते. डीफाॅल्टनुसार पोर्ट्स खाजगी राहतात. आपण `--login` ही दिल्याशिवाय डीफाॅल्ट ऑटो-लॉगिन बंद करते.
- `--follow-symlinks`: प्लेग्राउंडला symlinks फॉलो करू देते. ज्या `wp-content` डिरेक्टरीचे थेट चाइल्ड symlink आहे, ती ऑटो-माउंट करण्यासाठी आवश्यक.

<!--
- `--path=<path>`: Path to the project directory. Defaults to the current working directory.
- `--wp=<version>`: WordPress version to use. Defaults to the latest.
- `--php=<version>`: PHP version to use. Defaults to PHP 8.3.
- `--port=<port>`: The port number for the server to listen on. Defaults to 9400 when available.
- `--blueprint=<path>`: The Blueprint to execute: a local `.json` file, a `.zip` bundle, a directory that contains `blueprint.json`, or an http(s) URL.
- `--login`: Automatically log the user in as an administrator. Defaults to true.
- `--skip-browser`: Do not open the site in your default browser.
- `--reset`: Delete the stored site and start fresh. Defaults to false.
- `--no-auto-mount`: Disable automatic project detection.
- `--codespaces-public-port`: In GitHub Codespaces, make the forwarded port public so anyone with the URL can open the site without signing in to GitHub. Ports stay private by default. Turns off the default auto-login unless you also pass `--login`.
- `--follow-symlinks`: Allow Playground to follow symlinks. Required to auto-mount a `wp-content` directory that has a symlink as a direct child.
-->

`server` कमांड पुढील सामान्य ऐच्छिक आर्ग्युमेंट्सना सपोर्ट करते. संपूर्ण यादीसाठी `npx @wp-playground/cli@latest server --help` चालवा:

<!--
The `server` command supports these common optional arguments. Run `npx @wp-playground/cli@latest server --help` for the full list:
-->

- `--port=<port>`: सर्व्हर ज्या पोर्टवर ऐकेल तो क्रमांक. उपलब्ध असल्यास डीफाॅल्टनुसार 9400.
- `--codespaces-public-port`: GitHub Codespaces मध्ये फॉरवर्ड केलेला पोर्ट सार्वजनिक करते, ज्यामुळे URL असलेल्या कोणालाही GitHub वर लॉग ईन न करता साईट उघडता येते. डीफाॅल्टनुसार पोर्ट्स खाजगी राहतात. ⚠️ `--login` सोबत वापरल्यास, प्रत्येक भेट देणारा प्रशासक म्हणून लॉग ईन होतो आणि माउंट केलेल्या फाईल्स बदलू शकतो.
- `--version`: आवृत्ती क्रमांक दाखवते.
- `--site-url=<url>`: वर्डप्रेससाठी वापरायची साईट URL. डीफाॅल्टनुसार `http://127.0.0.1:{port}`.
- `--wp=<version>`: वापरायची वर्डप्रेस आवृत्ती. डीफाॅल्टनुसार नवीनतम.
- `--php=<version>`: वापरायची PHP आवृत्ती. पर्याय: `8.5`, `8.4`, `8.3`, `8.2`, `8.1`, `8.0`, `7.4`, `5.2`. डीफाॅल्टनुसार `8.3`.
- `--auto-mount[=<path>]`: डिरेक्टरी आपोआप माउंट करते. पाथ न दिल्यास सध्याची वर्किंग डिरेक्टरी माउंट करते. आपण वर्डप्रेस डिरेक्टरी, प्लगईन डिरेक्टरी, थिम डिरेक्टरी, wp-content डिरेक्टरी किंवा PHP आणि HTML फाईल्स असलेली कोणतीही डिरेक्टरी माउंट करू शकता.
- `--mount=<mapping>`: डिरेक्टरी मॅन्युअली माउंट करते (अनेक वेळा वापरता येते). स्वरूप: `"/host/path:/vfs/path"`.
- `--mount-before-install`: वर्डप्रेस इन्स्टॉलेशनपूर्वी PHP रनटाइममध्ये डिरेक्टरी माउंट करते (अनेक वेळा वापरता येते). स्वरूप: `"/host/path:/vfs/path"`.
- `--mount-dir`: PHP रनटाइममध्ये डिरेक्टरी माउंट करते (अनेक वेळा वापरता येते). स्वरूप: `"/host/path"` `"/vfs/path"`.
- `--mount-dir-before-install`: वर्डप्रेस इन्स्टॉलेशनपूर्वी डिरेक्टरी माउंट करते (अनेक वेळा वापरता येते). स्वरूप: `"/host/path"` `"/vfs/path"`.
- `--blueprint=<path>`: चालवायची ब्लूप्रिंट: लोकल `.json` फाईल, `.zip` बंडल, `blueprint.json` असलेली डिरेक्टरी, किंवा http(s) URL.
- `--blueprint-may-read-adjacent-files`: संमती फ्लॅग: लोकल ब्लूप्रिंटमधील "bundled" संसाधनांना ब्लूप्रिंट फाईल असलेल्या त्याच डिरेक्टरीतील फाईल्स वाचू देतो.
- `--login`: वापरकर्त्याला आपोआप प्रशासक म्हणून लॉग ईन करते.
- `--wordpress-install-mode=<mode>`: बूट होण्यापूर्वी प्लेग्राउंड वर्डप्रेस कसे तयार करेल हे नियंत्रित करते. डीफाॅल्टनुसार `download-and-install`. इतर पर्याय: `install-from-existing-files` (आपण माउंट केलेल्या फाईल्स वापरून इन्स्टॉल करा), `install-from-existing-files-if-needed` (अस्तित्वात असलेली साईट आढळल्यास सेटअप वगळा), आणि `do-not-attempt-installing` (वर्डप्रेस कधीही डाउनलोड किंवा इन्स्टॉल करू नका).
- `--skip-sqlite-setup`: SQLite डेटाबेस इंटिग्रेशन सेट करू नका.
- `--verbosity=<level>`: लॉग्स आणि प्रगतीचे मेसेजेस दाखवते. पर्याय: `quiet`, `normal`, `debug`. डीफाॅल्टनुसार `normal`.
- `--debug`: डेप्रिकेटेड. त्याऐवजी `--verbosity=debug` वापरा.
- `--follow-symlinks`: माउंट केलेल्या डिरेक्टरीजमध्ये आढळणाऱ्या symlink केलेल्या डिरेक्टरीज आणि फाईल्स आपोआप माउंट करून प्लेग्राउंडला symlinks फॉलो करू देते.
- `--internal-cookie-store`: अंतर्गत कुकी हाताळणी सक्षम करते. सक्षम असताना, प्लेग्राउंड HttpCookieStore वापरून कुकीज अंतर्गत व्यवस्थापित करते, जे रिक्वेस्ट्सदरम्यान कुकीज जतन करते. बंद असताना, कुकीज बाहेरून हाताळल्या जातात (उदा. Node.js एन्व्हायर्नमेंट्समध्ये ब्राउझरद्वारे). डीफाॅल्टनुसार false.
- `--phpmyadmin[=<path>]`: डेटाबेस व्यवस्थापनासाठी phpMyAdmin इन्स्टॉल करते. बूट झाल्यानंतर phpMyAdmin ची URL दाखवली जाईल. ऐच्छिकपणे कस्टम URL पाथ देता येतो (डीफाॅल्ट: `/phpmyadmin`).
- `--xdebug`: Xdebug सक्षम करते. डीफाॅल्टनुसार false.
- `--php-extension=<manifest>`: PHP सुरू होण्यापूर्वी PHP.wasm एक्स्टेंशन मॅनिफेस्ट लोड करते. लोकल पाथ्स, `file:` URLs आणि HTTP(S) URLs स्वीकारते. अनेक वेळा वापरता येते.
- `--experimental-devtools`: प्रयोगात्मक ब्राउझर डेव्हलपमेंट साधने सक्षम करते. डीफाॅल्टनुसार false.
- `--experimental-unsafe-ide-integration=<ide>`: VS Code (`vscode`) आणि PhpStorm (`phpstorm`) वर Xdebug इंटिग्रेशन सेट करते. दोन्ही सेट करण्यासाठी कोणतेही मूल्य देऊ नका. फक्त 8.5 पेक्षा कमी PHP आवृत्त्यांवर `--xdebug` सोबत काम करते, आणि `--experimental-devtools` सोबत वापरता येत नाही. हे आपल्या IDE च्या कॉनफिग फाईल्स एडीट करते, त्यामुळे आधी त्यांचा बॅकअप घ्या.
- `--workers=<n|auto>`: रिक्वेस्ट्स हाताळणाऱ्या worker threads ची संख्या. धन पूर्णांक द्या, किंवा प्रत्येक CPU कोअरसाठी एक worker (एक वजा करून) वापरण्यासाठी `auto` द्या. डीफाॅल्टनुसार `min(6, cpus-1)`. एकाच वेळी 6 पेक्षा जास्त रिक्वेस्ट्स लागणाऱ्या मल्टी-क्लायंट कामांसाठी (उदा. समांतर e2e सूट्स) उपयुक्त.
- `--experimental-multi-worker=<number>`: डेप्रिकेटेड. त्याऐवजी `--workers=<n|auto>` वापरा. ह्या फ्लॅगचे मूल्य दुर्लक्षित केले जाते.

<!--
- `--port=<port>`: The port number for the server to listen on. Defaults to 9400 when available.
- `--codespaces-public-port`: In GitHub Codespaces, make the forwarded port public so anyone with the URL can open the site without signing in to GitHub. Ports stay private by default. ⚠️ Combined with `--login`, every visitor is signed in as an administrator and can change mounted files.
- `--version`: Show version number.
- `--site-url=<url>`: Site URL to use for WordPress. Defaults to `http://127.0.0.1:{port}`.
- `--wp=<version>`: The version of WordPress to use. Defaults to the latest.
- `--php=<version>`: PHP version to use. Choices: `8.5`, `8.4`, `8.3`, `8.2`, `8.1`, `8.0`, `7.4`, `5.2`. Defaults to `8.3`.
- `--auto-mount[=<path>]`: Automatically mount a directory. If no path is provided, mounts the current working directory. You can mount a WordPress directory, a plugin directory, a theme directory, a wp-content directory, or any directory containing PHP and HTML files.
- `--mount=<mapping>`: Manually mount a directory (can be used multiple times). Format: `"/host/path:/vfs/path"`.
- `--mount-before-install`: Mount a directory to the PHP runtime before WordPress installation (can be used multiple times). Format: `"/host/path:/vfs/path"`.
- `--mount-dir`: Mount a directory to the PHP runtime (can be used multiple times). Format: `"/host/path"` `"/vfs/path"`.
- `--mount-dir-before-install`: Mount a directory before WordPress installation (can be used multiple times). Format: `"/host/path"` `"/vfs/path"`.
- `--blueprint=<path>`: The Blueprint to execute: a local `.json` file, a `.zip` bundle, a directory that contains `blueprint.json`, or an http(s) URL.
- `--blueprint-may-read-adjacent-files`: Consent flag: Allow "bundled" resources in a local blueprint to read files in the same directory as the blueprint file.
- `--login`: Automatically log the user in as an administrator.
- `--wordpress-install-mode=<mode>`: Control how Playground prepares WordPress before booting. Defaults to `download-and-install`. Other options: `install-from-existing-files` (install using files you've mounted), `install-from-existing-files-if-needed` (skip setup when an existing site is detected), and `do-not-attempt-installing` (never download or install WordPress).
- `--skip-sqlite-setup`: Do not set up the SQLite database integration.
- `--verbosity=<level>`: Output logs and progress messages. Choices: `quiet`, `normal`, `debug`. Defaults to `normal`.
- `--debug`: Deprecated. Use `--verbosity=debug` instead.
- `--follow-symlinks`: Allow Playground to follow symlinks by automatically mounting symlinked directories and files encountered in mounted directories.
- `--internal-cookie-store`: Enable internal cookie handling. When enabled, Playground will manage cookies internally using an HttpCookieStore that persists cookies across requests. When disabled, cookies are handled externally (e.g., by a browser in Node.js environments). Defaults to false.
- `--phpmyadmin[=<path>]`: Install phpMyAdmin for database management. The phpMyAdmin URL will be printed after boot. Optionally specify a custom URL path (default: `/phpmyadmin`).
- `--xdebug`: Enable Xdebug. Defaults to false.
- `--php-extension=<manifest>`: Load a PHP.wasm extension manifest before PHP starts. Accepts local paths, `file:` URLs, and HTTP(S) URLs. Can be used multiple times.
- `--experimental-devtools`: Enable experimental browser development tools. Defaults to false.
- `--experimental-unsafe-ide-integration=<ide>`: Set up the Xdebug integration on VS Code (`vscode`) and PhpStorm (`phpstorm`). Pass no value to set up both. Works only with `--xdebug` on PHP versions below 8.5, and cannot be combined with `--experimental-devtools`. It edits your IDE config files, so back them up first.
- `--workers=<n|auto>`: Number of request-handling worker threads. Pass a positive integer, or `auto` to use one worker per CPU core (minus one). Defaults to `min(6, cpus-1)`. Useful for multi-client workloads (e.g. parallel e2e suites) that need more than 6 in-flight requests.
- `--experimental-multi-worker=<number>`: Deprecated. Use `--workers=<n|auto>` instead. The value of this flag is ignored.
-->

<div class="callout callout-warning">

`--follow-symlinks` वापरल्यास प्लेग्राउंड symlinks फॉलो करते, ज्यामुळे माउंट केलेल्या डिरेक्टरीजबाहेरील फाईल्स उघड होऊ शकतात आणि ते सुरक्षेच्या दृष्टीने धोकादायक ठरू शकते.

</div>

<!--
<div class="callout callout-warning">

With `--follow-symlinks`, Playground follows symlinks, which can expose files outside mounted directories and could be a security risk.

</div>
-->

### PHP.wasm एक्स्टेंशन्स लोड करणे {#loading-phpwasm-extensions}

<!--
### Loading PHP.wasm extensions
-->

PHP सुरू होण्यापूर्वी प्लेग्राउंड CLI बाहेरील PHP.wasm एक्स्टेंशन्स लोड करू शकते. `@php-wasm/compile-extension` ने तयार केलेला मॅनिफेस्ट, किंवा SQLite Database Integration चा नेटिव्ह पार्सरसारखा प्रकाशित मॅनिफेस्ट द्या:

<!--
Playground CLI can load external PHP.wasm extensions before PHP starts. Pass a
manifest produced by `@php-wasm/compile-extension`, or a published manifest such
as the SQLite Database Integration native parser:
-->

```bash
npx @wp-playground/cli@latest server \
	--php=8.5 \
	--php-extension=https://wordpress.github.io/sqlite-database-integration/wp_mysql_parser-wasm-extension/latest/manifest.json \
	--blueprint=https://wordpress.github.io/sqlite-database-integration/blueprint.json
```

लोकल डेव्हलपमेंटसाठी, फ्लॅगला लोकल मॅनिफेस्टचा पाथ द्या:

<!--
For local development, point the flag at a local manifest:
-->

```bash
npx @wp-playground/cli@latest server \
	--php=8.5 \
	--php-extension=./dist/wp_mysql_parser/manifest.json
```

`--php-extension` पुन्हा पुन्हा वापरता येतो. मॅनिफेस्ट सक्रिय PHP आवृत्तीशी जुळणारा `.so` आर्टिफॅक्ट निवडतो, आणि सुरुवातीपूर्वी sidecar फाईल्स, `.ini` सेटिंग्स आणि एन्व्हायर्नमेंट व्हेरिएबल्सही तयार ठेवू शकतो.

<!--
`--php-extension` is repeatable. The manifest selects the `.so` artifact
matching the active PHP version and can also stage sidecar files, `.ini`
settings, and environment variables before startup.
-->

बाहेरील एक्स्टेंशन्स JSPI side modules असतात. आपला Node.js बिल्ड JSPI उपलब्ध करून देत नसल्यास, CLI सुरुवातीलाच एक्स्टेंशन रिक्वेस्ट नाकारते. कस्टम एक्स्टेंशन्सची लोकल टेस्टिंग करताना JSPI सपोर्ट असलेला Node.js बिल्ड वापरा.

<!--
External extensions are JSPI side modules. If your Node.js build does not expose
JSPI, the CLI rejects the extension request during startup. Use a Node.js build
with JSPI support when testing custom extensions locally.
-->

मॅनिफेस्टचे स्वरूप, कंपायलर हेल्पर्स आणि डिपेंडन्सीबद्दलच्या नोंदींसाठी [PHP एक्स्टेंशन्स लोड करणे](/developers/apis/javascript-api/php-extensions) आणि [PHP एक्स्टेंशन्स बिल्ड करणे](/developers/apis/javascript-api/build-php-extensions) पाहा.

<!--
See [Loading PHP extensions](/developers/apis/javascript-api/php-extensions)
and
[Building PHP extensions](/developers/apis/javascript-api/build-php-extensions)
for manifest format, compiler helpers, and dependency notes.
-->

## CLI बाबत मदत हवी आहे? {#need-some-help-with-the-cli}

<!--
## Need some help with the CLI?
-->

प्लेग्राउंड CLI सह, उपलब्ध कमांड्स आणि आर्ग्युमेंट्सची संपूर्ण यादी मिळवण्यासाठी आपण `--help` फ्लॅग वापरू शकता.

<!--
With the Playground CLI, you can use the `--help` flag to get the full list of available commands and arguments.
-->

```bash
npx @wp-playground/cli@latest --help
```

एकाच कमांडचे पर्याय पाहण्यासाठी, कमांडच्या नावानंतर `--help` जोडा:

<!--
To see the options of a single command, add `--help` after the command name:
-->

```bash
npx @wp-playground/cli@latest server --help
```

## प्रोग्रॅमॅटिक वापर {#programmatic-usage}

<!--
## Programmatic usage
-->

`runCLI` फंक्शन वापरून प्लेग्राउंड CLI JavaScript/TypeScript मधून प्रोग्रॅमॅटिकली नियंत्रित करता येते. ऑटोमेशन आणि टेस्टिंगच्या तपशीलांसाठी [प्रोग्रॅमॅटिक वापर मार्गदर्शक](/guides/programmatic-playground-cli) पाहा.

<!--
The Playground CLI can also be controlled programmatically from JavaScript/TypeScript
using the `runCLI` function. See the [Programmatic Usage guide](/guides/programmatic-playground-cli)
for details on automation and testing.
-->

---
title: वेब इन्स्टन्स
slug: /web-instance
description: 'playground.wordpress.net वरील वेब इंटरफेसचे सविस्तर मार्गदर्शक: डॉक, जतन करणे, सेटिंग्ज आणि साइटची साधने.'
---

# वर्डप्रेस प्लेग्राउंड वेब इन्स्टन्स

<!--
# WordPress Playground web instance
-->

[https://playground.wordpress.net/](https://playground.wordpress.net/) सर्व्हरशिवाय आपल्या ब्राउझरमध्ये वर्डप्रेस चालवते. हे पृष्ठ एक प्लेग्राउंड उघडते, वर्डप्रेस साइट दाखवते आणि साइटची साधने **डॉक (Dock)** मध्ये ठेवते.

![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)

डॉकमध्ये एक ॲड्रेस फील्ड, जतन स्थिती, लेआउट नियंत्रणे आणि प्लेग्राउंड्स तयार करणे, जतन करणे, तपासणे आणि निर्यात करणे ह्यासाठीचे पर्याय असतात.

<!--
[https://playground.wordpress.net/](https://playground.wordpress.net/) runs
WordPress in your browser without a server. The page opens a Playground, shows
the WordPress site, and keeps the site tools in the **Dock**.

![The Playground web instance with the Dock visible at the bottom of the page](/img/dock/dock-overview.webp)

The Dock has an address field, a save status, layout controls, and destinations for creating, storing, inspecting, and exporting Playgrounds.
-->

## प्लेग्राउंड आपल्या गरजेनुसार बदला {#customize-playground}

<!--
## Customize Playground
-->

डॉकमध्ये हे पर्याय आहेत:

- **New**: ब्लूप्रिंट गॅलरी, सार्वजनिक ब्लूप्रिंट URL, नवीन ब्लूप्रिंट, पुल रिक्वेस्ट प्रिव्ह्यू, गिटहब रिपॉझिटरी किंवा आयात केलेल्या `.zip` फाइलमधून सुरुवात करा.
- **Playgrounds**: अलीकडील आणि जतन केलेल्या प्लेग्राउंड्समध्ये बदल करा.
- **Blueprint**: सध्याचे ब्लूप्रिंट पाहा, संपादित करा, निर्यात करा आणि चालवा.
- **Site Settings**: वर्डप्रेस आवृत्ती, PHP आवृत्ती, भाषा, नेटवर्किंग आणि मल्टीसाइट कॉन्फिगर करा.
- **Database**: SQLite डेटाबेस तपासा किंवा डाउनलोड करा आणि डेटाबेस साधने उघडा.
- **Files**: वर्डप्रेस फाइलसिस्टममधील फाइल्स पाहा आणि संपादित करा.
- **Logs**: PHP त्रुटी, इशारे आणि सूचना तपासा.
- **Export**: `.zip` डाउनलोड करा, मूळ सेटअप लिंक कॉपी करा किंवा निवडलेल्या फाइल्स गिटहब पुल रिक्वेस्टमध्ये निर्यात करा.

<!--
The Dock includes these destinations:

- **New**: Start from the Blueprint gallery, a public Blueprint URL, a new
  Blueprint, a pull request preview, a GitHub repository, or an imported `.zip`
  file.
- **Playgrounds**: Switch between recent and saved Playgrounds.
- **Blueprint**: View, edit, export, and run the current Blueprint.
- **Site Settings**: Configure WordPress version, PHP version, language,
  networking, and multisite.
- **Database**: Inspect or download the SQLite database and open database tools.
- **Files**: Browse and edit files in the WordPress filesystem.
- **Logs**: Inspect PHP errors, warnings, and notices.
- **Export**: Download a `.zip`, copy the original setup link, or export selected
  files to a GitHub pull request.
-->

## वर्डप्रेसमध्ये फिरा {#navigate-inside-wordpress}

<!--
## Navigate inside WordPress
-->

सध्याच्या वर्डप्रेस साइटमधील एखादा पाथ उघडण्यासाठी डॉकमधील ॲड्रेस फील्ड वापरा. उदाहरणार्थ, डॅशबोर्ड उघडण्यासाठी `/wp-admin/` किंवा प्लगइन्स स्क्रीन उघडण्यासाठी `/wp-admin/plugins.php` टाका. **Refresh page** सध्याचा वर्डप्रेस पाथ पुन्हा लोड करते.

वर्डप्रेस आवृत्ती, PHP आवृत्ती, प्लगइन, थीम किंवा ब्लूप्रिंट अशा विशिष्ट सेटअपसह प्लेग्राउंड उघडण्यासाठी आपण [Query Params API](/developers/apis/query-api/) देखील वापरू शकता.

<!--
Use the Dock address field to open a path inside the current WordPress site.
For example, enter `/wp-admin/` to open the dashboard or
`/wp-admin/plugins.php` to open the Plugins screen. **Refresh page** reloads
the current WordPress path.

You can also use the [Query Params API](/developers/apis/query-api/) to open Playground with a specific setup, such as a WordPress version, PHP version, plugin, theme, or Blueprint.
-->

## जतन स्थिती समजून घ्या {#understand-the-save-status}

<!--
## Understand the save status
-->

ॲड्रेस फील्डशेजारील स्थिती सध्याचे प्लेग्राउंड कसे जतन केले आहे ते सांगते:

- **Autosaved** म्हणजे प्लेग्राउंड ह्या ब्राउझरमध्ये जतन केलेले आहे आणि **Your Playgrounds** मधून परत मिळवता येते. प्लेग्राउंड अलीकडील जास्तीत जास्त पाच आपोआप जतन केलेल्या प्रती ठेवते.
- **Saved** म्हणजे प्लेग्राउंड ब्राउझर स्टोरेजमध्ये कायमस्वरूपी जतन केले आहे किंवा स्थानिक डिरेक्टरीमध्ये जतन केले आहे.
- **Unsaved** म्हणजे प्लेग्राउंड जतन केलेले नाही. `?storage=temp` सह तात्पुरते प्लेग्राउंड्स टॅब बंद केल्यावर किंवा रिफ्रेश केल्यावर नष्ट होतात.

**Store permanently** उघडण्यासाठी **Autosaved** किंवा **Unsaved** वर क्लिक करा.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Store permanently आपोआप जतन झालेले प्लेग्राउंड ब्राउझर स्टोरेजमध्ये ठेवू शकते, त्यामुळे जुन्या आपोआप जतन केलेल्या प्रती हटवल्या जाताना ते हटवले जात नाही. File System Access API ला सपोर्ट करणाऱ्या ब्राउझर्समध्ये ते प्लेग्राउंड स्थानिक डिरेक्टरीमध्येही जतन करू शकते.

ब्राउझर स्टोरेज शेवटी ब्राउझरचाच भाग असते. स्टोरेजची जागा कमी पडल्यास किंवा गोपनीयता सेटिंग्जमुळे ब्राउझर जतन केलेला डेटा काढून टाकू शकतो. कुठेही वापरता येणारा बॅकअप हवा असल्यास ZIP निर्यात करा.

<!--
The status next to the address field tells you how the current Playground is stored:

- **Autosaved** means the Playground is stored in this browser and can be recovered from **Your Playgrounds**. Playground keeps up to five recent autosaves.
- **Saved** means the Playground was stored permanently in browser storage or saved to a local directory.
- **Unsaved** means the Playground has not been saved. Temporary Playgrounds, including `?storage=temp`, are lost when the tab is closed or refreshed.

Click **Autosaved** or **Unsaved** to open **Store permanently**.

![The Store permanently pane with browser storage selected](/img/dock/store-permanently-browser.webp)

Store permanently can keep an autosaved Playground in browser storage so autosave pruning no longer removes it. In browsers that support the File System Access API, it can also save the Playground to a local directory.

Browser storage still belongs to the browser. The browser may remove stored data when storage pressure or privacy settings require it. Export a ZIP when you need a portable backup.
-->

## प्लेग्राउंड सुरू करा {#start-a-playground}

<!--
## Start a Playground
-->

डॉकमधील **New** वर क्लिक करून **New Playground** उघडा. ह्या पॅनमध्ये **Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**, **From GitHub** आणि **Import zip** हे पर्याय आहेत.

![The New Playground pane with the Blueprint gallery selected](/img/dock/dock-new-playground.webp)

ब्लूप्रिंट गॅलरीची सुरुवात **Vanilla WordPress** ने होते, जे स्वच्छ वर्डप्रेस इन्स्टॉलेशन तयार करते. **From a URL** सार्वजनिक ब्लूप्रिंट URL उघडते. **Write a Blueprint** नवीन ब्लूप्रिंटसाठी एडिटर उघडते. **Import zip** प्लेग्राउंडमधून निर्यात केलेली ZIP पुनर्संचयित करते.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)

<!--
Open **New Playground** from the Dock by clicking **New**. The pane contains
**Blueprint gallery**, **From a URL**, **Write a Blueprint**, **Preview a PR**,
**From GitHub**, and **Import zip**.

![The New Playground pane with the Blueprint gallery selected](/img/dock/dock-new-playground.webp)

The Blueprint gallery starts with **Vanilla WordPress**, which creates a clean
WordPress install. **From a URL** opens a public Blueprint URL. **Write a
Blueprint** opens an editor for a new Blueprint. **Import zip** restores a ZIP
exported from Playground.

![The New Playground pane with Import zip selected](/img/dock/dock-new-playground-import-zip.webp)
-->

## अलीकडील आणि जतन केलेल्या प्लेग्राउंड्सकडे परत जा {#return-to-recent-and-saved-playgrounds}

<!--
## Return to recent and saved Playgrounds
-->

डॉकमधील **Playgrounds** वर क्लिक करून **Your Playgrounds** उघडा. त्यात सध्याचे प्लेग्राउंड, अलीकडील आपोआप जतन केलेल्या प्रती आणि आपण कायमस्वरूपी जतन केलेले प्लेग्राउंड्स दिसतात.

![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)

आपोआप जतन केलेले प्लेग्राउंड्स हे पुनर्प्राप्तीचे टप्पे (recovery points) आहेत. प्लेग्राउंड अलीकडील जास्तीत जास्त पाच आपोआप जतन केलेल्या प्रती ठेवते. त्यापैकी एखादे जतन केलेले प्लेग्राउंड म्हणून ठेवण्यासाठी **Store permanently** वापरा.

<!--
Open **Your Playgrounds** from the Dock by clicking **Playgrounds**. It lists the current Playground, recent autosaves, and Playgrounds you saved permanently.

![The Your Playgrounds pane with the current Playground](/img/dock/your-playgrounds.webp)

Autosaved Playgrounds are recovery points. Playground retains up to five recent
autosaves. Use **Store permanently** to keep one as a saved Playground.
-->

## साइट सेटिंग्ज बदला {#change-site-settings}

<!--
## Change site settings
-->

रनटाइम आणि वर्डप्रेस सेटअपचे पर्याय बदलण्यासाठी **Site Settings** उघडा.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

PHP आवृत्ती आणि नेटवर्किंग आधीपासून जतन केलेल्या प्लेग्राउंडवर लागू करता येतात. वर्डप्रेस आवृत्ती, भाषा आणि मल्टीसाइट वर्डप्रेस इन्स्टॉलेशनच बदलतात, त्यामुळे त्यांसाठी नवीन प्लेग्राउंड लागते.

संपादित केलेले ब्लूप्रिंट चालवल्यावर जतन केलेले आणि आपोआप जतन झालेले प्लेग्राउंड्स तसेच राहतात. मात्र तात्पुरते प्लेग्राउंड हटवले जाते, कारण नवीन रन नव्या सेटअपपासून सुरू होतो.

<!--
Open **Site Settings** to change runtime and WordPress setup options.

![The Site Settings pane](/img/dock/dock-site-settings.webp)

PHP version and networking can be applied to an existing stored Playground. WordPress version, language, and multisite change the WordPress installation itself, so they require a fresh Playground.

Running an edited Blueprint keeps stored and autosaved Playgrounds. It discards a temporary Playground because the new run starts from a fresh setup.
-->

## सध्याचे ब्लूप्रिंट तपासा {#inspect-the-current-blueprint}

<!--
## Inspect the current Blueprint
-->

सध्याच्या प्लेग्राउंडचे ब्लूप्रिंट पाहण्यासाठी आणि संपादित करण्यासाठी **Blueprint** उघडा.

![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)

एडिटर संपादित केलेले ब्लूप्रिंट नवीन प्लेग्राउंडमध्ये चालवू शकतो. जतन केलेल्या किंवा आपोआप जतन झालेल्या प्लेग्राउंडसाठी, मूळ प्लेग्राउंड **Your Playgrounds** मध्ये उपलब्ध राहते.

<!--
Open **Blueprint** to view and edit the Blueprint for the current Playground.

![The Blueprint editor pane](/img/dock/dock-current-blueprint.webp)

The editor can run the edited Blueprint in a new Playground. For a stored or autosaved Playground, the original Playground remains available in **Your Playgrounds**.
-->

## फाइल्स, डेटाबेस आणि लॉग्ज तपासा {#inspect-files-database-and-logs}

<!--
## Inspect files, database, and logs
-->

सध्याच्या प्लेग्राउंडमधील फाइल्स पाहण्यासाठी आणि संपादित करण्यासाठी **Files** उघडा.

![The Files pane with a WordPress file selected](/img/dock/files.webp)

डेटाबेस साधने वापरण्यासाठी किंवा SQLite डेटाबेस डाउनलोड करण्यासाठी **Database** उघडा.

![The Database pane](/img/dock/database.webp)

PHP त्रुटी, इशारे आणि सूचना तपासण्यासाठी **Logs** उघडा.

![The PHP error log pane](/img/dock/logs.webp)

<!--
Open **Files** to browse and edit the current Playground files.

![The Files pane with a WordPress file selected](/img/dock/files.webp)

Open **Database** to use database tools or download the SQLite database.

![The Database pane](/img/dock/database.webp)

Open **Logs** to inspect PHP errors, warnings, and notices.

![The PHP error log pane](/img/dock/logs.webp)
-->

## निर्यात करा आणि शेअर करा {#playground-options-menu}

<!--
## Export and share {#playground-options-menu}
-->

सध्याचे प्लेग्राउंड डाउनलोड किंवा शेअर करण्यासाठी **Export** उघडा.

![The Export pane](/img/dock/dock-export-playground.webp)

**Download as .zip** सध्याच्या फाइल्स, डेटाबेस, प्लगइन्स, थीम्स, अपलोड्स आणि बदल निर्यात करते. ही ZIP नंतर **New → Import zip** वापरून पुनर्संचयित करता येते.

**Copy original setup link** फक्त मूळ सेटअप पुन्हा तयार करणारी लिंक कॉपी करते. प्लेग्राउंड सुरू झाल्यानंतर केलेले बदल त्यात समाविष्ट नसतात.

**Export to GitHub** सध्याच्या प्लेग्राउंडमधील निवडलेल्या फाइल्ससह पुल रिक्वेस्ट तयार करू शकते.

<!--
Open **Export** to download or share the current Playground.

![The Export pane](/img/dock/dock-export-playground.webp)

**Download as .zip** exports the current files, database, plugins, themes, uploads, and edits. The ZIP can be restored later with **New → Import zip**.

**Copy original setup link** copies a link that recreates only the original
setup. It does not include edits made after the Playground started.

**Export to GitHub** can create a pull request with selected files from the current Playground.
-->

## डॉकचा लेआउट बदला {#change-the-dock-layout}

<!--
## Change the Dock layout
-->

डॉक तरंगत्या पॅनेलच्या (floating panel) स्वरूपात किंवा पूर्ण रुंदीच्या बारच्या स्वरूपात दाखवता येतो. लेआउट बदलण्यासाठी **Full width** वापरा.

| तरंगता (Floating)                                          | पूर्ण रुंदी (Full width)                                      |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| ![The default floating Dock](/img/dock/dock-overview.webp) | ![The full-width Dock layout](/img/dock/dock-full-width.webp) |

डॉक फक्त ॲड्रेस फील्ड आणि जतन स्थितीपुरता लहान करण्यासाठी **Hide tools** वापरा. साधनांची ओळ पुन्हा उघडण्यासाठी **Show tools** वापरा.

![The Playground with Dock tools hidden](/img/dock/dock-hidden-tools.webp)

डेस्कटॉपवर आपण तरंगता डॉक ओढून हलवू शकता. तो डाव्या किंवा उजव्या कडेपलीकडे ओढल्यास तो कोपऱ्यातील लाँचरमध्ये दुमडला जातो; डॉक परत आणण्यासाठी लाँचरवर क्लिक करा.

![The Dock folded into the corner launcher](/img/dock/dock-corner-launcher.webp)

अरुंद स्क्रीनवर डॉक पूर्ण रुंदीचा मोबाइल लेआउट वापरतो.

![The Dock on a mobile viewport](/img/dock/dock-mobile.webp)

<!--
The Dock can be shown as a floating panel or full-width bar. Use **Full width** to switch layouts.

| Floating                                                   | Full width                                                    |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| ![The default floating Dock](/img/dock/dock-overview.webp) | ![The full-width Dock layout](/img/dock/dock-full-width.webp) |

Use **Hide tools** to collapse the Dock to its address field and save status.
Use **Show tools** to reopen the tool row.

![The Playground with Dock tools hidden](/img/dock/dock-hidden-tools.webp)

You can drag the floating Dock on desktop. Drag it past the left or right edge
to fold it into a corner launcher, then click the launcher to restore the Dock.

![The Dock folded into the corner launcher](/img/dock/dock-corner-launcher.webp)

On narrow screens, the Dock uses a full-width mobile layout.

![The Dock on a mobile viewport](/img/dock/dock-mobile.webp)
-->

<div class="callout callout-warning">

https://playground.wordpress.net ही साइट समुदायाच्या मदतीसाठी उपलब्ध आहे, पण वापरकर्त्यांची संख्या खूप वाढल्यास ती पुढेही चालू राहील ह्याची कोणतीही हमी नाही.

आपल्याला निश्चित उपलब्धता हवी असल्यास, [आपले स्वतःचे वर्डप्रेस प्लेग्राउंड होस्ट करा](/developers/architecture/host-your-own-playground).

</div>

<!--
<div class="callout callout-warning">

The site at https://playground.wordpress.net is there to support the community, but there are no guarantees it will continue to work if the traffic grows significantly.

If you need certain availability, you should [host your own WordPress Playground](/developers/architecture/host-your-own-playground).

</div>
-->

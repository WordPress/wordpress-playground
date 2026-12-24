---
title: Sites API
slug: /developers/apis/sites-api
description: JavaScript मधून प्लेग्राउंड साईट्स व्यवस्थापित करा — playground.wordpress.net वरील वर्डप्रेस इन्स्टन्सेसची यादी पाहा, ते तयार करा, जतन करा, बदला आणि कॉनफिगर करा.
---

Sites API हे [playground.wordpress.net](https://playground.wordpress.net) द्वारे उपलब्ध करून दिलेले एक JavaScript API आहे. ते डॉकच्या **Playgrounds** पेनमध्ये दिसणाऱ्या वर्डप्रेस साईट्स व्यवस्थापित करते: अलीकडील ऑटोसेव्ह्स, ब्राउझरमध्ये कायमस्वरूपी जतन केलेले प्लेग्राउंड्स, लोकल-डिरेक्टरी प्लेग्राउंड्स आणि तात्पुरते प्लेग्राउंड्स.

<!--
The Sites API is a JavaScript API exposed by [playground.wordpress.net](https://playground.wordpress.net). It manages the WordPress sites shown in the Dock's **Playgrounds** pane: recent autosaves, permanently stored browser Playgrounds, local-directory Playgrounds, and temporary Playgrounds.
-->

हे API `window.playgroundSites` ग्लोबलद्वारे वापरता येते. पृष्ठ लोड होण्याच्या पहिल्या काही क्षणांत `window.playgroundSites` सेट केलेले नसते. ते दिसेपर्यंत थांबा, आणि सक्रिय प्लेग्राउंड क्लायंटची गरज असलेले API कॉल्स करण्यापूर्वी [`isReady()`](#isready) कॉल करा.

<!--
The API is reached through the `window.playgroundSites` global. `window.playgroundSites` is not assigned during the first moments of page load. Wait for it to appear, then call [`isReady()`](#isready) before making API calls that need the active Playground client.
-->

<div class="callout callout-info">

Sites API प्लेग्राउंड वेबसाईट ॲप्लिकेशनसोबत येते, `@wp-playground/client` लायब्ररीसोबत नाही. ते टॉप-लेव्हल पृष्ठावर (`/`) उपलब्ध असते, `/remote.html` वर नाही. आपण `startPlaygroundWeb` वापरून प्लेग्राउंड आपल्या स्वतःच्या पृष्ठात एम्बेड केल्यास, आपला iframe पॅरेंट पृष्ठाला `window.playgroundSites` उपलब्ध करून देणार नाही — थेट नियंत्रणासाठी त्याऐवजी [JavaScript API](/developers/apis/javascript-api/) वापरा.

</div>

<!--
<div class="callout callout-info">

The Sites API ships with the Playground website application, not with the `@wp-playground/client` library. It is exposed on the top-level page (`/`), not on `/remote.html`. If you embed Playground via `startPlaygroundWeb` into your own page, your iframe won't expose `window.playgroundSites` to the parent — use the [JavaScript API](/developers/apis/javascript-api/) for direct control instead.

</div>
-->

## झटपट सुरुवात {#quick-start}

<!--
## Quick start
-->

[playground.wordpress.net](https://playground.wordpress.net) उघडा, वर्डप्रेस लोड होईपर्यंत थांबा, आणि नंतर DevTools मध्ये हे चालवा:

<!--
Open [playground.wordpress.net](https://playground.wordpress.net), wait for WordPress to load, then run this in DevTools:
-->

```javascript
await playgroundSites.isReady();

playgroundSites.list();
// → [{ slug: 'calm-sunny-park', name: 'Calm Sunny Park', storage: 'opfs', persistence: 'autosave', isActive: true }]

await playgroundSites.keep(undefined, 'My demo site');
// The active autosave is now a permanently saved browser Playground.

const client = playgroundSites.getClient();
await client.listFiles('/wordpress');
```

ब्राउझर स्टोरेज आणि सेव्हिंग उपलब्ध असल्यास, नव्या भेटीत सहसा एक ऑटोसेव्ह केलेले ब्राउझर प्लेग्राउंड तयार होते. पृष्ठ रिफ्रेश केल्यावर किंवा टॅब बंद केल्यावर नष्ट होणारे प्लेग्राउंड हवे असल्यास `?storage=temp` किंवा [`createNewTemporarySite()`](#createnewtemporarysiteslug-settings) वापरा.

<!--
A fresh visit normally creates an autosaved browser Playground when browser storage and saving are available. Use `?storage=temp` or [`createNewTemporarySite()`](#createnewtemporarysiteslug-settings) when you need a Playground that is discarded on page refresh or tab close.
-->

## स्टोरेज आणि पर्सिस्टन्स {#storage-and-persistence}

<!--
## Storage and persistence
-->

प्रत्येक साईटचा एक स्टोरेज बॅकएंड असतो. जतन केलेल्या साईट्सचे पर्सिस्टन्स लाइफसायकलही असते.

<!--
Every site has a storage backend. Stored sites also have a persistence lifecycle.
-->

| फील्ड         | मूल्य       | अर्थ                                                                               |
| ------------- | ----------- | ---------------------------------------------------------------------------------- |
| `storage`     | `temporary` | फक्त मेमरीमध्ये. ब्राउझर रिफ्रेश केल्यावर किंवा टॅब बंद केल्यावर नष्ट होते.        |
| `storage`     | `opfs`      | ब्राउझरच्या Origin Private File System मध्ये जतन केलेले.                           |
| `storage`     | `local-fs`  | File System Access API द्वारे लोकल डिरेक्टरीमध्ये जतन केलेले.                      |
| `persistence` | `autosave`  | जतन केलेला रिकव्हरी पॉइंट. प्लेग्राउंड सर्वात अलीकडील पाच ऑटोसेव्ह्स ठेवते.        |
| `persistence` | `explicit`  | वापरकर्ता किंवा API ते डिलीट करेपर्यंत कायमस्वरूपी ठेवलेले जतन केलेले प्लेग्राउंड. |

<!--
| Field         | Value       | Meaning                                                                   |
| ------------- | ----------- | ------------------------------------------------------------------------- |
| `storage`     | `temporary` | In-memory only. It is discarded on browser refresh or tab close.          |
| `storage`     | `opfs`      | Stored in the browser's Origin Private File System.                       |
| `storage`     | `local-fs`  | Stored in a local directory through the File System Access API.           |
| `persistence` | `autosave`  | A stored recovery point. Playground keeps the five most recent autosaves. |
| `persistence` | `explicit`  | A stored Playground kept permanently until the user or API deletes it.    |
-->

तात्पुरते प्लेग्राउंड्स `persistence` दाखवत नाहीत, कारण त्यांच्यासाठी जतन करण्यासारखे स्टोरेज लाइफसायकल नसते.

<!--
Temporary Playgrounds do not report `persistence` because there is no stored lifecycle to preserve.
-->

## साईट्स तयार करणे आणि बदलणे {#creating-and-switching-sites}

<!--
## Creating and switching sites
-->

### `createNewTemporarySite(slug?, settings?)`

एक नवी तात्पुरती साईट तयार करते आणि तिच्यावर स्विच करते. साईट बूट झाल्यावर ती नव्या साईटच्या slug सह रिझॉल्व होते.

<!--
Creates a new temporary site and switches to it. Resolves with the new site's slug once it has booted.
-->

```typescript
createNewTemporarySite(
	slug?: string,
	settings?: {
		phpVersion?: string; // e.g. '8.4'
		wpVersion?: string; // e.g. '6.8', 'latest', 'nightly', 'beta'
		networking?: boolean;
		language?: string; // e.g. 'pl_PL'
		multisite?: boolean;
	}
): Promise<string>;
```

प्रत्येक सेटिंग त्याच नावाच्या [Query API](/developers/apis/query-api) पॅरामीटरशी जुळते; फक्त `phpVersion` हे `php` शी आणि `wpVersion` हे `wp` शी जुळते. `plugin`, `theme` किंवा `blueprint-url` सारखे Query API चे इतर पर्याय इथे स्वीकारले जात नाहीत.

<!--
Each setting corresponds to an equivalent [Query API](/developers/apis/query-api) parameter of the same name, with `phpVersion` mapped to `php` and `wpVersion` mapped to `wp`. Other Query API options like `plugin`, `theme`, or `blueprint-url` are not accepted here.
-->

### `createNewSavedSite(slug?, settings?, options?)`

ब्राउझरमध्ये जतन होणारी एक नवी साईट तयार करते आणि तिच्यावर स्विच करते. `options.persistence` हे `autosave` नसल्यास, साईट explicit सेव्ह म्हणून सुरू होते.

<!--
Creates a new browser-stored site and switches to it. The site starts as an explicit save unless `options.persistence` is `autosave`.
-->

```typescript
createNewSavedSite(
	slug?: string,
	settings?: {
		phpVersion?: string;
		wpVersion?: string;
		networking?: boolean;
		language?: string;
		multisite?: boolean;
	},
	options?: {
		persistence?: 'autosave' | 'explicit';
		updateUrl?: boolean;
		excludeFromPruning?: string[];
	}
): Promise<string>;
```

ह्या मेथडने तयार केलेल्या ऑटोसेव्ह साईट्सनाही, UI ने तयार केलेल्या ऑटोसेव्ह्सप्रमाणेच, शेवटच्या पाच ऑटोसेव्ह्स ठेवण्याचा नियम लागू होतो.

<!--
Autosaved sites created through this method participate in the same last-five autosave pruning as autosaves created by the UI.
-->

### `setActiveSite(slug, options?)`

दुसऱ्या साईटवर स्विच करते आणि ती बूट करते. साईट तयार झाल्यावर रिझॉल्व होते, किंवा ती बूट होण्यात अपयशी ठरल्यास रिजेक्ट होते. साईट आधीच सक्रिय असल्यास लगेच रिझॉल्व होते.

<!--
Switches to a different site and boots it. Resolves when the site is ready or rejects if it fails to boot. Resolves immediately if the site is already active.
-->

```typescript
setActiveSite(
	siteSlug: string,
	options?: { updateUrl?: boolean }
): Promise<void>;
```

## साईटची स्थिती वाचणे {#reading-site-state}

<!--
## Reading site state
-->

### `list()`

सक्रिय साईटसह सर्व ज्ञात साईट्स परत देते.

<!--
Returns every known site, including the active one.
-->

```typescript
list(): Array<{
	slug: string;
	name: string;
	storage: 'temporary' | 'opfs' | 'local-fs';
	persistence?: 'autosave' | 'explicit';
	isActive: boolean;
}>;
```

### `getClient()`

सक्रिय साईटसाठी [`PlaygroundClient`](/developers/apis/javascript-api/playground-api-client) परत देते, किंवा साईट अस्तित्वात असूनही अजून बूट होणे पूर्ण झाले नसल्यास `undefined` परत देते. कोणतीही साईट निवडलेली नसल्यास एरर थ्रो करते, आणि असे फक्त पृष्ठ लोड होण्याच्या अगदी सुरुवातीलाच होते.

<!--
Returns the [`PlaygroundClient`](/developers/apis/javascript-api/playground-api-client) for the active site, or `undefined` if the site exists but has not finished booting yet. Throws if no site is selected at all, which only happens very early in page load.
-->

```typescript
getClient(): PlaygroundClient | undefined;
```

### `isReady()`

सक्रिय साईट पूर्णपणे बूट होऊन तिचा `PlaygroundClient` API कॉल्ससाठी तयार झाल्यावर रिझॉल्व होते. साईट बूट होण्यात अपयशी ठरल्यास रिजेक्ट होते.

<!--
Resolves once the active site is fully booted and its `PlaygroundClient` is ready for API calls. Rejects if the site fails to boot.
-->

पृष्ठ लोड होणे पूर्ण होण्यापूर्वी चालणाऱ्या स्क्रिप्ट्ससाठी, आधी `window.playgroundSites` दिसेपर्यंत थांबा:

<!--
For scripts that run before the page has finished loading, wait for `window.playgroundSites` to appear first:
-->

```javascript
await new Promise((resolve) => {
	const id = setInterval(() => {
		if (window.playgroundSites) {
			clearInterval(id);
			resolve();
		}
	}, 50);
});
await window.playgroundSites.isReady();
```

```typescript
isReady(): Promise<void>;
```

## साईट्स जतन करणे आणि ठेवणे {#persisting-and-keeping-sites}

<!--
## Persisting and keeping sites
-->

वेगळे नमूद केलेले नसल्यास, ह्या मेथड्स आधीच जतन केलेल्या साईट्सवर कॉल करणे सुरक्षित आहे.

<!--
These methods are safe to call on already-stored sites unless noted otherwise.
-->

### `autosaveTemporarySite(slug?, options?)`

तात्पुरते प्लेग्राउंड ब्राउझर स्टोरेजमध्ये ऑटोसेव्ह म्हणून जतन करते. ते साईटचा slug आणि स्टोरेज बॅकएंड परत देते. साईट आधीच जतन केलेली असल्यास, फाईल्स कॉपी न करता ते सध्याचे स्टोरेज परत देते.

<!--
Persists a temporary Playground into browser storage as an autosave. It returns the site's slug and storage backend. If the site is already stored, it returns the current storage without copying files.
-->

```typescript
autosaveTemporarySite(
	slug?: string,
	options?: {
		updateUrl?: boolean;
		excludeFromPruning?: string[];
	}
): Promise<{ slug: string; storage: 'opfs' | 'local-fs' }>;
```

### `keep(slug?, name?)`

ऑटोसेव्ह केलेले प्लेग्राउंड explicit जतन केलेले प्लेग्राउंड म्हणून चिन्हांकित करते. हे फक्त लाइफसायकल मेटाडेटा बदलते. ते फाईल्स कॉपी करत नाही, स्टोरेज बॅकएंड बदलत नाही किंवा साईट रीबूट करत नाही.

<!--
Marks an autosaved Playground as an explicit saved Playground. This changes lifecycle metadata only. It does not copy files, change storage backends, or reboot the site.
-->

```typescript
keep(slug?: string, name?: string): Promise<void>;
```

### `saveInBrowser(name?)`

सक्रिय तात्पुरती साईट OPFS मध्ये जतन करते. ऑटोसेव्ह केलेल्या साईटवर कॉल केल्यास, ती साईट explicit जतन केलेले प्लेग्राउंड म्हणून ठेवते.

<!--
Persists the active temporary site to OPFS. When called on an autosaved site, it keeps that site as an explicit saved Playground.
-->

```typescript
saveInBrowser(
	name?: string
): Promise<{ slug: string; storage: 'opfs' | 'local-fs' }>;
```

### `saveToLocalFileSystem(name?, localFsHandle?)`

सक्रिय तात्पुरती किंवा ऑटोसेव्ह केलेली साईट लोकल डिरेक्टरीमध्ये जतन करते. `localFsHandle` दिलेले नसल्यास, वापरकर्त्याला डिरेक्टरी निवडायला सांगते. ह्यासाठी File System Access API आवश्यक आहे, त्यामुळे उपलब्धता ब्राउझर आणि प्लॅटफॉर्मवर अवलंबून असते.

<!--
Persists the active temporary or autosaved site to a local directory. Prompts the user to pick a directory when `localFsHandle` is omitted. Requires the File System Access API, so availability depends on the browser and platform.
-->

```typescript
saveToLocalFileSystem(
	name?: string,
	localFsHandle?: FileSystemDirectoryHandle
): Promise<{ slug: string; storage: 'opfs' | 'local-fs' }>;
```

## जतन केलेली साईट बदलणे {#modifying-a-stored-site}

<!--
## Modifying a stored site
-->

तात्पुरत्या साईटवर कॉल केल्यास ह्या मेथड्स एरर थ्रो करतात.

<!--
These methods throw when called on a temporary site.
-->

### `rename(newName, slug?)`

सक्रिय साईटचे, किंवा `slug` ने ओळखल्या जाणाऱ्या साईटचे नाव बदलते.

<!--
Renames the active site, or the site identified by `slug`.
-->

```typescript
rename(newName: string, slug?: string): Promise<void>;
```

### `setPhpVersion(version)`

सक्रिय जतन केलेल्या साईटची PHP आवृत्ती बदलते आणि ती रीबूट करते. नव्या साईटसाठी PHP आवृत्ती निवडायची असल्यास, त्याऐवजी `createNewTemporarySite()` किंवा `createNewSavedSite()` ला `phpVersion` द्या.

<!--
Changes the PHP version of the active stored site and reboots it. To pick a PHP version for a fresh site, pass `phpVersion` to `createNewTemporarySite()` or `createNewSavedSite()` instead.
-->

```typescript
setPhpVersion(version: string): Promise<void>;
```

`version` हे [`AllPHPVersion`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts) युनियनमधील कोणतेही मूल्य स्वीकारते. PHP आवृत्त्या येत-जात असल्याने सपोर्ट असलेली यादी बदलत राहते — सध्याच्या यादीसाठी लिंक केलेला सोर्स पाहा.

<!--
`version` accepts any value from the [`AllPHPVersion`](https://github.com/WordPress/wordpress-playground/blob/trunk/packages/php-wasm/universal/src/lib/supported-php-versions.ts) union. The supported list evolves as PHP releases come and go — see the linked source for the current set.
-->

### `setNetworking(enabled)`

सक्रिय जतन केलेल्या साईटसाठी बाहेरील नेटवर्क ॲक्सेस सक्षम किंवा बंद करते आणि ती रीबूट करते.

<!--
Enables or disables outbound network access for the active stored site and reboots it.
-->

```typescript
setNetworking(enabled: boolean): Promise<void>;
```

### `updateRuntimeSettings(settings)`

अस्तित्वात असलेल्या जतन केलेल्या प्लेग्राउंडवर बदलता येणारी रनटाइम सेटिंग्स लागू करते: PHP आवृत्ती आणि नेटवर्किंग. सेटिंग्स आधीच जुळत असल्यास, प्लेग्राउंड सध्याचे वर्डप्रेस पृष्ठ पुन्हा लोड करते.

<!--
Applies the runtime settings that can change on an existing stored Playground: PHP version and networking. If the settings already match, Playground reloads the current WordPress page.
-->

```typescript
updateRuntimeSettings(settings: {
	phpVersion: string;
	networking: boolean;
}): Promise<void>;
```

वर्डप्रेस आवृत्ती, भाषा आणि मल्टिसाईट ही इन्स्टॉलेशन सेटिंग्स आहेत. ती बदलायची असल्यास नवे प्लेग्राउंड तयार करा.

<!--
WordPress version, language, and multisite are installation settings. Create a fresh Playground when those need to change.
-->

### `delete(slug)`

जतन केलेली साईट आणि तिचा जतन केलेला डेटा डिलीट करते. साईट अस्तित्वात नसल्यास किंवा तात्पुरती असल्यास एरर थ्रो करते.

<!--
Deletes a stored site and its persisted data. Throws if the site does not exist or is temporary.
-->

```typescript
delete(siteSlug: string): Promise<void>;
```

## पुढील पावले {#next-steps}

<!--
## Next steps
-->

- [JavaScript API](/developers/apis/javascript-api/playground-api-client) — `getClient()` ने परत दिलेल्या `PlaygroundClient` चा संपूर्ण संदर्भ
- [Query API](/developers/apis/query-api) — नव्या साईटच्या सेटिंग्सशी जुळणारे URL पॅरामीटर्स
- [ब्लूप्रिंट्स](/blueprints) — साईट तयार होताना चालणारा घोषणात्मक साईट सेटअप

<!--
- [JavaScript API](/developers/apis/javascript-api/playground-api-client) — full reference for the `PlaygroundClient` returned by `getClient()`
- [Query API](/developers/apis/query-api) — the URL parameters that mirror new-site settings
- [Blueprints](/blueprints) — declarative site setup that runs when a site is created
-->

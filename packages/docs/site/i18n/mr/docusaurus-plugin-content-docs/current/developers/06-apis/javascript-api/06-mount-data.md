---
title: डेटा माउंट करणे
slug: /developers/apis/javascript-api/mount-data
description: वर्डप्रेस प्लेग्राउंडमध्ये लोकल फोल्डर माउंट करा आणि आपली साईट ब्राउझरच्या OPFS स्टोरेजमध्ये सेव्ह करा, म्हणजे पृष्ठ रीलोड केल्यानंतरही ती परत मिळवता येईल.
---

# डेटा माउंट करणे

<!--
# Mount data
-->

ह्या पृष्ठावरील उदाहरणे [सेल्फ-होस्टेड प्लेग्राउंड](/developers/architecture/host-your-own-playground) वापरतात. प्रत्येक उदाहरण `remote.html` शेजारी HTML फाईल म्हणून सेव्ह करा आणि त्याच ओरिजिनवरून HTTPS वर किंवा localhost वर सर्व्ह करा. दोन्ही उदाहरणे त्या प्लेग्राउंड बिल्डसोबत येणारा क्लायंट लोड करतात.

<!--
The examples on this page use a [self-hosted Playground](/developers/architecture/host-your-own-playground). Save each example as an HTML file next to `remote.html` and serve it from the same origin over HTTPS or on localhost. Both examples load the client bundled with that Playground build.
-->

## ब्राउझरमधून डिरेक्टरी माउंट करा {#mount-a-directory-from-the-browser}

<!--
## Mount a directory from the browser
-->

बटण क्लिकसारख्या युजरच्या कृतीतून `window.showDirectoryPicker()` कॉल करा. परत मिळालेला हँडल `local-fs` डिव्हाइससह `client.mountOpfs()` ला द्या. `opfs-to-memfs` ही दिशा माउंट करताना निवडलेल्या फोल्डरमधील सध्याच्या फाईल्स प्लेग्राउंडमध्ये कॉपी करते. त्यानंतर प्लेग्राउंड त्यातील बदल त्या फोल्डरमध्ये परत सिंक करते, त्यामुळे पिकर उघडताना वाचण्याची आणि लिहिण्याची परवानगी मागा.

<!--
Call `window.showDirectoryPicker()` from a user action, such as a button click. Pass the returned handle to `client.mountOpfs()` with a `local-fs` device. The `opfs-to-memfs` direction copies the selected folder's existing files into Playground on mount. Playground then syncs its changes back to the folder, so request read and write access when opening the picker.
-->

हे उदाहरण [डिरेक्टरी पिकरला सपोर्ट करणाऱ्या](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker#browser_compatibility) ब्राउझरमध्ये थेट उघडा. ब्राउझर्स डिरेक्टरी हँडल्स ते मिळवणाऱ्या ओरिजिनपुरतेच मर्यादित ठेवतात. आपल्या स्वतःच्या डोमेनवर निवडलेला हँडल `https://playground.wordpress.net/remote.html` वरील iframe ला पाठवता येत नाही. आपण `mountOpfs()` कॉल करता तेव्हा iframe सोबतचा संवाद क्लायंट हाताळतो.

<!--
Open the example directly in a browser that [supports the directory picker](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker#browser_compatibility). Browsers restrict directory handles to the origin that obtained them. A handle picked on your own domain cannot be sent to an iframe at `https://playground.wordpress.net/remote.html`. The client handles communication with the iframe when you call `mountOpfs()`.
-->

```html
<!doctype html>
<button id="mount-folder" type="button" disabled>Mount a folder</button>
<pre id="mounted-files"></pre>
<iframe id="wp" title="WordPress Playground" width="100%" height="500"></iframe>

<script type="module">
	import { startPlaygroundWeb } from './client/index.js';

	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: new URL('./remote.html', location.href).href,
	});
	const button = document.getElementById('mount-folder');
	const output = document.getElementById('mounted-files');
	const mountpoint = '/wordpress/wp-content/uploads/markdown';

	button.disabled = false;
	button.addEventListener('click', async () => {
		button.disabled = true;
		try {
			const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
			await client.mountOpfs({
				device: { type: 'local-fs', handle },
				mountpoint,
				initialSyncDirection: 'opfs-to-memfs',
			});
		} catch (error) {
			button.disabled = false;
			if (error.name !== 'AbortError') {
				output.textContent = error.message;
			}
			return;
		}
		const files = await client.listFiles(mountpoint);
		output.textContent = files.join('\n') || 'This folder is empty.';
	});
</script>
```

## ब्राउझरचे OPFS स्टोरेज माउंट करा {#mount-browsers-opfs-storage}

<!--
## Mount browser's OPFS storage
-->

Origin Private File System (OPFS) हे ब्राउझरद्वारे व्यवस्थापित केले जाणारे, एका ओरिजिनपुरते मर्यादित फाईल स्टोरेज आहे. पृष्ठ रीलोड झाल्यानंतरही वर्डप्रेसच्या फाईल्स, प्लगईन्स आणि SQLite डेटाबेस टिकवून ठेवण्यासाठी प्लेग्राउंड ते वापरू शकते. हे स्टोरेज ब्राउझर फोल्डर पिकरशिवाय व्यवस्थापित करतो. साईटचा ब्राउझर डेटा साफ केल्यास तिच्या OPFS फाईल्सही साफ होतात. ब्राउझरचे [स्टोरेज कोटा आणि इव्हिक्शनचे निकष](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) पाहा.

<!--
The Origin Private File System (OPFS) is browser-managed file storage scoped to an origin. Playground can use it to keep WordPress files, plugins, and the SQLite database across page reloads. The browser manages this storage without a folder picker. Clearing the site's browser data also clears its OPFS files. See the browser's [storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).
-->

पहिल्या भेटीत, प्लेग्राउंडला मेमरीमध्ये वर्डप्रेस इन्स्टॉल करू द्या, आणि मग साईट ब्राउझर स्टोरेजमध्ये कॉपी करण्यासाठी `memfs-to-opfs` वापरून OPFS माउंट करा. `flushOpfs()` पूर्ण झाल्यानंतर हे उदाहरण OPFS डिरेक्टरीमध्ये एक मार्कर तयार करते. पुढच्या भेटींमध्ये ते तो मार्कर तपासते आणि तीच डिरेक्टरी `opfs-to-memfs` सह `mounts` मध्ये देते, त्यामुळे प्लेग्राउंड सुरू होतानाच सध्याची साईट लोड करते.

<!--
On the first visit, let Playground install WordPress in memory, then mount OPFS with `memfs-to-opfs` to copy the site into browser storage. The example creates a marker in the OPFS directory after `flushOpfs()` completes. On later visits, it checks for that marker and passes the same directory in `mounts` with `opfs-to-memfs`, so Playground loads the existing site during startup.
-->

```html
<!doctype html>
<p id="storage-status" role="status">Starting WordPress…</p>
<iframe id="wp" title="WordPress Playground" width="100%" height="500"></iframe>

<script type="module">
	import { startPlaygroundWeb } from './client/index.js';

	const siteName = 'mount-data-example-site';
	const opfsRoot = await navigator.storage.getDirectory();
	const savedDirectory = await opfsRoot.getDirectoryHandle(siteName, { create: true });
	const readyFile = '.initial-save-complete';
	let hasSavedSite;

	try {
		await savedDirectory.getFileHandle(readyFile);
		hasSavedSite = true;
	} catch (error) {
		if (error.name !== 'NotFoundError') {
			throw error;
		}
		hasSavedSite = false;
	}

	const mount = {
		device: { type: 'opfs', path: siteName },
		mountpoint: '/wordpress',
		initialSyncDirection: hasSavedSite ? 'opfs-to-memfs' : 'memfs-to-opfs',
	};
	const client = await startPlaygroundWeb({
		iframe: document.getElementById('wp'),
		remoteUrl: new URL('./remote.html', location.href).href,
		scope: siteName,
		blueprint: { login: true, landingPage: '/wp-admin/' },
		mounts: hasSavedSite ? [mount] : [],
		wordpressInstallMode: hasSavedSite
			? 'install-from-existing-files-if-needed'
			: 'download-and-install',
	});

	if (!hasSavedSite) {
		await client.mountOpfs(mount);
		await client.flushOpfs(mount.mountpoint);
		await savedDirectory.getFileHandle(readyFile, { create: true });
	}

	document.getElementById('storage-status').textContent = 'WordPress is using browser storage.';
</script>
```

पृष्ठावर **WordPress is using browser storage** असे दिसू लागल्यावर, वर्डप्रेसमध्ये एक पोस्ट प्रकाशित करा आणि एम्बेड करणारे पृष्ठ रीलोड करा. सेव्ह झालेली पोस्ट पाहण्यासाठी **Posts** उघडा. प्लेग्राउंड PHP रिक्वेस्ट्स सर्व्ह करत असताना बदल सिंक करते. प्रलंबित लेखन OPFS पर्यंत पोहोचेपर्यंत आपल्या ॲप्लिकेशनला थांबायचे असल्यास, पुढे जाण्यापूर्वी `await client.flushOpfs('/wordpress')` कॉल करा.

<!--
Once the page says **WordPress is using browser storage**, publish a post in WordPress and reload the embedding page. Open **Posts** to see the saved post. Playground syncs changes as it serves PHP requests. Call `await client.flushOpfs('/wordpress')` when your application needs to wait for pending writes to reach OPFS before continuing.
-->

क्रॉस-ओरिजिन एम्बेडमध्ये, प्लेग्राउंड रनटाइम iframe च्या ब्राउझर स्टोरेजमधून OPFS पाथ उघडते. वरील मार्करची तपासणी एम्बेड करणाऱ्या पृष्ठाचे स्टोरेज वापरते, त्यामुळे दोन्ही पृष्ठांचा ओरिजिन एकच असणे आवश्यक आहे.

<!--
In a cross-origin embed, Playground opens the OPFS path from the runtime iframe's browser storage. The marker check above uses the embedding page's storage, so it requires both pages to share an origin.
-->

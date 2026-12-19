---
title: डेटा माउंट करना
slug: /developers/apis/javascript-api/mount-data
description: WordPress Playground में एक लोकल फ़ोल्डर माउंट करें और अपनी साइट को ब्राउज़र के OPFS स्टोरेज में सेव करें, ताकि पेज रीलोड करने के बाद उसे वापस ला सकें।
---

<!-- # Mount data -->

# डेटा माउंट करना

<!-- The examples on this page use a [self-hosted Playground](/developers/architecture/host-your-own-playground). Save each example as an HTML file next to `remote.html` and serve it from the same origin over HTTPS or on localhost. Both examples load the client bundled with that Playground build. -->

इस पेज के उदाहरण [खुद होस्ट किए गए Playground](/developers/architecture/host-your-own-playground) पर चलते हैं। हर उदाहरण को `remote.html` वाली डायरेक्टरी में एक HTML फ़ाइल के रूप में सेव करें और उसे उसी ओरिजिन से HTTPS पर या localhost पर सर्व करें। दोनों उदाहरण उसी Playground बिल्ड में शामिल क्लाइंट लोड करते हैं।

<!-- ## Mount a directory from the browser -->

## ब्राउज़र से डायरेक्टरी माउंट करना {#mount-a-directory-from-the-browser}

<!-- Call `window.showDirectoryPicker()` from a user action, such as a button click. Pass the returned handle to `client.mountOpfs()` with a `local-fs` device. The `opfs-to-memfs` direction copies the selected folder's existing files into Playground on mount. Playground then syncs its changes back to the folder, so request read and write access when opening the picker. -->

`window.showDirectoryPicker()` को उपयोगकर्ता के किसी एक्शन से कॉल करें, जैसे बटन क्लिक। लौटाए गए हैंडल को `local-fs` डिवाइस के साथ `client.mountOpfs()` में दें। `opfs-to-memfs` दिशा माउंट के समय चुने गए फ़ोल्डर की मौजूदा फ़ाइलें Playground में कॉपी करती है। इसके बाद Playground अपने बदलाव वापस फ़ोल्डर में सिंक करता है, इसलिए पिकर खोलते समय पढ़ने और लिखने, दोनों की अनुमति माँगें।

<!-- Open the example directly in a browser that [supports the directory picker](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker#browser_compatibility). Browsers restrict directory handles to the origin that obtained them. A handle picked on your own domain cannot be sent to an iframe at `https://playground.wordpress.net/remote.html`. The client handles communication with the iframe when you call `mountOpfs()`. -->

उदाहरण को सीधे ऐसे ब्राउज़र में खोलें जो [डायरेक्टरी पिकर को सपोर्ट करता हो](https://developer.mozilla.org/en-US/docs/Web/API/Window/showDirectoryPicker#browser_compatibility)। ब्राउज़र डायरेक्टरी हैंडल को उसी ओरिजिन तक सीमित रखते हैं, जिसने उन्हें हासिल किया था। आपके अपने डोमेन पर चुना गया हैंडल `https://playground.wordpress.net/remote.html` वाले iframe को नहीं भेजा जा सकता। जब आप `mountOpfs()` कॉल करते हैं, तो iframe से बातचीत क्लाइंट संभालता है।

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

<!-- ## Mount browser's OPFS storage -->

## ब्राउज़र का OPFS स्टोरेज माउंट करना {#mount-browsers-opfs-storage}

<!-- The Origin Private File System (OPFS) is browser-managed file storage scoped to an origin. Playground can use it to keep WordPress files, plugins, and the SQLite database across page reloads. The browser manages this storage without a folder picker. Clearing the site's browser data also clears its OPFS files. See the browser's [storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria). -->

Origin Private File System (OPFS) ब्राउज़र द्वारा मैनेज किया जाने वाला फ़ाइल स्टोरेज है, जो एक ओरिजिन तक सीमित होता है। Playground इसका इस्तेमाल WordPress फ़ाइलों, प्लगइन और SQLite डेटाबेस को पेज रीलोड होने के बाद भी बनाए रखने के लिए कर सकता है। ब्राउज़र इस स्टोरेज को बिना किसी फ़ोल्डर पिकर के मैनेज करता है। साइट का ब्राउज़र डेटा मिटाने पर उसकी OPFS फ़ाइलें भी मिट जाती हैं। ब्राउज़र के [स्टोरेज कोटा और डेटा हटाए जाने के नियम](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) देखें।

<!-- On the first visit, let Playground install WordPress in memory, then mount OPFS with `memfs-to-opfs` to copy the site into browser storage. The example creates a marker in the OPFS directory after `flushOpfs()` completes. On later visits, it checks for that marker and passes the same directory in `mounts` with `opfs-to-memfs`, so Playground loads the existing site during startup. -->

पहली बार पेज खोलने पर Playground को WordPress मेमोरी में इंस्टॉल करने दें, फिर साइट को ब्राउज़र स्टोरेज में कॉपी करने के लिए `memfs-to-opfs` के साथ OPFS माउंट करें। `flushOpfs()` पूरा होने के बाद उदाहरण OPFS डायरेक्टरी में एक मार्कर बनाता है। अगली बार पेज खोलने पर यह उस मार्कर की जाँच करता है और उसी डायरेक्टरी को `opfs-to-memfs` के साथ `mounts` में देता है, ताकि Playground स्टार्टअप के दौरान मौजूदा साइट लोड करे।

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

<!-- Once the page says **WordPress is using browser storage**, publish a post in WordPress and reload the embedding page. Open **Posts** to see the saved post. Playground syncs changes as it serves PHP requests. Call `await client.flushOpfs('/wordpress')` when your application needs to wait for pending writes to reach OPFS before continuing. -->

जब पेज पर **WordPress is using browser storage** दिखे, तो WordPress में एक पोस्ट पब्लिश करें और एम्बेड करने वाले पेज को रीलोड करें। सेव की गई पोस्ट देखने के लिए **Posts** खोलें। Playground PHP रिक्वेस्ट सर्व करते समय बदलाव सिंक करता है। अगर आपके ऐप्लिकेशन को आगे बढ़ने से पहले यह इंतज़ार करना हो कि बाकी बदलाव OPFS में लिख दिए जाएँ, तो `await client.flushOpfs('/wordpress')` कॉल करें।

<!-- In a cross-origin embed, Playground opens the OPFS path from the runtime iframe's browser storage. The marker check above uses the embedding page's storage, so it requires both pages to share an origin. -->

क्रॉस-ओरिजिन एम्बेड में Playground OPFS पाथ को रनटाइम iframe के ब्राउज़र स्टोरेज से खोलता है। ऊपर वाली मार्कर जाँच एम्बेड करने वाले पेज का स्टोरेज इस्तेमाल करती है, इसलिए इसके लिए दोनों पेजों का ओरिजिन एक होना ज़रूरी है।

const form = document.querySelector('form');
const input = document.getElementById('pr-number');
const error = document.getElementById('error');
const status = document.getElementById('status');
const link = document.getElementById('destination');
const submit = document.getElementById('submit');
const pullUrl = new URL('pull/', form.querySelector('a').href).href;
const repo = new URL(pullUrl).pathname.split('/')[2];
const inputError = error.textContent;

form.addEventListener('submit', (event) => {
	event.preventDefault();
	showPreviewLink();
});

input.addEventListener('input', () => {
	error.hidden = true;
	link.hidden = true;
});

const pr = new URLSearchParams(window.location.search).get('pr');
if (pr) {
	input.value = pr;
	showPreviewLink();
}

async function showPreviewLink() {
	if (submit.disabled) return;
	const value = input.value.trim();
	let number = value;
	if (value.toLowerCase().startsWith(pullUrl.toLowerCase())) {
		number = value.slice(pullUrl.length).match(/^(\d+)(?:[/?#]|$)/)?.[1];
	}
	if (!/^[1-9]\d*$/.test(number)) {
		error.textContent = inputError;
		error.hidden = false;
		input.focus();
		return;
	}

	error.hidden = true;
	link.hidden = true;
	link.href = new URL(number, pullUrl).href;
	link.textContent = 'View pull request #' + number + ' on GitHub';
	status.textContent = 'Looking for the preview link in the PR comments…';
	submit.disabled = true;
	input.disabled = true;
	try {
		const proxy = new URL('./plugin-proxy.php', window.location.href);
		proxy.search = new URLSearchParams({
			'preview-link': '1',
			repo,
			pr: number,
		});
		const response = await fetch(proxy);
		const result = await response.json();
		if (!response.ok || !result.preview_url) {
			throw new Error('Preview unavailable');
		}
		const destination = new URL(result.preview_url);
		// Use the app on this host, including when testing a self-hosted build.
		const local = new URL('./', window.location.href);
		local.search = destination.search;
		local.hash = destination.hash;
		const params = new URLSearchParams(window.location.search);
		for (const name of ['language', 'mode']) {
			if (params.has(name))
				local.searchParams.set(name, params.get(name));
		}
		window.location.assign(local.href);
	} catch {
		error.textContent =
			'The preview link could not be loaded. The build may still be running, or GitHub may be unavailable. Check the pull request on GitHub, or try again.';
		error.hidden = false;
		link.hidden = false;
	} finally {
		status.textContent = '';
		submit.disabled = false;
		input.disabled = false;
	}
}

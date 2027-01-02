const form = document.querySelector('form');
const input = document.getElementById('pr-number');
const error = document.getElementById('error');
const repo = form.dataset.repo;
const pullUrl = `https://github.com/WordPress/${repo}/pull/`;
const inputError =
	repo === 'gutenberg'
		? 'Please enter a valid Gutenberg PR number or URL.'
		: 'Please enter a valid wordpress-develop PR number or URL.';

form.addEventListener('submit', (event) => {
	event.preventDefault();
	redirectToPreview();
});

input.addEventListener('input', () => {
	error.hidden = true;
});

const pr = new URLSearchParams(window.location.search).get('pr');
if (pr) {
	input.value = pr;
	redirectToPreview();
}

function redirectToPreview() {
	const value = input.value.trim();
	let number = value;

	const isPrNumber = /^[1-9]\d*$/.test(value);
	if (!isPrNumber) {
		try {
			const supplied = new URL(
				/^(?:www\.)?github\.com\//i.test(value)
					? 'https://' + value
					: value
			);
			if (
				['http:', 'https:'].includes(supplied.protocol) &&
				['github.com', 'www.github.com'].includes(
					supplied.hostname.toLowerCase()
				)
			) {
				supplied.protocol = 'https:';
				supplied.hostname = 'github.com';
				if (
					supplied.href
						.toLowerCase()
						.startsWith(pullUrl.toLowerCase())
				) {
					number = supplied.href
						.slice(pullUrl.length)
						.match(/^(\d+)(?:[/?#]|$)/)?.[1];
				}
			}
		} catch {
			// Invalid URLs are handled by the same input error as invalid PR numbers.
		}
	}

	if (!/^[1-9]\d*$/.test(number)) {
		error.textContent = inputError;
		error.hidden = false;
		input.focus();
		return;
	}

	const destination = new URL('./', window.location.href);
	const params = new URLSearchParams(window.location.search);
	for (const name of ['pr', 'core-pr', 'gutenberg-pr', 'gutenberg-branch']) {
		params.delete(name);
	}
	destination.search = params.toString();
	destination.hash = window.location.hash;
	destination.searchParams.set(
		repo === 'gutenberg' ? 'gutenberg-pr' : 'core-pr',
		number
	);
	window.location.assign(destination.href);
}

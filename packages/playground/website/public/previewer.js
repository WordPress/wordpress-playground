const link = document.querySelector('main a');
const pr = new URLSearchParams(window.location.search).get('pr')?.trim() || '';
const pullUrl = new URL('pull/', link.href).href;
const prNumber = /^\d+$/.test(pr)
	? pr
	: pr.toLowerCase().startsWith(pullUrl.toLowerCase())
		? pr.slice(pullUrl.length).match(/^(\d+)(?:[/?#]|$)/)?.[1]
		: undefined;

if (prNumber) {
	link.href = new URL(prNumber, pullUrl).href;
	link.textContent = 'View pull request #' + prNumber + ' on GitHub';
}

const redirect = document.getElementById('redirect');
const countdown = redirect.querySelector('span');
let seconds = 10;
countdown.textContent = seconds;
redirect.hidden = false;
const timer = setInterval(() => {
	seconds--;
	countdown.textContent = seconds;
	if (!seconds) {
		clearInterval(timer);
		window.location.replace(link.href);
	}
}, 1000);

redirect.querySelector('button').addEventListener('click', () => {
	clearInterval(timer);
	redirect.hidden = true;
});

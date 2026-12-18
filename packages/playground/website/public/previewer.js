const form = document.querySelector('form');
const input = document.getElementById('pr-number');
const error = document.getElementById('error');
const notice = document.querySelector('section');
const link = document.getElementById('destination');
const pullUrl = new URL('pull/', form.querySelector('a').href).href;

form.addEventListener('submit', (event) => {
	event.preventDefault();
	showPreviewLink();
});

input.addEventListener('input', () => {
	error.hidden = true;
});

const pr = new URLSearchParams(window.location.search).get('pr');
if (pr) {
	input.value = pr;
	showPreviewLink();
}

function showPreviewLink() {
	const value = input.value.trim();
	let number = value;
	if (value.toLowerCase().startsWith(pullUrl.toLowerCase())) {
		number = value.slice(pullUrl.length).match(/^(\d+)(?:[/?#]|$)/)?.[1];
	}
	if (!/^[1-9]\d*$/.test(number)) {
		error.hidden = false;
		input.focus();
		return;
	}

	link.href = new URL(number, pullUrl).href;
	link.textContent = 'View pull request #' + number + ' on GitHub';
	form.hidden = true;
	notice.hidden = false;
	link.focus();

	const countdown = notice.querySelector('span');
	let seconds = 10;
	countdown.textContent = seconds;
	const timer = setInterval(() => {
		seconds--;
		countdown.textContent = seconds;
		if (!seconds) {
			clearInterval(timer);
			window.location.replace(link.href);
		}
	}, 1000);

	notice.querySelector('button').onclick = () => {
		clearInterval(timer);
		notice.hidden = true;
		form.hidden = false;
		input.select();
	};
}

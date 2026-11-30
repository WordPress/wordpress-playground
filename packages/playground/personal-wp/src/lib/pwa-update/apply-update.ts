export const APP_UPDATE_RELOAD_TIMEOUT_MS = 3000;

type ServiceWorkerRegistrationLike = {
	update?: () => Promise<void>;
};

type ServiceWorkerContainerLike = {
	addEventListener: (
		type: 'controllerchange',
		listener: EventListener
	) => void;
	removeEventListener: (
		type: 'controllerchange',
		listener: EventListener
	) => void;
	getRegistration?: () => Promise<ServiceWorkerRegistrationLike | undefined>;
	ready?: Promise<ServiceWorkerRegistrationLike>;
};

type ApplyAppUpdateOptions = {
	serviceWorker?: ServiceWorkerContainerLike;
	reload?: () => void;
	timeoutMs?: number;
};

export async function applyAppUpdate({
	serviceWorker = getServiceWorker(),
	reload = reloadCurrentPage,
	timeoutMs = APP_UPDATE_RELOAD_TIMEOUT_MS,
}: ApplyAppUpdateOptions = {}): Promise<void> {
	if (!serviceWorker) {
		reload();
		return;
	}

	let didReload = false;
	const reloadOnce = () => {
		if (didReload) {
			return;
		}
		didReload = true;
		reload();
	};

	let removeControllerChangeListener = () => {};
	const controllerChanged = new Promise<void>((resolve) => {
		const onControllerChange = () => {
			removeControllerChangeListener();
			resolve();
		};
		removeControllerChangeListener = () => {
			serviceWorker.removeEventListener(
				'controllerchange',
				onControllerChange
			);
		};
		serviceWorker.addEventListener('controllerchange', onControllerChange);
	});

	const updateAndWaitForController = (async () => {
		await updateServiceWorker(serviceWorker);
		await controllerChanged;
	})();
	const timeout = createCancellableDelay(timeoutMs);
	try {
		await Promise.race([updateAndWaitForController, timeout.promise]);
	} finally {
		timeout.cancel();
		removeControllerChangeListener();
	}
	reloadOnce();
}

async function updateServiceWorker(serviceWorker: ServiceWorkerContainerLike) {
	try {
		const registration =
			(await serviceWorker.getRegistration?.()) ??
			(await serviceWorker.ready);
		await registration?.update?.();
	} catch {
		// Reload anyway. A fresh navigation can still pick up no-store HTML.
	}
}

function createCancellableDelay(timeoutMs: number) {
	let timeoutId: ReturnType<typeof setTimeout> | undefined;
	const promise = new Promise<void>((resolve) => {
		timeoutId = setTimeout(resolve, timeoutMs);
	});
	return {
		promise,
		cancel() {
			if (timeoutId !== undefined) {
				clearTimeout(timeoutId);
				timeoutId = undefined;
			}
		},
	};
}

function getServiceWorker(): ServiceWorkerContainerLike | undefined {
	if (typeof navigator === 'undefined') {
		return;
	}
	return navigator.serviceWorker;
}

function reloadCurrentPage() {
	window.location.reload();
}

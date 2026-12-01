import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import type { ReactNode } from 'react';
import { applyAppUpdate } from './apply-update';
import { checkAppVersion } from './app-version';
import { broadcastAppUpdate, openAppUpdateChannel } from './update-channel';
import { buildVersion } from '../config';
import { setInitialDeploymentVersion } from '../deployment-version';

const CHECK_INTERVAL_MS = 10 * 60 * 1000;

type AppUpdateState = {
	initialCheckCompleted: boolean;
	updateAvailable: boolean;
	updateRequired: boolean;
	isApplying: boolean;
	deployedVersion?: string;
	dismissedVersion?: string;
};

export type AppUpdateContextValue = AppUpdateState & {
	showUpdateNotice: boolean;
	applyUpdate: () => Promise<void>;
	checkForUpdate: () => Promise<void>;
	dismissUpdate: () => void;
};

const AppUpdateContext = createContext<AppUpdateContextValue | undefined>(
	undefined
);

export function AppUpdateProvider({ children }: { children: ReactNode }) {
	const [state, setState] = useState<AppUpdateState>({
		initialCheckCompleted: false,
		updateAvailable: false,
		updateRequired: false,
		isApplying: false,
	});
	const stateRef = useRef(state);
	const channelRef = useRef<BroadcastChannel | null>(null);
	const senderIdRef = useRef(createSenderId());
	const inFlightCheckRef = useRef<Promise<void> | null>(null);
	const isApplyingRef = useRef(false);

	useEffect(() => {
		stateRef.current = state;
	}, [state]);

	const markUpdateAvailable = useCallback(
		(
			deployedVersion: string,
			updateRequired: boolean,
			shouldBroadcast = true
		) => {
			setState((current) => ({
				...current,
				updateAvailable: true,
				updateRequired: current.updateRequired || updateRequired,
				deployedVersion,
				dismissedVersion:
					current.deployedVersion === deployedVersion
						? current.dismissedVersion
						: undefined,
			}));

			if (shouldBroadcast) {
				broadcastAppUpdate(
					channelRef.current,
					senderIdRef.current,
					deployedVersion
				);
			}
		},
		[]
	);

	const runUpdateCheck = useCallback(
		async (isInitialCheck = false) => {
			if (!isInitialCheck && isApplyingRef.current) {
				return;
			}
			if (inFlightCheckRef.current) {
				await inFlightCheckRef.current;
				if (isInitialCheck) {
					setState((current) =>
						current.initialCheckCompleted
							? current
							: {
									...current,
									initialCheckCompleted: true,
									updateRequired:
										current.updateRequired ||
										current.updateAvailable,
								}
					);
				}
				return;
			}

			const checkPromise = (async () => {
				const result = await checkAppVersion({
					priority: isInitialCheck ? undefined : 'low',
				});
				if (isInitialCheck) {
					setInitialDeploymentVersion(
						result.status === 'unknown'
							? result.currentVersion
							: result.deployedVersion
					);
				}
				if (result.status === 'update-available') {
					markUpdateAvailable(
						result.deployedVersion,
						isInitialCheck,
						true
					);
				}

				if (isInitialCheck) {
					setState((current) => ({
						...current,
						initialCheckCompleted: true,
					}));
				}
			})();

			inFlightCheckRef.current = checkPromise;
			try {
				await checkPromise;
			} finally {
				if (inFlightCheckRef.current === checkPromise) {
					inFlightCheckRef.current = null;
				}
			}
		},
		[markUpdateAvailable]
	);

	const checkForUpdate = useCallback(
		() => runUpdateCheck(false),
		[runUpdateCheck]
	);

	const applyUpdate = useCallback(async () => {
		if (isApplyingRef.current) {
			return;
		}
		isApplyingRef.current = true;
		setState((current) => ({
			...current,
			isApplying: true,
			dismissedVersion: undefined,
		}));
		try {
			await applyAppUpdate();
		} finally {
			// If the user cancels a beforeunload prompt, allow retrying or dismissing.
			isApplyingRef.current = false;
			setState((current) =>
				current.isApplying ? { ...current, isApplying: false } : current
			);
		}
	}, []);

	const dismissUpdate = useCallback(() => {
		setState((current) => ({
			...current,
			dismissedVersion: current.deployedVersion,
		}));
	}, []);

	useEffect(() => {
		const channel = openAppUpdateChannel(
			senderIdRef.current,
			(deployedVersion) => {
				if (deployedVersion === buildVersion) {
					return;
				}
				markUpdateAvailable(
					deployedVersion,
					!stateRef.current.initialCheckCompleted,
					false
				);
			}
		);
		channelRef.current = channel;

		return () => {
			channel?.close();
			channelRef.current = null;
		};
	}, [markUpdateAvailable]);

	useEffect(() => {
		void runUpdateCheck(true);
	}, [runUpdateCheck]);

	useEffect(() => {
		const onFocus = () => {
			void checkForUpdate();
		};
		const onOnline = () => {
			void checkForUpdate();
		};
		const onVisibilityChange = () => {
			if (!document.hidden) {
				void checkForUpdate();
			}
		};

		window.addEventListener('focus', onFocus);
		window.addEventListener('online', onOnline);
		document.addEventListener('visibilitychange', onVisibilityChange);
		const interval = window.setInterval(() => {
			if (!document.hidden) {
				void checkForUpdate();
			}
		}, CHECK_INTERVAL_MS);

		return () => {
			window.removeEventListener('focus', onFocus);
			window.removeEventListener('online', onOnline);
			document.removeEventListener(
				'visibilitychange',
				onVisibilityChange
			);
			window.clearInterval(interval);
		};
	}, [checkForUpdate]);

	useEffect(() => {
		if (
			typeof navigator === 'undefined' ||
			!('serviceWorker' in navigator)
		) {
			return;
		}

		const serviceWorker = navigator.serviceWorker;
		let isDisposed = false;
		const cleanups: Array<() => void> = [];

		const triggerBackgroundCheck = () => {
			if (!isDisposed) {
				void checkForUpdate();
			}
		};

		serviceWorker.addEventListener(
			'controllerchange',
			triggerBackgroundCheck
		);
		cleanups.push(() => {
			serviceWorker.removeEventListener(
				'controllerchange',
				triggerBackgroundCheck
			);
		});

		const watchedRegistrations = new WeakSet<ServiceWorkerRegistration>();
		const watchRegistration = (registration: ServiceWorkerRegistration) => {
			if (isDisposed || watchedRegistrations.has(registration)) {
				return;
			}
			watchedRegistrations.add(registration);
			if (registration.waiting) {
				triggerBackgroundCheck();
			}

			const watchWorker = (worker: ServiceWorker | null) => {
				if (!worker) {
					return;
				}
				const onStateChange = () => {
					if (
						worker.state === 'installed' ||
						worker.state === 'activated'
					) {
						triggerBackgroundCheck();
					}
				};
				worker.addEventListener('statechange', onStateChange);
				cleanups.push(() => {
					worker.removeEventListener('statechange', onStateChange);
				});
			};

			watchWorker(registration.installing);
			const onUpdateFound = () => {
				watchWorker(registration.installing);
			};
			registration.addEventListener('updatefound', onUpdateFound);
			cleanups.push(() => {
				registration.removeEventListener('updatefound', onUpdateFound);
			});
		};

		void serviceWorker
			.getRegistration()
			.then((registration) => {
				if (registration) {
					watchRegistration(registration);
				}
			})
			.catch(() => {});

		void serviceWorker.ready
			.then((registration) => {
				watchRegistration(registration);
			})
			.catch(() => {});

		return () => {
			isDisposed = true;
			for (const cleanup of cleanups) {
				cleanup();
			}
		};
	}, [checkForUpdate]);

	const value = useMemo<AppUpdateContextValue>(
		() => ({
			...state,
			showUpdateNotice:
				state.updateAvailable &&
				!state.updateRequired &&
				state.deployedVersion !== state.dismissedVersion,
			applyUpdate,
			checkForUpdate,
			dismissUpdate,
		}),
		[state, applyUpdate, checkForUpdate, dismissUpdate]
	);

	return (
		<AppUpdateContext.Provider value={value}>
			{children}
		</AppUpdateContext.Provider>
	);
}

export function useAppUpdate() {
	const context = useContext(AppUpdateContext);
	if (!context) {
		throw new Error('useAppUpdate must be used inside AppUpdateProvider');
	}
	return context;
}

function createSenderId() {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		return crypto.randomUUID();
	}
	return `sender-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

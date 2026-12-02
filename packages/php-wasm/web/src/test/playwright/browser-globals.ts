import { createSpawnHandler } from '@php-wasm/util';
import {
	consumeAPI,
	PHP,
	PHPRequestHandler,
	proxyFileSystem,
	setPhpIniEntries,
} from '@php-wasm/universal';
import {
	certificateToPEM,
	generateCertificate,
	loadWebRuntime,
	spawnPHPWorkerThread,
	createDirectoryHandleMountHandler,
} from '../../lib';
import readableStreamWorkerUrl from './readable-stream-worker.ts?worker&url';
import sendmailWorkerUrl from './sendmail-worker.ts?worker&url';

declare global {
	interface Window {
		createSpawnHandler: typeof createSpawnHandler;
		PHP: typeof PHP;
		PHPRequestHandler: typeof PHPRequestHandler;
		loadWebRuntime: typeof loadWebRuntime;
		proxyFileSystem: typeof proxyFileSystem;
		setPhpIniEntries: typeof setPhpIniEntries;
		consumeAPI: typeof consumeAPI;
		spawnPHPWorkerThread: typeof spawnPHPWorkerThread;
		createDirectoryHandleMountHandler: typeof createDirectoryHandleMountHandler;
		readableStreamWorkerUrl: string;
		sendmailWorkerUrl: string;
		generateCertificate: typeof generateCertificate;
		certificateToPEM: typeof certificateToPEM;
	}
}

window.createSpawnHandler = createSpawnHandler;
window.PHP = PHP;
window.PHPRequestHandler = PHPRequestHandler;
window.loadWebRuntime = loadWebRuntime;
window.proxyFileSystem = proxyFileSystem;
window.setPhpIniEntries = setPhpIniEntries;
window.consumeAPI = consumeAPI;
window.spawnPHPWorkerThread = spawnPHPWorkerThread;
window.createDirectoryHandleMountHandler = createDirectoryHandleMountHandler;
window.readableStreamWorkerUrl = readableStreamWorkerUrl;
window.sendmailWorkerUrl = sendmailWorkerUrl;
window.generateCertificate = generateCertificate;
window.certificateToPEM = certificateToPEM;

declare module '*.zip?base64' {
	const bytes: Uint8Array;
	export default bytes;
}

declare module '*.php?raw' {
	const code: string;
	export default code;
}

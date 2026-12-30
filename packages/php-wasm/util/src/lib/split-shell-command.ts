/**
 * Naive shell command parser.
 * Ensures that commands like `wp option set blogname "My blog name"` are split
 * into `['wp', 'option', 'set', 'blogname', 'My blog name']` instead of
 * `['wp', 'option', 'set', 'blogname', 'My', 'blog', 'name']`.
 *
 * @param command
 * @returns
 */
export function splitShellCommand(command: string) {
	const MODE_UNQUOTED = 0;
	const MODE_IN_QUOTE = 1;

	let mode = MODE_UNQUOTED;
	let quote = '';

	const parts: string[] = [];
	let currentPart = '';
	let hasQuotedPart = false;
	for (let i = 0; i < command.length; i++) {
		const char = command[i];
		if (char === '\\') {
			// Escaped quotes are treated as normal characters
			// This is a very naive approach to escaping, but it's good enough for
			// now. @TODO: Iterate on this later, perhaps using bun shell. @see https://github.com/WordPress/wordpress-playground/issues/1062
			if (command[i + 1] === '"' || command[i + 1] === "'") {
				i++;
			}
			currentPart += command[i];
		} else if (mode === MODE_UNQUOTED) {
			if (char === '"' || char === "'") {
				mode = MODE_IN_QUOTE;
				quote = char;
				hasQuotedPart = true;
			} else if (char.match(/\s/)) {
				if (currentPart || hasQuotedPart) {
					parts.push(currentPart);
				}
				currentPart = '';
				hasQuotedPart = false;
			} else {
				currentPart += char;
			}
		} else if (mode === MODE_IN_QUOTE) {
			if (char === quote) {
				mode = MODE_UNQUOTED;
				quote = '';
			} else {
				currentPart += char;
			}
		}
	}
	if (currentPart || hasQuotedPart) {
		parts.push(currentPart);
	} else if (/\s$/.test(command)) {
		// Trailing whitespace adds an empty entry. The sandboxed spawn handler
		// needs it for a blank command.
		parts.push('');
	}
	return parts;
}

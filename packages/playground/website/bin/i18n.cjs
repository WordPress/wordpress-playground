#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const fastGlob = require('fast-glob');
const gettextParser = require('gettext-parser');

const TEXT_DOMAIN = 'playground-website';
const WEBSITE_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEBSITE_ROOT, '../../..');
const SOURCE_PATTERNS = [
	'website',
	'client',
	'remote',
	'blueprints',
	'wordpress',
].map((pkg) => `packages/playground/${pkg}/src/**/*.{ts,tsx}`);
const LANGUAGES_DIR = path.join(WEBSITE_ROOT, 'public/languages');
const POT_FILE = path.join(LANGUAGES_DIR, `${TEXT_DOMAIN}.pot`);

if (require.main === module) main();
module.exports = { extractMessages };

function main() {
	if (process.argv[2] !== 'extract') {
		throw new Error('Usage: node i18n.cjs extract');
	}
	extract();
}

function extract() {
	const messages = extractMessages();
	writePot(messages);
	console.log(`Extracted ${messages.size} strings to ${relative(POT_FILE)}`);
}

function extractMessages(patterns = SOURCE_PATTERNS, cwd = REPO_ROOT) {
	const messages = new Map();
	const files = fastGlob.sync(patterns, {
		cwd,
		absolute: true,
		ignore: [
			'**/*.d.ts',
			'**/*.spec.ts',
			'**/*.spec.tsx',
			'**/*.test.ts',
			'**/*.test.tsx',
			'**/tests/**',
			'**/test/**',
			'**/lib/i18n/**',
		],
	});

	for (const file of files.sort()) {
		const source = fs.readFileSync(file, 'utf8');
		const ast = parser.parse(source, {
			sourceType: 'module',
			// Type-only re-exports need no binding validation during string extraction.
			allowUndeclaredExports: true,
			plugins: ['typescript', 'jsx', 'importMeta', 'dynamicImport'],
		});
		traverse(ast, {
			CallExpression(callPath) {
				const message = getMessageFromCall(callPath.node);
				if (!message) {
					return;
				}
				message.reference = `${relative(file)}:${callPath.node.loc.start.line}`;
				message.extracted = getTranslatorComment(
					source,
					callPath.node.start
				);
				addMessage(messages, message);
			},
		});
	}

	return messages;
}

function writePot(messages) {
	const potCreationDate = getStablePotCreationDate(messages);
	const pot = createPoFile({
		headers: getPotHeaders(potCreationDate),
		messages,
	});
	ensureDir(LANGUAGES_DIR);
	writeIfChanged(POT_FILE, compilePo(pot));
}

function getStablePotCreationDate(messages) {
	if (!fs.existsSync(POT_FILE)) {
		return getTodayHeaderDate();
	}
	const existingContents = fs.readFileSync(POT_FILE, 'utf8');
	const existingPot = gettextParser.po.parse(existingContents, 'utf-8');
	const existingDate = getHeaderValue(
		existingPot.headers,
		'POT-Creation-Date'
	);
	if (!existingDate) {
		return getTodayHeaderDate();
	}
	const candidate = compilePo(
		createPoFile({
			headers: getPotHeaders(existingDate),
			messages,
		})
	);
	if (stripHeaderBlock(candidate) === stripHeaderBlock(existingContents)) {
		return existingDate;
	}
	return getTodayHeaderDate();
}

function stripHeaderBlock(poContents) {
	const normalized = poContents.replace(/\r\n/g, '\n');
	const separatorIndex = normalized.indexOf('\n\n');
	return separatorIndex === -1 ? '' : normalized.slice(separatorIndex + 2);
}

function createPoFile({
	headers,
	messages,
	getMsgstr = () => [''],
	getEntryComments = getComments,
}) {
	const translations = {
		'': {
			'': {
				msgid: '',
				msgstr: [''],
			},
		},
	};

	for (const message of [...messages.values()].sort(compareMessages)) {
		const context = message.msgctxt || '';
		translations[context] ||= {};
		translations[context][message.msgid] = {
			msgctxt: message.msgctxt,
			msgid: message.msgid,
			msgid_plural: message.msgidPlural,
			msgstr: getMsgstr(message),
			comments: getEntryComments(message),
		};
	}

	return {
		charset: 'utf-8',
		headers,
		translations,
	};
}

function compilePo(po) {
	// gettext-parser normalizes the charset parameter to lowercase "utf-8";
	// restore canonical "UTF-8" while keeping a single Content-Type header.
	return gettextParser.po
		.compile(po)
		.toString('utf8')
		.replace(
			'"Content-Type: text/plain; charset=utf-8\\n"',
			'"Content-Type: text/plain; charset=UTF-8\\n"'
		);
}

function getMessageFromCall(node) {
	const callee = getCalleeName(node.callee);
	if (!['__', '_x', '_n', '_nx'].includes(callee)) {
		return null;
	}

	if (callee === '__') {
		return getSimpleMessage(node.arguments, 0, 1);
	}
	if (callee === '_x') {
		return getContextMessage(node.arguments, 0, 1, 2);
	}
	if (callee === '_n') {
		return getPluralMessage(node.arguments, 0, 1, undefined, 3);
	}
	return getPluralMessage(node.arguments, 0, 1, 3, 4);
}

function getSimpleMessage(args, msgidIndex, domainIndex) {
	const domain = getStringValue(args[domainIndex]);
	if (domain !== TEXT_DOMAIN) {
		return null;
	}
	const msgid = getStringValue(args[msgidIndex]);
	return msgid ? { msgid } : null;
}

function getContextMessage(args, msgidIndex, contextIndex, domainIndex) {
	const message = getSimpleMessage(args, msgidIndex, domainIndex);
	if (!message) {
		return null;
	}
	const context = getStringValue(args[contextIndex]);
	return context ? { ...message, msgctxt: context } : null;
}

function getPluralMessage(
	args,
	singleIndex,
	pluralIndex,
	contextIndex,
	domainIndex
) {
	const message = getSimpleMessage(args, singleIndex, domainIndex);
	if (!message) {
		return null;
	}
	const msgidPlural = getStringValue(args[pluralIndex]);
	const msgctxt =
		contextIndex === undefined
			? undefined
			: getStringValue(args[contextIndex]);
	if (!msgidPlural || (contextIndex !== undefined && !msgctxt)) {
		return null;
	}
	return { ...message, msgidPlural, msgctxt };
}

function getStringValue(node) {
	if (!node) {
		return null;
	}
	if (node.type === 'StringLiteral') {
		return node.value;
	}
	if (node.type === 'TemplateLiteral' && node.expressions.length === 0) {
		return node.quasis[0].value.cooked;
	}
	return null;
}

function getCalleeName(callee) {
	if (callee.type === 'Identifier') {
		return callee.name;
	}
	if (
		callee.type === 'MemberExpression' &&
		callee.property.type === 'Identifier'
	) {
		return callee.property.name;
	}
	return null;
}

function getTranslatorComment(source, start) {
	const previousSource = source.slice(Math.max(0, start - 400), start);
	const lines = previousSource.split(/\r?\n/).slice(-6).join('\n');
	const comment = lines.match(/\/\*\s*translators:\s*([\s\S]*?)\*\/\s*$/i);
	return comment ? comment[1].replace(/\s+/g, ' ').trim() : undefined;
}

function addMessage(messages, message) {
	const key = getMessageKey(message);
	const existing = messages.get(key);
	if (!existing) {
		messages.set(key, {
			...message,
			references: message.reference
				? new Set(message.reference.split('\n').filter(Boolean))
				: new Set(),
			extractedComments: message.extracted
				? new Set(message.extracted.split('\n').filter(Boolean))
				: new Set(),
		});
		return;
	}
	if (message.msgidPlural && !existing.msgidPlural) {
		existing.msgidPlural = message.msgidPlural;
	}
	if (message.reference) {
		for (const ref of message.reference.split('\n').filter(Boolean)) {
			existing.references.add(ref);
		}
	}
	if (message.extracted) {
		for (const comment of message.extracted.split('\n').filter(Boolean)) {
			existing.extractedComments.add(comment);
		}
	}
}

function getMessageKey(message) {
	return `${message.msgctxt || ''}\u0004${message.msgid}`;
}

function getComments(message, existingComments) {
	const comments = {};
	if (existingComments?.translator) {
		comments.translator = existingComments.translator;
	}
	if (message.references?.size) {
		comments.reference = [...message.references].sort().join('\n');
	} else if (message.reference) {
		comments.reference = message.reference;
	}
	if (message.extractedComments?.size) {
		comments.extracted = [...message.extractedComments].join('\n');
	} else if (message.extracted) {
		comments.extracted = message.extracted;
	}
	if (existingComments?.flag) {
		comments.flag = existingComments.flag;
	}
	return comments;
}

function getPotHeaders(potCreationDate = getTodayHeaderDate()) {
	return {
		'Project-Id-Version': 'WordPress Playground Website',
		'Report-Msgid-Bugs-To':
			'https://github.com/WordPress/wordpress-playground/issues',
		'POT-Creation-Date': potCreationDate,
		'PO-Revision-Date': 'YEAR-MO-DA HO:MI+ZONE',
		'Last-Translator': 'FULL NAME <EMAIL@ADDRESS>',
		'Language-Team': 'LANGUAGE <LL@li.org>',
		'MIME-Version': '1.0',
		// Use lowercase "content-type" so gettext-parser updates it in place
		// instead of appending a duplicate "Content-Type: text/plain;" header.
		'content-type': 'text/plain; charset=UTF-8',
		'Content-Transfer-Encoding': '8bit',
		'X-Generator': 'WordPress Playground i18n tooling',
		'X-Domain': TEXT_DOMAIN,
	};
}

function getHeaderValue(headers, name) {
	if (!headers) {
		return undefined;
	}
	const lower = name.toLowerCase();
	for (const [key, value] of Object.entries(headers)) {
		if (key.toLowerCase() === lower && value) {
			return value;
		}
	}
	return undefined;
}

function getTodayHeaderDate() {
	return `${new Date().toISOString().slice(0, 10)} 00:00+0000`;
}

function compareMessages(a, b) {
	const keyA = getMessageKey(a);
	const keyB = getMessageKey(b);
	if (keyA < keyB) {
		return -1;
	}
	if (keyA > keyB) {
		return 1;
	}
	return 0;
}

function ensureDir(dir) {
	fs.mkdirSync(dir, { recursive: true });
}

function writeIfChanged(file, contents) {
	const buffer = Buffer.isBuffer(contents) ? contents : Buffer.from(contents);
	if (fs.existsSync(file) && fs.readFileSync(file).equals(buffer)) {
		return;
	}
	ensureDir(path.dirname(file));
	fs.writeFileSync(file, buffer);
}

function relative(file) {
	return path.relative(REPO_ROOT, file).replace(/\\/g, '/');
}

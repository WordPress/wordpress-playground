import {
	startCompletion,
	type CompletionContext,
	completionKeymap,
	type CompletionResult,
} from '@codemirror/autocomplete';
import type { EditorState } from '@codemirror/state';
import type { EditorView } from '@codemirror/view';
import {
	filterSchemaByDiscriminator,
	getCurrentContainerType,
	getCurrentDiscriminatorValue,
	getDiscriminatorPropertyName,
	getDiscriminatorValues,
	getExistingKeysInCurrentObject,
	getJsonPath,
	getPropertyNameForValueCompletion,
	getRootObjectPropertyValue,
	getStringNodeAtPosition,
	mergeCompositeSchemas,
	resolveSchemaRefs,
} from './json-schema-utils';
import type { JSONSchema } from './types';

const schemaCache = new Map<string, JSONSchema>();

/**
 * JSON Schema-based autocompletion source
 */
export async function jsonSchemaCompletion(
	context: CompletionContext
): Promise<CompletionResult | null> {
	const doc = context.state.doc;
	const pos = context.pos;
	const docText = doc.toString();
	const currentContainerType = getCurrentContainerType(doc, pos);

	const schemaUrl = getSchemaUrl(docText);
	if (!schemaUrl) {
		return null;
	}

	const schema = await fetchSchema(schemaUrl);
	if (!schema) {
		return null;
	}

	const valuePropertyName = getPropertyNameForValueCompletion(doc, pos);

	let path = getJsonPath(doc, pos);
	const contextPath = path.slice();

	if (
		valuePropertyName &&
		path.length > 0 &&
		path[path.length - 1].type === 'key'
	) {
		path = path.slice(0, -1);
	}

	// Navigate the path while applying discriminator filtering at each level
	let currentSchema = schema;
	currentSchema = resolveSchemaRefs(currentSchema, schema);
	currentSchema = selectBlueprintDeclarationSchema(
		currentSchema,
		schema,
		getRootObjectPropertyValue(doc, 'version')
	);

	for (const segment of path) {
		if (segment.type === 'key' && currentSchema.properties) {
			const next = currentSchema.properties[segment.key!];
			if (!next) return null;
			currentSchema = resolveSchemaRefs(next, schema);
		} else if (segment.type === 'array') {
			if (currentSchema.type === 'array' && currentSchema.items) {
				currentSchema = resolveSchemaRefs(currentSchema.items, schema);

				// Check if this schema has a discriminator defined at the top level
				const hasTopLevelDiscriminator =
					getDiscriminatorPropertyName(currentSchema);

				// Check if this array items has a discriminator
				if (
					hasTopLevelDiscriminator ||
					currentSchema.anyOf ||
					currentSchema.oneOf
				) {
					// Look for discriminator at this level
					const discriminator =
						hasTopLevelDiscriminator ||
						(() => {
							const firstOption =
								currentSchema.anyOf?.[0] ||
								currentSchema.oneOf?.[0];
							if (firstOption) {
								const resolved = resolveSchemaRefs(
									firstOption,
									schema
								);
								return getDiscriminatorPropertyName(resolved);
							}
							return undefined;
						})();

					if (discriminator) {
						// Only try to find discriminator value if we're navigating THROUGH the array
						// to a nested property. If we're AT the array level (completing properties
						// of the array item itself), we'll handle discriminator logic later.
						const isNavigatingDeeper =
							path.length > path.indexOf(segment) + 1;

						if (isNavigatingDeeper) {
							// Find the discriminator value at the ARRAY ITEM level, not at the current cursor position
							// We need to find the opening brace of the array item, not the nested object
							const textBefore = doc.sliceString(0, pos);
							let braceDepth = 0;
							let arrayItemStart = -1;

							// Walk backward from cursor, tracking brace depth
							// We want to find the opening brace where we entered the array item (depth becomes -1)
							for (let i = textBefore.length - 1; i >= 0; i--) {
								const char = textBefore[i];
								if (char === '}') {
									braceDepth++;
								} else if (char === '{') {
									if (braceDepth === -1) {
										// This is the opening brace of the array item
										arrayItemStart = i;
										break;
									}
									braceDepth--;
								} else if (char === '[' && braceDepth === 0) {
									// We've gone back past the array opening without finding an item start
									break;
								}
							}

							let discriminatorValue: string | null = null;
							if (arrayItemStart !== -1) {
								// Look for the discriminator within this array item object
								const arrayItemText =
									textBefore.substring(arrayItemStart);
								const regex = new RegExp(
									`"${discriminator}"\\s*:\\s*"([^"]+)"`
								);
								const match = arrayItemText.match(regex);
								discriminatorValue = match ? match[1] : null;
							}

							if (discriminatorValue) {
								// Filter to the matching schema
								currentSchema = filterSchemaByDiscriminator(
									currentSchema,
									schema,
									discriminator,
									discriminatorValue
								);
							}
						}
					}
				}
			} else if (currentSchema.items) {
				currentSchema = resolveSchemaRefs(currentSchema.items, schema);
			}
		} else if (segment.type === 'object') {
			continue;
		}
	}

	if (!currentSchema) {
		return null;
	}

	// Check for discriminator ONLY in the current schema level
	// A valid discriminator must be present in the DIRECT anyOf/oneOf at this level
	let discriminatorProp = getDiscriminatorPropertyName(currentSchema);
	if (!discriminatorProp && (currentSchema.anyOf || currentSchema.oneOf)) {
		// Check if there's a discriminator defined at this level
		const options = currentSchema.anyOf || currentSchema.oneOf;
		if (options && options.length > 0) {
			const firstOption = options[0];
			const resolved = resolveSchemaRefs(firstOption, schema);
			const candidateDiscriminator =
				getDiscriminatorPropertyName(resolved);

			// Verify this discriminator actually belongs to THIS level by checking
			// that it's defined as a property in the anyOf/oneOf options themselves
			if (candidateDiscriminator) {
				const discriminatorPresent =
					schemaHasProperty(
						resolved,
						candidateDiscriminator,
						schema
					) ||
					options.some((opt) =>
						schemaHasProperty(opt, candidateDiscriminator, schema)
					);

				if (discriminatorPresent) {
					discriminatorProp = candidateDiscriminator;
				}
			}
		}
	}

	if (valuePropertyName) {
		if (valuePropertyName === discriminatorProp) {
			let discriminatorValues = getDiscriminatorValues(
				currentSchema,
				discriminatorProp
			);
			if (
				discriminatorValues.length === 0 &&
				(currentSchema.anyOf || currentSchema.oneOf)
			) {
				const firstOption =
					currentSchema.anyOf?.[0] || currentSchema.oneOf?.[0];
				if (firstOption) {
					discriminatorValues = getDiscriminatorValues(
						resolveSchemaRefs(firstOption, schema),
						discriminatorProp
					);
				}
			}

			if (discriminatorValues.length === 0) {
				return null;
			}

			const word = context.matchBefore(/"[^"]*$/);
			const from = word ? word.from + 1 : pos;
			const to = pos;

			const textBefore = doc.sliceString(0, pos);
			const valueMatch = textBefore.match(/"[^"]*$/);
			const typedText = valueMatch
				? valueMatch[0].substring(1).toLowerCase()
				: '';

			let filteredValues = discriminatorValues;
			if (typedText) {
				filteredValues = discriminatorValues.filter((value) =>
					value.toLowerCase().startsWith(typedText)
				);
			}

			const options = filteredValues.map((value) => ({
				label: value,
				type: 'constant',
				apply: value,
				boost: 10,
			}));

			return {
				from,
				to,
				options,
				filter: false,
			};
		}

		const candidateValues = new Set<string>();
		collectPropertyValuesFromSchema(
			currentSchema,
			valuePropertyName,
			schema,
			candidateValues
		);

		if (candidateValues.size > 0) {
			const word = context.matchBefore(/"[^"\\]*$/);
			const from = word ? word.from + 1 : pos;
			const to = pos;
			const typedText = word ? word.text.substring(1).toLowerCase() : '';

			const sortedValues = Array.from(candidateValues).sort((a, b) =>
				a.localeCompare(b)
			);
			const filteredValues = typedText
				? sortedValues.filter((value) =>
						value.toLowerCase().startsWith(typedText)
					)
				: sortedValues;

			const options = filteredValues.map((value) => ({
				label: value,
				type: 'constant',
				apply: value,
			}));

			if (options.length > 0) {
				return {
					from,
					to,
					options,
					filter: false,
				};
			}
		}

		return null;
	}

	const inObjectContainer = currentContainerType === 'object';
	const inKeyPosition =
		inObjectContainer && isInPropertyKeyPosition(doc, pos);
	if (!inKeyPosition) {
		return null;
	}

	const word = context.matchBefore(/"\w*/);
	if (!word && !context.explicit) {
		return null;
	}

	const from = word ? word.from : pos;

	let to = pos;
	const textAfterCursor = doc.sliceString(pos, pos + 50);
	const quoteMatch = textAfterCursor.match(/^(\w*)"/);

	if (quoteMatch) {
		to = pos + quoteMatch[0].length;
	}

	const isPluginDataContext = contextPath.some(
		(segment) => segment.type === 'key' && segment.key === 'pluginData'
	);
	const resourceValue = isPluginDataContext
		? getCurrentDiscriminatorValue(doc, pos, 'resource')
		: null;

	let schemaCandidate = currentSchema;
	let schemaAlreadyMerged = false;

	if (isPluginDataContext && resourceValue) {
		const filtered = filterSchemaByConstProperty(
			schemaCandidate,
			schema,
			'resource',
			resourceValue
		);
		if (filtered) {
			schemaCandidate = filtered;
			schemaAlreadyMerged = true;
		}
	}

	const currentDiscriminatorValue = getCurrentDiscriminatorValue(
		doc,
		pos,
		discriminatorProp
	);

	if (currentDiscriminatorValue && discriminatorProp) {
		schemaCandidate = mergeCompositeSchemas(
			filterSchemaByDiscriminator(
				schemaCandidate,
				schema,
				discriminatorProp,
				currentDiscriminatorValue
			),
			schema
		);
		schemaAlreadyMerged = true;
	} else if (discriminatorProp) {
		const mergedSchema = mergeCompositeSchemas(schemaCandidate, schema);
		const discriminatorProperty =
			mergedSchema.properties?.[discriminatorProp];

		if (discriminatorProperty) {
			schemaCandidate = {
				...schemaCandidate,
				properties: {
					[discriminatorProp]: discriminatorProperty,
				},
				required: schemaCandidate.required?.includes(discriminatorProp)
					? [discriminatorProp]
					: [],
			};
		}
	} else if (!schemaAlreadyMerged) {
		schemaCandidate = mergeCompositeSchemas(schemaCandidate, schema);
		schemaAlreadyMerged = true;
	}

	currentSchema = schemaCandidate;

	if (!currentSchema || !currentSchema.properties) {
		return null;
	}

	const existingKeys = getExistingKeysInCurrentObject(doc, pos);
	const currentlyTypingKey =
		word && word.text.length > 1 ? word.text.substring(1) : null;
	const discriminatorMissing = Boolean(
		discriminatorProp && !existingKeys.has(discriminatorProp)
	);

	const calculatedTo = to;

	let propertyKeys = Object.keys(currentSchema.properties).filter((key) => {
		if (existingKeys.has(key) && key !== currentlyTypingKey) {
			return false;
		}
		return true;
	});

	if (
		discriminatorProp &&
		discriminatorMissing &&
		currentSchema.properties[discriminatorProp]
	) {
		propertyKeys = [discriminatorProp];
	}

	const options = propertyKeys.map((key) => {
		const prop = currentSchema.properties![key];
		const resolvedProp = resolveSchemaRefs(prop, schema);
		const effectiveProp = resolvedProp;
		const required =
			currentSchema.required && currentSchema.required.includes(key);
		const isDiscriminator = key === discriminatorProp;
		const isPluginData = key === 'pluginData';

		let valueToInsert = '';
		const propTypes = Array.isArray(effectiveProp.type)
			? effectiveProp.type
			: effectiveProp.type
				? [effectiveProp.type]
				: [];

		const hasObjectShape =
			propTypes.includes('object') ||
			!!effectiveProp.properties ||
			!!effectiveProp.allOf ||
			!!effectiveProp.anyOf ||
			!!effectiveProp.oneOf;
		const hasArrayShape =
			propTypes.includes('array') || !!effectiveProp.items;
		const hasStringShape =
			propTypes.includes('string') ||
			typeof effectiveProp.const === 'string' ||
			effectiveProp.enum?.some((value) => typeof value === 'string') ===
				true;
		const hasNumberShape =
			propTypes.includes('number') || propTypes.includes('integer');
		const hasBooleanShape = propTypes.includes('boolean');
		const hasEnumValues =
			Array.isArray(effectiveProp.enum) && effectiveProp.enum.length > 0;

		if (isDiscriminator && hasStringShape) {
			valueToInsert = '""';
		} else if (effectiveProp.const !== undefined) {
			valueToInsert = JSON.stringify(effectiveProp.const);
		} else if (hasArrayShape) {
			valueToInsert = '[]';
		} else if (hasObjectShape) {
			valueToInsert = '{}';
		} else if (hasStringShape) {
			valueToInsert = '""';
		} else if (hasNumberShape) {
			valueToInsert = '0';
		} else if (hasBooleanShape) {
			valueToInsert = 'false';
		} else if (effectiveProp.enum && effectiveProp.enum.length > 0) {
			valueToInsert = JSON.stringify(effectiveProp.enum[0]);
		} else {
			valueToInsert = '""';
		}

		if (isPluginData) {
			valueToInsert = '{ "resource": "" }';
		}

		const keepCursorInString = valueToInsert === '""' && !isPluginData;
		const keepCursorInObject = !isPluginData && hasObjectShape;

		let boost = 0;
		if (isDiscriminator) {
			boost = 10;
		} else if (required) {
			boost = 1;
		}

		return {
			label: key,
			type: 'property',
			detail: (prop.type as string) || (prop.enum ? 'enum' : 'any'),
			info: prop.description || '',
			apply: (view: EditorView) => {
				const insertText = `"${key}": ${valueToInsert}`;

				let cursorOffset;
				if (isPluginData) {
					const resourcePrefix = '"pluginData": { "resource": "';
					const prefixIndex = insertText.indexOf(resourcePrefix);
					cursorOffset = prefixIndex + resourcePrefix.length;
				} else if (hasObjectShape) {
					cursorOffset = insertText.length - 1;
				} else if (hasArrayShape) {
					cursorOffset = insertText.length - 1;
				} else if (hasStringShape) {
					cursorOffset = insertText.length - 1;
				} else {
					cursorOffset = insertText.length;
				}

				view.dispatch({
					changes: { from, to: calculatedTo, insert: insertText },
					selection: { anchor: from + cursorOffset },
				});

				setTimeout(() => {
					formatEditor(view);

					if (isPluginData) {
						const resourcePrefix = '"resource": "';
						const docText = view.state.doc.toString();
						const searchStart = from;
						const resourceIndex = docText.indexOf(
							resourcePrefix,
							Math.max(0, searchStart - 10)
						);
						if (resourceIndex !== -1) {
							const anchor =
								resourceIndex + resourcePrefix.length;
							view.dispatch({ selection: { anchor } });
							startCompletion(view);
						}
						return;
					}

					if (keepCursorInObject) {
						const docText = view.state.doc.toString();
						const searchStart = Math.max(0, from - 20);
						const pattern = `"${key}": {`;
						const propertyIndex = docText.indexOf(
							pattern,
							searchStart
						);
						if (propertyIndex !== -1) {
							const anchor = propertyIndex + pattern.length;
							view.dispatch({ selection: { anchor } });
							startCompletion(view);
							return;
						}
					}

					if (keepCursorInString) {
						const anchorAfterFormat =
							view.state.selection.main.anchor;
						if (anchorAfterFormat >= 2) {
							const docText = view.state.doc.toString();
							const lastChar = docText[anchorAfterFormat - 1];
							const prevChar = docText[anchorAfterFormat - 2];
							if (lastChar === '"' && prevChar === '"') {
								view.dispatch({
									selection: {
										anchor: anchorAfterFormat - 1,
									},
								});
							}
						}

						if (hasEnumValues) {
							startCompletion(view);
						}
					}

					if (isDiscriminator && prop.type === 'string') {
						startCompletion(view);
					}
				}, 0);
			},
			boost,
		};
	});

	const enforceDiscriminator = discriminatorMissing;

	let filteredOptions = options;
	if (!enforceDiscriminator && word && word.text.length > 1) {
		const typed = word.text.substring(1).toLowerCase();
		filteredOptions = options.filter((opt) =>
			opt.label.toLowerCase().startsWith(typed)
		);
	}

	return {
		from,
		to,
		options: filteredOptions,
		filter: false,
	};
}

/**
 * Selects the Blueprint schema version before navigating nested properties.
 *
 * A versionless document remains a v1 Blueprint, but exposing the v2 `version`
 * property lets authors opt in through completion. Only the numeric v2 marker
 * selects the v2 fields; malformed version values remain on the v1 branch.
 */
function selectBlueprintDeclarationSchema(
	schema: JSONSchema,
	rootSchema: JSONSchema,
	version: unknown
): JSONSchema {
	const options = schema.oneOf || schema.anyOf;
	if (!options) {
		return schema;
	}

	const versionedOption = options.find((option) =>
		schemaHasProperty(option, 'version', rootSchema)
	);
	const versionlessOption = options.find(
		(option) => !schemaHasProperty(option, 'version', rootSchema)
	);

	if (version === 2 && versionedOption) {
		return mergeCompositeSchemas(
			resolveSchemaRefs(versionedOption, rootSchema),
			rootSchema
		);
	}

	if (!versionlessOption) {
		return schema;
	}

	const versionlessSchema = mergeCompositeSchemas(
		resolveSchemaRefs(versionlessOption, rootSchema),
		rootSchema
	);
	if (!versionedOption) {
		return versionlessSchema;
	}

	const versionedSchema = mergeCompositeSchemas(
		resolveSchemaRefs(versionedOption, rootSchema),
		rootSchema
	);
	const versionProperty = versionedSchema.properties?.version;
	if (!versionProperty) {
		return versionlessSchema;
	}

	return {
		...versionlessSchema,
		properties: {
			...versionlessSchema.properties,
			version: versionProperty,
		},
	};
}

function schemaHasProperty(
	schema: JSONSchema | undefined,
	property: string,
	rootSchema: JSONSchema,
	seen = new WeakSet<object>()
): boolean {
	if (!schema || typeof schema !== 'object') {
		return false;
	}

	if (seen.has(schema)) {
		return false;
	}

	seen.add(schema);

	const resolved = resolveSchemaRefs(schema, rootSchema);

	if (resolved.properties && resolved.properties[property] !== undefined) {
		return true;
	}

	if (
		resolved.allOf &&
		resolved.allOf.some((sub) =>
			schemaHasProperty(sub, property, rootSchema, seen)
		)
	) {
		return true;
	}

	if (
		resolved.anyOf &&
		resolved.anyOf.some((sub) =>
			schemaHasProperty(sub, property, rootSchema, seen)
		)
	) {
		return true;
	}

	if (
		resolved.oneOf &&
		resolved.oneOf.some((sub) =>
			schemaHasProperty(sub, property, rootSchema, seen)
		)
	) {
		return true;
	}

	return false;
}

function collectConstValuesFromSchema(
	schema: JSONSchema | undefined,
	rootSchema: JSONSchema,
	values: Set<string>,
	seen = new WeakSet<object>()
): void {
	if (!schema || typeof schema !== 'object') {
		return;
	}

	if (seen.has(schema as object)) {
		return;
	}
	seen.add(schema as object);

	const resolved = resolveSchemaRefs(schema, rootSchema);
	if (resolved !== schema) {
		collectConstValuesFromSchema(resolved, rootSchema, values, seen);
		return;
	}

	if (resolved.const !== undefined) {
		values.add(String(resolved.const));
	}

	if (resolved.enum) {
		for (const entry of resolved.enum) {
			values.add(String(entry));
		}
	}

	if (Array.isArray(resolved.allOf)) {
		for (const subSchema of resolved.allOf) {
			collectConstValuesFromSchema(subSchema, rootSchema, values, seen);
		}
	}

	if (Array.isArray(resolved.anyOf)) {
		for (const subSchema of resolved.anyOf) {
			collectConstValuesFromSchema(subSchema, rootSchema, values, seen);
		}
	}

	if (Array.isArray(resolved.oneOf)) {
		for (const subSchema of resolved.oneOf) {
			collectConstValuesFromSchema(subSchema, rootSchema, values, seen);
		}
	}
}

function collectPropertyValuesFromSchema(
	schema: JSONSchema | undefined,
	property: string,
	rootSchema: JSONSchema,
	values: Set<string>,
	seen = new WeakSet<object>()
): void {
	if (!schema || typeof schema !== 'object') {
		return;
	}

	if (seen.has(schema as object)) {
		return;
	}
	seen.add(schema as object);

	const resolved = resolveSchemaRefs(schema, rootSchema);
	if (resolved !== schema) {
		collectPropertyValuesFromSchema(
			resolved,
			property,
			rootSchema,
			values,
			seen
		);
		return;
	}

	if (resolved.properties && resolved.properties[property]) {
		collectConstValuesFromSchema(
			resolved.properties[property],
			rootSchema,
			values
		);
	}

	if (Array.isArray(resolved.allOf)) {
		for (const subSchema of resolved.allOf) {
			collectPropertyValuesFromSchema(
				subSchema,
				property,
				rootSchema,
				values,
				seen
			);
		}
	}

	if (Array.isArray(resolved.anyOf)) {
		for (const subSchema of resolved.anyOf) {
			collectPropertyValuesFromSchema(
				subSchema,
				property,
				rootSchema,
				values,
				seen
			);
		}
	}

	if (Array.isArray(resolved.oneOf)) {
		for (const subSchema of resolved.oneOf) {
			collectPropertyValuesFromSchema(
				subSchema,
				property,
				rootSchema,
				values,
				seen
			);
		}
	}
}

function filterSchemaByConstProperty(
	schema: JSONSchema,
	rootSchema: JSONSchema,
	propertyName: string,
	propertyValue: string,
	seen = new WeakSet<object>()
): JSONSchema | null {
	if (!schema || typeof schema !== 'object') {
		return null;
	}

	if (seen.has(schema as object)) {
		return null;
	}
	seen.add(schema as object);

	const resolved = resolveSchemaRefs(schema, rootSchema);
	if (resolved !== schema) {
		return filterSchemaByConstProperty(
			resolved,
			rootSchema,
			propertyName,
			propertyValue,
			seen
		);
	}

	const propertySchema = resolved.properties?.[propertyName];
	if (propertySchema) {
		const constants = new Set<string>();
		collectConstValuesFromSchema(propertySchema, rootSchema, constants);
		if (constants.has(propertyValue)) {
			return mergeCompositeSchemas(resolved, rootSchema);
		}
	}

	if (Array.isArray(resolved.anyOf)) {
		for (const option of resolved.anyOf) {
			const filtered = filterSchemaByConstProperty(
				option,
				rootSchema,
				propertyName,
				propertyValue,
				seen
			);
			if (filtered) {
				return filtered;
			}
		}
	}

	if (Array.isArray(resolved.oneOf)) {
		for (const option of resolved.oneOf) {
			const filtered = filterSchemaByConstProperty(
				option,
				rootSchema,
				propertyName,
				propertyValue,
				seen
			);
			if (filtered) {
				return filtered;
			}
		}
	}

	if (Array.isArray(resolved.allOf)) {
		let matched = false;
		for (const option of resolved.allOf) {
			const filtered = filterSchemaByConstProperty(
				option,
				rootSchema,
				propertyName,
				propertyValue,
				seen
			);
			if (filtered) {
				matched = true;
				break;
			}
		}
		if (matched) {
			return mergeCompositeSchemas(resolved, rootSchema);
		}
	}

	return null;
}

/**
 * Format JSON document while preserving cursor position
 * Returns the formatted text and new cursor position
 */
function formatJSON(
	doc: EditorState['doc'],
	cursorPos: number
): { formatted: string; newPos: number } {
	const text = doc.toString();

	try {
		const parsed = JSON.parse(text);
		const formatted = JSON.stringify(parsed, null, '\t');

		let nonWhitespaceCount = 0;
		for (let i = 0; i < cursorPos && i < text.length; i++) {
			if (!/\s/.test(text[i])) {
				nonWhitespaceCount++;
			}
		}

		let newPos = 0;
		let count = 0;
		for (let i = 0; i < formatted.length; i++) {
			if (!/\s/.test(formatted[i])) {
				count++;
				if (count >= nonWhitespaceCount) {
					newPos = i + 1;
					break;
				}
			}
		}

		return { formatted, newPos };
	} catch {
		return { formatted: text, newPos: cursorPos };
	}
}

/**
 * Format the editor content and update cursor position
 */
export function formatEditor(view: EditorView): void {
	const doc = view.state.doc;
	const cursorPos = view.state.selection.main.head;

	const { formatted, newPos } = formatJSON(doc, cursorPos);

	if (formatted !== doc.toString()) {
		view.dispatch({
			changes: { from: 0, to: doc.length, insert: formatted },
			selection: { anchor: newPos },
		});
	}
}

/**
 * Fetch a JSON schema from a URL
 */
async function fetchSchema(url: string): Promise<JSONSchema | null> {
	if (schemaCache.has(url)) {
		return schemaCache.get(url)!;
	}

	try {
		const response = await fetch(url);
		if (!response.ok) {
			throw new Error(`Failed to fetch schema: ${response.statusText}`);
		}
		const schema = await response.json();
		schemaCache.set(url, schema);
		return schema;
	} catch {
		return null;
	}
}

/**
 * Extract the $schema URL from the JSON document
 */
function getSchemaUrl(doc: string): string | null {
	try {
		const parsed = JSON.parse(doc);
		return parsed.$schema || null;
	} catch {
		const match = doc.match(/"?\$schema"?\s*:\s*"([^"]+)"/);
		return match ? match[1] : null;
	}
}

/**
 * Check if cursor is in a position to suggest property keys
 */
function isInPropertyKeyPosition(
	doc: EditorState['doc'],
	pos: number
): boolean {
	const textBefore = doc.sliceString(0, pos);
	const trimmed = textBefore.trim();

	if (trimmed.endsWith('{') || trimmed.endsWith(',')) {
		return true;
	}

	const lastChars = textBefore.slice(-20);
	if (lastChars.match(/[{,]\s*"\w*$/)) {
		return true;
	}

	if (lastChars.match(/[{,]\s*"$/)) {
		return true;
	}

	return false;
}

export { getStringNodeAtPosition, completionKeymap };

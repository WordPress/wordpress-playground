import { EditorState } from '@codemirror/state';
import {
	getDiscriminatorPropertyName,
	getRootObjectPropertyValue,
	resolveSchemaRefs,
} from './json-schema-utils';
import type { JSONSchema } from './types';

describe('JSON schema utilities', () => {
	it('resolves chained schema references', () => {
		const rootSchema: JSONSchema = {
			definitions: {
				BlueprintV2Declaration: {
					$ref: '#/definitions/BlueprintV2',
				},
				BlueprintV2: {
					type: 'object',
					properties: {
						version: { type: 'number', const: 2 },
					},
				},
			},
		};

		expect(
			resolveSchemaRefs(
				{ $ref: '#/definitions/BlueprintV2Declaration' },
				rootSchema
			)
		).toMatchObject({
			type: 'object',
			properties: {
				version: { type: 'number', const: 2 },
			},
		});
	});

	it.each([
		{
			name: 'infers a required property fixed in every branch',
			required: ['step'],
			bar: { step: { type: 'string', const: 'bar' } },
			expected: 'step',
		},
		{
			name: 'ignores a property that one branch does not fix',
			required: ['step'],
			bar: { step: { type: 'string' } },
			expected: undefined,
		},
		{
			name: 'ignores an optional fixed property',
			required: [],
			bar: { step: { type: 'string', const: 'bar' } },
			expected: undefined,
		},
		{
			name: 'ignores a property that two branches fix to the same value',
			required: ['step'],
			bar: { step: { type: 'string', const: 'foo' } },
			expected: undefined,
		},
		{
			name: 'ignores a property that one branch fixes to a non-string',
			required: ['step'],
			bar: { step: { type: 'number', const: 1 } },
			expected: undefined,
		},
	])('$name', ({ required, bar, expected }) => {
		expect(
			getDiscriminatorPropertyName({
				type: 'object',
				required,
				oneOf: [
					{
						type: 'object',
						properties: { step: { type: 'string', const: 'foo' } },
					},
					{ type: 'object', properties: bar },
				],
			})
		).toBe(expected);
	});

	it('ignores a union without branches', () => {
		expect(
			getDiscriminatorPropertyName({
				type: 'object',
				required: ['step'],
				oneOf: [],
			})
		).toBeUndefined();
	});

	it('reads a root property from incomplete JSON', () => {
		const doc = EditorState.create({
			doc: '{ "version": 2, "plugins": [',
		}).doc;

		expect(getRootObjectPropertyValue(doc, 'version')).toBe(2);
	});
});

import { ProgressTracker, type ProgressTrackerEvent } from '@php-wasm/progress';
import type { UniversalPHP } from '@php-wasm/universal';
import { createProgressTranslator } from './progress-translations';
import { compileBlueprintV1 } from './v1/compile';
import { compileBlueprintV2 } from './v2/compile';

// Contracts: each run owns its locale, templates translate before interpolation,
// and v2 lowering forwards the translator. Shared state and separate compiler/step
// execution paths could otherwise lose translations or leak a different run's locale.
describe('progress translations', () => {
	it('keeps concurrent translators independent and falls back for missing strings', () => {
		const spanish = createProgressTranslator({
			'': { lang: 'es_ES', 'plural-forms': 'nplurals=2; plural=n != 1;' },
			'Preparing WordPress': ['Preparando WordPress'],
		});
		const portuguese = createProgressTranslator({
			'': { lang: 'pt_BR', 'plural-forms': 'nplurals=2; plural=n > 1;' },
			'Preparing WordPress': ['Preparando o WordPress'],
		});
		expect(spanish('Preparing WordPress')).toBe('Preparando WordPress');
		expect(portuguese('Preparing WordPress')).toBe(
			'Preparando o WordPress'
		);
		expect(spanish('Preparing WordPress')).toBe('Preparando WordPress');
		expect(spanish('Missing')).toBe('Missing');
		expect(createProgressTranslator()('Preparing WordPress')).toBe(
			'Preparing WordPress'
		);
	});

	it('keeps the transport catalog structured-cloneable after translating', () => {
		const catalog = {
			'': { lang: 'es_ES', 'plural-forms': 'nplurals=2; plural=n != 1;' },
			'Preparing WordPress': ['Preparando WordPress'],
		};
		const translate = createProgressTranslator(catalog);
		expect(translate('Preparing WordPress')).toBe('Preparando WordPress');
		expect(structuredClone(catalog)).toEqual(catalog);
		expect(createProgressTranslator(catalog)('Preparing WordPress')).toBe(
			'Preparando WordPress'
		);
	});

	it('translates a step template before inserting the resource name', async () => {
		const tracker = new ProgressTracker();
		const captions: string[] = [];
		tracker.addEventListener('progress', (event: ProgressTrackerEvent) =>
			captions.push(event.detail.caption)
		);
		const compiled = await compileBlueprintV1(
			{
				steps: [
					{ step: 'activateTheme', themeFolderName: 'custom-theme' },
				],
			},
			{
				progress: tracker,
				translate: createProgressTranslator({
					'Activating %s': ['Activando %s'],
				}),
			}
		);
		await compiled.run({
			documentRoot: '/wordpress',
			fileExists: async () => true,
			run: async () => ({ text: 'Theme activated successfully' }),
		} as unknown as UniversalPHP);
		expect(captions).toContain('Activando custom-theme');
	});

	it('localizes generated v2 progress metadata', async () => {
		const compiled = await compileBlueprintV2(
			{
				version: 2,
				siteOptions: { blogname: 'Example' },
			},
			{
				translate: createProgressTranslator({
					'Setting site options': ['Configurando opciones'],
				}),
			}
		);
		expect(
			compiled.steps.some(
				(step) => step.progress?.caption === 'Configurando opciones'
			)
		).toBe(true);
	});
});

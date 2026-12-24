import { PHP } from '@php-wasm/universal';
import { loadNodeRuntime } from '@php-wasm/node';
import { RecommendedPHPVersion } from '@wp-playground/common';
import { WordPressFetchNetworkTransport } from './wordpress-fetch-network-transport';

describe('WordPressFetchNetworkTransport', () => {
	let php: PHP;
	beforeEach(async () => {
		php = new PHP(await loadNodeRuntime(RecommendedPHPVersion));
	});

	afterEach(() => {
		php.exit();
	});

	describe('setEnabled', () => {
		it('should define USE_FETCH_FOR_REQUESTS without adding it to consts.json', async () => {
			php.defineConstant('FOO', 'bar');

			await new WordPressFetchNetworkTransport().setEnabled(php, true);

			const response = await php.run({
				code: `<?php echo json_encode(USE_FETCH_FOR_REQUESTS);`,
			});
			expect(response.json).toBe(true);
			expect(
				JSON.parse(php.readFileAsText('/internal/shared/consts.json'))
			).toEqual({ FOO: 'bar' });
		});

		it('should keep a USE_FETCH_FOR_REQUESTS value defined with defineConstant()', async () => {
			php.defineConstant('USE_FETCH_FOR_REQUESTS', false);

			await new WordPressFetchNetworkTransport().setEnabled(php, true);

			const response = await php.run({
				code: `<?php echo json_encode(USE_FETCH_FOR_REQUESTS);`,
			});
			expect(response.json).toBe(false);
		});

		it('should set USE_FETCH_FOR_REQUESTS back to false when disabled after being enabled', async () => {
			const transport = new WordPressFetchNetworkTransport();

			await transport.setEnabled(php, true);
			await transport.setEnabled(php, false);

			const response = await php.run({
				code: `<?php echo json_encode(USE_FETCH_FOR_REQUESTS);`,
			});
			expect(response.json).toBe(false);
		});
	});
});

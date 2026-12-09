import { encodeAsMultipart } from '../lib/encode-as-multipart';

// Contract: multipart fields and uploads survive UTF-8 encoding unchanged.
// Character counts can corrupt offsets independently of PHP's multipart parser.
describe('encodeAsMultipart', () => {
	it.each(['My Site', '参加サイト', 'Café', 'My Site 🌏'])(
		'preserves the field value %s and the following field',
		async (title) => {
			const { bytes, contentType } = await encodeAsMultipart({
				weblog_title: title,
				user_name: 'admin',
			});
			const form = await new Response(bytes, {
				headers: { 'Content-Type': contentType },
			}).formData();

			expect(form.get('weblog_title')).toBe(title);
			expect(form.get('user_name')).toBe('admin');
		}
	);

	it('preserves Unicode field names, filenames, and uploaded bytes', async () => {
		const contents = new Uint8Array([0, 128, 255, 13, 10]);
		const { bytes, contentType } = await encodeAsMultipart({
			名前: '日本語',
			upload: new File([contents], '画像🌏.bin'),
			after: 'sentinel',
		});
		const form = await new Response(bytes, {
			headers: { 'Content-Type': contentType },
		}).formData();
		const upload = form.get('upload') as File;

		expect(form.get('名前')).toBe('日本語');
		expect(upload.name).toBe('画像🌏.bin');
		expect(new Uint8Array(await upload.arrayBuffer())).toEqual(contents);
		expect(form.get('after')).toBe('sentinel');
	});
});

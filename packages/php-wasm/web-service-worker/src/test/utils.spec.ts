import { describe, expect, it, vi } from 'vitest';
import {
	cloneRequest,
	convertFetchEventToPHPRequest,
	getRequestHeaders,
	removeContentSecurityPolicyDirective,
} from '../lib/utils';

describe('cloneRequest', () => {
	it('keeps cancellation when rewriting a request URL for the proxy', async () => {
		const controller = new AbortController();
		const request = new Request('https://example.com', {
			signal: controller.signal,
		});
		const cloned = await cloneRequest(request, {
			url: 'https://proxy.example/?https://example.com',
		});
		expect(cloned.signal.aborted).toBe(false);
		controller.abort();
		expect(cloned.signal.aborted).toBe(true);
	});
	it('should clone request headers', async () => {
		const request = new Request('http://localhost', {
			headers: {
				'Content-Type': 'text/plain',
				'X-Wp-Nonce': '123456',
			},
		});
		const cloned = await cloneRequest(request, {});
		expect(cloned.headers.get('content-type')).toBe('text/plain');
		expect(cloned.headers.get('x-wp-nonce')).toBe('123456');
	});
});

describe('getRequestHeaders', () => {
	it('should extract request headers', async () => {
		const request = new Request('http://localhost', {
			headers: {
				'Content-Type': 'text/plain',
				'X-Wp-Nonce': '123456',
			},
		});
		expect(getRequestHeaders(request)).toEqual({
			'content-type': 'text/plain',
			'x-wp-nonce': '123456',
		});
	});
});

describe('removeContentSecurityPolicyDirective', () => {
	it('should remove the specified directive from the middle of the Content-Security-Policy header value', () => {
		const cspHeader =
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe(
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self';"
		);
	});

	it('should remove the specified directive from the beginning of the Content-Security-Policy header value', () => {
		const cspHeader =
			"frame-ancestors 'self'; default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe(
			" default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self';"
		);
	});

	it('should remove the specified directive from the end of the Content-Security-Policy header value', () => {
		const cspHeader =
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe(
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self';"
		);
	});

	it('should remove the specified directive from the Content-Security-Policy header value when there are multiple directives', () => {
		const cspHeader =
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'self'; frame-ancestors 'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe(
			"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self';"
		);
	});

	it('should remove the specified directive when preceded by every type of ASCII whitespace', () => {
		const cspHeader =
			"default-src 'self';\u{9}\u{A}\u{C}\u{D}\u{20}frame-ancestors 'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe("default-src 'self';");
	});

	it('should remove the specified directive when followed by every type of ASCII whitespace', () => {
		const cspHeader =
			"default-src 'self'; frame-ancestors\u{9}\u{A}\u{C}\u{D}\u{20}'self';";
		const directiveToRemove = 'frame-ancestors';
		const filteredCspHeader = removeContentSecurityPolicyDirective(
			directiveToRemove,
			cspHeader
		);
		expect(filteredCspHeader).toBe("default-src 'self';");
	});
});

describe('convertFetchEventToPHPRequest', () => {
	it('should not throw on response header values outside ISO-8859-1', async () => {
		vi.stubGlobal('self', { navigator: { userAgent: 'test' } });
		const value = 'テスト';
		const event = {
			request: new Request(
				'http://localhost/scope:abc/wp-json/wp/v2/users'
			),
		} as FetchEvent;
		const response = await convertFetchEventToPHPRequest(
			event,
			async () => ({
				httpStatusCode: 200,
				headers: {
					'content-type': ['application/json'],
					'x-wp-deprecatedparam': [value],
				},
				bytes: new Uint8Array(),
			})
		);
		expect(response.headers.get('content-type')).toBe('application/json');
		const sent = response.headers.get('x-wp-deprecatedparam')!;
		expect(
			new TextDecoder().decode(
				Uint8Array.from(sent, (c) => c.charCodeAt(0))
			)
		).toBe(value);
	});
});

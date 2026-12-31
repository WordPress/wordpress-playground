import { describe, it, expect, beforeEach } from 'vitest';
import {
	approveGitHubRepository,
	createGitAuthHeaders,
	shouldShowGitHubAuthModal,
} from './git-auth-helpers';
import { approvedGitHubRepositories, oAuthState, setOAuthToken } from './state';

describe('createGitAuthHeaders', () => {
	beforeEach(() => {
		oAuthState.value = { token: '', isAuthorizing: false };
		approvedGitHubRepositories.clear();
		approveGitHubRepository('https://github.com/user/repo');
	});

	describe('with GitHub token present', () => {
		beforeEach(() => {
			oAuthState.value = {
				token: 'gho_TestToken123',
				isAuthorizing: false,
			};
		});

		it('includes Authorization header for github.com URLs', () => {
			const getHeaders = createGitAuthHeaders();
			const headers = getHeaders('https://github.com/user/repo');

			expect(headers).toHaveProperty('Authorization');
			expect(headers.Authorization).toMatch(/^Basic /);
			expect(headers).toHaveProperty(
				'X-Cors-Proxy-Allowed-Request-Headers',
				'Authorization'
			);
		});

		it('includes Authorization header for other URL forms of an approved repository', () => {
			const getHeaders = createGitAuthHeaders();

			expect(
				getHeaders('https://github.com/User/Repo.git')
			).toHaveProperty('Authorization');
			expect(
				getHeaders('https://www.github.com/user/repo/')
			).toHaveProperty('Authorization');
		});

		it('does NOT include Authorization header for repositories the user did not approve (security)', () => {
			const getHeaders = createGitAuthHeaders();

			expect(getHeaders('https://github.com/user/private')).toEqual({});
			expect(getHeaders('https://github.com/other/repo')).toEqual({});
			expect(
				getHeaders('https://api.github.com/repos/user/repo')
			).toEqual({});
		});

		it('does NOT include Authorization header for paths below an approved repository (security)', () => {
			const getHeaders = createGitAuthHeaders();

			expect(
				getHeaders('https://github.com/user/repo/tree/trunk/src')
			).toEqual({});
			expect(
				getHeaders(
					'https://github.com/user/repo/..%2F..%2Fother%2Fsecret'
				)
			).toEqual({});
		});

		it('does NOT include Authorization header after the token changes (security)', () => {
			setOAuthToken('gho_OtherToken456');
			const getHeaders = createGitAuthHeaders();

			expect(getHeaders('https://github.com/user/repo')).toEqual({});
		});

		it('does NOT approve repositories from non-GitHub URLs (security)', () => {
			approveGitHubRepository(
				'https://raw.githubusercontent.com/other/repo/trunk/blueprint.json'
			);
			approveGitHubRepository('https://gitlab.com/other/repo');
			const getHeaders = createGitAuthHeaders();

			expect(getHeaders('https://github.com/other/repo')).toEqual({});
		});

		it('does NOT include Authorization header for non-GitHub URLs', () => {
			const getHeaders = createGitAuthHeaders();

			expect(getHeaders('https://gitlab.com/user/repo')).toEqual({});
			expect(getHeaders('https://bitbucket.org/user/repo')).toEqual({});
		});

		it('does NOT include Authorization header for malicious URLs (security)', () => {
			const getHeaders = createGitAuthHeaders();

			// github.com in path
			expect(getHeaders('https://evil.com/github.com/fake')).toEqual({});

			// github.com in query parameter
			expect(getHeaders('https://evil.com?redirect=github.com')).toEqual(
				{}
			);

			// look-alike domains
			expect(getHeaders('https://github.com.evil.com')).toEqual({});
			expect(getHeaders('https://mygithub.com')).toEqual({});
			expect(getHeaders('https://fakegithub.com')).toEqual({});
		});
	});

	describe('without GitHub token', () => {
		beforeEach(() => {
			oAuthState.value = { token: '', isAuthorizing: false };
		});

		it('returns empty headers even for GitHub URLs', () => {
			const getHeaders = createGitAuthHeaders();

			expect(getHeaders('https://github.com/user/repo')).toEqual({});
		});
	});

	describe('token encoding', () => {
		it('encodes token correctly as Basic auth', () => {
			oAuthState.value = { token: 'test-token', isAuthorizing: false };
			const getHeaders = createGitAuthHeaders();
			const headers = getHeaders('https://github.com/user/repo');

			const decoded = atob(headers.Authorization.replace('Basic ', ''));
			expect(decoded).toBe('test-token:');
		});

		it('handles tokens with non-ASCII characters (UTF-8)', () => {
			// This would fail with plain btoa(): "characters outside of the Latin1 range"
			oAuthState.value = {
				token: 'test-token-ąñ-emoji-🔑',
				isAuthorizing: false,
			};
			const getHeaders = createGitAuthHeaders();
			const headers = getHeaders('https://github.com/user/repo');

			expect(headers).toHaveProperty('Authorization');
			expect(headers.Authorization).toMatch(/^Basic /);

			// Verify the encoding is valid base64
			const base64Part = headers.Authorization.replace('Basic ', '');
			expect(() => atob(base64Part)).not.toThrow();
		});
	});
});

describe('shouldShowGitHubAuthModal', () => {
	it('shows the modal for a GitHub repository URL', () => {
		expect(shouldShowGitHubAuthModal('https://github.com/foo/bar')).toBe(
			true
		);
	});

	it('does NOT show the modal for GitHub URLs that cannot be approved', () => {
		expect(
			shouldShowGitHubAuthModal('https://api.github.com/repos/foo/bar')
		).toBe(false);
		expect(shouldShowGitHubAuthModal('https://github.com/foo')).toBe(false);
		expect(shouldShowGitHubAuthModal(undefined)).toBe(false);
	});
});

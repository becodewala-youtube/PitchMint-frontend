import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import axios from 'axios';
import api, { onUnauthorized } from '@/shared/lib/api';
import { normalizeApiBaseUrl } from '@/config/constants';

describe('API Client & Interceptors (api.ts)', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('has base URL set to API_URL without trailing /api suffix', () => {
    expect(api.defaults.baseURL).toBeDefined();
    expect(api.defaults.baseURL).not.toMatch(/\/api\/?$/i);
  });

  it('normalizes origin-only, trailing /api, and HTTPS API base URLs to a single /api prefix with Axios getUri()', () => {
    const cases = [
      { input: undefined, expected: 'http://localhost:5000/api/auth/signin' },
      { input: 'http://localhost:5000', expected: 'http://localhost:5000/api/auth/signin' },
      { input: 'http://localhost:5000/', expected: 'http://localhost:5000/api/auth/signin' },
      { input: 'http://localhost:5000/api', expected: 'http://localhost:5000/api/auth/signin' },
      { input: 'http://localhost:5000/api/', expected: 'http://localhost:5000/api/auth/signin' },
      { input: 'https://api.pitchmint.app', expected: 'https://api.pitchmint.app/api/auth/signin' },
      { input: 'https://api.pitchmint.app/api', expected: 'https://api.pitchmint.app/api/auth/signin' },
    ];

    for (const { input, expected } of cases) {
      const client = axios.create({ baseURL: normalizeApiBaseUrl(input) });
      expect(client.getUri({ url: '/api/auth/signin' })).toBe(expected);
    }
  });

  it('attaches Authorization header if token exists in localStorage', async () => {
    localStorage.setItem('token', 'valid-jwt-token');

    // Get the request interceptor handler
    const requestInterceptor = (api.interceptors.request as any).handlers[0];
    const config = {
      headers: {} as Record<string, string>,
    };

    const updatedConfig = await requestInterceptor.fulfilled(config);
    expect(updatedConfig.headers.Authorization).toBe('Bearer valid-jwt-token');
    expect(updatedConfig.headers['X-Request-ID']).toBeDefined();
  });

  it('does not attach Authorization header if token does not exist in localStorage', async () => {
    const requestInterceptor = (api.interceptors.request as any).handlers[0];
    const config = {
      headers: {} as Record<string, string>,
    };

    const updatedConfig = await requestInterceptor.fulfilled(config);
    expect(updatedConfig.headers.Authorization).toBeUndefined();
    expect(updatedConfig.headers['X-Request-ID']).toBeDefined();
  });

  it('rejects request interceptor errors', async () => {
    const requestInterceptor = (api.interceptors.request as any).handlers[0];
    const error = new Error('Request setup failed');

    await expect(requestInterceptor.rejected(error)).rejects.toThrow('Request setup failed');
  });

  it('passes through successful responses and captures requestId', async () => {
    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const response = { status: 200, data: { success: true }, headers: { 'x-request-id': 'test-uuid' } };

    const result = responseInterceptor.fulfilled(response);
    expect(result).toBe(response);
    expect(result.requestId).toBe('test-uuid');
  });

  it('handles 401 Unauthorized by removing token from localStorage and rejecting error', async () => {
    localStorage.setItem('token', 'expired-token');

    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const error401 = {
      response: {
        status: 401,
        data: { message: 'Token expired' },
      },
    };

    await expect(responseInterceptor.rejected(error401)).rejects.toEqual(error401);
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('does not clear localStorage token on /api/auth/signin 401 with emailNotVerified', async () => {
    localStorage.setItem('token', 'existing-token');

    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const unverifiedError = {
      config: { url: '/api/auth/signin' },
      response: {
        status: 401,
        data: {
          message: 'Please verify your email before logging in',
          emailNotVerified: true,
          email: 'unverified@example.com',
        },
      },
    };

    await expect(responseInterceptor.rejected(unverifiedError)).rejects.toEqual(unverifiedError);
    expect(localStorage.getItem('token')).toBe('existing-token');
  });

  it('does not clear localStorage token or invoke onUnauthorized when PUT /api/auth/user returns Incorrect current password 401', async () => {
    localStorage.setItem('token', 'valid-session-token');
    const unauthorizedSpy = vi.fn();
    onUnauthorized(unauthorizedSpy);

    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const wrongPasswordError = {
      config: { url: '/api/auth/user', method: 'put' },
      response: {
        status: 401,
        data: {
          success: false,
          message: 'Incorrect current password',
        },
      },
    };

    await expect(responseInterceptor.rejected(wrongPasswordError)).rejects.toEqual(wrongPasswordError);
    expect(localStorage.getItem('token')).toBe('valid-session-token');
    expect(unauthorizedSpy).not.toHaveBeenCalled();
    onUnauthorized(() => {});
  });

  it('clears localStorage token and invokes onUnauthorized when PUT /api/auth/user returns Token invalidated 401', async () => {
    localStorage.setItem('token', 'revoked-session-token');
    const unauthorizedSpy = vi.fn();
    onUnauthorized(unauthorizedSpy);

    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const invalidatedTokenError = {
      config: { url: '/api/auth/user', method: 'put' },
      response: {
        status: 401,
        data: {
          message: 'Token has been invalidated. Please log in again.',
        },
      },
    };

    await expect(responseInterceptor.rejected(invalidatedTokenError)).rejects.toEqual(invalidatedTokenError);
    expect(localStorage.getItem('token')).toBeNull();
    expect(unauthorizedSpy).toHaveBeenCalledTimes(1);
    onUnauthorized(() => {});
  });

  it('passes through non-401 errors without clearing token', async () => {
    localStorage.setItem('token', 'valid-token');

    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const error500 = {
      response: {
        status: 500,
        data: { message: 'Internal server error' },
      },
    };

    await expect(responseInterceptor.rejected(error500)).rejects.toEqual(error500);
    expect(localStorage.getItem('token')).toBe('valid-token');
  });

  it('captures requestId on error responses', async () => {
    const responseInterceptor = (api.interceptors.response as any).handlers[0];
    const errorWithReqId = {
      response: {
        status: 500,
        headers: { 'x-request-id': 'error-uuid' },
        data: { message: 'Internal server error' },
      },
    };

    let caughtError: any;
    try {
      await responseInterceptor.rejected(errorWithReqId);
    } catch (err) {
      caughtError = err;
    }
    
    expect(caughtError.requestId).toBe('error-uuid');
  });
});

import { describe, it, expect } from 'vitest';
import { getErrorMessage } from '@/shared/utils/error.util';

describe('error.util - getErrorMessage', () => {
  it('returns fallback message when error is undefined or null', () => {
    expect(getErrorMessage(undefined)).toBe('An error occurred');
    expect(getErrorMessage(null, 'Custom fallback')).toBe('Custom fallback');
  });

  it('returns the error string when error is a string', () => {
    expect(getErrorMessage('Something went wrong')).toBe('Something went wrong');
  });

  it('extracts message from Axios-like response.data.message', () => {
    const error = {
      response: {
        data: {
          message: 'Invalid credentials provided',
        },
      },
    };
    expect(getErrorMessage(error)).toBe('Invalid credentials provided');
  });

  it('extracts error from Axios-like response.data.error', () => {
    const error = {
      response: {
        data: {
          error: 'Rate limit exceeded',
        },
      },
    };
    expect(getErrorMessage(error)).toBe('Rate limit exceeded');
  });

  it('extracts a single validation error message from express-validator response.data.errors', () => {
    const error = {
      message: 'Request failed with status code 400',
      response: {
        status: 400,
        data: {
          errors: [
            {
              type: 'field',
              msg: 'Password must be at least 8 characters long',
              path: 'password',
              location: 'body',
            },
          ],
        },
      },
    };
    expect(getErrorMessage(error)).toBe('Password must be at least 8 characters long');
  });

  it('extracts and joins multiple validation errors without producing [object Object]', () => {
    const error = {
      message: 'Request failed with status code 400',
      response: {
        status: 400,
        data: {
          errors: [
            { msg: 'Name is required', path: 'name' },
            { msg: 'Please provide a valid email', path: 'email' },
            { msg: 'Name is required', path: 'name' },
          ],
        },
      },
    };
    const result = getErrorMessage(error);
    expect(result).toBe('Name is required; Please provide a valid email');
    expect(result).not.toContain('[object Object]');
  });

  it('falls back safely when response.data.errors is malformed or missing usable messages', () => {
    const malformed = {
      response: {
        status: 400,
        data: {
          errors: [null, 123, { code: 'ERR_UNKNOWN' }],
        },
      },
    };
    expect(getErrorMessage(malformed, 'Validation failed')).toBe('Validation failed');
    expect(getErrorMessage({ response: {} }, 'Missing data fallback')).toBe('Missing data fallback');
  });

  it('extracts message from standard Error object', () => {
    const error = new Error('Network timeout');
    expect(getErrorMessage(error)).toBe('Network timeout');
  });

  it('returns fallback when error is an object without message or response', () => {
    expect(getErrorMessage({}, 'Unknown failure')).toBe('Unknown failure');
    expect(getErrorMessage({ foo: 'bar' })).toBe('An error occurred');
  });

  it('is bound to globalThis for ambient calls', () => {
    expect(typeof globalThis.getErrorMessage).toBe('function');
    expect(globalThis.getErrorMessage('Global test')).toBe('Global test');
  });
});

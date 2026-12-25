import { describe, it, expect } from 'vitest';
import { getSafeHref } from '@/shared/utils/safeUrl';

describe('getSafeHref', () => {
  it('allows https, http, and mailto URLs', () => {
    expect(getSafeHref('https://example.com/contact')).toBe('https://example.com/contact');
    expect(getSafeHref('http://example.com')).toBe('http://example.com/');
    expect(getSafeHref('mailto:founder@example.com')).toBe('mailto:founder@example.com');
  });

  it('rejects dangerous or malformed URLs', () => {
    expect(getSafeHref('javascript:alert(1)')).toBeUndefined();
    expect(getSafeHref('JAVASCRIPT:alert(1)')).toBeUndefined();
    expect(getSafeHref('data:text/html,<script>alert(1)</script>')).toBeUndefined();
    expect(getSafeHref('vbscript:msgbox(1)')).toBeUndefined();
    expect(getSafeHref('/relative/path')).toBeUndefined();
    expect(getSafeHref('')).toBeUndefined();
    expect(getSafeHref(null)).toBeUndefined();
    expect(getSafeHref(undefined)).toBeUndefined();
  });
});

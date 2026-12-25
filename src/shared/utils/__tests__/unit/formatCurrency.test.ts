import { describe, it, expect } from 'vitest';
import { formatCurrencyScale } from '@/shared/utils/formatCurrency';

describe('formatCurrencyScale', () => {
  it('formats billions, millions, thousands, and small amounts accurately', () => {
    expect(formatCurrencyScale(50_000_000_000)).toBe('$50.0B');
    expect(formatCurrencyScale(12_000_000_000)).toBe('$12.0B');
    expect(formatCurrencyScale(650_000_000)).toBe('$650.0M');
    expect(formatCurrencyScale(650_000_000, '$', 0)).toBe('$650M');
    expect(formatCurrencyScale(45_500)).toBe('$45.5K');
    expect(formatCurrencyScale(950)).toBe('$950');
  });

  it('handles zero, null, undefined, NaN, and negative values safely', () => {
    expect(formatCurrencyScale(0)).toBe('$0');
    expect(formatCurrencyScale(null)).toBe('$0');
    expect(formatCurrencyScale(undefined)).toBe('$0');
    expect(formatCurrencyScale(Number.NaN)).toBe('$0');
    expect(formatCurrencyScale(-2_500_000_000)).toBe('-$2.5B');
  });
});

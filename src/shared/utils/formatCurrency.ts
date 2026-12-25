/**
 * Formats a numeric market-size / currency value with compact scale suffixes
 * (K, M, B) while preserving a consistent sign and unit label.
 */
export function formatCurrencyScale(
  value: number | null | undefined,
  currencySymbol = '$',
  decimals = 1
): string {
  const num = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1e9) {
    return `${sign}${currencySymbol}${(abs / 1e9).toFixed(decimals)}B`;
  }
  if (abs >= 1e6) {
    return `${sign}${currencySymbol}${(abs / 1e6).toFixed(decimals)}M`;
  }
  if (abs >= 1e3) {
    return `${sign}${currencySymbol}${(abs / 1e3).toFixed(decimals)}K`;
  }
  return `${sign}${currencySymbol}${abs.toFixed(0)}`;
}

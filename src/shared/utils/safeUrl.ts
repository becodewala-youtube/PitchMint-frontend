const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);

/**
 * Validates an external URL against an explicit protocol allowlist so untrusted
 * API or AI-generated links cannot execute javascript:/data: URIs.
 */
export function getSafeHref(rawUrl: string | null | undefined): string | undefined {
  if (typeof rawUrl !== 'string') return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return undefined;
    }
    return parsed.href;
  } catch {
    return undefined;
  }
}

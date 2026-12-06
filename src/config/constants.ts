export function normalizeApiBaseUrl(rawUrl?: string): string {
  const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
  if (!trimmed) {
    return 'http://localhost:5000';
  }
  return trimmed.replace(/\/api$/i, '');
}

export const API_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

export const APP_CONFIG = {
  name: 'PitchMint',
  tagline: 'Your startup journey',
  apiTimeout: 15000,
} as const;

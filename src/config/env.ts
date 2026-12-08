export interface AppEnvConfig {
  apiBaseUrl: string;
  apiTimeoutMs: number;
  siteUrl: string;
  menzaAppUrl: string;
  menzaInstagramUrl: string;
  ga4MeasurementId: string;
  contactEmail: string;
  contactPhone: string;
  officeAddress: string;
  mapsUrl: string;
}

function normalizeUrl(raw: string | undefined, fallback: string): string {
  const val = (raw ?? fallback).trim();
  return val.replace(/\/+$/, '');
}

function getRuntimeApiOverride(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem('qn_api_base')?.trim() || '';
  } catch {
    return '';
  }
}

const parsedTimeout = Number(import.meta.env.VITE_API_TIMEOUT_MS);

export const env: AppEnvConfig = {
  apiBaseUrl: normalizeUrl(
    getRuntimeApiOverride() || import.meta.env.VITE_API_BASE_URL,
    'https://localhost:55438'
  ),
  apiTimeoutMs: Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : 15000,
  siteUrl: normalizeUrl(import.meta.env.VITE_SITE_URL, 'https://qubenexus.co.in'),
  menzaAppUrl: normalizeUrl(import.meta.env.VITE_MENZA_APP_URL, 'https://www.menzaapp.co.in'),
  menzaInstagramUrl: (
    import.meta.env.VITE_MENZA_INSTAGRAM_URL ??
    'https://www.instagram.com/menza__restaurant_pos_software?fqnt=MTUybWZtcjNyZGtiNA=='
  ).trim(),
  ga4MeasurementId: (import.meta.env.VITE_GA4_MEASUREMENT_ID ?? '').trim(),
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL ?? 'admin@qubenexus.co.in').trim(),
  contactPhone: (import.meta.env.VITE_CONTACT_PHONE ?? '+91 81095 38213').trim(),
  officeAddress: (
    import.meta.env.VITE_OFFICE_ADDRESS ??
    'Plot no 31, Sage Suncity Phase 2, Near Sahara Bypass, Bhopal 462033, India'
  ).trim(),
  mapsUrl: (
    import.meta.env.VITE_MAPS_URL ??
    'https://maps.google.com/?q=Sage+Suncity+Phase+2+Sahara+Bypass+Bhopal+462033'
  ).trim()
};

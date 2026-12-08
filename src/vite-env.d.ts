/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT_MS?: string;
  readonly VITE_SITE_URL?: string;
  readonly VITE_MENZA_APP_URL?: string;
  readonly VITE_MENZA_INSTAGRAM_URL?: string;
  readonly VITE_GA4_MEASUREMENT_ID?: string;
  readonly VITE_CONTACT_EMAIL?: string;
  readonly VITE_CONTACT_PHONE?: string;
  readonly VITE_OFFICE_ADDRESS?: string;
  readonly VITE_MAPS_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

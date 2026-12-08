import { env } from '../config/env';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __qnGaInitialized?: boolean;
  }
}

const PII_KEYS = new Set([
  'name',
  'fullname',
  'email',
  'mobile',
  'mobilenumber',
  'phone',
  'message',
  'additionalrequirements',
  'address'
]);

function initGa4() {
  if (!env.ga4MeasurementId || window.__qnGaInitialized) return;
  window.__qnGaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', env.ga4MeasurementId, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(env.ga4MeasurementId)}`;
  document.head.appendChild(script);
}

initGa4();

export const analyticsService = {
  track(eventName: string, params: Record<string, string | number | boolean | undefined> = {}) {
    const search = new URLSearchParams(window.location.search || '');
    const clean: Record<string, unknown> = {
      utm_source: search.get('utm_source') || undefined,
      utm_medium: search.get('utm_medium') || undefined,
      utm_campaign: search.get('utm_campaign') || undefined,
      page_path: window.location.pathname || '/'
    };

    Object.entries(params).forEach(([k, v]) => {
      if (!PII_KEYS.has(k.toLowerCase()) && v !== undefined && v !== '') {
        clean[k] = v;
      }
    });

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, clean);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...clean });
    }
  }
};

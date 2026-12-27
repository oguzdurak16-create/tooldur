// Single owner of the Google scripts. Nothing here runs a request until the
// visitor has opted in, and a withdrawal stops the tags that are already loaded.
export const GA_ID = 'G-J5SC4H2SQE';
export const ADS_ID = 'AW-877286241';
const GTAG_SCRIPT_ID = 'tooldur-gtag-script';
const ANALYTICS_EVENT = 'tooldur:analytics-state';

export type OptionalConsent = { analytics: boolean; advertising: boolean };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const configured = new Set<string>();

function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || [];
  // gtag.js only reads `arguments` objects, so a plain array would be ignored.
  window.gtag = window.gtag || function push() { window.dataLayer?.push(arguments); };
  window.gtag(...args);
}

function setAnalyticsDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
}

export function injectScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
}

export function areGoogleTagsLoaded(): boolean {
  return Boolean(document.getElementById(GTAG_SCRIPT_ID) || document.getElementById('tooldur-adsense-script'));
}

export function getAnalyticsConsent(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.tdAnalyticsGranted === 'true';
}

export function subscribeAnalyticsConsent(callback: () => void): () => void {
  window.addEventListener(ANALYTICS_EVENT, callback);
  return () => window.removeEventListener(ANALYTICS_EVENT, callback);
}

function configure(id: string, options?: Record<string, unknown>) {
  if (configured.has(id)) return;
  configured.add(id);
  gtag('config', id, options ?? {});
}

/** Applies a stored or freshly given choice. Denied categories load nothing. */
export function applyGoogleConsent({ analytics, advertising }: OptionalConsent) {
  setAnalyticsDisabled(!analytics);

  if (analytics || advertising) {
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: advertising ? 'granted' : 'denied',
      ad_user_data: advertising ? 'granted' : 'denied',
      ad_personalization: advertising ? 'granted' : 'denied',
    });
    if (!document.getElementById(GTAG_SCRIPT_ID)) {
      gtag('js', new Date());
      injectScript(GTAG_SCRIPT_ID, `https://www.googletagmanager.com/gtag/js?id=${analytics ? GA_ID : ADS_ID}`);
    }
    // GoogleAnalytics.tsx sends page_view itself, so automatic ones stay off.
    if (analytics) configure(GA_ID, { send_page_view: false, anonymize_ip: true });
    if (advertising) configure(ADS_ID);
  }

  document.documentElement.dataset.tdAnalyticsGranted = String(analytics);
  window.dispatchEvent(new Event(ANALYTICS_EVENT));
}

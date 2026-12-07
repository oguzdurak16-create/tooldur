import { removeLocalePrefix } from './siteLanguage';

export const ADSENSE_CLIENT = 'ca-pub-4491868887846507';
export const AD_CONSENT_EVENT = 'tooldur:ad-consent';

export function isAdContentPath(pathname: string): boolean {
  const { pathnameWithoutLocale: path } = removeLocalePrefix(pathname);
  if (path === '/') return true;
  return /^(?:\/(?:arac|tool|kategori|category|blog|teknik-tablolar)(?:\/|$)|\/cad-viewer$)/.test(path)
    && !/^\/(?:arac|tool)\/proje-yonetimi(?:\/|$)/.test(path);
}

export function getAdConsent(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.tdAdsGranted === 'true';
}

export function publishAdConsent(granted: boolean): void {
  document.documentElement.dataset.tdAdsGranted = String(granted);
  window.dispatchEvent(new Event(AD_CONSENT_EVENT));
}

export function subscribeAdConsent(callback: () => void): () => void {
  window.addEventListener(AD_CONSENT_EVENT, callback);
  return () => window.removeEventListener(AD_CONSENT_EVENT, callback);
}

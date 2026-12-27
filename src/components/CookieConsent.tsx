'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { useModalDialog } from '@/hooks/useModalDialog';
import styles from './CookieConsent.module.css';
import { ADSENSE_CLIENT, getAdConsent, isAdContentPath, publishAdConsent, subscribeAdConsent } from '@/lib/adPlacement';
import { applyGoogleConsent, areGoogleTagsLoaded, getAnalyticsConsent, injectScript, type OptionalConsent } from '@/lib/googleTags';
import { UI_TEXT, getLocaleFromPathname, getLocalizedPath } from '@/lib/siteLanguage';

const COOKIE_CONSENT_KEY = 'tooldur_cookie_consent';
const CONSENT_VERSION = 3;

type ConsentType = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  timestamp: number;
  version: number;
};

const defaultConsent: ConsentType = {
  necessary: true,
  analytics: false,
  advertising: false,
  timestamp: 0,
  version: CONSENT_VERSION,
};

function readSavedConsent() {
  try { return localStorage.getItem(COOKIE_CONSENT_KEY); }
  catch { return null; }
}

function normalizeConsent(value: Partial<ConsentType> | null | undefined): ConsentType {
  return {
    necessary: true,
    analytics: !!value?.analytics,
    advertising: !!value?.advertising,
    timestamp: value?.timestamp || Date.now(),
    version: value?.version || 1,
  };
}

function removeGoogleCookies({ analytics, advertising }: OptionalConsent) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0]?.trim())
    .filter(Boolean)
    .filter((name) =>
      (!analytics && /^_(?:ga|gid|gat)/.test(name)) || (!advertising && /^(?:_gcl|__gads|__gpi|IDE|DSID)/.test(name))
    );

  const host = window.location.hostname;
  const rootDomain = host.includes('.') ? `.${host.split('.').slice(-2).join('.')}` : host;
  const domains = ['', host, `.${host}`, rootDomain, '.tooldur.com'];

  names.forEach((name) => {
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    });
  });
}

/** Applies a choice everywhere. Returns true when a loaded tag must be unloaded. */
function applyConsent(consent: ConsentType, previous: OptionalConsent) {
  applyGoogleConsent(consent);
  publishAdConsent(consent.advertising);
  removeGoogleCookies(consent);
  if (!consent.analytics) {
    try { localStorage.removeItem('tooldur-traffic-browser'); }
    catch { /* Storage can be blocked; there is nothing to clean then. */ }
  }
  const withdrawn = (previous.analytics && !consent.analytics) || (previous.advertising && !consent.advertising);
  return withdrawn && areGoogleTagsLoaded();
}

const currentConsent = (): OptionalConsent => ({ analytics: getAnalyticsConsent(), advertising: getAdConsent() });

export default function CookieConsent() {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const allowAds = useSyncExternalStore(subscribeAdConsent, getAdConsent, () => false);
  useEffect(() => {
    if (!allowAds || !isAdContentPath(pathname)) return;
    injectScript(
      'tooldur-adsense-script',
      `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
    );
  }, [allowAds, pathname]);
  const t = UI_TEXT[locale].cookie;
  const [isVisible, setIsVisible] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<ConsentType>(defaultConsent);
  const settingsRef = useRef<HTMLDivElement>(null);
  const closeSettings = useCallback(() => setShowSettings(false), []);
  useModalDialog(isVisible && showSettings, settingsRef, closeSettings);

  useEffect(() => {
    const openSettings = () => {
      const saved = readSavedConsent();
      if (saved) {
        try {
          setConsent(normalizeConsent(JSON.parse(saved) as Partial<ConsentType>));
        } catch {
          setConsent(defaultConsent);
        }
      }
      setShowSettings(true);
      setIsVisible(true);
    };

    window.addEventListener('tooldur:cookie-settings', openSettings);

    const savedConsent = readSavedConsent();
    if (savedConsent) {
      try {
        const parsed = normalizeConsent(JSON.parse(savedConsent) as Partial<ConsentType>);
        setConsent(parsed);
        setIsVisible(false);
        applyConsent(parsed, currentConsent());
      } catch {
        setIsVisible(true);
      }
    }

    // A choice made in another tab applies here too.
    const syncTabs = (event: StorageEvent) => {
      if (event.key !== COOKIE_CONSENT_KEY || !event.newValue) return;
      try {
        const parsed = normalizeConsent(JSON.parse(event.newValue) as Partial<ConsentType>);
        setConsent(parsed);
        setIsVisible(false);
        if (applyConsent(parsed, currentConsent())) window.location.reload();
      } catch { /* Ignore a malformed value and keep the current choice. */ }
    };
    window.addEventListener('storage', syncTabs);

    return () => {
      window.removeEventListener('tooldur:cookie-settings', openSettings);
      window.removeEventListener('storage', syncTabs);
    };
  }, []);

  const saveConsent = (newConsent: ConsentType) => {
    const nextConsent: ConsentType = {
      necessary: true,
      analytics: !!newConsent.analytics,
      advertising: !!newConsent.advertising,
      timestamp: Date.now(),
      version: CONSENT_VERSION,
    };

    let saved = false;
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(nextConsent));
      saved = true;
    }
    catch { /* Apply this visit's choice even when persistent storage is blocked. */ }
    setConsent(nextConsent);
    const mustUnload = applyConsent(nextConsent, currentConsent());
    window.dispatchEvent(new Event('tooldur:analytics-consent'));
    // Removing a script element cannot undo its code. Restart without the Google
    // scripts once the new preference has been stored.
    if (mustUnload && saved) window.location.reload();
    document.documentElement.dataset.tdConsentKnown = 'true';
    setIsVisible(false);
    setShowSettings(false);
  };

  const acceptAll = () => saveConsent({ necessary: true, analytics: true, advertising: true, timestamp: Date.now(), version: CONSENT_VERSION });
  const rejectOptional = () => saveConsent({ necessary: true, analytics: false, advertising: false, timestamp: Date.now(), version: CONSENT_VERSION });
  const saveSettings = () => saveConsent(consent);

  if (!isVisible) return null;
  if (!showSettings) return <section className={`td-consent-notice ${styles.notice}`} role="region" aria-label={t.title}>
    <p>{t.settingsNote} <Link href={getLocalizedPath(locale, 'cookies')}>{t.policy}</Link></p>
    <div className={styles.actions}>
      <button type="button" onClick={rejectOptional}>{t.reject}</button>
      <button type="button" onClick={() => setShowSettings(true)}>{t.manage}</button>
      <button type="button" onClick={acceptAll}>{t.accept}</button>
    </div>
  </section>;

  return <div className={styles.backdrop} onMouseDown={closeSettings}>
    <div ref={settingsRef} className={styles.settings} role="dialog" aria-modal="true" aria-label={t.settingsTitle} tabIndex={-1} onMouseDown={(event) => event.stopPropagation()}>
<div className="p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="text-lg font-bold text-secondary-900">{t.settingsTitle}</h3>
                <p className="text-xs text-secondary-500 mt-1">{t.settingsNote}</p>
              </div>
              <button onClick={closeSettings} className="text-secondary-400 hover:text-secondary-600" aria-label={t.close}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <div className="p-4 bg-secondary-50 rounded-xl border border-secondary-100">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-secondary-900">{t.necessaryTitle}</h4>
                    <p className="text-sm text-secondary-600 mt-1">{t.necessaryText}</p>
                  </div>
                  <div className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">{t.alwaysActive}</div>
                </div>
              </div>

              <div className="p-4 bg-secondary-50 rounded-xl border border-secondary-100">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-secondary-900">{t.analyticsTitle}</h4>
                    <p className="text-sm text-secondary-600 mt-1">{t.analyticsText}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer" aria-label={t.analyticsTitle}>
                    <input type="checkbox" checked={consent.analytics} onChange={(e) => setConsent({ ...consent, analytics: e.target.checked })} className="sr-only peer" />
                    <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
                  </label>
                </div>
              </div>

              <div className="p-4 bg-secondary-50 rounded-xl border border-secondary-100">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-secondary-900">{t.adsTitle}</h4>
                    <p className="text-sm text-secondary-600 mt-1">{t.adsText}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer" aria-label={t.adsTitle}>
                    <input type="checkbox" checked={consent.advertising} onChange={(e) => setConsent({ ...consent, advertising: e.target.checked })} className="sr-only peer" />
                    <div className="w-11 h-6 bg-secondary-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600" />
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button onClick={rejectOptional} className="border border-secondary-200 text-secondary-800 hover:bg-secondary-50 font-semibold py-2.5 px-4 rounded-xl transition-colors">{t.reject}</button>
              <button onClick={saveSettings} className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors">{t.save}</button>
              <button onClick={acceptAll} className="border border-secondary-200 text-secondary-800 hover:bg-secondary-50 font-semibold py-2.5 px-4 rounded-xl transition-colors">{t.accept}</button>
            </div>
          </div>
    </div>
  </div>;
}

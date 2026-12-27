import { getAnalyticsConsent } from './googleTags';

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  // Without consent the event is dropped, not queued: a later "accept" must not
  // send what the visitor did before it.
  if (typeof window === 'undefined' || !eventName || !getAnalyticsConsent()) return;

  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== undefined)
  );

  window.gtag?.('event', eventName, cleanParams);
}

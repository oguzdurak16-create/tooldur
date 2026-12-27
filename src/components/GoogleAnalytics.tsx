'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { getAnalyticsConsent, subscribeAnalyticsConsent } from '@/lib/googleTags'

const SENSITIVE_QUERY_KEYS = new Set([
  'access_token',
  'refresh_token',
  'id_token',
  'token',
  'code',
  'provider_token',
  'provider_refresh_token',
])

function getSafeAnalyticsUrl() {
  const url = new URL(window.location.href)

  // URL fragments can contain Supabase/OAuth access and refresh tokens.
  // Fragments are never needed for analytics attribution, so never send them.
  url.hash = ''

  // Auth callbacks may also use sensitive query parameters (PKCE/OAuth code).
  // Never persist any callback query string in analytics.
  if (url.pathname === '/auth/callback') {
    url.search = ''
  } else {
    for (const key of Array.from(url.searchParams.keys())) {
      if (SENSITIVE_QUERY_KEYS.has(key.toLowerCase())) {
        url.searchParams.delete(key)
      }
    }
  }

  return {
    location: `${url.origin}${url.pathname}${url.search}`,
    path: `${url.pathname}${url.search}`,
  }
}

function sendPageView() {
  if (!getAnalyticsConsent()) return
  const safeUrl = getSafeAnalyticsUrl()

  window.gtag?.('event', 'page_view', {
    page_title: document.title,
    page_location: safeUrl.location,
    page_path: safeUrl.path,
  })
}

/** Sends one page_view per route, and only while analytics consent is given. */
export default function GoogleAnalytics() {
  const pathname = usePathname()
  const allowed = useSyncExternalStore(subscribeAnalyticsConsent, getAnalyticsConsent, () => false)

  useEffect(() => {
    if (!allowed) return
    const timer = window.setTimeout(sendPageView, 250)
    return () => window.clearTimeout(timer)
  }, [allowed, pathname])

  return null
}

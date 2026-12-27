import type { AnalyticsConsent } from './analytics';
import { COMPONENT_COPY_LABEL, GOOGLE_ADS_TAG_ID, isSignupEventId, SIGNUP_COMPLETE_PATH, SIGNUP_CONSENT_COOKIE, SIGNUP_DESTINATION, SIGNUP_MEASUREMENT_ORIGIN } from './auth/signup-measurement';

// These identifiers are public and belong to Rendyn's Google Ads account.
const COMPONENT_COPY_DESTINATION = `${GOOGLE_ADS_TAG_ID}/${COMPONENT_COPY_LABEL}`;
const SITE_ORIGIN = SIGNUP_MEASUREMENT_ORIGIN;
const LOGIN_CLICK_KEY = 'rendyn-signup-ad-click';
const CLICK_ID_PARAMS = ['gclid', 'gbraid', 'wbraid'];
export const ADS_CONSENT_KEY = 'rendyn-ad-measurement-consent-v2';

let sessionConsent: AnalyticsConsent | null = null;
let googleTag: ((...args: unknown[]) => void) | undefined;
let reloading = false;

export function adsMeasurementAvailable(): boolean {
  return typeof window !== 'undefined' && window.location.origin === SITE_ORIGIN;
}

export function isAdsMeasurementPage(pathname: string): boolean {
  return /^\/(?:$|components(?:\/[a-z0-9-]+)?\/?$|guides\/?$)/.test(pathname);
}

export function isAdsConsentPage(pathname: string): boolean {
  return pathname === '/login' || isAdsMeasurementPage(pathname);
}

export function readAdsConsent(): AnalyticsConsent | null {
  try {
    const choice = window.localStorage.getItem(ADS_CONSENT_KEY);
    return choice === 'accepted' || choice === 'declined' ? choice : null;
  } catch { return sessionConsent; }
}

export function setAdsConsent(choice: AnalyticsConsent): void {
  sessionConsent = choice;
  try { window.localStorage.setItem(ADS_CONSENT_KEY, choice); } catch { /* Use the choice for this page. */ }
  if (adsMeasurementAvailable()) {
    const maxAge = choice === 'accepted' ? 60 * 60 * 24 * 180 : 0;
    document.cookie = `${SIGNUP_CONSENT_COOKIE}=1; Path=/; Secure; SameSite=Lax; Max-Age=${maxAge}`;
    if (choice === 'declined') {
      try { window.sessionStorage.removeItem(LOGIN_CLICK_KEY); } catch { /* Storage is optional. */ }
    }
  }
  syncAdsMeasurement();
}

function measurementUrl(includeClickIds: boolean): string {
  const current = new URL(window.location.href);
  const page = new URL(current.pathname, SITE_ORIGIN);
  if (includeClickIds) {
    page.search = clickIds(current.searchParams).toString();
  }
  return page.href;
}

function clickIds(input: URLSearchParams): URLSearchParams {
  const result = new URLSearchParams();
  for (const key of CLICK_ID_PARAMS) {
    const value = input.get(key);
    if (value && /^[a-zA-Z0-9_-]{1,256}$/.test(value)) result.set(key, value);
  }
  return result;
}

function rememberLoginClick(): void {
  try {
    const ids = clickIds(new URL(window.location.href).searchParams).toString();
    if (ids) window.sessionStorage.setItem(LOGIN_CLICK_KEY, JSON.stringify({ ids, expires: Date.now() + 30 * 60_000 }));
  } catch { /* Sign-in proceeds when attribution is unavailable. */ }
}

function restoreLoginClick(): void {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(LOGIN_CLICK_KEY) ?? 'null');
    window.sessionStorage.removeItem(LOGIN_CLICK_KEY);
    if (typeof saved?.ids !== 'string' || typeof saved?.expires !== 'number' || saved.expires < Date.now()) return;
    const url = new URL(SIGNUP_COMPLETE_PATH, SITE_ORIGIN);
    url.search = clickIds(new URLSearchParams(saved.ids)).toString();
    if (url.search) window.history.replaceState(window.history.state, '', url);
  } catch { /* Sign-in proceeds when attribution is unavailable. */ }
}

export function syncAdsMeasurement(): void {
  if (!adsMeasurementAvailable()) return;
  const path = window.location.pathname;
  const consented = readAdsConsent() === 'accepted';
  if (consented && path === '/login') rememberLoginClick();
  const allowed = consented && (isAdsMeasurementPage(path) || path === SIGNUP_COMPLETE_PATH);
  if (!allowed) {
    // Reload to stop the third-party script after withdrawal or navigation out of public pages.
    if (googleTag && !reloading) {
      reloading = true;
      window.location.reload();
    }
    return;
  }
  if (googleTag || reloading) return;
  if (path === SIGNUP_COMPLETE_PATH) restoreLoginClick();

  const page = window as Window & { dataLayer?: unknown[] };
  const queue = page.dataLayer ??= [];
  // Google's loader expects the arguments object from the standard gtag snippet.
  // eslint-disable-next-line prefer-rest-params
  googleTag = function () { queue.push(arguments); };
  googleTag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
  });
  googleTag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' });
  googleTag('js', new Date());
  googleTag('config', GOOGLE_ADS_TAG_ID, {
    allow_ad_personalization_signals: false,
    send_page_view: false,
    page_location: measurementUrl(true),
    page_referrer: SITE_ORIGIN,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_TAG_ID}`;
  script.referrerPolicy = 'origin';
  document.head.append(script);
}

export function trackGoogleAdsSignup(id: string, finish: () => void): boolean {
  if (!adsMeasurementAvailable() || window.location.pathname !== SIGNUP_COMPLETE_PATH
    || readAdsConsent() !== 'accepted' || !isSignupEventId(id)) return false;
  try {
    syncAdsMeasurement();
    if (!googleTag || reloading) return false;
    googleTag('event', 'conversion', {
      send_to: SIGNUP_DESTINATION,
      transaction_id: id,
      page_location: `${SITE_ORIGIN}${SIGNUP_COMPLETE_PATH}`,
      event_callback: finish,
      event_timeout: 900,
    });
    return true;
  } catch { return false; }
}

export function trackGoogleAdsComponentCopy(): void {
  if (!adsMeasurementAvailable() || !isAdsMeasurementPage(window.location.pathname) || readAdsConsent() !== 'accepted') return;
  try {
    syncAdsMeasurement();
    if (reloading) return;
    googleTag?.('event', 'conversion', {
      send_to: COMPONENT_COPY_DESTINATION,
      page_location: measurementUrl(false),
    });
  } catch { /* Measurement must not interrupt copying. */ }
}

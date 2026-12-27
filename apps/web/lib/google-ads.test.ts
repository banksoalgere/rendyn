import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const saved = new Map<string, string>();
const session = new Map<string, string>();
const append = vi.fn();
const reload = vi.fn();

function openPage(url: string) {
  const page = {
    location: Object.assign(new URL(url), { reload }),
    localStorage: {
      getItem: (key: string) => saved.get(key) ?? null,
      setItem: (key: string, value: string) => saved.set(key, value),
    },
    sessionStorage: {
      getItem: (key: string) => session.get(key) ?? null,
      setItem: (key: string, value: string) => session.set(key, value),
      removeItem: (key: string) => session.delete(key),
    },
    history: {
      state: null,
      replaceState: (_state: unknown, _title: string, next: URL) => { page.location.href = next.href; },
    },
    dataLayer: [] as IArguments[],
  };
  vi.stubGlobal('window', page);
  return page;
}

beforeEach(() => {
  saved.clear();
  session.clear();
  vi.clearAllMocks();
  vi.resetModules();
  vi.stubGlobal('document', { createElement: () => ({}), head: { append } });
});

afterEach(() => vi.unstubAllGlobals());

describe('Google Ads component-copy measurement', () => {
  it('keeps Google disabled when only PostHog consent exists or ad measurement is declined', async () => {
    const page = openPage('https://rendyn.dev/components');
    const analytics = await import('./analytics');
    const ads = await import('./google-ads');
    saved.set(analytics.CONSENT_KEY, 'accepted');
    ads.syncAdsMeasurement();
    analytics.trackCopy('code', 'button');
    ads.setAdsConsent('declined');
    analytics.trackCopy('code', 'button');
    expect(append).not.toHaveBeenCalled();
    expect(page.dataLayer).toEqual([]);
  });

  it('loads once after opt-in and sends the copy conversion without copied data or private URL values', async () => {
    const page = openPage('https://rendyn.dev/components?gclid=ad_click-1&email=private%40example.com#private');
    const analytics = await import('./analytics');
    const ads = await import('./google-ads');
    ads.setAdsConsent('accepted');
    ads.syncAdsMeasurement();
    analytics.trackCopy('prompt');
    expect(page.dataLayer).toHaveLength(4);
    analytics.trackCopy('code', 'button');

    expect(append).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
      async: true,
      src: 'https://www.googletagmanager.com/gtag/js?id=AW-18581403238',
    }));
    expect(page.dataLayer.map((command) => Array.from(command))).toEqual([
      ['consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' }],
      ['consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' }],
      ['js', expect.any(Date)],
      ['config', 'AW-18581403238', {
        allow_ad_personalization_signals: false, send_page_view: false,
        page_location: 'https://rendyn.dev/components?gclid=ad_click-1', page_referrer: 'https://rendyn.dev',
      }],
      ['event', 'conversion', {
        send_to: 'AW-18581403238/pYABCP6OrbodEObsppxF', page_location: 'https://rendyn.dev/components',
      }],
    ]);
  });

  it('stops recording when consent is withdrawn in another tab', async () => {
    const page = openPage('https://rendyn.dev/components');
    const ads = await import('./google-ads');
    ads.setAdsConsent('accepted');
    saved.set(ads.ADS_CONSENT_KEY, 'declined');
    ads.syncAdsMeasurement();
    ads.trackGoogleAdsComponentCopy();
    ads.syncAdsMeasurement();
    expect(reload).toHaveBeenCalledOnce();
    expect(page.dataLayer).toHaveLength(4);
  });

  it.each(['https://rendyn.dev/login', 'https://rendyn.dev/oauth/consent', 'https://preview.rendyn.dev/components'])(
    'does not load the Google tag on %s', async (url) => {
      openPage(url);
      const ads = await import('./google-ads');
      ads.setAdsConsent('accepted');
      ads.trackGoogleAdsComponentCopy();
      expect(append).not.toHaveBeenCalled();
    },
  );
});

describe('Google Ads signup measurement', () => {
  const id = 'f36c6a25-69b1-4f70-a568-36a8d772a267';

  it('requires current opt-in and sends only the anonymous signup event on the completion page', async () => {
    const page = openPage('https://rendyn.dev/signup-complete');
    const ads = await import('./google-ads');
    const finish = vi.fn();
    saved.set('rendyn-ad-measurement-consent-v1', 'accepted');
    expect(ads.trackGoogleAdsSignup(id, finish)).toBe(false);
    expect(append).not.toHaveBeenCalled();

    ads.setAdsConsent('accepted');
    expect(ads.trackGoogleAdsSignup('invalid', finish)).toBe(false);
    expect(ads.trackGoogleAdsSignup(id, finish)).toBe(true);
    expect(Array.from(page.dataLayer.at(-1)!)).toEqual(['event', 'conversion', {
      send_to: 'AW-18581403238/wTNKCMHVt7odEObsppxF',
      transaction_id: id,
      page_location: 'https://rendyn.dev/signup-complete',
      event_callback: finish,
      event_timeout: 900,
    }]);
  });

  it('keeps the signup tag off the sign-in callback and component pages', async () => {
    const page = openPage('https://rendyn.dev/auth/callback?code=secret');
    const ads = await import('./google-ads');
    ads.setAdsConsent('accepted');
    expect(ads.trackGoogleAdsSignup(id, vi.fn())).toBe(false);
    expect(append).not.toHaveBeenCalled();
    page.location.pathname = '/components';
    expect(ads.trackGoogleAdsSignup(id, vi.fn())).toBe(false);
  });

  it('keeps direct ad-click attribution through signup without loading the tag on the login page', async () => {
    const page = openPage('https://rendyn.dev/login?gclid=direct-1&email=private%40example.com');
    const ads = await import('./google-ads');
    ads.syncAdsMeasurement();
    expect(session.size).toBe(0);
    ads.setAdsConsent('accepted');
    expect(append).not.toHaveBeenCalled();

    page.location.href = 'https://rendyn.dev/signup-complete';
    expect(ads.trackGoogleAdsSignup(id, vi.fn())).toBe(true);
    expect(page.location.href).toBe('https://rendyn.dev/signup-complete?gclid=direct-1');
    expect(session.size).toBe(0);
  });
});

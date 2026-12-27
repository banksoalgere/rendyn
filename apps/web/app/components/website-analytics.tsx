'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { analyticsConfigured, CONSENT_EVENT, CONSENT_KEY, readAnalyticsConsent, setAnalyticsConsent, syncAnalytics, trackClick, trackPageview } from '../../lib/analytics';
import { isAnalyticsPage } from '../../lib/analytics-privacy';
import { ADS_CONSENT_KEY, adsMeasurementAvailable, isAdsConsentPage, readAdsConsent, setAdsConsent, syncAdsMeasurement } from '../../lib/google-ads';
import styles from './website-analytics.module.css';

export function WebsiteAnalytics() {
  const pathname = usePathname();
  const [showChoice, setShowChoice] = useState<'initial' | 'manual' | null>(null);
  const [adsAvailable, setAdsAvailable] = useState(false);
  const [allowAnalytics, setAllowAnalytics] = useState(false);
  const [allowAdsMeasurement, setAllowAdsMeasurement] = useState(false);
  const analyticsAvailable = analyticsConfigured();
  const analyticsPage = analyticsAvailable && isAnalyticsPage(pathname ?? '');
  const showAnalytics = analyticsAvailable && (analyticsPage || showChoice === 'manual');
  const showAds = adsAvailable && (isAdsConsentPage(pathname ?? '') || showChoice === 'manual');

  useEffect(() => {
    let cancelled = false;
    const sync = async () => {
      const ads = adsMeasurementAvailable();
      const analyticsChoice = readAnalyticsConsent();
      const adsChoice = ads ? readAdsConsent() : null;
      setAdsAvailable(ads);
      setAllowAnalytics(analyticsChoice === 'accepted');
      setAllowAdsMeasurement(adsChoice === 'accepted');
      const prompt = (analyticsPage && analyticsChoice === null)
        || (ads && isAdsConsentPage(pathname ?? '') && adsChoice === null);
      setShowChoice(prompt ? 'initial' : null);
      syncAdsMeasurement();
      if (analyticsAvailable) {
        await syncAnalytics();
        if (!cancelled) trackPageview();
      }
    };
    const storageChanged = (event: StorageEvent) => {
      if (analyticsAvailable && (event.key === CONSENT_KEY || event.key === null)) {
        setAnalyticsConsent(readAnalyticsConsent() ?? 'declined');
      } else if (event.key === ADS_CONSENT_KEY || event.key === null) {
        void sync();
      }
    };
    const openPreferences = () => {
      if (window.location.hash !== '#privacy-preferences') return;
      setShowChoice('manual');
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    };
    void sync();
    openPreferences();
    window.addEventListener('hashchange', openPreferences);
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener('storage', storageChanged);
    if (analyticsAvailable) document.addEventListener('click', trackClick, true);
    return () => {
      cancelled = true;
      window.removeEventListener('hashchange', openPreferences);
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener('storage', storageChanged);
      document.removeEventListener('click', trackClick, true);
    };
  }, [analyticsAvailable, pathname, analyticsPage]);

  if (!showChoice) return null;

  function saveChoices(analytics: boolean, ads: boolean) {
    if (showAnalytics) setAnalyticsConsent(analytics ? 'accepted' : 'declined');
    if (showAds) setAdsConsent(ads ? 'accepted' : 'declined');
    setAllowAnalytics(analytics);
    setAllowAdsMeasurement(ads);
    setShowChoice(null);
  }

  return <aside className={styles.root} data-analytics-private aria-label="Privacy preferences">
    <div className={styles.panel} tabIndex={-1} ref={node => { if (showChoice === 'manual' && node && !node.contains(document.activeElement)) node.focus(); }}>
      <h2>Privacy preferences</h2>
      {!showAnalytics && !showAds && <p>Optional tracking is unavailable in this browser.</p>}
      {showAnalytics && <label className={styles.choice}>
        <input type="checkbox" checked={allowAnalytics} onChange={(event) => setAllowAnalytics(event.target.checked)} />
        <span><strong>Site analytics</strong>Allow PostHog to measure site use and record sessions with text and inputs masked.</span>
      </label>}
      {showAds && <label className={styles.choice}>
        <input type="checkbox" checked={allowAdsMeasurement} onChange={(event) => setAllowAdsMeasurement(event.target.checked)} />
        <span><strong>Ad measurement</strong>Allow Google Ads to use cookies and ad click IDs to measure whether an ad led to an account signup or a component source copy.</span>
      </label>}
      {showAds && <p><a href="https://policies.google.com/technologies/partner-sites">How Google uses this data</a></p>}
      <div className={styles.actions}>
        <button type="button" onClick={() => saveChoices(false, false)}>Decline all</button>
        <button type="button" onClick={() => saveChoices(allowAnalytics, allowAdsMeasurement)}>Save choices</button>
      </div>
    </div>
  </aside>;
}

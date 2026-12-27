'use client';

import { useEffect, useRef } from 'react';
import { trackGoogleAdsSignup } from '@/lib/google-ads';

export function SignupConversion({ id, continueTo }: { id: string; continueTo: string }) {
  const sent = useRef(false);
  useEffect(() => {
    let active = true;
    const finish = () => {
      if (!active) return;
      active = false;
      window.location.replace(continueTo);
    };
    const timer = window.setTimeout(finish, 1_100);
    if (!sent.current) {
      sent.current = true;
      if (!trackGoogleAdsSignup(id, finish)) finish();
    }
    return () => { active = false; window.clearTimeout(timer); };
  }, [id, continueTo]);
  return null;
}

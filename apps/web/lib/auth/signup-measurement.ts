import type { User } from '@supabase/supabase-js';
import { safeReturnTo } from './inputs';

export const GOOGLE_ADS_TAG_ID = 'AW-18581403238';
export const COMPONENT_COPY_LABEL = 'pYABCP6OrbodEObsppxF';
export const SIGNUP_DESTINATION = `${GOOGLE_ADS_TAG_ID}/wTNKCMHVt7odEObsppxF`;
export const SIGNUP_COMPLETE_PATH = '/signup-complete';
export const SIGNUP_MEASUREMENT_PATH = '/auth/signup-measurement';
export const SIGNUP_CONSENT_COOKIE = '__Host-rendyn-signup-ad-measurement';
export const PENDING_SIGNUP_COOKIE = '__Host-rendyn-signup-conversion';
export const SIGNUP_MEASUREMENT_ORIGIN = 'https://rendyn.dev';
const EVENT_MAX_AGE = 5 * 60 * 1000;

export function isSignupEventId(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function firstVerifiedSigninId(user: User, now = Date.now()): string | null {
  const event: unknown = user.app_metadata?.rendyn_signup;
  if (!user.email_confirmed_at || !user.last_sign_in_at || typeof event !== 'object' || event === null) return null;
  if (!('id' in event) || !isSignupEventId(event.id) || !('signed_in_at' in event) || typeof event.signed_in_at !== 'string') return null;
  const recorded = Date.parse(event.signed_in_at);
  const elapsed = now - recorded;
  return recorded === Date.parse(user.last_sign_in_at) && elapsed >= 0 && elapsed <= EVENT_MAX_AGE ? event.id : null;
}

export function signupReturnTo(value: string | null | undefined): string {
  const destination = safeReturnTo(value);
  const { pathname } = new URL(destination, SIGNUP_MEASUREMENT_ORIGIN);
  try {
    const decoded = decodeURIComponent(pathname).replace(/\/+$/, '');
    return [SIGNUP_COMPLETE_PATH, SIGNUP_MEASUREMENT_PATH].includes(decoded) ? '/app' : destination;
  } catch { return '/app'; }
}

export function signupMeasurementPath(returnTo: string): string {
  return `${SIGNUP_MEASUREMENT_PATH}?${new URLSearchParams({ next: signupReturnTo(returnTo) })}`;
}

export function readPendingSignup(value?: string): { id: string; returnTo: string } | null {
  try {
    const pending = JSON.parse(value ?? 'null');
    if (!isSignupEventId(pending?.id) || typeof pending.returnTo !== 'string') return null;
    return { id: pending.id, returnTo: signupReturnTo(pending.returnTo) };
  } catch { return null; }
}

import type { User } from '@supabase/supabase-js';
import { describe, expect, it } from 'vitest';
import { firstVerifiedSigninId, readPendingSignup, signupMeasurementPath } from './signup-measurement';

const id = 'f36c6a25-69b1-4f70-a568-36a8d772a267';
const signedInAt = '2026-11-17T12:30:00.000Z';
const now = Date.parse('2026-11-17T12:30:03Z');

function user(overrides: Partial<User> = {}): User {
  return {
    id: 'existing-auth-id', aud: 'authenticated', created_at: '2026-11-17T12:29:00Z', user_metadata: {},
    email_confirmed_at: signedInAt, last_sign_in_at: signedInAt,
    app_metadata: { rendyn_signup: { id, signed_in_at: signedInAt } }, ...overrides,
  };
}

describe('completed signup measurement', () => {
  it('uses a recent first verified sign-in ID from server-controlled metadata', () => {
    expect(firstVerifiedSigninId(user(), now)).toBe(id);
  });

  it('excludes existing sign-ins, unverified email, stale events and user-editable metadata', () => {
    expect(firstVerifiedSigninId(user({ last_sign_in_at: '2026-11-17T12:30:02Z' }), now)).toBeNull();
    expect(firstVerifiedSigninId(user({ email_confirmed_at: undefined }), now)).toBeNull();
    expect(firstVerifiedSigninId(user(), now + 300_000)).toBeNull();
    expect(firstVerifiedSigninId(user({ app_metadata: {}, user_metadata: { rendyn_signup: { id, signed_in_at: signedInAt } } }), now)).toBeNull();
  });

  it('preserves a valid continuation and rejects external redirects and self-redirects', () => {
    const returnTo = '/oauth/consent?authorization_id=same-origin-only';
    expect(signupMeasurementPath(returnTo)).toBe('/auth/signup-measurement?next=%2Foauth%2Fconsent%3Fauthorization_id%3Dsame-origin-only');
    expect(readPendingSignup(JSON.stringify({ id, returnTo }))).toEqual({ id, returnTo });
    for (const unsafe of ['//example.org', 'https://example.org', '/signup-complete', '/auth/signup-measurement?continue=1']) {
      expect(readPendingSignup(JSON.stringify({ id, returnTo: unsafe }))).toEqual({ id, returnTo: '/app' });
    }
    expect(readPendingSignup('{')).toBeNull();
    expect(readPendingSignup(JSON.stringify({ id: 'invalid', returnTo }))).toBeNull();
  });
});

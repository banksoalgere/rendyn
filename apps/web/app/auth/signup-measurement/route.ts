import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createClient } from '../../../lib/supabase/server';
import {
  firstVerifiedSigninId, PENDING_SIGNUP_COOKIE, readPendingSignup, SIGNUP_COMPLETE_PATH,
  SIGNUP_CONSENT_COOKIE, SIGNUP_MEASUREMENT_ORIGIN, signupReturnTo,
} from '../../../lib/auth/signup-measurement';

const cookieOptions = { httpOnly: true, secure: true, sameSite: 'lax', path: '/' } as const;

function redirect(url: URL, path: string) {
  return NextResponse.redirect(new URL(path, url), { status: 303, headers: { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer' } });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const cookieStore = await cookies();
  if (url.searchParams.get('continue') === '1') {
    const pending = readPendingSignup(cookieStore.get(PENDING_SIGNUP_COOKIE)?.value);
    const response = redirect(url, pending?.returnTo ?? '/app');
    response.cookies.set(PENDING_SIGNUP_COOKIE, '', { ...cookieOptions, maxAge: 0 });
    return response;
  }

  const returnTo = signupReturnTo(url.searchParams.get('next'));
  const skip = redirect(url, returnTo);
  if (url.origin !== SIGNUP_MEASUREMENT_ORIGIN || cookieStore.get(SIGNUP_CONSENT_COOKIE)?.value !== '1') return skip;

  // Measurement is optional. Fail open for navigation if the Auth service is slow or unavailable.
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const supabase = await createClient();
    if (!supabase) return skip;
    const result = await Promise.race([
      supabase.auth.getUser(),
      new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), 1000); }),
    ]);
    const user = result?.error ? null : result?.data.user;
    const id = user ? firstVerifiedSigninId(user) : null;
    if (!id) return skip;

    const payload = JSON.stringify({ id, returnTo });
    if (encodeURIComponent(payload).length > 3_000) return skip;
    const response = redirect(url, SIGNUP_COMPLETE_PATH);
    response.cookies.set(PENDING_SIGNUP_COOKIE, payload, { ...cookieOptions, maxAge: 60 });
    return response;
  } catch { return skip; }
  finally { clearTimeout(timer); }
}

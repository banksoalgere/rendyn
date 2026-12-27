import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PENDING_SIGNUP_COOKIE, SIGNUP_CONSENT_COOKIE } from '../../../lib/auth/signup-measurement';
import { GET } from './route';

const { cookieGet, getUser, createClient } = vi.hoisted(() => ({ cookieGet: vi.fn(), getUser: vi.fn(), createClient: vi.fn() }));
vi.mock('next/headers', () => ({ cookies: async () => ({ get: cookieGet }) }));
vi.mock('../../../lib/supabase/server', () => ({ createClient }));

const id = 'f36c6a25-69b1-4f70-a568-36a8d772a267';
const signedInAt = '2026-11-17T12:30:00Z';
const origin = 'https://rendyn.dev';

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(Date, 'now').mockReturnValue(Date.parse(signedInAt) + 1_000);
  createClient.mockResolvedValue({ auth: { getUser } });
  cookieGet.mockImplementation((name) => name === SIGNUP_CONSENT_COOKIE ? { value: '1' } : undefined);
  getUser.mockResolvedValue({ error: null, data: { user: {
    email_confirmed_at: signedInAt, last_sign_in_at: signedInAt,
    app_metadata: { rendyn_signup: { id, signed_in_at: signedInAt } },
  } } });
});

afterEach(() => { vi.restoreAllMocks(); });

describe('signup conversion redirect', () => {
  it('keeps the auth continuation in an HTTP-only cookie and redirects to a clean measurement URL', async () => {
    const response = await GET(new Request(`${origin}/auth/signup-measurement?next=%2Foauth%2Fconsent%3Fauthorization_id%3Dprivate`));
    expect(response.status).toBe(303);
    expect(response.headers.get('Location')).toBe(`${origin}/signup-complete`);
    expect(response.headers.get('Referrer-Policy')).toBe('no-referrer');
    expect(response.cookies.get(PENDING_SIGNUP_COOKIE)).toMatchObject({ httpOnly: true, secure: true, maxAge: 60 });
  });

  it('continues as normal when consent is absent or verification fails', async () => {
    const request = new Request(`${origin}/auth/signup-measurement?next=%2Fapp%2Fmcp`);
    cookieGet.mockReturnValueOnce(undefined);
    expect((await GET(request)).headers.get('Location')).toBe(`${origin}/app/mcp`);
    expect(getUser).not.toHaveBeenCalled();

    getUser.mockRejectedValueOnce(new Error('Auth unavailable'));
    expect((await GET(request)).headers.get('Location')).toBe(`${origin}/app/mcp`);
  });

  it('consumes the temporary cookie and redirects to the original destination', async () => {
    cookieGet.mockReturnValueOnce({ value: JSON.stringify({ id, returnTo: '/app/mcp' }) });
    const response = await GET(new Request(`${origin}/auth/signup-measurement?continue=1`));
    expect(response.headers.get('Location')).toBe(`${origin}/app/mcp`);
    expect(response.cookies.get(PENDING_SIGNUP_COOKIE)).toMatchObject({ maxAge: 0 });
    expect(getUser).not.toHaveBeenCalled();
  });
});

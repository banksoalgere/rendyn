import '../globals.css';
import styles from '../auth/auth.module.css';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { PENDING_SIGNUP_COOKIE, readPendingSignup, SIGNUP_MEASUREMENT_PATH } from '@/lib/auth/signup-measurement';
import { SignupConversion } from './signup-conversion';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Account created | Rendyn',
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function SignupCompletePage() {
  const pending = readPendingSignup((await cookies()).get(PENDING_SIGNUP_COOKIE)?.value);
  if (!pending) redirect('/app');

  const continueTo = `${SIGNUP_MEASUREMENT_PATH}?continue=1`;
  return <main className={styles.page}>
    <section className={styles.card}>
      <h1>Account created</h1>
      <p className={styles.intro}>Your Rendyn workspace is ready.</p>
      <a className={styles.primaryButton} href={continueTo}>Continue to Rendyn</a>
    </section>
    <SignupConversion id={pending.id} continueTo={continueTo} />
  </main>;
}

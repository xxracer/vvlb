import type { Metadata } from 'next';
import { verifyAdsSession } from '@/lib/ads-auth';
import { getAdsStateResult } from '@/lib/ads-store';
import LoginForm from './LoginForm';
import AdsAdminPanel from './AdsAdminPanel';
import styles from './ads-admin.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Studio Control',
  robots: { index: false, follow: false },
};

export default async function StudioControlPage() {
  const authenticated = await verifyAdsSession();
  const result = authenticated ? await getAdsStateResult() : null;

  return (
    <main className={styles.page}>
      {authenticated && result ? (
        <AdsAdminPanel initial={result.state} available={result.available} />
      ) : (
        <LoginForm />
      )}
    </main>
  );
}

import type { Metadata } from 'next';
import { verifyAdsSession } from '@/lib/ads-auth';
import { getAdsStateResult, getSiteStateResult } from '@/lib/ads-store';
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
  const results = authenticated
    ? await Promise.all([getAdsStateResult(), getSiteStateResult()])
    : null;

  return (
    <main className={styles.page}>
      {authenticated && results ? (
        <AdsAdminPanel
          initialAds={results[0].state}
          adsAvailable={results[0].available}
          initialSite={results[1].state}
          siteAvailable={results[1].available}
        />
      ) : (
        <LoginForm />
      )}
    </main>
  );
}

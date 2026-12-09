'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AdsState, SiteState } from '@/lib/ads-store';
import styles from './ads-admin.module.css';

type AdsAdminPanelProps = {
  initialAds: AdsState;
  adsAvailable: boolean;
  initialSite: SiteState;
  siteAvailable: boolean;
};

export default function AdsAdminPanel({
  initialAds,
  adsAvailable,
  initialSite,
  siteAvailable,
}: AdsAdminPanelProps) {
  const router = useRouter();
  const [ads, setAds] = useState(initialAds);
  const [site, setSite] = useState(initialSite);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function toggleAdvertising() {
    if (!adsAvailable) return;

    setBusy(true);
    setError('');

    try {
      const response = await fetch('/api/admin/ads/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !ads.enabled }),
      });

      if (!response.ok) {
        setError('Unable to update advertising.');
        return;
      }

      setAds((await response.json()) as AdsState);
      router.refresh();
    } catch {
      setError('Unable to update advertising.');
    } finally {
      setBusy(false);
    }
  }

  async function toggleSite() {
    if (!siteAvailable) return;

    setBusy(true);
    setError('');

    try {
      const response = await fetch('/api/admin/site/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: !site.enabled }),
      });

      if (!response.ok) {
        setError('Unable to update the website.');
        return;
      }

      setSite((await response.json()) as SiteState);
      router.refresh();
    } catch {
      setError('Unable to update the website.');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    try {
      await fetch('/api/admin/ads/logout', { method: 'POST' });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const adsUpdated = adsAvailable
    ? ads.updatedAt
      ? new Date(ads.updatedAt).toLocaleString('en-US')
      : 'Never'
    : 'Unknown';

  const siteUpdated = siteAvailable
    ? site.updatedAt
      ? new Date(site.updatedAt).toLocaleString('en-US')
      : 'Never'
    : 'Unknown';

  return (
    <section className={styles.card}>
      <p className={styles.kicker}>Private studio control</p>
      <h1 className={styles.title}>Studio Control</h1>

      <div className={styles.setting}>
        <p className={styles.status}>
          {adsAvailable ? (
            <>
              Advertising is <strong>{ads.enabled ? 'ON' : 'OFF'}</strong>
            </>
          ) : (
            <>
              Advertising status is <strong>unavailable</strong>
            </>
          )}
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={ads.enabled}
          aria-label="Advertising enabled"
          className={styles.switch}
          onClick={toggleAdvertising}
          disabled={busy || !adsAvailable}
        >
          <span className={styles.switchThumb} />
        </button>

        <p className={styles.meta}>Last updated: {adsUpdated}</p>

        {!adsAvailable ? (
          <p className={styles.error} role="alert">
            Could not read the current advertising state. Try again later.
          </p>
        ) : null}
      </div>

      <hr className={styles.divider} />

      <div className={styles.setting}>
        <p className={styles.status}>
          {siteAvailable ? (
            <>
              Website is <strong>{site.enabled ? 'ON' : 'OFF'}</strong>
            </>
          ) : (
            <>
              Website status is <strong>unavailable</strong>
            </>
          )}
        </p>

        <button
          type="button"
          role="switch"
          aria-checked={site.enabled}
          aria-label="Website enabled"
          className={styles.switch}
          onClick={toggleSite}
          disabled={busy || !siteAvailable}
        >
          <span className={styles.switchThumb} />
        </button>

        <p className={styles.meta}>Last updated: {siteUpdated}</p>
        <p className={styles.hint}>
          When OFF, public pages redirect to GlossGenius. This panel stays available.
        </p>

        {!siteAvailable ? (
          <p className={styles.error} role="alert">
            Could not read the current website state. Try again later.
          </p>
        ) : null}
      </div>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={logout} disabled={busy}>
          Log out
        </button>
      </div>
    </section>
  );
}

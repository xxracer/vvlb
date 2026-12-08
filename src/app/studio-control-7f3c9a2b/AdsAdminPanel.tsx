'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AdsState } from '@/lib/ads-store';
import styles from './ads-admin.module.css';

type AdsAdminPanelProps = {
  initial: AdsState;
  available: boolean;
};

export default function AdsAdminPanel({ initial, available }: AdsAdminPanelProps) {
  const router = useRouter();
  const [state, setState] = useState(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function toggleAdvertising() {
    if (!available) return;

    const nextEnabled = !state.enabled;
    setBusy(true);
    setError('');

    try {
      const response = await fetch('/api/admin/ads/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: nextEnabled }),
      });

      if (!response.ok) {
        setError('Unable to update advertising.');
        return;
      }

      const updated = (await response.json()) as AdsState;
      setState(updated);
      router.refresh();
    } catch {
      setError('Unable to update advertising.');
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

  const updatedLabel = available
    ? state.updatedAt
      ? new Date(state.updatedAt).toLocaleString('en-US')
      : 'Never'
    : 'Unknown';

  return (
    <section className={styles.card}>
      <p className={styles.kicker}>Private studio control</p>
      <h1 className={styles.title}>Studio Control</h1>

      <p className={styles.status}>
        {available ? (
          <>
            Advertising is <strong>{state.enabled ? 'ON' : 'OFF'}</strong>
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
        aria-checked={state.enabled}
        aria-label="Advertising enabled"
        className={styles.switch}
        onClick={toggleAdvertising}
        disabled={busy || !available}
      >
        <span className={styles.switchThumb} />
      </button>

      <p className={styles.meta}>Last updated: {updatedLabel}</p>

      {!available ? (
        <p className={styles.error} role="alert">
          Could not read the current advertising state. Try again later.
        </p>
      ) : null}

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

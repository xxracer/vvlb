'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ads-admin.module.css';

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/admin/ads/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (response.ok) {
        router.refresh();
        return;
      }

      if (response.status === 401) setError('Invalid password.');
      else if (response.status === 429) setError('Too many attempts. Try again in a minute.');
      else if (response.status === 500) setError('Admin password is not configured.');
      else setError('Unable to sign in.');
    } catch {
      setError('Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.card}>
      <p className={styles.kicker}>Private studio control</p>
      <h1 className={styles.title}>Studio Control</h1>
      <p className={styles.copy}>
        Enter the admin password to manage site advertising.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label} htmlFor="admin-password">
          Admin password
        </label>
        <input
          id="admin-password"
          className={styles.input}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error ? (
          <p className={styles.error} role="alert">
            {error}
          </p>
        ) : null}

        <button className={styles.primary} type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  );
}

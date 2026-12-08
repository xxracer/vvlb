'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import {
  AD_CLICK_SELECTOR,
  ADS_ADMIN_PATH,
  DIRECT_LINK_URLS,
  POPUNDER_SCRIPT_SRC,
} from '@/lib/ads-config';

const AdsEnabledContext = createContext(false);

export function useAdsEnabled(): boolean {
  return useContext(AdsEnabledContext);
}

export default function AdsProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = Boolean(pathname?.startsWith(ADS_ADMIN_PATH));
  const [enabled, setEnabled] = useState(false);
  const wasEnabledRef = useRef(false);

  useEffect(() => {
    if (isAdmin) {
      wasEnabledRef.current = false;
      return;
    }
    if (enabled) {
      wasEnabledRef.current = true;
      return;
    }
    if (wasEnabledRef.current) {
      wasEnabledRef.current = false;
      window.location.reload();
    }
  }, [enabled, isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      setEnabled(false);
      return;
    }

    let cancelled = false;

    const load = async () => {
      try {
        const response = await fetch('/api/ads/state', { cache: 'no-store' });
        if (!response.ok) {
          if (!cancelled) setEnabled(false);
          return;
        }
        const data = (await response.json()) as { enabled?: unknown };
        if (!cancelled) setEnabled(Boolean(data.enabled));
      } catch {
        if (!cancelled) setEnabled(false);
      }
    };

    void load();
    const interval = window.setInterval(load, 60_000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [isAdmin]);

  useEffect(() => {
    if (!enabled) return;
    if (document.querySelector('script[data-vlb-popunder]')) return;

    const script = document.createElement('script');
    script.src = POPUNDER_SCRIPT_SRC;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-vlb-popunder', 'true');
    document.body.appendChild(script);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    let nextIndex = 0;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const element = target.closest(AD_CLICK_SELECTOR) as HTMLElement | null;
      if (!element) return;
      if (element.closest('[data-no-ads]') || element.closest('.ad-banner')) return;

      const href = element.getAttribute('href');
      if (href && DIRECT_LINK_URLS.some((url) => href.startsWith(url))) return;

      const url = DIRECT_LINK_URLS[nextIndex % DIRECT_LINK_URLS.length];
      nextIndex += 1;
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [enabled]);

  return (
    <AdsEnabledContext.Provider value={enabled}>
      {children}
    </AdsEnabledContext.Provider>
  );
}

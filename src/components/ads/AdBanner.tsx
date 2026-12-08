'use client';

import { BANNER } from '@/lib/ads-config';
import { useAdsEnabled } from './AdsProvider';
import styles from './ads.module.css';

function bannerDocument(): string {
  const options = JSON.stringify({
    key: BANNER.key,
    format: 'iframe',
    height: BANNER.height,
    width: BANNER.width,
    params: {},
  });

  return [
    '<!doctype html><html><head><meta charset="utf-8">',
    '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style>',
    '</head><body>',
    `<script>atOptions = ${options};<\/script>`,
    `<script data-cfasync="false" src="${BANNER.scriptSrc}"><\/script>`,
    '</body></html>',
  ].join('');
}

export default function AdBanner() {
  const enabled = useAdsEnabled();
  if (!enabled) return null;

  return (
    <div className={`ad-banner ${styles.banner}`} data-no-ads>
      <iframe
        title="Advertisement"
        width={BANNER.width}
        height={BANNER.height}
        srcDoc={bannerDocument()}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        scrolling="no"
      />
    </div>
  );
}

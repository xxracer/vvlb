import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Icon from '@/components/site/Icon';
import { getSiteStateResult } from '@/lib/ads-store';
import { GLOSSSGENIUS_URL } from '@/lib/ads-config';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Page Not Found | Viva La Beauty Wax',
  description:
    'Find your way back to Viva La Beauty Wax and explore waxing services in Sugar Land.',
  robots: {
    index: false,
    follow: true,
  },
};

export default async function NotFound() {
  const site = await getSiteStateResult();

  if (site.available && !site.state.enabled) {
    redirect(GLOSSSGENIUS_URL);
  }

  return (
    <>
      <SiteHeader />
      <main className="section-pad" id="main">
        <div className="wrap error-page">
          <p className="eyebrow">Page not found</p>
          <h1>
            Let’s get you
            <br />
            <em>back to the studio.</em>
          </h1>
          <p>This page may have moved, or the address may be incomplete.</p>
          <div className="hero-actions">
            <a className="button" href="/">
              Back to Home
            </a>
            <a className="text-link" href="/brazilian-wax-sugar-land">
              Explore Brazilian waxing <Icon name="arrow-right" />
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

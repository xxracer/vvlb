import { redirect } from 'next/navigation';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import AdBanner from '@/components/ads/AdBanner';
import GoogleAnalytics from '@/components/layout/GoogleAnalytics';
import { getSiteStateResult } from '@/lib/ads-store';
import { GLOSSSGENIUS_URL } from '@/lib/ads-config';

export const dynamic = 'force-dynamic';

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = await getSiteStateResult();

  if (site.available && !site.state.enabled) {
    redirect(GLOSSSGENIUS_URL);
  }

  return (
    <>
      <GoogleAnalytics />
      <SiteHeader />
      <AdBanner />
      {children}
      <SiteFooter />
    </>
  );
}

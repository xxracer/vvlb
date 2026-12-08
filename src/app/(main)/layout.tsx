import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import AdBanner from '@/components/ads/AdBanner';
import GoogleAnalytics from '@/components/layout/GoogleAnalytics';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

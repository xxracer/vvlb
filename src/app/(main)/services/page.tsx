import type { Metadata } from 'next';
import ServicesMenu from './ServicesMenu';
import { buildPageJsonLd, SITE_URL } from '@/lib/schema';

const PAGE_TITLE = 'Waxing Services & Prices in Sugar Land | Viva La Beauty Wax';
const PAGE_DESCRIPTION =
  'Explore the complete Viva La Beauty Wax menu in Sugar Land, including women’s and men’s Brazilians, body waxing, facial waxing, bundles and aftercare prices.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/services/`,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/services/`,
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function ServicesPage() {
  const jsonLd = buildPageJsonLd({
    path: '/services/',
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  });

  return (
    <main id="main" className="menu-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesMenu />
    </main>
  );
}

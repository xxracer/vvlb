export const SITE_URL = 'https://www.vivalabeautywax.com';

export const BUSINESS_SCHEMA = {
  '@type': 'BeautySalon',
  '@id': `${SITE_URL}/#business`,
  name: 'Viva La Beauty Wax',
  url: `${SITE_URL}/`,
  telephone: '+18323161814',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '15315 Southwest Fwy, Suite 192',
    addressLocality: 'Sugar Land',
    addressRegion: 'TX',
    postalCode: '77478',
    addressCountry: 'US',
  },
  logo: `${SITE_URL}/assets/viva-la-beauty-logo.png`,
  image: `${SITE_URL}/assets/studio-960.webp`,
  sameAs: [
    'https://www.instagram.com/vivalabeautywax/',
    'https://www.facebook.com/vanessa.avellaneda.257916',
    'https://www.tiktok.com/@vivalabeautywax2025',
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '07:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '08:00',
      closes: '19:00',
    },
  ],
  description:
    'Private waxing studio inside Image Salon Studios in Sugar Land, Texas. By appointment only.',
};

export function buildPageJsonLd({
  path,
  name,
  description,
  extraGraph = [],
}: {
  path: string;
  name: string;
  description: string;
  extraGraph?: Record<string, unknown>[];
}) {
  const pageUrl = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      BUSINESS_SCHEMA,
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name,
        description,
        about: { '@id': `${SITE_URL}/#business` },
        inLanguage: 'en-US',
      },
      ...extraGraph,
    ],
  };
}

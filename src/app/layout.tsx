import type { Metadata, Viewport } from 'next';
import './globals.css';
import GoogleAnalytics from '@/components/layout/GoogleAnalytics';
import { SITE_URL } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_URL),
  title: 'Waxing & Brazilian Wax in Sugar Land | Viva La Beauty Wax',
  description:
    'Enjoy private luxury waxing in Sugar Land with Vanessa. Explore 15 minute women’s Brazilians, men’s Brazilian waxing, full body services and prices.',
  icons: {
    icon: [
      {
        url: '/assets/favicon.png',
        type: 'image/png',
      },
    ],
  },
  openGraph: {
    title: 'Waxing & Brazilian Wax in Sugar Land | Viva La Beauty Wax',
    description:
      'Enjoy private luxury waxing in Sugar Land with Vanessa. Explore 15 minute women’s Brazilians, men’s Brazilian waxing, full body services and prices.',
    type: 'website',
    locale: 'en_US',
    url: `${SITE_URL}/`,
    siteName: 'Viva La Beauty Wax',
    images: [
      {
        url: `${SITE_URL}/assets/studio-960.webp`,
        alt: 'Viva La Beauty Wax studio in Sugar Land',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Waxing & Brazilian Wax in Sugar Land | Viva La Beauty Wax',
    description:
      'Enjoy private luxury waxing in Sugar Land with Vanessa. Explore 15 minute women’s Brazilians, men’s Brazilian waxing, full body services and prices.',
    images: [`${SITE_URL}/assets/studio-960.webp`],
  },
};

export const viewport: Viewport = {
  themeColor: '#fbf6f2',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link
          rel="preload"
          href="/assets/cormorant-regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/dm-sans.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning={true}>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}

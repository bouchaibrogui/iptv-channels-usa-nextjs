import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-channels-usa.com'),
  title: {
    default: 'IPTV Channels USA | USA Channel Directory',
    template: '%s | IPTV Channels USA',
  },
  description:
    'The USA channel directory: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, NFL, NBA, HBO and Starz. Free 24-hour trial.',
  keywords: ['iptv channels usa', 'usa tv channels list iptv', 'american channels list iptv', 'iptv usa channels list', 'iptv free trial'],
  alternates: {
    canonical: 'https://iptv-channels-usa.com/',
    languages: { en: 'https://iptv-channels-usa.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-channels-usa.com/',
    siteName: 'IPTV Channels USA',
    title: 'IPTV Channels USA | USA Channel Directory',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. ABC, NBC, CBS, FOX, ESPN, HBO and Starz. Free 24-hour trial.',
    images: [{ url: '/hero-channels-usa.jpg', width: 1600, height: 900, alt: 'IPTV channels USA — American channel directory on TV' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Channels USA | USA Channel Directory',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-channels-usa.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-channels-usa.svg', type: 'image/svg+xml' }], apple: '/logo-channels-usa.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

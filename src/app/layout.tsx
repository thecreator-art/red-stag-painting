import type { Metadata } from 'next';
import './globals.css';
import Analytics from '@/components/Analytics';
import VisitTracker from '@/components/VisitTracker';
import { SITE_URL } from '@/lib/constants';
import { siteSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Red Stag Painting | House Painters in Los Angeles, CA',
  description: 'House painters in Los Angeles for interiors, exteriors, cabinets, stucco and ceilings. Free written estimates. Call (323) 922-4235.',
  metadataBase: new URL(SITE_URL),
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export const viewport = {
  themeColor: '#1A1413',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>{/* vaultio-geo-mobile */}<meta name="geo.region" content="US-CA" /><meta name="geo.placename" content="Los Angeles, CA 90068" /><meta name="geo.position" content="34.1294;-118.3533" /><meta name="ICBM" content="34.1294, -118.3533" /><link rel="alternate" type="application/rss+xml" title="Red Stag Construction Verified Citations" href="https://www.redstagpainters.com/citations-feed.xml" /><script type="application/ld+json" id="vaultio-geo-image-schema" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"ImageObject\",\"name\":\"Red Stag Painting (Division of Red Stag Construction) — 3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"contentUrl\":\"https://www.redstagpainters.com/favicon.ico\",\"url\":\"https://www.redstagpainters.com\",\"contentLocation\":{\"@type\":\"Place\",\"name\":\"3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"3211 Cahuenga Boulevard West, STE 207\",\"addressLocality\":\"Los Angeles\",\"addressRegion\":\"CA\",\"postalCode\":\"90068\",\"addressCountry\":\"US\"},\"geo\":{\"@type\":\"GeoCoordinates\",\"latitude\":34.1294,\"longitude\":-118.3533}}}" }} />{/* /vaultio-geo-mobile */}
      </head>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-[#C5161D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema()) }} />
        <Analytics />
        <VisitTracker />
        {children}
      </body>
    </html>
  );
}

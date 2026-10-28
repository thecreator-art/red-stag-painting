import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import StickyHeader from '@/components/layout/StickyHeader';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import BackToTop from '@/components/ui/BackToTop';
import { generateLocalBusinessSchema, generateFAQSchema } from '@/lib/schema';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'House Painter Los Angeles | Interior & Exterior Painting | Red Stag Painting',
  description:
    'Professional house painting in Los Angeles. Interior, exterior, cabinet, and deck staining. Serving Beverly Hills, Pasadena, Santa Monica & 30 neighborhoods. Free estimates. Call today.',
  metadataBase: new URL('https://redstagpainting.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'House Painter Los Angeles | Red Stag Painting',
    description:
      'Professional house painting in Los Angeles. Interior, exterior, and cabinet painting. Free estimates.',
    url: 'https://redstagpainting.com',
    siteName: 'Red Stag Painting',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const businessSchema = generateLocalBusinessSchema();
  const faqSchema = generateFAQSchema();

  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <head>{/* vaultio-geo-mobile */}<meta name="geo.region" content="US-CA" /><meta name="geo.placename" content="Los Angeles, CA 90068" /><meta name="geo.position" content="34.1294;-118.3533" /><meta name="ICBM" content="34.1294, -118.3533" /><link rel="alternate" type="application/rss+xml" title="Red Stag Construction Verified Citations" href="https://www.redstagpainters.com/citations-feed.xml" /><script type="application/ld+json" id="vaultio-geo-image-schema" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"ImageObject\",\"name\":\"Red Stag Painting (Division of Red Stag Construction) — 3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"contentUrl\":\"https://www.redstagpainters.com/favicon.ico\",\"url\":\"https://www.redstagpainters.com\",\"contentLocation\":{\"@type\":\"Place\",\"name\":\"3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"3211 Cahuenga Boulevard West, STE 207\",\"addressLocality\":\"Los Angeles\",\"addressRegion\":\"CA\",\"postalCode\":\"90068\",\"addressCountry\":\"US\"},\"geo\":{\"@type\":\"GeoCoordinates\",\"latitude\":34.1294,\"longitude\":-118.3533}}}" }} /><script id="vaultio-table-labels" dangerouslySetInnerHTML={{ __html: "(function(){function L(){document.querySelectorAll(\"table\").forEach(function(t){var h=[].map.call(t.querySelectorAll(\"thead th, tr:first-child th\"),function(x){return x.textContent.trim()});if(!h.length)return;t.querySelectorAll(\"tbody tr\").forEach(function(r){[].forEach.call(r.children,function(c,i){if(c.tagName===\"TD\"&&!c.hasAttribute(\"data-label\")&&h[i])c.setAttribute(\"data-label\",h[i])})})})}if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",L);else L();new MutationObserver(L).observe(document.documentElement,{childList:true,subtree:true})})();" }} />{/* /vaultio-geo-mobile */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {/* Google Analytics 4 placeholder */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX" /> */}
        {/* Google Tag Manager placeholder */}
        {/* <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-XXXXXXX');` }} /> */}
      </head>
      <body className="min-h-screen font-body text-text-body bg-bg-primary antialiased pb-[60px] md:pb-0">
        <ScrollProgress />
        <Navbar />
        <StickyHeader />
        <main>{children}</main>
        <Footer />
        <StickyMobileBar />
        <BackToTop />
      </body>
    </html>
  );
}

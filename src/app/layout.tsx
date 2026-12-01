import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import SiteHeader from '@/components/layout/SiteHeader';
import StickyMobileBar from '@/components/layout/StickyMobileBar';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';
import BackToTop from '@/components/ui/BackToTop';
import { GA_MEASUREMENT_ID, GTM_ID, SITE_URL } from '@/lib/constants';
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  generateLocalBusinessSchema,
} from '@/lib/schema';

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
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: 'House Painter Los Angeles | Red Stag Painting',
    description:
      'Professional house painting in Los Angeles. Interior, exterior, and cabinet painting. Free estimates.',
    url: SITE_URL,
    siteName: 'Red Stag Painting',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/hero.png',
        width: 1200,
        height: 630,
        alt: 'Red Stag Painting — Los Angeles house painting contractor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'House Painter Los Angeles | Red Stag Painting',
    description:
      'Professional house painting in Los Angeles. Free estimates within 24 hours.',
    images: ['/images/hero.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  themeColor: '#C23B2B',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <head>{/* vaultio-geo-mobile */}<meta name="geo.region" content="US-CA" /><meta name="geo.placename" content="Los Angeles, CA 90068" /><meta name="geo.position" content="34.1294;-118.3533" /><meta name="ICBM" content="34.1294, -118.3533" /><link rel="alternate" type="application/rss+xml" title="Red Stag Construction Verified Citations" href="https://www.redstagpainters.com/citations-feed.xml" /><script type="application/ld+json" id="vaultio-geo-image-schema" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"ImageObject\",\"name\":\"Red Stag Painting (Division of Red Stag Construction) — 3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"contentUrl\":\"https://www.redstagpainters.com/favicon.ico\",\"url\":\"https://www.redstagpainters.com\",\"contentLocation\":{\"@type\":\"Place\",\"name\":\"3211 Cahuenga Boulevard West, STE 207, Los Angeles, CA 90068\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"3211 Cahuenga Boulevard West, STE 207\",\"addressLocality\":\"Los Angeles\",\"addressRegion\":\"CA\",\"postalCode\":\"90068\",\"addressCountry\":\"US\"},\"geo\":{\"@type\":\"GeoCoordinates\",\"latitude\":34.1294,\"longitude\":-118.3533}}}" }} /><script id="vaultio-table-labels" dangerouslySetInnerHTML={{ __html: "(function(){function L(){document.querySelectorAll(\"table\").forEach(function(t){var h=[].map.call(t.querySelectorAll(\"thead th, tr:first-child th\"),function(x){return x.textContent.trim()});if(!h.length)return;t.querySelectorAll(\"tbody tr\").forEach(function(r){[].forEach.call(r.children,function(c,i){if(c.tagName===\"TD\"&&!c.hasAttribute(\"data-label\")&&h[i])c.setAttribute(\"data-label\",h[i])})})})}if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",L);else L();new MutationObserver(L).observe(document.documentElement,{childList:true,subtree:true})})();" }} />{/* /vaultio-geo-mobile */}
        {GTM_ID ? (
          <Script
            id="gtm-base"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
        ) : null}
        {!GTM_ID && GA_MEASUREMENT_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga4-base"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`,
              }}
            />
          </>
        ) : null}
      </head>
      <body className="min-h-screen font-body text-text-body bg-bg-primary antialiased pb-[60px] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <Script
          id="ld-organization"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              generateOrganizationSchema(),
              generateWebSiteSchema(),
              generateLocalBusinessSchema(),
            ]),
          }}
        />
        {GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        ) : null}
        <ScrollProgress />
        <SiteHeader />
        <main id="main">{children}</main>
        <Footer />
        <StickyMobileBar />
        <BackToTop />
      </body>
    </html>
  );
}

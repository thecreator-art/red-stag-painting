import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/schema';
import type { DetailCopy } from '@/content/types';
import { photo } from '@/content/photos';

const SHARE = '/images/share.jpg';

export function pageMeta({ title, description, path, type = 'website' }: { title: string; description: string; path: string; type?: 'website' | 'article' }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: 'Red Stag Painting', locale: 'en_US', type, images: [{ url: SHARE, width: 1200, height: 630, alt: 'Red Stag Painting, house painters in Los Angeles, (323) 922-4235' }] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE] },
  };
}

export const crumbs = (...items: [name: string, path: string][]) =>
  generateBreadcrumbSchema([{ name: 'Home', url: SITE_URL }, ...items.map(([name, path]) => ({ name, url: `${SITE_URL}${path}` }))]);

/** Service, FAQ and breadcrumb data for one detail page. */
export function detailSchema(copy: DetailCopy, path: string, type: string, area: string, trail: [string, string][]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}${path}#service`,
      name: copy.h1.replace(/^Top Rated /, ''),
      serviceType: type,
      description: copy.description,
      url: `${SITE_URL}${path}`,
      image: `${SITE_URL}${photo(copy.photo).src}`,
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: { '@type': 'City', name: area },
    },
    generateFAQSchema(copy.faqs),
    crumbs(...trail),
  ];
}

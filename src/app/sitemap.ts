import type { MetadataRoute } from 'next';
import { CITY_COPY, GUIDES, LOCAL_COPY, SERVICE_COPY } from '@/content';
import { LAST_EDIT, SITE_URL } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '', '/services', '/areas', '/about', '/our-work', '/reviews', '/faq', '/contact', '/blog',
    ...SERVICE_COPY.map((s) => `/${s.slug}`),
    ...CITY_COPY.map((c) => `/areas/${c.slug}`),
    ...LOCAL_COPY.map((l) => `/${l.service}/${l.city}`),
  ];
  return [
    ...paths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: LAST_EDIT })),
    ...GUIDES.map((g) => ({ url: `${SITE_URL}/blog/${g.slug}`, lastModified: g.updated })),
    ...['/privacy', '/terms'].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: LAST_EDIT })),
  ];
}

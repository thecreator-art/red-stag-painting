import { BUSINESS, HOME_SERVICES, PROFILES } from '@/components/home/content';
import { CITY_COPY } from '@/content';
import type { QA } from '@/content/types';
import { EMAIL, FOUNDING_YEAR, OWNER_NAME, PHONE_NUMBER, SITE_URL } from '@/lib/constants';

const LOGO = `${SITE_URL}/images/logo.png`;
const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: BUSINESS.street,
  addressLocality: 'Los Angeles',
  addressRegion: 'CA',
  postalCode: '90068',
  addressCountry: 'US',
};

/** Business, organization and website data, on every page. */
export function siteSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': ['HousePainter', 'LocalBusiness'],
      '@id': `${SITE_URL}/#business`,
      name: 'Red Stag Painting',
      description: 'House painters in Los Angeles for interiors, exteriors, cabinets, stucco, ceilings, wallpaper removal and deck staining.',
      telephone: PHONE_NUMBER,
      email: EMAIL,
      url: SITE_URL,
      logo: LOGO,
      image: `${SITE_URL}/images/hero.png`,
      foundingDate: FOUNDING_YEAR,
      founder: { '@id': `${SITE_URL}/#founder` },
      parentOrganization: { '@type': 'GeneralContractor', name: 'Red Stag Construction', url: 'https://redstagcc.com/', sameAs: PROFILES.map((p) => p.url) },
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: `California contractor license ${BUSINESS.license}`, url: BUSINESS.licenseUrl },
      address: ADDRESS,
      geo: { '@type': 'GeoCoordinates', latitude: 34.1294, longitude: -118.3533 },
      hasMap: BUSINESS.google,
      areaServed: [{ '@type': 'City', name: 'Los Angeles', sameAs: 'https://en.wikipedia.org/wiki/Los_Angeles' }, ...CITY_COPY.map((c) => ({ '@type': 'Place', name: `${c.name}, CA` }))],
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '18:00' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Painting services',
        itemListElement: HOME_SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/${s.slug}` } })),
      },
    },
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Red Stag Painting', url: SITE_URL, logo: LOGO, address: ADDRESS, contactPoint: { '@type': 'ContactPoint', telephone: PHONE_NUMBER, email: EMAIL, contactType: 'customer service', areaServed: 'US-CA' } },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: SITE_URL, name: 'Red Stag Painting', publisher: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'en-US' },
  ];
}

export function generateAboutPageSchema() {
  return [
    { '@context': 'https://schema.org', '@type': 'AboutPage', url: `${SITE_URL}/about`, name: 'About Red Stag Painting', isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#business` }, mainEntity: { '@id': `${SITE_URL}/#founder` } },
    { '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: OWNER_NAME, jobTitle: 'Owner', image: `${SITE_URL}/images/work/israel.jpg`, worksFor: { '@id': `${SITE_URL}/#business` } },
  ];
}

export function generateFAQSchema(faqs: QA[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: item.url })),
  };
}

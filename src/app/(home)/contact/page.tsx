import EstimateCard from '@/components/home/EstimateCard';
import { BUSINESS } from '@/components/home/content';
import { JsonLd } from '@/components/inner/parts';
import { EMAIL, PHONE_HREF, PHONE_NUMBER, SITE_URL } from '@/lib/constants';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Free Painting Estimate Los Angeles | Contact Red Stag',
  description: 'Book a free painting estimate in Los Angeles. Pick a day online or call (323) 922-4235, Monday to Saturday, 8 AM to 6 PM.',
  path: '/contact',
});

const page = { '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE_URL}/contact`, name: 'Contact Red Stag Painting', about: { '@id': `${SITE_URL}/#business` } };

export default function ContactPage() {
  return (
    <>
      <JsonLd data={[page, crumbs(['Contact', '/contact'])]} />
      <section className="rs-contact">
        <div className="rs-contact__card">
          <h1>Get A Free Painting Estimate</h1>
          <div className="rs-contact__form"><EstimateCard form="Contact page estimate card" /></div>
          <p className="rs-contact__call">For Immediate Assistance Call <a href={PHONE_HREF}>{PHONE_NUMBER}</a></p>
          <p className="rs-contact__more"><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />{BUSINESS.street}<br />{BUSINESS.cityLine}<br />{BUSINESS.hours}</p>
        </div>
      </section>
    </>
  );
}

import Image from 'next/image';
import { HOME_SERVICES } from '@/components/home/content';
import { Btn, Icon, Link, Swoosh } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, Row } from '@/components/inner/parts';
import { SERVICE_NOTES, SERVICE_ROWS } from '@/content/general';
import { photo } from '@/content/photos';
import { SITE_URL } from '@/lib/constants';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'House Painting Services Los Angeles | Red Stag Painting',
  description: 'All 13 painting services from Red Stag in Los Angeles: interior, exterior, cabinets, stucco, ceilings, drywall, wallpaper, decks and rentals.',
  path: '/services',
});

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Painting services in Los Angeles',
  itemListElement: HOME_SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/${s.slug}` })),
};

export default function ServicesPage() {
  const rows = new Set(SERVICE_ROWS.map((r) => r.slug));
  return (
    <>
      <JsonLd data={[list, crumbs(['Services', '/services'])]} />
      <section className="rs-top rs-top--left">
        <Image src={photo('white-front').src} alt="" fill sizes="(max-width: 700px) 70vw, 100vw" quality={55} preload fetchPriority="high" />
        <div className="rs-wrap">
          <h1>Top Rated House Painting Services in Los Angeles, CA</h1>
          <p>Thirteen services, one company, one written estimate.</p>
          <Btn href="/contact">Get A Fast Quote</Btn>
        </div>
        <Swoosh color="#fff" />
      </section>
      {SERVICE_ROWS.map((r, i) => (
        <Row key={r.slug} photo={r.photo} side={i % 2 ? 'left' : 'right'} cream={i % 2 === 1} flip={i % 2 === 1}>
          <h2><Link href={`/${r.slug}`}>{r.title}</Link></h2>
          {r.text.map((t) => <p key={t}>{t}</p>)}
          <Btn href={`/${r.slug}`}>{`See ${r.title}`}</Btn>
        </Row>
      ))}
      <section className="rs-more">
        <div className="rs-wrap">
          <h2>More Ways We Can Help</h2>
          <ul>
            {HOME_SERVICES.filter((s) => !rows.has(s.slug)).map((s) => (
              <li key={s.slug}><Link href={`/${s.slug}`}><Icon name={s.icon} /><strong>{s.name}</strong><span>{SERVICE_NOTES[s.slug]}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Not Sure Which Service You Need?" bg="white-modern" />
      <ScrollFx />
    </>
  );
}

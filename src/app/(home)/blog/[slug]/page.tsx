import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Faq from '@/components/home/Faq';
import { Btn, Link } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, LinkLine, ShortTop } from '@/components/inner/parts';
import { getGuide, getService, GUIDES } from '@/content';
import { photo } from '@/content/photos';
import { SITE_URL } from '@/lib/constants';
import { generateFAQSchema } from '@/lib/schema';
import { crumbs, pageMeta } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

interface Props { params: Promise<{ slug: string }> }

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Turns [label](url) in guide copy into a link. */
const withLinks = (t: string) => t.split(/(\[[^\]]+\]\(https:[^)]+\))/).map((part) => {
  const m = part.match(/^\[([^\]]+)\]\((https:[^)]+)\)$/);
  return m ? <a key={m[2]} href={m[2]} target="_blank" rel="noopener" aria-label={`${m[1]} (opens in a new tab)`}>{m[1]}</a> : part;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  return g ? pageMeta({ title: g.title, description: g.description, path: `/blog/${g.slug}`, type: 'article' }) : {};
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const service = getService(g.service);
  const p = photo(g.photo);
  const at = GUIDES.indexOf(g);
  const more = [1, 2, 3].map((n) => GUIDES[(at + n) % GUIDES.length]);
  const article = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: g.h1,
    description: g.description,
    url: `${SITE_URL}/blog/${g.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${g.slug}`,
    image: `${SITE_URL}${p.src}`,
    datePublished: g.published,
    dateModified: g.updated,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
  return (
    <>
      <JsonLd data={[article, generateFAQSchema(g.faqs), crumbs(['Blog', '/blog'], [g.h1, `/blog/${g.slug}`])]} />
      <ShortTop title={g.h1} bg={g.photo} />
      <article className="rs-text">
        <p className="rs-text__by">By Red Stag Painting. Updated {day(g.updated)}</p>
        {g.intro.map((t) => <p key={t}>{t}</p>)}
        <figure className="rs-text__pic"><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 860px) 92vw, 820px" /></figure>
        {g.sections.map((s) => <section key={s.title}><h2>{s.title}</h2>{s.body.map((t) => <p key={t}>{withLinks(t)}</p>)}</section>)}
        {service ? <p>Want a price for your own place? See <Link href={`/${service.slug}`}>{service.name.toLowerCase()} in Los Angeles</Link> or ask for a free visit.</p> : null}
        <p className="rs-text__cta"><Btn href="/contact">Get A Fast Quote</Btn></p>
        {g.sources?.length ? <p className="rs-text__src">Sources: {g.sources.map((s, i) => <span key={s.url}>{i ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener" aria-label={`${s.label} (opens in a new tab)`}>{s.label}</a></span>)}</p> : null}
      </article>
      <section className="rs-faq">
        <h2>Quick Answers</h2>
        <Faq items={g.faqs} />
      </section>
      <LinkLine list title="Keep Reading" links={more.map((m) => ({ href: `/blog/${m.slug}`, label: m.h1 }))} />
      <Closing title="Ready For A Written Price?" bg="white-front" />
      <ScrollFx />
    </>
  );
}

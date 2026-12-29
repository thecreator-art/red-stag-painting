import Image from 'next/image';
import Faq from '@/components/home/Faq';
import ScrollFx from '@/components/home/ScrollFx';
import { Brush, Btn, Icon, Link, Swoosh } from '@/components/home/parts';
import { PHONE_HREF } from '@/lib/constants';
import { photo } from '@/content/photos';
import type { DetailCopy } from '@/content/types';
import { AreaMap, Closing, CREAM, LinkLine, PairCard, Row, Work } from './parts';
import QuoteForm from './QuoteForm';

interface Props {
  copy: DetailCopy;
  /** What the lead email should name. */
  service: string;
  form: string;
  links: { title: string; text?: string; items: { href: string; label: string }[] };
  /** Service strip of the city pages. */
  strip?: React.ReactNode;
}

/** Service, city and service-in-city pages, in the order of the reference's service page. */
export default function DetailPage({ copy: c, service, form, links, strip }: Props) {
  // The banner uses another large photo of the same work, so the first screen and the row below it differ.
  const hero = c.hero ?? [...(c.work ?? []), c.second?.photo].find((n) => n && n !== c.photo && photo(n).w >= 1000) ?? c.photo;
  const wide = photo(c.photo).w >= 1000 ? c.photo : hero;
  return (
    <>
      <section className={`rs-hero rs-hero--inner${strip ? ' rs-hero--strip' : ''}`}>
        <Image src={photo(hero).src} alt="" fill sizes="(max-width: 700px) 60vw, 100vw" quality={55} preload fetchPriority="high" className="rs-hero__bg" />
        <div className="rs-wrap rs-hero__in">
          <div className="rs-hero__copy">
            <h1>{c.h1}</h1>
            <ul className="rs-hero__checks">{c.checks.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
            <div className="rs-hero__btns">
              <Link className="rs-flat" href="/contact">Get Pricing</Link>
              <a className="rs-flat rs-flat--line" href={PHONE_HREF}>Click To Call</a>
            </div>
          </div>
          <div className="rs-card rs-card--quote">
            <h2>Request A Quote</h2>
            <QuoteForm service={service} form={form} />
          </div>
        </div>
        <Swoosh color="#fff" />
      </section>
      {strip}

      <Row photo={c.photo}>
        <h2 className="rs-row__label">{c.label}</h2>
        <p className="rs-row__lead">{c.lead}</p>
        {c.intro.map((t) => <p key={t}>{t}</p>)}
        <Btn href="/contact">Get A Fast Quote</Btn>
      </Row>

      <section className="rs-benefits">
        <Brush color="#fff" seed={2} />
        <div className="rs-wrap">
          <h2>{c.benefitsTitle}</h2>
          <Faq items={c.benefits.map((b) => ({ question: b.title, answer: b.body.join(' ') }))} caret />
        </div>
        <Swoosh color={CREAM} />
      </section>

      {c.second ? (
        <Row photo={c.second.photo} side="left" cream flip>
          <h2>{c.second.title}</h2>
          {c.second.body.map((t) => <p key={t}>{t}</p>)}
        </Row>
      ) : null}

      <section className={`rs-notes${c.second ? '' : ' rs-notes--cream'}`}>
        <div className="rs-wrap">
          {c.notes.map((n) => (
            <div key={n.title} className="rs-notes__item">
              <h2>{n.title}</h2>
              <div>{n.body.map((t) => <p key={t}>{t}</p>)}</div>
            </div>
          ))}
          {c.sources?.length ? (
            <p className="rs-notes__src">Sources: {c.sources.map((s, i) => <span key={s.url}>{i ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener" aria-label={`${s.label} (opens in a new tab)`}>{s.label}</a></span>)}</p>
          ) : null}
        </div>
      </section>

      {c.pairs?.length ? (
        <section className="rs-results rs-results--real">
          <div className="rs-wrap">
            <h2>{c.workTitle}</h2>
            <p>Real projects by Red Stag Construction, our parent company.</p>
            <ul className={`rs-results__${c.pairs.length}`}>{c.pairs.map((p) => <PairCard key={p.name} pair={p} />)}</ul>
            <Btn href="/our-work" variant="ghost" size="sm">See More Results</Btn>
          </div>
        </section>
      ) : c.work?.length ? <Work title={c.workTitle ?? 'Painted Rooms And Homes'} names={c.work} /> : null}

      <LinkLine title={links.title} text={links.text} links={links.items} />
      <AreaMap title={c.areaTitle} edge="#fff" />

      <section className="rs-faq">
        <h2>{c.faqTitle}</h2>
        <Faq items={c.faqs} />
      </section>
      <Closing title={c.closing} bg={c.second?.photo ?? wide} />
      <ScrollFx />
    </>
  );
}

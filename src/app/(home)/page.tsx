import Image from 'next/image';
import { BUSINESS, HOME_FAQS, PAIRS, REVIEWS, STEPS, TILES, WHY } from '@/components/home/content';
import EstimateCard from '@/components/home/EstimateCard';
import { Brush, Btn, Icon, Link, Stars, Swoosh } from '@/components/home/parts';
import Faq from '@/components/home/Faq';
import ScrollFx from '@/components/home/ScrollFx';
import ServiceStrip from '@/components/home/ServiceStrip';
import { PHONE_HREF } from '@/lib/constants';
import { generateFAQSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/seo';

const CREAM = '#FCF7F0';
const CHECKS = [`CA License #${BUSINESS.license}`, 'Free Written Estimates', '5.0 Stars On Google', 'Serving LA Since 2011'];

export const metadata = pageMeta({
  title: 'Top Rated House Painters in Los Angeles, CA | Red Stag',
  description: 'House painters in Los Angeles for interiors, exteriors, cabinets, stucco and ceilings. Free written estimates, 5.0 stars on Google. Call (323) 922-4235.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(HOME_FAQS)) }} />

      <section className="rs-hero">
        <Image src="/images/hero.png" alt="" fill sizes="(max-width: 700px) 60vw, 100vw" quality={55} preload fetchPriority="high" className="rs-hero__bg" />
        <div className="rs-wrap rs-hero__in">
          <div className="rs-hero__copy">
            <h1>Top Rated House Painters in Los Angeles, CA</h1>
            <p className="rs-hero__sub">Interior, Exterior And Cabinet Painting For Homes From Malibu To Pasadena</p>
            <ul className="rs-hero__checks">
              {CHECKS.map((c) => <li key={c}><Icon name="check" />{c}</li>)}
            </ul>
            <div className="rs-hero__btns">
              <Link className="rs-flat" href="/contact">Get Pricing</Link>
              <a className="rs-flat rs-flat--line" href={PHONE_HREF}>Click To Call</a>
            </div>
          </div>
          <div className="rs-card" id="estimate">
            <h2>Get Started!</h2>
            <EstimateCard />
          </div>
        </div>
        <Swoosh color="#fff" />
      </section>

      <ServiceStrip />

      <section className="rs-intro">
        <div className="rs-intro__copy">
          <h2>House Painting in Los Angeles, CA</h2>
          <p className="rs-intro__big">Clean Prep. Straight Lines. No Guesswork.</p>
          <p>Red Stag Painting is the painting side of Red Stag Construction, a licensed Los Angeles contractor with an office on Cahuenga Boulevard near Universal City. Israel Aquino has owned the company since 2011.</p>
          <p>We paint homes inside and out: walls, ceilings, trim, kitchen cabinets, stucco and wood. We also patch drywall and take down popcorn ceilings, so one company handles the repair and the paint.</p>
          <p>It starts with a walkthrough. We look at each surface with you, talk through color and finish, and put the scope and price in writing before anyone opens a can.</p>
          <Btn href="/contact">Get A Fast Quote</Btn>
        </div>
        <div className="rs-intro__pics">
          <Image src="/images/service_prep.png" alt="Bedroom ready for paint, with blue tape on the trim and drop cloths over the floor" width={1024} height={1024} sizes="(max-width: 820px) 46vw, 330px" />
          <Image src="/images/service_detail.png" alt="Hand rolling gray paint onto a white wall" width={1024} height={1024} sizes="(max-width: 820px) 46vw, 370px" />
        </div>
      </section>

      <section className="rs-services" id="services">
        <Brush color={CREAM} seed={2} />
        <div className="rs-wrap">
          <h2>Painting Services For Los Angeles Homes</h2>
          <ul className="rs-tiles" data-fx="up">
            {TILES.map((t) => (
              <li key={t.slug}>
                {/* focusable by touch, so a tap opens the panel on phones */}
                <div className="rs-tile" tabIndex={-1}>
                  <Image src={t.photo} alt="" fill sizes="(max-width: 700px) 70vw, (max-width: 1000px) 46vw, 310px" />
                  <h3>{t.name}</h3>
                  <div className="rs-tile__back"><p>{t.text}</p><Link href={`/${t.slug}`}>{t.name}</Link></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <Swoosh color={CREAM} flip />
      </section>

      <section className="rs-why">
        <figure className="rs-why__pic">
          <Image className="rs-why__house" src="/images/proj_5_after.png" alt="" width={512} height={512} sizes="(max-width: 1000px) 80vw, 640px" />
          <Image className="rs-why__owner" data-drift="" src="/images/home/israel-cutout.png" alt="Israel Aquino, owner of Red Stag Painting" width={627} height={618} sizes="(max-width: 820px) 60vw, 400px" />
          <figcaption><strong>Israel Aquino</strong> Owner</figcaption>
        </figure>
        <div className="rs-why__list">
          <h2>Why Trust Red Stag Painting?</h2>
          <ul>{WHY.map((w) => <li key={w}><Icon name="check" />{w}</li>)}</ul>
        </div>
      </section>

      <section className="rs-band">
        <Image src="/images/bg_brand.png" alt="" fill sizes="(max-width: 700px) 60vw, 100vw" quality={55} />
        <div className="rs-wrap">
          <p>CSLB License #{BUSINESS.license}, Current And Active</p>
          <h2>Licensed In California Since 2011</h2>
          <Btn href="/contact" size="lg">Get A Fast Quote</Btn>
        </div>
        <Brush pos="bottom" color="#fff" seed={3} />
      </section>

      <section className="rs-steps">
        <div className="rs-wrap">
          <h2>Working With Red Stag Painting Is Easy As 1-2-3</h2>
          <ol>
            {STEPS.map((s) => (
              <li key={s.icon}>
                <span className="rs-steps__tile">
                  <picture>
                    <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/home/step-${s.icon}-still.webp`} />
                    {/* animated WebP, must not be re-encoded */}
                    <img src={`/images/home/step-${s.icon}.webp`} width={76} height={76} alt="" loading="lazy" decoding="async" />
                  </picture>
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <Btn href="/contact">Get A Fast Quote</Btn>
        </div>
      </section>

      <section className="rs-reviews" id="reviews">
        <Brush color="#fff" seed={5} />
        <div className="rs-wrap">
          <h2>What Red Stag Customers Are Saying!</h2>
          <p className="rs-reviews__sub">5.0 stars from 10 Google reviews of Red Stag Construction, our parent company. Quoted word for word.</p>
          <ul>
            {REVIEWS.map((r) => (
              <li key={r.name}>
                <figure>
                  <figcaption>
                    <span className="rs-reviews__face" aria-hidden="true">{r.name[0]}</span>
                    <span><span className="rs-reviews__name">{r.name}</span><Stars /></span>
                    <Brush pos="bottom" color={CREAM} seed={2} smooth />
                  </figcaption>
                  <h3>{r.project}</h3>
                  <blockquote>{r.text.map((t) => <p key={t}>{t}</p>)}</blockquote>
                </figure>
              </li>
            ))}
          </ul>
          <Btn href={BUSINESS.google} variant="outline" size="sm" newTab>See More Reviews</Btn>
        </div>
        <Swoosh color={CREAM} />
      </section>

      <section className="rs-results" id="results">
        <div className="rs-wrap">
          <h2>What Fresh Paint Can Do For A Home</h2>
          <p>Example before and after images.</p>
          <ul>
            {PAIRS.map((p) => (
              <li key={p.id}>
                {(['before', 'after'] as const).map((k) => (
                  <figure key={k}>
                    <Image src={`/images/${p.id}_${k}.png`} alt={`${p.name}, ${k}`} fill sizes="(max-width: 700px) 92vw, 420px" style={{ objectPosition: `50% ${p.y}` }} />
                    <figcaption>{k === 'before' ? 'Before' : 'After'}</figcaption>
                  </figure>
                ))}
              </li>
            ))}
          </ul>
          <Btn href="/our-work" variant="ghost" size="sm">See More Results</Btn>
        </div>
      </section>

      <section className="rs-area">
        <Brush color={CREAM} seed={7} />
        <div className="rs-area__map">
          <iframe src={BUSINESS.mapEmbed} title="Map of Los Angeles with the Red Stag office on Cahuenga Boulevard" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
        <div className="rs-area__cta">
          <h2>House Painters Serving Greater Los Angeles</h2>
          <Btn href="/areas">See Service Areas</Btn>
          <Image data-fx="right" src="/images/home/paint-roller.png" alt="" width={770} height={885} sizes="(max-width: 820px) 60vw, 400px" />
        </div>
        <Brush pos="bottom" color="#fff" seed={8} />
      </section>

      <section className="rs-faq" id="faq">
        <h2>Frequently Asked Painting Questions</h2>
        <Faq items={HOME_FAQS} />
      </section>

      <section className="rs-closing">
        <Image src="/images/bg_contact.png" alt="" fill sizes="(max-width: 700px) 60vw, 100vw" quality={55} />
        <Swoosh pos="top" color={CREAM} />
        <div className="rs-wrap">
          <h2>Ready For Fresh Paint On Your Los Angeles Home?</h2>
          <Btn href="/contact" size="lg">Get A Fast Quote</Btn>
        </div>
      </section>
      <ScrollFx />
    </>
  );
}

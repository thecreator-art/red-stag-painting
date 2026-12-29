import { BUSINESS, REVIEWS } from '@/components/home/content';
import { Btn, Icon, Stars } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, ShortTop } from '@/components/inner/parts';
import { MORE_REVIEWS } from '@/content/general';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Red Stag Reviews | Painters in Los Angeles, CA',
  description: 'Google reviews of Red Stag Construction, the company behind Red Stag Painting, quoted word for word. Rated 5.0 on Google.',
  path: '/reviews',
});

const ALL = [...REVIEWS, ...MORE_REVIEWS];

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={crumbs(['Reviews', '/reviews'])} />
      <ShortTop title="Red Stag Customer Reviews" sub="Rated 5.0 on Google. These are reviews of Red Stag Construction, our parent company, quoted word for word." bg="white-pool" />
      <section className="rs-wall">
        <div className="rs-wrap">
          <h2 className="sr-only">Google Reviews</h2>
          <ul>
            {ALL.map((r) => (
              <li key={r.name}>
                <span className="rs-wall__face" aria-hidden="true">{r.name[0]}</span>
                <figure>
                  <Icon name="google" className="rs-wall__g" />
                  <figcaption>{r.name}</figcaption>
                  <Stars />
                  <blockquote>{r.text.map((t) => <p key={t}>{t}</p>)}</blockquote>
                </figure>
              </li>
            ))}
          </ul>
          <p className="rs-wall__more"><Btn href={BUSINESS.google} newTab>Read Them On Google</Btn></p>
        </div>
      </section>
      <Closing title="Ready To Be Our Next Review?" bg="blue-ranch" />
      <ScrollFx />
    </>
  );
}

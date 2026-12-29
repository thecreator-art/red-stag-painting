import { BUSINESS } from '@/components/home/content';
import { Link } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, ShortTop } from '@/components/inner/parts';
import { getCity } from '@/content';
import { ZONES } from '@/content/general';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Los Angeles House Painters, Service Areas | Red Stag',
  description: 'The 30 cities and neighborhoods where Red Stag Painting works, from Malibu and Santa Monica to the Valley, Glendale and Pasadena.',
  path: '/areas',
});

export default function AreasPage() {
  return (
    <>
      <JsonLd data={crumbs(['Service Areas', '/areas'])} />
      <ShortTop title="House Painters Near You in Los Angeles County" bg="spanish-dusk" />
      <section className="rs-zones">
        <div className="rs-wrap">
          <h2>Cities And Neighborhoods We Serve</h2>
          <p>Our office is on Cahuenga Boulevard West, by the Cahuenga Pass, so the Valley and Hollywood are both close. Choose your town for local paint rules, housing age and work hours.</p>
          <div className="rs-zones__grid linkgrid">
            {ZONES.map((z) => (
              <div key={z.name}>
                <h3>{z.name}</h3>
                <ul>{z.cities.map((slug) => <li key={slug}><Link href={`/areas/${slug}`}>{getCity(slug)?.name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="rs-zones__map">
            <iframe src={BUSINESS.mapEmbed} title="Map of Los Angeles with the Red Stag office on Cahuenga Boulevard" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>
      <Closing title="Your Town Not Listed? Call And Ask" bg="low-modern" />
      <ScrollFx />
    </>
  );
}

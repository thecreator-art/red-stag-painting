import Image from 'next/image';
import { BUSINESS, WHY } from '@/components/home/content';
import { Btn, Icon } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, ShortTop, Work } from '@/components/inner/parts';
import { photo } from '@/content/photos';
import { generateAboutPageSchema } from '@/lib/schema';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'About Red Stag Painting | Los Angeles Painting Company',
  description: 'Red Stag Painting is owned by Israel Aquino and has worked in Los Angeles since 2011. See the license, the bond and who answers for the job.',
  path: '/about',
});

export default function AboutPage() {
  const israel = photo('israel');
  return (
    <>
      <JsonLd data={[...generateAboutPageSchema(), crumbs(['About', '/about'])]} />
      <ShortTop title="About Red Stag Painting" bg="white-modern" />
      <section className="rs-about">
        <div>
          <h2>A Los Angeles Painting Company With A Builder Behind It</h2>
          <p>Israel Aquino has owned Red Stag since 2011. The company started in construction, building additions, kitchens and backyard homes around Los Angeles. Red Stag Painting is the side of it that handles paint.</p>
          <p>That background is useful on an older house. When a painter finds soft wood under the eaves or a ceiling that sags, somebody has to decide whether it needs filler or a carpenter. We can answer that and price both.</p>
          <p>Our office is at {BUSINESS.street} in Los Angeles. The state license is #{BUSINESS.license}, and you can check its status, bond and insurance yourself.</p>
          <Btn href={BUSINESS.licenseUrl} newTab>Check Our License</Btn>
        </div>
        <figure className="rs-about__pic">
          <Image src={israel.src} alt={israel.alt} width={israel.w} height={israel.h} sizes="(max-width: 1000px) 80vw, 620px" preload fetchPriority="high" />
          <figcaption>Israel Aquino, Owner</figcaption>
        </figure>
      </section>
      <section className="rs-facts">
        <div className="rs-wrap">
          <h2>Quick Facts About Us</h2>
          <ul>{WHY.map((w) => <li key={w}><Icon name="check" />{w}</li>)}</ul>
        </div>
      </section>
      <Work title="Homes We Are Proud Of" names={['white-front', 'molding-living', 'navy-bar']} />
      <Closing title="Want Israel's Team To Look At Your House?" bg="blue-ranch" />
      <ScrollFx />
    </>
  );
}

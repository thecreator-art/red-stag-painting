import Image from 'next/image';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, PairCard, ShortTop } from '@/components/inner/parts';
import { GALLERY, GALLERY_PAIRS } from '@/content/general';
import { photo } from '@/content/photos';
import { SITE_URL } from '@/lib/constants';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'House Painting Photos, Before and After | Red Stag',
  description: 'Before and after photos and finished homes by Red Stag Construction, the company behind Red Stag Painting: exteriors, rooms, kitchens and decks.',
  path: '/our-work',
});

const gallery = { '@context': 'https://schema.org', '@type': 'ImageGallery', url: `${SITE_URL}/our-work`, name: 'Red Stag project photos', image: GALLERY.flatMap((g) => g.photos.map((p) => `${SITE_URL}${photo(p).src}`)) };

export default function WorkPage() {
  return (
    <>
      <JsonLd data={[gallery, crumbs(['Gallery', '/our-work'])]} />
      <ShortTop title="Before And After Photos" sub="Real homes finished by Red Stag Construction, our parent company." bg="spanish-dusk" />
      <section className="rs-gallery">
        <div className="rs-wrap">
          <h2>Before And After</h2>
          <ul className="rs-gallery__pairs">{GALLERY_PAIRS.map((p) => <PairCard key={p.name} pair={p} />)}</ul>
          {GALLERY.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <ul>{g.photos.map((n) => <li key={n}><Image src={photo(n).src} alt={photo(n).alt} width={photo(n).w} height={photo(n).h} sizes="(max-width: 700px) 92vw, 560px" /></li>)}</ul>
            </div>
          ))}
        </div>
      </section>
      <Closing title="Picture Your Home Here" bg="white-modern" />
      <ScrollFx />
    </>
  );
}

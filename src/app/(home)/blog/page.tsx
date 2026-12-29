import Image from 'next/image';
import { Link } from '@/components/home/parts';
import ScrollFx from '@/components/home/ScrollFx';
import { Closing, JsonLd, ShortTop } from '@/components/inner/parts';
import { GUIDES } from '@/content';
import { photo } from '@/content/photos';
import { crumbs, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Los Angeles House Painting Guides | Red Stag Blog',
  description: 'Plain answers on what sets the price of a paint job in Los Angeles, how long it takes, and what to check before you hire.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={crumbs(['Blog', '/blog'])} />
      <ShortTop title="House Painting Guides For Los Angeles" bg="blue-ranch" />
      <section className="rs-posts">
        <div className="rs-wrap">
          <ul>
            {GUIDES.map((g, i) => (
              <li key={g.slug}>
                <Image src={photo(g.photo).src} alt={photo(g.photo).alt} width={photo(g.photo).w} height={photo(g.photo).h} sizes="(max-width: 700px) 80vw, 420px" quality={55} {...(i ? {} : { preload: true, fetchPriority: 'high' as const })} />
                <h2><Link href={`/blog/${g.slug}`}>{g.h1}</Link></h2>
                <p>{g.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing title="Rather Have Someone Look At It?" bg="low-modern" />
      <ScrollFx />
    </>
  );
}

import Image from 'next/image';
import { BUSINESS } from '@/components/home/content';
import { Brush, Btn, Link, Swoosh } from '@/components/home/parts';
import { photo, type PhotoKey } from '@/content/photos';
import './inner.css';

export const CREAM = '#FCF7F0';

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Short centered banner of the general pages. */
export function ShortTop({ title, sub, bg = 'white-front', next = '#fff' }: { title: string; sub?: string; bg?: PhotoKey; next?: string }) {
  return (
    <section className="rs-top">
      <Image src={photo(bg).src} alt="" fill sizes="(max-width: 700px) 60vw, 100vw" quality={55} preload fetchPriority="high" />
      <div className="rs-wrap">
        <h1>{title}</h1>
        {sub ? <p>{sub}</p> : null}
      </div>
      <Swoosh color={next} />
    </section>
  );
}

/** Rounded photo with the two color ring and the loose arcs around it, traced from the reference. */
export function Blob({ name, flip = false }: { name: PhotoKey; flip?: boolean }) {
  const p = photo(name);
  const [ring, fill] = flip ? ['#1A1413', '#E6DACB'] : ['#C5161D', '#E6DACB'];
  return (
    <figure className="rs-blob">
      <svg viewBox="0 0 990 870" aria-hidden="true" focusable="false">
        <path d="M375 52C300 62 235 78 190 108 100 168 52 270 52 360c0 90 44 180 118 285 74 102 170 170 270 170 60 0 105-8 190-46C790 698 947 560 947 430c0-80-60-160-150-242C740 138 680 108 610 86z" fill={fill} />
        <path d="M368 54C300 110 126 330 126 446c0 60 24 120 54 164 50 80 150 138 280 138 60 0 130-20 180-48 100-52 212-160 212-260 0-60-32-140-92-220C716 164 660 112 620 88" fill="none" stroke={ring} strokeWidth="46" />
        <path d="M260 47C110 92 22 215 22 350c0 60 10 105 24 150M648 74c100 42 186 102 248 174" fill="none" stroke={ring} strokeWidth="18" />
        <path d="M265 778c64 54 140 68 205 64 170-12 398-140 490-312" fill="none" stroke={ring} strokeWidth="18" />
      </svg>
      <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 1000px) 72vw, 480px" />
    </figure>
  );
}

export function Row({ children, photo: name, side = 'right', cream = false, flip = false }: { children: React.ReactNode; photo: PhotoKey; side?: 'left' | 'right'; cream?: boolean; flip?: boolean }) {
  return (
    <section className={`rs-row rs-row--${side}${cream ? ' rs-row--cream' : ''}`}>
      <div className="rs-row__copy">{children}</div>
      <Blob name={name} flip={flip} />
    </section>
  );
}

/** Three finished rooms or homes, in the white card style of the homepage results. */
export function Work({ title, names }: { title: string; names: PhotoKey[] }) {
  return (
    <section className="rs-work">
      <div className="rs-wrap">
        <h2>{title}</h2>
        <p>Finished homes by Red Stag Construction, our parent company.</p>
        <ul className={`rs-work__${names.length}`}>
          {names.map((n) => <li key={n}><Image src={photo(n).src} alt={photo(n).alt} width={photo(n).w} height={photo(n).h} sizes="(max-width: 700px) 90vw, 420px" /></li>)}
        </ul>
        <Btn href="/our-work" variant="ghost" size="sm">See More Results</Btn>
      </div>
    </section>
  );
}

export interface Pair { before: PhotoKey; after: PhotoKey; name: string }

export function PairCard({ pair }: { pair: Pair }) {
  return (
    <li>
      {([['before', pair.before], ['after', pair.after]] as const).map(([k, n]) => (
        <figure key={k}>
          <Image src={photo(n).src} alt={photo(n).alt} fill sizes="(max-width: 700px) 92vw, 640px" />
          <figcaption>{k === 'before' ? 'Before' : 'After'}</figcaption>
        </figure>
      ))}
    </li>
  );
}

/** Links to nearby or related pages, written as one centered line of names like the reference's area list. */
export function LinkLine({ title, text, links, list = false }: { list?: boolean; title: string; text?: string; links: { href: string; label: string }[] }) {
  return (
    <section className={`rs-near${list ? ' rs-near--list' : ''}`}>
      <div className="rs-wrap">
        <h2>{title}</h2>
        {text ? <p>{text}</p> : null}
        <div className="linkgrid"><ul>{links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>
      </div>
    </section>
  );
}

export function AreaMap({ title, edge = CREAM, next = '#fff' }: { title: string; edge?: string; next?: string }) {
  return (
    <section className="rs-area">
      <Brush color={edge} seed={7} />
      <div className="rs-area__map">
        <iframe src={BUSINESS.mapEmbed} title="Map of Los Angeles with the Red Stag office on Cahuenga Boulevard" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <div className="rs-area__cta">
        <h2>{title}</h2>
        <Btn href="/contact">Get A Fast Quote</Btn>
        <Image data-fx="right" src="/images/home/paint-roller.png" alt="" width={770} height={885} sizes="(max-width: 820px) 60vw, 400px" />
      </div>
      <Brush pos="bottom" color={next} seed={8} />
    </section>
  );
}

export function Closing({ title, bg = 'white-pool' }: { title: string; bg?: PhotoKey }) {
  return (
    <section className="rs-closing">
      <Image src={photo(bg).src} alt="" fill sizes="(max-width: 700px) 70vw, 100vw" quality={55} />
      <Swoosh pos="top" color={CREAM} />
      <div className="rs-wrap">
        <h2>{title}</h2>
        <Btn href="/contact" size="lg">Get A Fast Quote</Btn>
      </div>
    </section>
  );
}

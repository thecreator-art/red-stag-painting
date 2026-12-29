import Image from 'next/image';
import { EMAIL, PHONE_HREF, PHONE_NUMBER } from '@/lib/constants';
import { BUSINESS, HOME_SERVICES, PROFILES } from './content';
import { Icon, Link } from './parts';

const QUICK = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/areas', label: 'Service Areas' },
  { href: '/our-work', label: 'Gallery' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function HomeFooter() {
  return (
    <footer className="rs-footer">
      <div className="rs-wrap rs-footer__grid">
        <div className="rs-footer__brand">
          <Image src="/images/logo_white.png" alt="Red Stag" width={440} height={194} sizes="270px" loading="lazy" />
          <ul>
            <li><Icon name="pin" /><span>{BUSINESS.street}<br />{BUSINESS.cityLine}</span></li>
            <li><Icon name="phone" /><a href={PHONE_HREF}>{PHONE_NUMBER}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><Icon name="clock" /><span>{BUSINESS.hours}</span></li>
            <li><Icon name="badge" /><a href={BUSINESS.licenseUrl} target="_blank" rel="noopener">CSLB License #{BUSINESS.license}<span className="sr-only"> (opens in a new tab)</span></a></li>
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2>Quicklinks</h2>
          <ul>{QUICK.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Services">
          <h2><Link href="/services">Services</Link></h2>
          <ul>{HOME_SERVICES.slice(0, 8).map((s) => <li key={s.slug}><Link href={`/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </nav>
        <div className="rs-footer__social">
          <h2>Check Us Out</h2>
          <ul>
            {PROFILES.map((p) => (
              <li key={p.key}><a href={p.url} target="_blank" rel="noopener" aria-label={`${p.label} (opens in a new tab)`}><Icon name={p.key} /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="rs-wrap rs-footer__bottom">
        <p>&copy; {new Date().getFullYear()} Red Stag Painting. All Rights Reserved.</p>
        <p><Link href="/privacy">Privacy Policy</Link> <span aria-hidden="true">|</span> <Link href="/terms">Terms And Conditions</Link></p>
      </div>
      <div className="rs-credit">
        <p>Painting Contractor Marketing &amp; Website by</p>
        <a href="https://vaultio.co" target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src="/images/home/vaultio-mark-160.webp" srcSet="/images/home/vaultio-mark-160.webp 160w, /images/home/vaultio-mark-320.webp 320w" sizes="(max-width: 600px) 64px, 80px" width={160} height={160} alt="" loading="lazy" decoding="async" />
          <span>Vaultio</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </footer>
  );
}

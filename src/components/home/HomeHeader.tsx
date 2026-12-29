'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/constants';
import { HOME_SERVICES } from './content';
import { Btn, Icon, Link } from './parts';

const ABOUT = [
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
];

const LINKS = [
  { href: '/areas', label: 'Service Areas' },
  { href: '/our-work', label: 'Gallery' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/contact', label: 'Contact' },
];

export default function HomeHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const [stuck, setStuck] = useState(false);
  const path = usePathname();
  const on = (href: string) => (path === href || (href !== '/' && path.startsWith(`${href}/`)) ? ('page' as const) : undefined);

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 700px)');
    const hero = document.querySelector('.rs-hero');
    // Desktop: just after the header has scrolled away. Phones: once the hero, which has the same two buttons, is gone.
    const onScroll = () => setStuck(phone.matches && hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  const open = () => menu.current?.showModal();
  const close = () => menu.current?.close();

  return (
    <>
      <header className="rs-header">
        <div className="rs-header__in">
          <Link className="rs-header__logo" href="/" aria-label="Red Stag Painting home">
            <Image src="/images/logo_white.png" alt="Red Stag" width={440} height={194} sizes="210px" loading="eager" />
          </Link>
          <nav className="rs-nav" aria-label="Main">
            <ul>
              <li><Link href="/" aria-current={on('/')}>Home</Link></li>
              <li className="rs-nav__drop">
                <Link href="/about" aria-current={on('/about')}>About <Icon name="caret" /></Link>
                <div className="rs-nav__sub">{ABOUT.map((l) => <Link key={l.href} href={l.href} aria-current={on(l.href)}>{l.label}</Link>)}</div>
              </li>
              <li className="rs-nav__drop">
                <Link href="/services" aria-current={on('/services')}>Services <Icon name="caret" /></Link>
                <div className="rs-nav__sub">
                  {HOME_SERVICES.map((s) => <Link key={s.slug} href={`/${s.slug}`} aria-current={on(`/${s.slug}`)}>{s.name}</Link>)}
                </div>
              </li>
              {LINKS.map((l) => <li key={l.href}><Link href={l.href} aria-current={on(l.href)}>{l.label}</Link></li>)}
            </ul>
          </nav>
          <Btn href={PHONE_HREF} variant="outline" size="sm" icon="phone" className="rs-header__phone">{PHONE_NUMBER}</Btn>
          <button type="button" className="rs-header__menu" onClick={open} aria-haspopup="dialog">Menu <Icon name="menu" /></button>
        </div>
      </header>

      <div className={`rs-stick${stuck ? ' is-on' : ''}`} inert={!stuck}>
        <Link href="/contact" className="rs-stick__quote"><strong>Get A Free Quote</strong><span>Pick a day and we call to confirm</span></Link>
        <button type="button" onClick={open} aria-label="Open menu" aria-haspopup="dialog"><Icon name="menu" /></button>
      </div>

      <div className={`rs-callbar${stuck ? ' is-on' : ''}`} inert={!stuck}>
        <Link href="/contact">Get Pricing</Link>
        <a href={PHONE_HREF}>Click To Call</a>
      </div>

      <dialog ref={menu} className="rs-menu" aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).closest('a')) close(); }}>
        <div className="rs-menu__in">
          <button type="button" className="rs-menu__close" onClick={close} aria-label="Close menu"><Icon name="close" /></button>
          <Image src="/images/logo_white.png" alt="" width={440} height={194} sizes="180px" loading="lazy" />
          <nav aria-label="Menu">
            <Link href="/" aria-current={on('/')}>Home</Link>
            <details>
              <summary>About <Icon name="caret" /></summary>
              <div>{ABOUT.map((l) => <Link key={l.href} href={l.href} aria-current={on(l.href)}>{l.label}</Link>)}</div>
            </details>
            <details>
              <summary>Services <Icon name="caret" /></summary>
              <div><Link href="/services" aria-current={on('/services')}>All Services</Link>{HOME_SERVICES.map((s) => <Link key={s.slug} href={`/${s.slug}`} aria-current={on(`/${s.slug}`)}>{s.name}</Link>)}</div>
            </details>
            {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={on(l.href)}>{l.label}</Link>)}
          </nav>
          <Btn href="/contact" size="sm">Get A Fast Quote</Btn>
          <Btn href={PHONE_HREF} variant="outline" size="sm" icon="phone">{PHONE_NUMBER}</Btn>
        </div>
      </dialog>
    </>
  );
}

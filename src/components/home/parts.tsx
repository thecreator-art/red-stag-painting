import NextLink from 'next/link';
import type { ComponentProps } from 'react';
import { ICONS, type IconName } from './icons';

// The UI marks are drawn a little heavier than the icon font so they hold up at small sizes.
const HEAVY = new Set<IconName>(['check', 'arrow', 'plus', 'minus', 'caret', 'close']);

/** Link without prefetch. The older pages carry other fonts, which would compete with the hero photo. */
export function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const heavy = HEAVY.has(name) ? { stroke: 'currentColor', strokeWidth: 34, strokeLinejoin: 'round' as const, overflow: 'visible' } : {};
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" {...heavy} aria-hidden="true" focusable="false" className={className}>
      <path d={ICONS[name]} />
    </svg>
  );
}

interface BtnProps {
  href: string;
  children: React.ReactNode;
  variant?: 'outline' | 'ghost';
  size?: 'sm' | 'lg';
  icon?: IconName;
  className?: string;
  newTab?: boolean;
}

/** Pill button with the round arrow at its end, as on the reference. */
export function Btn({ href, children, variant, size, icon = 'arrow', className, newTab }: BtnProps) {
  const cls = ['rs-btn', variant && `rs-btn--${variant}`, size && `rs-btn--${size}`, className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span>{children}</span>
      <span className="rs-btn__puck"><Icon name={icon} /></span>
      {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  if (href.startsWith('/')) return <Link className={cls} href={href}>{inner}</Link>;
  return <a className={cls} href={href} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>{inner}</a>;
}

/** Three layer wave: a dark shadow, a slim red line and the color of the next section. */
export function Swoosh({ pos = 'bottom', color, flip = false }: { pos?: 'top' | 'bottom'; color: string; flip?: boolean }) {
  return (
    <svg className={`rs-swoosh rs-swoosh--${pos}${flip ? ' rs-swoosh--flip' : ''}`} viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 78C210-14 440 14 730 108c270 86 520 52 710-66v157H0z" fill="#1A1413" opacity="0.55" />
      <path d="M0 131c230-84 480-71 760 2 250 63 500 56 680-45v112H0z" fill="#C5161D" />
      <path d="M0 142c230-82 480-68 760 4 250 62 500 58 680-38v106H0z" fill={color} />
    </svg>
  );
}

/** Path of a rough edge. The same seed gives the same line on the server and in the browser. */
function roughEdge(seed: number, lift: number, rough: number) {
  let s = seed * 7919 + lift * 13;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const n = 56;
  const pts = Array.from({ length: n + 1 }, (_, i) => [(i * 1440) / n, Math.max(2, lift + Math.sin((i / n) * Math.PI * 2.3 + seed) * 9 + (rnd() - 0.5) * rough)]);
  let d = `M0 0H1440V${pts[n][1].toFixed(1)}`;
  for (let i = n - 1; i >= 0; i--) {
    d += `Q${((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1)} ${(pts[i + 1][1] + (rnd() - 0.5) * rough).toFixed(1)} ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
  }
  return `${d}Z`;
}

/** Rough brushed edge between two flat colors. */
export function Brush({ pos = 'top', color, seed = 1, smooth = false }: { pos?: 'top' | 'bottom'; color: string; seed?: number; smooth?: boolean }) {
  return (
    <svg className={`rs-brush rs-brush--${pos}`} viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={roughEdge(seed, 34, smooth ? 0 : 9)} fill={color} opacity="0.45" />
      <path d={roughEdge(seed, 24, smooth ? 0 : 5)} fill={color} />
    </svg>
  );
}

export function Stars() {
  return (
    <span className="rs-stars" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" />)}
    </span>
  );
}

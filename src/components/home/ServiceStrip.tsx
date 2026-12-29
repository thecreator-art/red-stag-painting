'use client';

import { useEffect, useRef } from 'react';
import { HOME_SERVICES } from './content';
import { Icon, Link } from './parts';

const COUNT = HOME_SERVICES.length;
// The first five are repeated after the last one, so the row can run in a loop without a jump.
const ROW = [...HOME_SERVICES, ...HOME_SERVICES.slice(0, 5)];
const SLIDE_MS = 1000;
const REST_MS = 1000;

/** White card over the foot of the hero. Slides one service at a time, stops under the pointer, and can be swiped. */
export default function ServiceStrip() {
  const track = useRef<HTMLUListElement>(null);
  const move = useRef<(dir: 1 | -1) => void>(() => {});

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let timer = 0;
    let inView = false;
    let held = false;

    const step = () => el.children[0].getBoundingClientRect().width;
    const go = (dir: 1 | -1) => {
      if (frame) return;
      const w = step();
      if (dir > 0 && el.scrollLeft >= w * COUNT - 2) el.scrollLeft -= w * COUNT;
      if (dir < 0 && el.scrollLeft < 2) el.scrollLeft = w * COUNT;
      const from = el.scrollLeft;
      const to = (Math.round(from / w) + dir) * w;
      if (calm) {
        el.scrollLeft = to;
        return;
      }
      el.style.scrollSnapType = 'none';
      const start = performance.now();
      const draw = (now: number) => {
        const t = Math.min(1, (now - start) / SLIDE_MS);
        el.scrollLeft = from + (to - from) * (1 - (1 - t) ** 3);
        if (t < 1) {
          frame = requestAnimationFrame(draw);
          return;
        }
        frame = 0;
        el.style.scrollSnapType = '';
      };
      frame = requestAnimationFrame(draw);
    };
    move.current = go;

    const hold = () => { held = true; };
    const release = () => { held = false; };
    const watch = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; });
    if (!calm) {
      watch.observe(el);
      timer = window.setInterval(() => { if (inView && !held && !document.hidden) go(1); }, SLIDE_MS + REST_MS);
      el.addEventListener('pointerenter', hold);
      el.addEventListener('pointerleave', release);
      el.addEventListener('focusin', hold);
      el.addEventListener('focusout', release);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
      watch.disconnect();
      el.removeEventListener('pointerenter', hold);
      el.removeEventListener('pointerleave', release);
      el.removeEventListener('focusin', hold);
      el.removeEventListener('focusout', release);
    };
  }, []);

  return (
    <section className="rs-strip" aria-label="All painting services">
      <div className="rs-strip__card">
        <ul ref={track} className="rs-strip__track">
          {ROW.map((s, i) => (
            <li key={`${s.slug}-${i}`} aria-hidden={i >= COUNT || undefined}>
              <Link href={`/${s.slug}`} tabIndex={i >= COUNT ? -1 : undefined}><Icon name={s.icon} /><span>{s.name}</span></Link>
            </li>
          ))}
        </ul>
        <div className="rs-strip__bar">
          <button type="button" onClick={() => move.current(-1)} aria-label="Previous services"><Icon name="arrow" /></button>
          <p>Our Core Painting Services</p>
          <button type="button" onClick={() => move.current(1)} aria-label="Next services"><Icon name="arrow" /></button>
        </div>
      </div>
    </section>
  );
}

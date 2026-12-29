'use client';

import { useEffect } from 'react';

/**
 * Scroll effects of the reference: `data-fx` parts fade up or slide in once when they come into view,
 * `data-drift` parts move a little slower than the page. Without script, or with reduced motion, everything just shows.
 */
export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.replace('fx-wait', 'fx-run');
        watch.unobserve(target);
      }
    });
    for (const el of document.querySelectorAll('[data-fx]')) {
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add('fx-wait');
      watch.observe(el);
    }

    const drifters = [...document.querySelectorAll<HTMLElement>('[data-drift]')];
    let frame = 0;
    const place = () => {
      frame = 0;
      for (const el of drifters) {
        const box = el.parentElement!.getBoundingClientRect();
        if (box.bottom < -200 || box.top > window.innerHeight + 200) continue;
        const off = (box.top + box.height / 2 - window.innerHeight / 2) * 0.0725;
        el.style.translate = `0 ${Math.max(-45, Math.min(45, off)).toFixed(1)}px`;
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(place); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
  return null;
}

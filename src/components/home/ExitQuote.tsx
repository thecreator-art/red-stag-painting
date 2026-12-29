'use client';

import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ExitCalculator = dynamic(() => import('./ExitCalculator'), { ssr: false });
const KEY = 'rs-exit-seen';

/** Opens the calculator once per visitor when the pointer leaves the top of the window. Computers only; its code loads only when it opens. */
export default function ExitQuote() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (path === '/contact' || navigator.webdriver || window.self !== window.top) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 821px)').matches) return;
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    let armed = false;
    const timer = window.setTimeout(() => (armed = true), 6000);
    const leave = (e: MouseEvent) => {
      const typing = document.activeElement?.matches('input, select, textarea');
      if (!armed || typing || e.clientY > 0 || e.relatedTarget) return;
      localStorage.setItem(KEY, '1');
      document.removeEventListener('mouseout', leave);
      setOpen(true);
    };
    document.addEventListener('mouseout', leave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mouseout', leave);
    };
  }, [path]);

  return open ? <ExitCalculator onClose={() => setOpen(false)} /> : null;
}

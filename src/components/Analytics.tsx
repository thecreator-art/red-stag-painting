'use client';

import { useEffect } from 'react';
import { GA_MEASUREMENT_ID } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';

/** Google Analytics 4, loaded on the first interaction or a few seconds after the page. Also counts taps on the phone number. */
export default function Analytics() {
  useEffect(() => {
    const call = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (link) trackEvent('phone_call_click', { page_path: location.pathname });
    };
    document.addEventListener('click', call);
    if (!GA_MEASUREMENT_ID) return () => document.removeEventListener('click', call);

    let done = false;
    const wake = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    const load = () => {
      if (done) return;
      done = true;
      wake.forEach((w) => removeEventListener(w, load));
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.append(s);
    };
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      // gtag.js reads the arguments object itself, so this cannot be an arrow function with rest arguments.
      window.gtag = function gtag() {
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_MEASUREMENT_ID);
    }
    wake.forEach((w) => addEventListener(w, load, { once: true, passive: true }));
    const timer = setTimeout(load, 6000);
    return () => {
      clearTimeout(timer);
      wake.forEach((w) => removeEventListener(w, load));
      document.removeEventListener('click', call);
    };
  }, []);
  return null;
}

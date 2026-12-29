'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordPage } from '@/lib/lead';

export default function VisitTracker() {
  const pathname = usePathname();
  useEffect(() => recordPage(pathname), [pathname]);
  return null;
}

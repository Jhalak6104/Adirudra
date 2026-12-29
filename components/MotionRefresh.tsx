'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

declare global {
  interface Window {
    Motion?: { refresh: () => void };
  }
}

/**
 * public/js/motion.js runs its one-shot setup on first load. Next navigates
 * without a reload, so the headline splitter has to run again on each route.
 * Scroll reveal watches the DOM itself and needs no prompting.
 */
export default function MotionRefresh() {
  const pathname = usePathname();
  useEffect(() => {
    window.Motion?.refresh();
  }, [pathname]);
  return null;
}

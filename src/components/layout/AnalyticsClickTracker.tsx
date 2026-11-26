'use client';

import { useEffect } from 'react';
import { isAnalyticsEvent, trackEvent } from '@/lib/analytics';

/** Escuta cliques em elementos com `data-track` e dispara o evento correspondente. */
export function AnalyticsClickTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const el = event.target.closest<HTMLElement>('[data-track]');
      if (!el) return;

      const name = el.dataset.track;
      if (!isAnalyticsEvent(name)) return;

      trackEvent(name, {
        location: el.dataset.trackLocation ?? 'unknown',
        page_path: window.location.pathname,
      });
    }

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);

  return null;
}

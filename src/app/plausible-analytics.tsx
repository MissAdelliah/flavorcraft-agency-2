'use client';

import { useEffect } from 'react';
import { init } from '@plausible-analytics/tracker';

let initialized = false;

export default function PlausibleAnalytics() {
  useEffect(() => {
    if (initialized) return;
    initialized = true;

    init({
      domain: 'flavorcraft-agency-2.vercel.app/',
    });
  }, []);

  return null;
}

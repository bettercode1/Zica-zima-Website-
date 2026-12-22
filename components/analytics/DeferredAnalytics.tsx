'use client';

import { useEffect } from 'react';

const GA_MEASUREMENT_ID = 'G-492JNBTGK0';
const GTM_ID = 'GTM-MTJ88MSF';

function loadScript(src: string, id: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
}

function bootAnalytics() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);

  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`, 'ga-gtag');
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`, 'gtm-script');
}

export function DeferredAnalytics() {
  useEffect(() => {
    let loaded = false;

    const start = () => {
      if (loaded) return;
      loaded = true;
      bootAnalytics();
    };

    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((eventName) => {
      window.addEventListener(eventName, start, { once: true, passive: true });
    });

    return () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, start);
      });
    };
  }, []);

  return null;
}

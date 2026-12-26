'use client';

import { useEffect } from 'react';
import { trackPhoneClick, trackWhatsAppClick } from '@/components/analytics/GoogleAnalytics';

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
    // gtag.js only reads the Arguments object; pushing a plain array is ignored,
    // which silently dropped every custom event (generate_lead, whatsapp_click).
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments as unknown as Record<string, unknown>);
    };
  }

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);

  loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`, 'ga-gtag');
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`, 'gtm-script');
}

/** Counts every call and WhatsApp link click on the site, unless the link tracks itself. */
function trackContactClicks(event: MouseEvent) {
  const target = event.target as Element | null;
  const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
  if (!link || link.dataset.tracked === 'true') return;
  const href = link.getAttribute('href') || '';
  const page = window.location.pathname;
  if (href.startsWith('tel:')) {
    trackPhoneClick({ source: page });
  } else if (/wa\.me|api\.whatsapp\.com|whatsapp:\/\//.test(href)) {
    trackWhatsAppClick({ source: page });
  }
}

export function DeferredAnalytics() {
  useEffect(() => {
    document.addEventListener('click', trackContactClicks, true);
    return () => document.removeEventListener('click', trackContactClicks, true);
  }, []);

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

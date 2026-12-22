'use client';

import { useEffect, useRef, useState } from 'react';
import { fetchCmsItems } from '@/lib/utils';

type PromotionalOffer = {
  id: string;
  text: string;
  active: boolean;
  priority: number;
  createdAt: Date;
};

/**
 * Sitewide offers marquee. Content is managed in CRM via Firestore
 * collection `promotional_offers` (fields: text, active, priority,
 * startDate?, endDate?, createdAt).
 */
const DEFAULT_OFFERS: PromotionalOffer[] = [
  {
    id: 'default',
    text: 'Offers are Coming Soon! Stay in Touch.',
    active: true,
    priority: 0,
    createdAt: new Date(0),
  },
];

export default function OffersRoamingStrip() {
  const [offers, setOffers] = useState<PromotionalOffer[]>(DEFAULT_OFFERS);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadOffers = () => {
      void fetchCmsItems<PromotionalOffer>('promotional_offers').then((data) => {
        const activeOffers = data.filter((offer) => offer.active !== false && offer.text);
        if (activeOffers.length > 0) {
          setOffers(activeOffers);
        }
      });
    };

    const idleCallback = window.requestIdleCallback;
    if (typeof idleCallback === 'function') {
      idleCallback(loadOffers, { timeout: 5000 });
    } else {
      setTimeout(loadOffers, 1200);
    }
  }, []);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const syncHeight = () => {
      const height = Math.ceil(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--offers-strip-height', `${height}px`);
    };

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(el);

    return () => {
      observer.disconnect();
      document.documentElement.style.setProperty('--offers-strip-height', '36px');
    };
  }, [offers]);

  return (
    <div
      ref={stripRef}
      className="sticky top-0 z-[60] min-h-9 w-full overflow-hidden border-b border-orange-400/30 bg-orange-600/95 py-2 backdrop-blur-md md:min-h-10"
    >
      <div className="offers-marquee flex w-max items-center gap-6 whitespace-nowrap md:gap-10">
        {[...Array(2)].map((_, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-6 md:gap-10">
            {offers.map((offer, i) => (
              <div key={`${groupIndex}-${i}`} className="flex items-center gap-6 md:gap-10">
                <span className="text-white font-black text-[10px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] flex items-center gap-2 md:gap-3 px-3 md:px-0">
                  <span className="material-symbols-outlined text-[12px] md:text-sm animate-pulse shrink-0">
                    stars
                  </span>
                  {offer.text}
                </span>
                <span className="text-white/30 font-black text-sm uppercase tracking-[0.2em]">•••</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { PromotionalOffer } from '@/lib/offers';

/**
 * Sitewide offers marquee. Content is managed in CRM via Firestore
 * collection `promotional_offers` (fields: text, active, priority,
 * startDate?, endDate?, createdAt).
 */
export default function OffersRoamingStrip() {
  const [offers, setOffers] = useState<PromotionalOffer[]>([]);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadOffers = () => {
      void import('@/lib/offers')
        .then(({ getPromotionalOffers }) => getPromotionalOffers())
        .then((data) => {
          if (data && data.length > 0) {
            setOffers(data);
          } else {
            setOffers([
              {
                id: 'default',
                text: 'Offers are Coming Soon! Stay in Touch.',
                active: true,
                priority: 0,
                createdAt: new Date(),
              },
            ]);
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
      document.documentElement.style.setProperty('--offers-strip-height', '0px');
    };
  }, [offers]);

  return (
    <div
      ref={stripRef}
      className="sticky top-0 z-[60] w-full bg-orange-600/95 backdrop-blur-md py-2 overflow-hidden border-b border-orange-400/30"
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex whitespace-nowrap items-center gap-6 md:gap-10 w-max"
      >
        {[...Array(4)].map((_, groupIndex) => (
          <div key={groupIndex} className="flex items-center gap-6 md:gap-10">
            {offers.length > 0 ? (
              offers.map((offer, i) => (
                <div key={`${groupIndex}-${i}`} className="flex items-center gap-6 md:gap-10">
                  <span className="text-white font-black text-[10px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] flex items-center gap-2 md:gap-3 px-3 md:px-0">
                    <span className="material-symbols-outlined text-[12px] md:text-sm animate-pulse shrink-0">
                      stars
                    </span>
                    {offer.text}
                  </span>
                  <span className="text-white/30 font-black text-sm uppercase tracking-[0.2em]">•••</span>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-6 md:gap-10">
                <span className="text-white font-black text-[10px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] flex items-center gap-2 md:gap-3 px-3 md:px-0">
                  <span className="material-symbols-outlined text-[12px] md:text-sm animate-pulse shrink-0">
                    stars
                  </span>
                  Loading Offers...
                </span>
                <span className="text-white/30 font-black text-sm uppercase tracking-[0.2em]">•••</span>
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

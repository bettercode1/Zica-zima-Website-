'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getCmsRecruiters } from '@/lib/websiteCms';

const LOCAL_RECRUITERS = [
  '/image/Our Recruter/slogo1.png',
  '/image/Our Recruter/slogo2.png',
  '/image/Our Recruter/slogo3.jpg',
  '/image/Our Recruter/slogo4.png',
  '/image/Our Recruter/slogo5.png',
  '/image/Our Recruter/slogo6.jpg',
  '/image/Our Recruter/slogo7.png',
  '/image/Our Recruter/slogo8.jpg',
  '/image/Our Recruter/slogo9.jpg',
  '/image/Our Recruter/slogo10.png',
  '/image/Our Recruter/slogo11.jpg',
  '/image/Our Recruter/slogo12.jpg',
  '/image/Our Recruter/slogo13.png',
  '/image/Our Recruter/slogo14.png',
  '/image/Our Recruter/slogo15.jpg',
  '/image/Our Recruter/slogo16.jpg',
  '/image/Our Recruter/slogo17.png',
  '/image/Our Recruter/slogo18.png',
  '/image/Our Recruter/slogo19.png',
];

export default function Recruiters({ compact = false }: { compact?: boolean }) {
  const [recruiters, setRecruiters] = useState<string[]>(LOCAL_RECRUITERS);

  useEffect(() => {
    let cancelled = false;
    getCmsRecruiters()
      .then((logos) => {
        if (!cancelled && logos.length > 0) setRecruiters(logos);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const doubledRecruiters = [...recruiters, ...recruiters];

  return (
    <section className={`${compact ? 'relative z-20 -mt-10 py-4 md:py-6' : 'py-16 md:py-32'} bg-slate-50 overflow-hidden border-y border-slate-100 scroll-mt-28`}>
      <div className={`container mx-auto px-4 sm:px-8 relative z-10 ${compact ? 'mb-2' : 'mb-6 md:mb-12'}`}>
        <div className="flex flex-col items-center text-center">
          <span className="text-orange-600 font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] block mb-2">Our Network</span>
          <h2 className={`font-headline font-black text-[#141a3b] leading-tight ${compact ? 'text-xl md:text-3xl' : 'text-2xl xs:text-3xl md:text-5xl'}`}>
            Our Top <span className="bg-clip-text text-transparent bg-gradient-to-br from-[#9d4300] to-[#f1711c]">Recruiters</span>
          </h2>
          {compact ? null : <div className="w-16 h-1 bg-orange-500 mt-4 rounded-full" />}
        </div>
      </div>

      <div className="relative flex overflow-x-hidden group">
        <motion.div
          className="flex whitespace-nowrap animate-marquee py-4"
          initial={{ x: 0 }}
          animate={{ x: '-50%' }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {doubledRecruiters.map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="mx-6 md:mx-12 flex items-center justify-center transition-all duration-300 hover:scale-110"
            >
              <div className="relative h-12 w-24 md:h-16 md:w-40">
                <Image
                  src={logo}
                  alt={`Recruiter Logo ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 100px, 160px"
                  loading="lazy"
                  className="object-contain"
                  unoptimized={logo.startsWith('http')}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {compact ? null : <div className="mt-12 bg-slate-900 py-3 relative overflow-hidden">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: '-100%' }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="whitespace-nowrap flex items-center gap-8"
        >
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-4">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              Placement Guidance • Studio Partners • Industry Mentors • Portfolio Reviews • Career Support
            </span>
          ))}
        </motion.div>
      </div>}
    </section>
  );
}

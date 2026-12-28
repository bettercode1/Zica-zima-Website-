'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { fetchCmsItems } from '@/lib/utils';
import { recruiterLogos as LOCAL_RECRUITERS } from '@/lib/siteDefaults';

type CmsRecruiter = {
  logoUrl?: string;
};


export default function Recruiters({ compact = false }: { compact?: boolean }) {
  const [recruiters, setRecruiters] = useState<string[]>(LOCAL_RECRUITERS);

  useEffect(() => {
    let cancelled = false;
    fetchCmsItems<CmsRecruiter>('website_recruiters')
      .then((rows) => {
        const logos = rows.map((row) => row.logoUrl).filter((logo): logo is string => Boolean(logo));
        if (!cancelled && logos.length > 0) setRecruiters(logos);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const doubledRecruiters = [...recruiters, ...recruiters];

  return (
    <section className={`${compact ? 'relative py-4 md:py-6' : 'py-16 md:py-32'} bg-slate-50 overflow-hidden border-y border-slate-100 scroll-mt-28`}>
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
        <div className="recruiters-marquee flex w-max whitespace-nowrap py-4">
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
                  quality={60}
                  className="object-contain"
                  unoptimized={logo.startsWith('http')}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {compact ? null : <div className="mt-12 bg-slate-900 py-3 relative overflow-hidden">
        <div className="recruiters-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-white font-bold text-xs uppercase tracking-widest flex items-center gap-4">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              Placement Guidance • Studio Partners • Industry Mentors • Portfolio Reviews • Career Support
            </span>
          ))}
        </div>
      </div>}
    </section>
  );
}

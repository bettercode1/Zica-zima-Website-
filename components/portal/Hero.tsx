'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

const FilmReels = dynamic(
  () => import('@/components/ui/FilmReels').then((mod) => mod.FilmReels),
  { ssr: false }
);
const HorizontalFilmReel = dynamic(
  () => import('@/components/ui/FilmReels').then((mod) => mod.HorizontalFilmReel),
  { ssr: false }
);

const HERO_VIDEO_SRC = '/Videos/Video_for_HERO-Page.mp4';
const HERO_POSTER_SRC = '/image/Courses/zica-1.png';

function shouldLoadHeroVideo() {
  if (typeof window === 'undefined') return false;

  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (window.matchMedia('(max-width: 767px)').matches) return false;
  if (connection?.saveData) return false;
  if (
    connection?.effectiveType === 'slow-2g' ||
    connection?.effectiveType === '2g' ||
    connection?.effectiveType === '3g'
  ) {
    return false;
  }

  return true;
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [shouldLoadReels, setShouldLoadReels] = useState(false);

  const [particles, setParticles] = useState<{x:number, y:number, top:number, left:number, duration:number, delay:number}[]>([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    setParticles([...Array(6)].map((_, i) => ({
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 10 + i * 2,
      delay: i * 0.5
    })));

    let videoTimer: number | undefined;
    if (shouldLoadHeroVideo()) {
      videoTimer = window.setTimeout(() => setShouldLoadVideo(true), 8000);
    }

    const loadReels = () => setShouldLoadReels(true);

    const idleCallback = window.requestIdleCallback;
    if (typeof idleCallback === 'function') {
      idleCallback(loadReels, { timeout: 7000 });
    } else {
      setTimeout(loadReels, 5000);
    }

    return () => {
      if (videoTimer) window.clearTimeout(videoTimer);
    };
  }, []);

  return (
    <section className="relative min-h-[85vh] md:h-[88vh] flex flex-col overflow-hidden bg-black sm:px-8 lg:px-24">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_POSTER_SRC}
          alt="ZICA ZIMA animation and VFX institute in Pimpri Chinchwad Pune"
          fill
          priority
          sizes="100vw"
          quality={60}
          className="object-cover opacity-60"
        />
        {shouldLoadVideo && (
          <video
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
        )}
        {/* Black Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 z-20" />
      </div>
      {shouldLoadReels && <FilmReels />}

      <div className="container mx-auto relative z-30 flex flex-col items-center md:items-start justify-center flex-1 w-full px-4 sm:px-0 pt-8 pb-10 md:pt-14 md:pb-0">
        <div className="max-w-4xl w-full text-center md:text-left">
          {/* Main Content Area */}
          <motion.div 
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 md:space-y-8 min-w-0"
          >


            <motion.h1 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="font-headline text-[clamp(2rem,6.5vw,5rem)] font-black leading-[1.22] md:leading-[1.18] tracking-tight text-white text-center md:text-left overflow-visible"
            >
              <span className="inline-flex items-baseline justify-center md:justify-start gap-3 pb-0.5">
                <span className="inline-flex items-center rounded-2xl border border-amber-300/40 bg-gradient-to-br from-amber-300 via-orange-500 to-rose-500 px-3.5 py-0.5 text-[1.15em] font-black leading-none text-slate-950 shadow-[0_0_40px_rgba(255,145,28,0.55)]">
                  #1
                </span>
              </span>
              <span className="block py-1 md:py-1.5 leading-[1.2]">
                <span className="inline-block italic uppercase text-[#ff7b1c] drop-shadow-[0_0_24px_rgba(255,123,28,0.3)]">
                  Animation and VFX
                </span>
              </span>
              <span className="block pt-0.5 max-w-[16ch] md:max-w-2xl mx-auto md:mx-0">
                Institute in <span className="bg-gradient-to-r from-amber-200 via-white to-orange-200 bg-clip-text text-transparent">INDIA</span>
              </span>
            </motion.h1>

            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="max-w-2xl text-sm font-medium leading-relaxed text-white/85 md:text-lg"
            >
              Animation, VFX, filmmaking, and media arts at one PCMC campus. Courses start from 1 month to 3 and 4 year degree courses and Master degree programmes, with an affordable fee structure.
            </motion.p>

            <motion.div 
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start gap-8 w-full"
            >
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Link href="/workshop/" className="kinetic-gradient text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full font-bold text-base md:text-lg shadow-xl hover:shadow-orange-500/40 transition-all active:scale-95 duration-200">
                  Book a Demo
                </Link>
                <Link href="/courses/" className="rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#141a3b] md:px-10 md:py-4 md:text-lg">
                  Explore Courses
                </Link>
              </div>

              {shouldLoadReels && (
                <div className="w-full md:hidden">
                  <HorizontalFilmReel />
                </div>
              )}
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Floating Particles/Dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {mounted && particles.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.1, 0.4, 0.1], 
              scale: [1, 1.5, 1],
              x: [0, p.x, 0],
              y: [0, p.y, 0]
            }}
            transition={{ 
              duration: p.duration, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: p.delay 
            }}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{ 
              top: `${p.top}%`, 
              left: `${p.left}%` 
            }}
          />
        ))}
      </div>

      <motion.div 
        animate={{ y: [0, -30, 0], rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] right-[15%] text-white/5 select-none pointer-events-none z-10 hidden sm:block"
      >
        <span className="material-symbols-outlined text-8xl">draw</span>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -15, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-[15%] left-[8%] text-orange-500/5 select-none pointer-events-none z-10 hidden sm:block"
      >
        <span className="material-symbols-outlined text-8xl">movie</span>
      </motion.div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const FilmReels = dynamic(
  () => import('@/components/ui/FilmReels').then((mod) => mod.FilmReels),
  { ssr: false }
);
const HorizontalFilmReel = dynamic(
  () => import('@/components/ui/FilmReels').then((mod) => mod.HorizontalFilmReel),
  { ssr: false }
);

const HERO_VIDEO_SRC = '/Videos/Video_for_HERO-Page.mp4';

function shouldLoadHeroVideo() {
  if (typeof window === 'undefined') return false;

  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  }).connection;
  if (window.matchMedia('(max-width: 767px)').matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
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

function useAfterInteraction(enabled: boolean) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const activate = () => setReady(true);
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((eventName) => {
      window.addEventListener(eventName, activate, { once: true, passive: true });
    });

    return () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, activate);
      });
    };
  }, [enabled]);

  return ready;
}

export function HeroVideo() {
  const canLoadVideo = typeof window === 'undefined' ? false : shouldLoadHeroVideo();
  const interacted = useAfterInteraction(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    if (!interacted || !shouldLoadHeroVideo()) return;
    setShouldLoadVideo(true);
  }, [interacted]);

  if (!canLoadVideo || !shouldLoadVideo) return null;

  return (
    <video
      src={HERO_VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 h-full w-full object-cover opacity-60"
    />
  );
}

export function HeroFilmReels() {
  const interacted = useAfterInteraction(true);
  if (!interacted) return null;
  return <FilmReels />;
}

export function HeroMobileReel() {
  const interacted = useAfterInteraction(true);
  if (!interacted) return null;

  return (
    <div className="w-full md:hidden">
      <HorizontalFilmReel />
    </div>
  );
}

export function HeroDecorations() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[15%] right-[15%] z-10 hidden select-none text-white/5 sm:block"
      >
        <span className="material-symbols-outlined text-8xl">draw</span>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[15%] left-[8%] z-10 hidden select-none text-orange-500/5 sm:block"
      >
        <span className="material-symbols-outlined text-8xl">movie</span>
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './ChristmasTheme.module.css';

interface SnowflakeConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  desktopOnly: boolean;
}

const SNOWFLAKES: readonly SnowflakeConfig[] = Array.from({ length: 32 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 5) % 98}%`,
  size: 5 + (index % 4) * 2,
  duration: `${8 + (index % 7) * 2}s`,
  delay: `${-((index * 1.3) % 12)}s`,
  opacity: 0.65 + (index % 4) * 0.11,
  desktopOnly: index % 2 === 1,
}));

const BULB_CLASSES = [
  styles.bulbRed,
  styles.bulbGold,
  styles.bulbGreen,
  styles.bulbBlue,
] as const;

const BULBS = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  colorClass: BULB_CLASSES[index % BULB_CLASSES.length],
}));

export default function ChristmasTheme() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [snowEnabled, setSnowEnabled] = useState(true);

  return (
    <>
      {bannerVisible ? (
        <div
          className={`${styles.banner} relative z-50 w-full px-3 py-1 text-white`}
          role="region"
          aria-label="Christmas holiday greeting"
        >
          <div className="mx-auto flex max-w-[1580px] items-center justify-center gap-2.5 pr-6 text-center text-[11px] font-semibold leading-tight">
            <span className="inline-flex items-center gap-1 tracking-wide text-amber-200">
              <span aria-hidden="true">🎄</span>
              <span>Merry Christmas from ZICA ZIMA PCMC!</span>
              <span aria-hidden="true">✨</span>
            </span>
            <Link
              href="/workshop/"
              className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 transition-colors hover:bg-amber-300"
            >
              Free Demo
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss Christmas banner"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : null}

      <div className={styles.lightsWrap} aria-hidden="true">
        {BULBS.map((bulb) => (
          <span key={bulb.id} className={`${styles.bulb} ${bulb.colorClass}`} />
        ))}
      </div>

      {snowEnabled ? (
        <div className={styles.snowLayer} aria-hidden="true">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className={flake.desktopOnly ? `${styles.flake} ${styles.flakeDesktopOnly}` : styles.flake}
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            />
          ))}
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setSnowEnabled((prev) => !prev)}
        aria-label={snowEnabled ? 'Turn off Christmas snow effect' : 'Turn on Christmas snow effect'}
        title={snowEnabled ? 'Pause snow' : 'Show snow'}
        className="fixed bottom-3 left-3 z-[10040] inline-flex items-center gap-1.5 rounded-full border border-amber-300/35 bg-red-950/80 px-2.5 py-1.5 text-[11px] font-bold text-amber-100 opacity-85 shadow-md backdrop-blur-sm transition-all hover:bg-red-900 hover:opacity-100"
      >
        <span aria-hidden="true">❄️</span>
        <span className="hidden sm:inline">{snowEnabled ? 'Snow On' : 'Snow Off'}</span>
      </button>
    </>
  );
}

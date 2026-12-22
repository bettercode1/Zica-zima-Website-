'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import IndustryStats from './IndustryStats';
import CharacterMarquee from './CharacterMarquee';
import GameGrid from './GameGrid';

export default function CreativeShowcase() {
  return (
    <section
      id="showcase"
      className="relative scroll-mt-28 overflow-hidden bg-slate-950 px-4 py-16 text-white sm:px-8 md:py-24 lg:px-24"
    >
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-orange-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.35em] text-orange-400 md:text-xs">
            Studio training at ZICA ZIMA PCMC
          </p>
          <h2 className="mt-3 font-headline text-3xl font-black tracking-tight md:text-5xl">
            What you&apos;ll{' '}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              create here
            </span>
          </h2>
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-300 md:text-base">
            From 3D characters and VFX shots to playable game worlds — train hands-on with the same software studios use.
          </p>
        </motion.div>

        <IndustryStats />
        <CharacterMarquee />
        <GameGrid />

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <Link
            href="/courses/"
            className="kinetic-gradient inline-flex rounded-full px-7 py-3 text-sm font-extrabold text-white"
          >
            Explore animation & gaming courses
          </Link>
          <p className="text-[10px] font-semibold text-slate-500">
            Artwork shown is AI-generated for illustration and is not student work.
          </p>
        </div>
      </div>
    </section>
  );
}

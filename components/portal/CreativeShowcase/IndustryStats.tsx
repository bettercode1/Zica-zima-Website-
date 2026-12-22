'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import CountUp from './CountUp';
import { CAMPUS_STATS, STUDIO_TRACKS } from './data';

export default function IndustryStats() {
  return (
    <div className="mt-10 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STUDIO_TRACKS.map((track, index) => (
          <motion.article
            key={track.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-5 transition-colors hover:border-orange-500/40"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-500/15 blur-2xl transition-opacity group-hover:opacity-100" />
            <div>
              <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-[10px] font-black tracking-[0.2em] text-orange-400">
                TRACK {track.step}
              </span>
              <h3 className="mt-3 font-headline text-lg font-black leading-snug text-white">
                {track.title}
              </h3>
              <p className="mt-2 text-xs font-medium leading-relaxed text-slate-300">
                {track.outcome}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {track.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-bold text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <Link
                href={track.href}
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-[0.16em] text-orange-400 transition-colors hover:text-orange-300"
              >
                Explore courses
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {CAMPUS_STATS.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center"
          >
            <p className="font-headline text-3xl font-black text-orange-400 md:text-4xl">
              <CountUp value={stat.value} suffix={stat.suffix} durationMs={1200} />
            </p>
            <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-300 md:text-[11px]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

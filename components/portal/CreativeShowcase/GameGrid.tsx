'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { GAMES } from './data';

const LAYOUT_CLASSES = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1 md:row-span-2',
  'md:col-span-1 md:row-span-2',
  'md:col-span-2 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
];

export default function GameGrid() {
  return (
    <div className="mt-16">
      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">Game art careers</p>
      <h3 className="mt-2 font-headline text-2xl font-black md:text-3xl">Top game worlds</h3>

      <div className="mt-6 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[200px] md:grid-cols-4">
        {GAMES.map((game, index) => (
          <motion.figure
            key={game.src}
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: index * 0.07 }}
            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 ${LAYOUT_CLASSES[index] ?? ''}`}
          >
            <Image
              src={game.src}
              alt={game.alt}
              fill
              sizes={index === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
              quality={75}
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent transition-opacity duration-500 group-hover:from-slate-950" />
            <span className="absolute left-4 top-4 rounded-full bg-orange-500 px-3 py-1 text-[9px] font-black uppercase tracking-[0.18em] text-white">
              {game.genre}
            </span>
            <figcaption className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-headline text-xl font-black text-white md:text-2xl">{game.title}</p>
              <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-orange-300">
                    Career: {game.role}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {game.tools.map((tool) => (
                      <span key={tool} className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-100">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  );
}

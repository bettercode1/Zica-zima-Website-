'use client';

import Image from 'next/image';
import { CHARACTERS, type ShowcaseCharacter } from './data';

function CharacterCard({ character, hidden }: { character: ShowcaseCharacter; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="group/card relative w-[180px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-slate-900 sm:w-[220px] md:w-[250px]"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={character.src}
          alt={hidden ? '' : character.alt}
          fill
          sizes="250px"
          quality={75}
          className="object-cover transition duration-700 group-hover/card:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.16em] text-orange-300 backdrop-blur">
          {character.style}
        </span>
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-headline text-lg font-black leading-tight text-white">{character.title}</p>
        <div className="mt-2 flex max-h-0 flex-wrap gap-1.5 overflow-hidden opacity-0 transition-all duration-500 group-hover/card:max-h-20 group-hover/card:opacity-100">
          {character.tools.map((tool) => (
            <span key={tool} className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-100">
              {tool}
            </span>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

export default function CharacterMarquee() {
  return (
    <div className="mt-14">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">Character styles you will learn</p>
          <h3 className="mt-2 font-headline text-2xl font-black md:text-3xl">Top animation characters</h3>
        </div>
        <p className="hidden text-xs font-semibold text-slate-400 md:block">Hover a card to see the tools</p>
      </div>

      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="animate-marquee flex gap-4 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {CHARACTERS.map((character) => (
            <CharacterCard key={character.src} character={character} />
          ))}
          {CHARACTERS.map((character) => (
            <CharacterCard key={`${character.src}-copy`} character={character} hidden />
          ))}
        </div>
      </div>
    </div>
  );
}

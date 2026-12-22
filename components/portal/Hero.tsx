import Image from 'next/image';
import Link from 'next/link';
import {
  HeroDecorations,
  HeroFilmReels,
  HeroMobileReel,
  HeroVideo,
} from '@/components/portal/HeroEnhancements';

const HERO_POSTER_SRC = '/image/Courses/zica-1.png';

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col overflow-hidden bg-black sm:px-8 md:min-h-[88vh] lg:px-24">
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_POSTER_SRC}
          alt="ZICA ZIMA animation and VFX institute in Pimpri Chinchwad Pune"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={55}
          className="object-cover opacity-60"
        />
        <HeroVideo />
        <div className="absolute inset-0 z-10 bg-black/50" />
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/60 via-transparent to-black/60" />
      </div>
      <HeroFilmReels />

      <div className="container relative z-30 mx-auto flex w-full flex-1 flex-col items-center justify-center px-4 pt-8 pb-10 sm:px-0 md:items-start md:pt-14 md:pb-12">
        <div className="w-full max-w-4xl text-center md:text-left">
          <div className="min-w-0 space-y-6 md:space-y-8">
            <h1 className="min-h-[8.5rem] font-headline text-[clamp(2rem,6.5vw,5rem)] font-black leading-[1.22] tracking-tight text-white md:min-h-[11.5rem] md:leading-[1.18] overflow-visible text-center md:text-left">
              <span className="inline-flex items-baseline justify-center gap-3 pb-0.5 md:justify-start">
                <span className="inline-flex items-center rounded-2xl border border-amber-300/40 bg-gradient-to-br from-amber-300 via-orange-500 to-rose-500 px-3.5 py-0.5 text-[1.15em] font-black leading-none text-slate-950 shadow-[0_0_40px_rgba(255,145,28,0.55)]">
                  #1
                </span>
              </span>
              <span className="block py-1 leading-[1.2] md:py-1.5">
                <span className="inline-block italic uppercase text-[#ff7b1c] drop-shadow-[0_0_24px_rgba(255,123,28,0.3)]">
                  Animation and VFX
                </span>
              </span>
              <span className="mx-auto block max-w-[16ch] pt-0.5 md:mx-0 md:max-w-2xl">
                Institute in{' '}
                <span className="bg-gradient-to-r from-amber-200 via-white to-orange-200 bg-clip-text text-transparent">
                  INDIA
                </span>
              </span>
            </h1>

            <p className="max-w-2xl text-sm font-medium leading-relaxed text-white/85 md:text-lg">
              Animation, VFX, filmmaking, and media arts at one PCMC campus. Courses start from 1 month to 3 and 4 year degree courses and Master degree programmes, with an affordable fee structure.
            </p>

            <div className="flex w-full flex-col items-center gap-8 md:items-start">
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <Link
                  href="/workshop/"
                  className="kinetic-gradient rounded-full px-8 py-3.5 text-base font-bold text-white shadow-xl transition-all duration-200 hover:shadow-orange-500/40 active:scale-95 md:px-10 md:py-4 md:text-lg"
                >
                  Book a Demo Lecture
                </Link>
                <Link
                  href="/courses/"
                  prefetch={false}
                  className="rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-base font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#141a3b] md:px-10 md:py-4 md:text-lg"
                >
                  Explore Courses
                </Link>
              </div>

              <HeroMobileReel />
            </div>
          </div>
        </div>
      </div>

      <HeroDecorations />
    </section>
  );
}

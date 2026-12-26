'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import LazyImage from '@/components/ui/LazyImage';
import { OPEN_CHATBOT_EVENT, fetchCmsItems } from '@/lib/utils';
import { getCourseBrochureFileName, getCourseBrochureHref } from '@/lib/brochures';
import { courseHrefById } from '@/lib/courses';

type GroupId = 'zica' | 'zima' | 'modular' | 'degree';

export type ExplorerCard = {
  id: string;
  name: string;
  description: string;
  href: string;
  image?: string;
  duration?: string;
};

type CmsCourseCard = {
  id: string;
  slug?: string;
  name: string;
  duration?: string;
  description?: string;
  category?: 'zica' | 'zima';
  imageUrl?: string;
};

interface CourseExplorerProps {
  initialZica: ExplorerCard[];
  initialZima: ExplorerCard[];
}

const GROUPS: { id: GroupId; label: string }[] = [
  { id: 'zica', label: 'ZICA Courses' },
  { id: 'zima', label: 'ZIMA Courses' },
  { id: 'modular', label: 'Modular Courses' },
  { id: 'degree', label: 'Degree Courses' },
];

const MODULAR_IDS = new Set(
  Array.from({ length: 17 }, (_, index) => `zica-${30 + index}`)
);

const DEGREE_CARDS: ExplorerCard[] = [
  {
    id: 'bvoc-graphics-multimedia',
    name: 'B.Voc in Graphics & Multimedia',
    description: 'Industry-linked degree with theory, labs, and on-job training.',
    href: '/courses/degree/bvoc-graphics-multimedia/',
    image: '/image/Courses/zica-13.png',
    duration: '3 Years',
  },
  {
    id: 'bvoc-animation',
    name: 'B.Voc in Animation',
    description: 'A three-year animation degree from first sketch to studio practice.',
    href: '/courses/degree/bvoc-animation/',
    image: '/image/Courses/zica-1.png',
    duration: '3 Years',
  },
  {
    id: 'bvoc-animation-visual-effects',
    name: 'B.Voc in Animation & Visual Effects',
    description: 'Animation and VFX degree built around projects, studios, and internships.',
    href: '/courses/degree/bvoc-animation-visual-effects/',
    image: '/image/Courses/zica-11.png',
    duration: '3 Years',
  },
];

function openEnquiry(course?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_CHATBOT_EVENT, { detail: { course } }));
}

function mergeCmsCards(localCards: ExplorerCard[], rows: CmsCourseCard[], category: 'zica' | 'zima') {
  const localById = new Map(localCards.map((card) => [card.id, card] as const));
  const merged: ExplorerCard[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    if (row.category && row.category !== category) continue;
    const id = row.slug || row.id;
    const local = localById.get(id);
    merged.push({
      id,
      name: row.name || local?.name || id,
      description: row.description || local?.description || '',
      href: local?.href || courseHrefById(id),
      image: row.imageUrl || local?.image,
      duration: row.duration || local?.duration,
    });
    seen.add(id);
  }

  for (const card of localCards) {
    if (!seen.has(card.id)) merged.push(card);
  }

  return merged;
}

export default function CourseExplorer({ initialZica, initialZima }: CourseExplorerProps) {
  const [group, setGroup] = useState<GroupId>('zica');
  const [activeId, setActiveId] = useState<string>('all');
  const [zicaList, setZicaList] = useState(initialZica);
  const [zimaList, setZimaList] = useState(initialZima);

  useEffect(() => {
    let cancelled = false;

    const loadCmsCourses = async () => {
      const rows = await fetchCmsItems<CmsCourseCard>('website_courses');
      if (cancelled || rows.length === 0) return;
      setZicaList(mergeCmsCards(initialZica, rows, 'zica'));
      setZimaList(mergeCmsCards(initialZima, rows, 'zima'));
    };

    const idleCallback = window.requestIdleCallback;
    if (typeof idleCallback === 'function') {
      idleCallback(() => {
        void loadCmsCourses();
      }, { timeout: 4000 });
    } else {
      window.setTimeout(() => {
        void loadCmsCourses();
      }, 1500);
    }

    return () => {
      cancelled = true;
    };
  }, [initialZica, initialZima]);

  const cards = useMemo(() => {
    if (group === 'degree') return DEGREE_CARDS;
    if (group === 'zima') return zimaList;
    if (group === 'modular') return zicaList.filter((course) => MODULAR_IDS.has(course.id));
    return zicaList.filter((course) => !MODULAR_IDS.has(course.id));
  }, [group, zicaList, zimaList]);

  const visible = activeId === 'all' ? cards.slice(0, 6) : cards.filter((card) => card.id === activeId);

  return (
    <section id="explore-courses" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-8">
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-orange-600">Explore our courses</p>
            <h2 className="mt-2 font-headline text-3xl font-black tracking-tight text-[#141a3b] md:text-5xl">
              Choose a path, then <span className="text-[#f1711c]">enquire or read more</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-600 md:text-base">
              Courses start from 1 month to 3 and 4 year degree courses and Master degree programmes, with an affordable fee structure.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {GROUPS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setGroup(item.id);
                  setActiveId('all');
                }}
                className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider ${
                  group === item.id ? 'bg-[#141a3b] text-white' : 'bg-slate-100 text-slate-600 hover:text-[#141a3b]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <aside className="flex max-h-[22rem] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)]">
            <div className="border-b border-slate-100 px-4 py-3">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-orange-600">Course list</p>
              <p className="mt-1 text-sm font-black text-[#141a3b]">
                {GROUPS.find((item) => item.id === group)?.label}
              </p>
              <p className="text-xs font-semibold text-slate-500">{cards.length} courses</p>
            </div>
            <div
              data-lenis-prevent
              className="course-sidebar-scroll min-h-0 flex-1 overflow-y-auto overscroll-y-contain p-2"
            >
              <button
                type="button"
                onClick={() => setActiveId('all')}
                className={`mb-1 w-full rounded-xl px-3 py-2.5 text-left text-[13px] font-bold leading-snug ${
                  activeId === 'all'
                    ? 'bg-orange-50 text-[#9d4300] ring-1 ring-orange-200'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                All courses
              </button>
              {cards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveId(card.id)}
                  className={`w-full rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold leading-snug ${
                    activeId === card.id
                      ? 'bg-orange-50 text-[#9d4300] ring-1 ring-orange-200'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {card.name}
                </button>
              ))}
            </div>
          </aside>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((card) => (
              <article key={card.id} className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[16/10] bg-slate-100">
                  {card.image ? (
                    <LazyImage
                      src={card.image}
                      alt={card.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 45vw, 280px"
                      quality={60}
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {card.duration ? (
                    <p className="text-[10px] font-black uppercase tracking-widest text-orange-600">{card.duration}</p>
                  ) : null}
                  <h3 className="mt-1 font-headline text-lg font-black leading-tight text-[#141a3b]">{card.name}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm font-medium leading-relaxed text-slate-600">{card.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button type="button" onClick={() => openEnquiry(card.name)} className="kinetic-gradient rounded-full px-4 py-2 text-xs font-black uppercase tracking-wider text-white">
                      Enquire Now
                    </button>
                    <Link href={card.href} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#141a3b] hover:border-[#f1711c] hover:text-[#9d4300]">
                      Know more
                    </Link>
                    {getCourseBrochureHref(card.id) ? (
                      <a
                        href={getCourseBrochureHref(card.id) ?? undefined}
                        download={getCourseBrochureFileName(card.id, card.name)}
                        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#141a3b] hover:border-[#f1711c] hover:text-[#9d4300]"
                      >
                        Brochure
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link href={`/courses?brand=${group === 'zima' ? 'zima' : 'zica'}`} className="font-black text-[#141a3b] hover:text-[#9d4300]">
            View all courses
          </Link>
        </div>
      </div>
    </section>
  );
}

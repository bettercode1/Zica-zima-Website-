'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import LazyImage from '@/components/ui/LazyImage';

import { zicaCourses, zimaCourses, type Course } from '@/lib/courses';
import { getMergedCourses } from '@/lib/websiteCms';

function toShowcase(courses: Course[], ids: string[]) {
  return courses
    .filter((c) => ids.includes(c.id))
    .map((c) => ({
      id: c.id,
      title: c.name,
      description: c.description,
      icon: c.icon,
      color: c.color,
      image: c.image,
      duration: c.duration,
      level: c.level,
      feeRange: c.feeRange,
    }));
}

export default function CourseShowcase() {
  const [activeTab, setActiveTab] = useState<'zica' | 'zima'>('zica');
  const [zicaList, setZicaList] = useState(zicaCourses);
  const [zimaList, setZimaList] = useState(zimaCourses);

  useEffect(() => {
    let cancelled = false;
    getMergedCourses()
      .then(({ zica, zima }) => {
        if (cancelled) return;
        setZicaList(zica);
        setZimaList(zima);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const zicaShowcase = useMemo(
    () => toShowcase(zicaList, ['zica-1', 'zica-12', 'zica-20']),
    [zicaList]
  );
  const zimaShowcase = useMemo(
    () => toShowcase(zimaList, ['zima-8', 'zima-9', 'zima-1']),
    [zimaList]
  );

  const courses = activeTab === 'zica' ? zicaShowcase : zimaShowcase;

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
          <span className="text-orange-600 font-extrabold text-[9px] xs:text-[10px] uppercase tracking-[0.25em] block mb-3">Professional Courses</span>
          <h2 className="font-headline text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141a3b] tracking-tight px-4 leading-[1.2] md:leading-tight">
            We provide career <br className="hidden xs:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-[#9d4300] to-[#f1711c] italic">oriented creative courses.</span>
          </h2>
          
          {/* Tab Switcher */}
          <div className="flex bg-slate-100 p-1 rounded-full mt-8 md:mt-10 w-fit border border-slate-200">
            <button
              onClick={() => setActiveTab('zica')}
              className={`px-4 sm:px-8 py-2 md:py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 relative ${
                activeTab === 'zica' ? 'text-white' : 'text-slate-500 hover:text-orange-600'
              }`}
            >
              {activeTab === 'zica' && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute inset-0 bg-orange-600 rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 uppercase tracking-widest">ZICA</span>
            </button>
            <button
              onClick={() => setActiveTab('zima')}
              className={`px-4 sm:px-8 py-2 md:py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all duration-300 relative ${
                activeTab === 'zima' ? 'text-white' : 'text-slate-500 hover:text-[#3131b1]'
              }`}
            >
              {activeTab === 'zima' && (
                <motion.div 
                  layoutId="activeTab" 
                  className="absolute inset-0 bg-[#3131b1] rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 uppercase tracking-widest">ZIMA</span>
            </button>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <AnimatePresence>
            {courses.map((course, index) => (
              <motion.div
                key={`${activeTab}-${course.title}`}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary/10 transition-all flex flex-col items-start relative overflow-hidden"
              >
                {/* Course Image Header */}
                {course.image && (
                  <div className="relative w-full aspect-video p-px shrink-0">
                    <div className="relative w-full h-full overflow-hidden rounded-t-[2.4rem]">
                      <LazyImage 
                        src={course.image} 
                        alt={course.title} 
                        fill 
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-1000"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                        priority={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </div>
                  </div>
                )}

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className={`text-2xl font-extrabold text-black mb-3 font-headline leading-tight transition-colors ${activeTab === 'zica' ? 'group-hover:text-orange-600' : 'group-hover:text-[#3131b1]'}`}>
                    {course.title}
                  </h3>
                  
                  {/* Badges: Duration | Level */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.duration && course.level && (
                      <span className="bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-slate-200 flex items-center gap-1 shadow-sm">
                        <span className="material-symbols-outlined text-[12px]">schedule</span>
                        {course.duration} | {course.level}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-slate-600 font-medium leading-relaxed mb-8 flex-grow">
                    {course.description}
                  </p>

                  <div className="mt-auto">
                    <Link 
                      href={`/courses/${course.id}`}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-br ${course.color} text-white font-bold text-xs uppercase tracking-widest shadow-lg group-hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95`}
                    >
                      Read More
                      <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </Link>
                  </div>
                </div>



                {/* Decorative Wave at bottom */}
                <div className="absolute bottom-0 left-0 w-full opacity-5 pointer-events-none translate-y-1/2">
                   <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
                      <path fill="currentColor" d="M0 10C50 0 50 20 100 10C150 0 150 20 200 10V20H0V10Z" />
                   </svg>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer Link */}
        <div className="flex flex-col items-center">
          <Link 
            href={`/courses?brand=${activeTab}`}
            className={`group flex items-center gap-3 text-slate-900 font-extrabold text-lg transition-colors ${
              activeTab === 'zica' ? 'hover:text-orange-600' : 'hover:text-[#3131b1]'
            }`}
          >
            <span>Explore more {activeTab.toUpperCase()} courses</span>
            <div className={`w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center transition-all ${
              activeTab === 'zica' 
                ? 'group-hover:border-orange-600 group-hover:bg-orange-600' 
                : 'group-hover:border-[#3131b1] group-hover:bg-[#3131b1]'
            } group-hover:text-white`}>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

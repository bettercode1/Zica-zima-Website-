import Link from 'next/link';
import BlogSection from '@/components/portal/BlogSection';
import Hero from '@/components/portal/Hero';
import Navbar from '@/components/portal/Navbar';
import Programs from '@/components/portal/Programs';
import Recruiters from '@/components/portal/Recruiters';
import {
  DeferredAboutSection,
  DeferredContactForm,
  DeferredCourseExplorer,
  DeferredCreativeShowcase,
  DeferredFaqSection,
  DeferredFooter,
  DeferredIndustryAndWhyUs,
  DeferredNewLocationSection,
  DeferredPlacementStories,
} from '@/components/portal/DeferredHomeSections';
import { courseHref, zicaCourses, zimaCourses, type Course } from '@/lib/courses';
import type { ExplorerCard } from '@/components/portal/CourseExplorer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'ZICA ZIMA PCMC',
    title: 'Animation & VFX Institute in Pimpri Chinchwad, Pune | ZICA ZIMA PCMC',
    description:
      'ZICA ZIMA PCMC is an animation, VFX, design, and filmmaking institute in Pimpri Chinchwad, Pune. Explore courses, Saturday demo lectures, and admissions.',
  },
};

function toExplorerCard(course: Course): ExplorerCard {
  return {
    id: course.id,
    name: course.name,
    description: course.description,
    href: courseHref(course),
    image: course.image,
    duration: course.duration,
  };
}

const TRAINING_MODES = [
  {
    title: 'Campus training',
    description: 'Learn at the PCMC campus with studio practice, mentorship, and classroom sessions.',
    href: '/#new-location',
    cta: 'See the campus',
  },
  {
    title: 'Saturday demo lectures',
    description: 'Attend a complimentary course demo lecture every Saturday, from 11:00 AM to 1:00 PM or 3:00 PM to 5:00 PM.',
    href: '/workshop/',
    cta: 'Book a session',
  },
  {
    title: 'Degree path',
    description: 'Degree and Master programmes with theory, labs, and on-job training through university partners.',
    href: '/courses/degree/bvoc-animation/',
    cta: 'View degree',
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-surface-bright selection:bg-primary/20">
      <Navbar />
      <div id="home"><Hero /></div>
      <Recruiters compact />
      <DeferredCreativeShowcase />
      <div id="courses">
        <DeferredCourseExplorer
          initialZica={zicaCourses.map(toExplorerCard)}
          initialZima={zimaCourses.map(toExplorerCard)}
        />
      </div>
      <section className="px-4 sm:px-8 lg:px-24 py-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-slate-950 text-white px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">Every Saturday</p>
            <h2 className="font-headline text-4xl md:text-6xl font-black tracking-tight leading-none">Demo Lectures</h2>
            <p className="font-headline text-xl md:text-2xl font-black">A professional introduction to our courses</p>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Complimentary demo lectures every Saturday, 11:00 AM – 1:00 PM and 3:00 PM – 5:00 PM.
            </p>
          </div>
          <Link
            href="/workshop/"
            className="inline-flex justify-center kinetic-gradient text-white px-6 py-3 rounded-full font-extrabold shrink-0"
          >
            Register for a Session
          </Link>
        </div>
      </section>
      <section className="bg-white px-4 py-12 sm:px-8 md:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-orange-600">Modes we train</p>
          <h2 className="mt-2 font-headline text-3xl font-black tracking-tight text-[#141a3b] md:text-4xl">
            Pick the way you want to start
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TRAINING_MODES.map((mode) => (
              <article key={mode.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-headline text-xl font-black text-[#141a3b]">{mode.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-600">{mode.description}</p>
                <Link href={mode.href} className="mt-5 inline-flex text-sm font-black uppercase tracking-wider text-[#9d4300]">
                  {mode.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <DeferredNewLocationSection />
      <DeferredAboutSection />
      <div id="about"><DeferredIndustryAndWhyUs /></div>
      <Programs />
      <div id="placement" className="scroll-mt-28">
        <DeferredPlacementStories />
      </div>
      <DeferredFaqSection />
      <BlogSection />
      <div id="admissions"><DeferredContactForm /></div>
      <DeferredFooter />
    </main>
  );
}

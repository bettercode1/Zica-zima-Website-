import dynamic from 'next/dynamic';
import Link from 'next/link';
import Navbar from '@/components/portal/Navbar';
import { Breadcrumb } from '@/components/portal/Breadcrumb';
import WorkshopForm from '@/components/portal/WorkshopForm';
import { WORKSHOP_COURSE_GROUPS } from '@/lib/workshop';

const Footer = dynamic(() => import('@/components/portal/Footer'));

const COURSE_SECTIONS = [
  { title: 'ZICA Courses', courses: WORKSHOP_COURSE_GROUPS.ZICA },
  { title: 'ZIMA Courses', courses: WORKSHOP_COURSE_GROUPS.ZIMA },
  { title: 'Modular Courses', courses: WORKSHOP_COURSE_GROUPS.MODULAR },
  { title: 'Degree Courses', courses: WORKSHOP_COURSE_GROUPS.DEGREE },
] as const;

export default function WorkshopPage() {
  return (
    <main className="min-h-screen bg-surface-bright selection:bg-primary/20">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-12 px-4 sm:px-8 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Free Workshops', href: '/workshop' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="space-y-6">
              <span className="text-orange-600 font-black text-xs uppercase tracking-[0.35em] block">
                Free Saturday Workshops
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-none">
                FREE DEMO
              </h1>
              <p className="font-headline text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Not sure which creative career is right for you?
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Discover your passion before choosing your career. ZICA & ZIMA PCMC brings you free
                2-hour workshops where you can explore exciting career options.
              </p>

              <div className="space-y-4">
                {COURSE_SECTIONS.map((section) => (
                  <div key={section.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-black text-slate-900 mb-3">{section.title}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {section.courses.map((course) => (
                        <li key={course} className="text-sm text-slate-600 font-medium">
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-slate-950 text-white p-6 space-y-3">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">Workshop details</p>
                <p className="font-semibold">Every Saturday | 11 AM to 1 PM & 3 PM to 5 PM</p>
                <p className="font-semibold">Starting 2nd January 2027</p>
                <p className="font-semibold">ZICA & ZIMA PCMC</p>
                <p className="text-slate-300 text-sm">
                  These workshops are absolutely free and open to everyone. Only 25 registrations are
                  allowed per Saturday.
                </p>
              </div>

              <p className="text-slate-600 font-medium">
                Fill in your details, choose your brand and course, and take the first step.
                Explore your passion. Discover your future.
              </p>
              <Link
                href="#register"
                className="inline-flex kinetic-gradient text-white px-6 py-3 rounded-full font-extrabold"
              >
                Register Now
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
              <h2 className="font-headline text-2xl font-black text-slate-900 mb-2">Register Now</h2>
              <p className="text-sm text-slate-500 mb-6">
                Choose your brand, course, Saturday, and time slot. Seats are limited to 25 per Saturday.
              </p>
              <WorkshopForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

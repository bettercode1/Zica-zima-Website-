import dynamic from 'next/dynamic';
import Link from 'next/link';
import Navbar from '@/components/portal/Navbar';
import { Breadcrumb } from '@/components/portal/Breadcrumb';
import WorkshopForm from '@/components/portal/WorkshopForm';
import { WORKSHOP_COURSE_GROUPS, WORKSHOP_SLOTS } from '@/lib/workshop';

const Footer = dynamic(() => import('@/components/portal/Footer'));

const COURSE_SECTIONS = [
  { title: 'ZICA Courses', courses: WORKSHOP_COURSE_GROUPS.ZICA },
  { title: 'ZIMA Courses', courses: WORKSHOP_COURSE_GROUPS.ZIMA },
  { title: 'Modular Courses', courses: WORKSHOP_COURSE_GROUPS.MODULAR },
  { title: 'Degree Courses', courses: WORKSHOP_COURSE_GROUPS.DEGREE },
] as const;

const SESSION_LABELS = [
  { slot: WORKSHOP_SLOTS[0], title: 'Morning session', time: '11:00 AM – 1:00 PM' },
  { slot: WORKSHOP_SLOTS[1], title: 'Afternoon session', time: '3:00 PM – 5:00 PM' },
] as const;

export default function WorkshopPage() {
  return (
    <main className="min-h-screen bg-surface-bright selection:bg-primary/20">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-12 px-4 sm:px-8 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Demo Lectures', href: '/workshop' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="space-y-6">
              <span className="text-orange-600 font-black text-xs uppercase tracking-[0.35em] block">
                Every Saturday
              </span>
              <h1 className="font-headline text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">
                Course Demo Lectures
              </h1>
              <p className="font-headline text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                A professional introduction to our programmes
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Join a complimentary demo lecture every Saturday and explore the Animation, VFX,
                Design, Filmmaking, and Media Arts courses offered at ZICA & ZIMA PCMC. Meet our
                faculty, understand the curriculum, and choose the session that suits you.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SESSION_LABELS.map((session) => (
                  <div key={session.slot} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
                      {session.title}
                    </p>
                    <p className="mt-2 font-headline text-xl font-black text-slate-900">{session.time}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">Every Saturday</p>
                  </div>
                ))}
              </div>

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
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">Session details</p>
                <p className="font-semibold">Every Saturday · Two sessions</p>
                <p className="font-semibold">11:00 AM – 1:00 PM and 3:00 PM – 5:00 PM</p>
                <p className="font-semibold">ZICA & ZIMA PCMC</p>
                <p className="text-slate-300 text-sm">
                  Demo lectures are complimentary and open to students, parents, and working professionals.
                </p>
              </div>

              <p className="text-slate-600 font-medium">
                Register with your details, preferred course area, and session time. Our admissions team
                will confirm your place.
              </p>
              <Link
                href="#register"
                className="inline-flex kinetic-gradient text-white px-6 py-3 rounded-full font-extrabold"
              >
                Register for a Session
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
              <h2 className="font-headline text-2xl font-black text-slate-900 mb-2">Register for a Demo Lecture</h2>
              <p className="text-sm text-slate-500 mb-6">
                Share your details and choose the 11:00 AM or 3:00 PM session.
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

import dynamic from 'next/dynamic';
import Link from 'next/link';
import BlogSection from '@/components/portal/BlogSection';
import CourseExplorer from '@/components/portal/CourseExplorer';
import FaqSection from '@/components/portal/FaqSection';

const Navbar = dynamic(() => import("@/components/portal/Navbar"), {
  loading: () => <div className="h-16 md:h-24 bg-white/80 animate-pulse" />,
});
const Hero = dynamic(() => import("@/components/portal/Hero"));
const Footer = dynamic(() => import("@/components/portal/Footer"));

const IndustryPerspective = dynamic(() => import("@/components/portal/IndustryPerspective"));
const WhyUs = dynamic(() => import("@/components/portal/WhyUs"));
const Programs = dynamic(() => import("@/components/portal/Programs"));
const Testimonials = dynamic(() => import("@/components/portal/Testimonials"));
const StarAlumni = dynamic(() => import("@/components/portal/StarAlumni"));
const Recruiters = dynamic(() => import("@/components/portal/Recruiters"));
const CreativeShowcase = dynamic(() => import("@/components/portal/CreativeShowcase/index"));
const NewLocationSection = dynamic(() => import("@/components/portal/NewLocationSection"));
const AboutSection = dynamic(() => import("@/components/portal/AboutSection"));

const ContactForm = dynamic(() => import("@/components/portal/ContactForm"), { 
  loading: () => <div className="h-96 animate-pulse bg-slate-100 rounded-3xl" />
});

const TRAINING_MODES = [
  {
    title: 'Campus training',
    description: 'Learn at the PCMC campus with studio practice, mentorship, and classroom sessions.',
    href: '/#new-location',
    cta: 'See the campus',
  },
  {
    title: 'Saturday demo',
    description: 'Try a free 2-hour workshop every Saturday before you choose a full programme.',
    href: '/workshop/',
    cta: 'Book a demo',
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
      <CreativeShowcase />
      <div id="courses">
        <CourseExplorer />
      </div>
      <section className="px-4 sm:px-8 lg:px-24 py-8">
        <div className="max-w-6xl mx-auto rounded-3xl bg-slate-950 text-white px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">Free Saturday workshops</p>
            <h2 className="font-headline text-5xl md:text-7xl font-black tracking-tight leading-none">FREE DEMO</h2>
            <p className="font-headline text-xl md:text-2xl font-black">Not sure which career path to choose?</p>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Explore Animation, Digital Marketing, VFX, Filmmaking, and Acting in a free 2-hour workshop.
              Starting 2 January 2027. Only 25 seats per Saturday.
            </p>
          </div>
          <Link
            href="/workshop/"
            className="inline-flex justify-center kinetic-gradient text-white px-6 py-3 rounded-full font-extrabold shrink-0"
          >
            Register Now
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
      <NewLocationSection />
      <AboutSection />
      <div id="about"><IndustryPerspective /><WhyUs /></div>
      <Programs />
      <div id="placement" className="scroll-mt-28">
        <Testimonials />
        <StarAlumni />
      </div>
      <FaqSection />
      <BlogSection />
      <div id="admissions"><ContactForm /></div>
      <Footer />
    </main>
  );
}

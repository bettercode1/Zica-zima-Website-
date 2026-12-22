import dynamic from 'next/dynamic';
import Link from 'next/link';
import Navbar from '@/components/portal/Navbar';
import { Breadcrumb } from '@/components/portal/Breadcrumb';
import EnquiryForm from '@/components/portal/EnquiryForm';
import { CAMPUS_ADDRESS_FULL, CAMPUS_MAPS_URL } from '@/lib/campus';
import { ENQUIRY_INTERESTS } from '@/lib/courses';

const Footer = dynamic(() => import('@/components/portal/Footer'));

export default async function EnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;

  return (
    <main className="min-h-screen bg-surface-bright selection:bg-primary/20">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-12 px-4 sm:px-8 lg:px-24">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Enquiry', href: '/enquiry' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="space-y-6">
              <span className="text-orange-600 font-black text-xs uppercase tracking-[0.35em] block">
                Admissions enquiry
              </span>
              <h1 className="font-headline text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-none">
                ENQUIRE NOW
              </h1>
              <p className="font-headline text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                Tell us what you want to learn
              </p>
              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                Share your details and our admissions team will help you choose the right Animation,
                VFX, Design, Filmmaking, or Media Arts path at ZICA & ZIMA PCMC.
              </p>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="font-black text-slate-900 mb-3">Popular interests</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ENQUIRY_INTERESTS.map((interest) => (
                    <li key={interest} className="text-sm text-slate-600 font-medium">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-950 text-white p-6 space-y-3">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">Talk to admissions</p>
                <p className="font-semibold">
                  <a href="tel:+919028757041" className="hover:text-orange-300 transition-colors">
                    +91 90287 57041
                  </a>
                  {' · '}
                  <a href="tel:+919028757042" className="hover:text-orange-300 transition-colors">
                    +91 90287 57042
                  </a>
                </p>
                <p className="font-semibold">
                  <a href="mailto:admissions@zicazimapcmc.com" className="hover:text-orange-300 transition-colors">
                    admissions@zicazimapcmc.com
                  </a>
                </p>
                <a
                  href={CAMPUS_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-slate-300 text-sm hover:text-white transition-colors"
                >
                  {CAMPUS_ADDRESS_FULL}
                </a>
              </div>

              <p className="text-slate-600 font-medium">
                Fill in your details, tell us what you want to learn and your area, and take the first step.
              </p>
              <Link
                href="#enquire"
                className="inline-flex kinetic-gradient text-white px-6 py-3 rounded-full font-extrabold"
              >
                Send Enquiry
              </Link>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8">
              <h2 className="font-headline text-2xl font-black text-slate-900 mb-2">Send Enquiry</h2>
              <p className="text-sm text-slate-500 mb-6">
                Tell us what you want to learn and your area.
              </p>
              <EnquiryForm courseParam={course} />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

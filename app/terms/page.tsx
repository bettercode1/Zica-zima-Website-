import type { Metadata } from 'next';
import Navbar from '@/components/portal/Navbar';
import Footer from '@/components/portal/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using the ZICA ZIMA PCMC website, enquiry forms, and workshop registrations.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <Navbar />
      <section className="container mx-auto max-w-3xl px-6 py-16 md:py-24">
        <h1 className="font-headline text-4xl font-black tracking-tight md:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-sm font-medium text-slate-500">Last updated: 21 December 2026</p>
        <div className="mt-8 space-y-6 text-base font-medium leading-relaxed text-slate-700">
          <p>
            This website provides course information, campus details, and enquiry forms for ZICA ZIMA PCMC. Course
            availability, batch dates, and fees are confirmed by the admissions team.
          </p>
          <p>
            Submitting an enquiry or workshop registration does not guarantee admission or a reserved seat beyond any
            stated workshop capacity. Saturday workshop seats are limited and confirmed only after registration.
          </p>
          <p>
            Placement guidance is available to students. The website does not promise a job, salary, or guaranteed
            placement.
          </p>
          <p>
            For admissions questions, email{' '}
            <a className="font-bold text-orange-600" href="mailto:admissions@zicazimapcmc.com">
              admissions@zicazimapcmc.com
            </a>{' '}
            or call{' '}
            <a className="font-bold text-orange-600" href="tel:+919028757041">
              +91 90287 57041
            </a>
            .
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}

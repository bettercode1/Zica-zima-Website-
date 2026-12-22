import type { Metadata } from 'next';
import Navbar from '@/components/portal/Navbar';
import Footer from '@/components/portal/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How ZICA ZIMA PCMC collects and uses enquiry details submitted on this website.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <Navbar />
      <section className="container mx-auto max-w-3xl px-6 py-16 md:py-24">
        <h1 className="font-headline text-4xl font-black tracking-tight md:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm font-medium text-slate-500">Last updated: 21 December 2026</p>
        <div className="mt-8 space-y-6 text-base font-medium leading-relaxed text-slate-700">
          <p>
            ZICA ZIMA PCMC collects the details you submit through enquiry, workshop, and admissions forms so our
            counsellors can contact you about courses, demo sessions, and campus visits.
          </p>
          <p>
            Typical details include your name, phone number, email address, course interest, and message. We use this
            information only to respond to your enquiry and to manage admissions follow-up.
          </p>
          <p>
            We do not sell enquiry data. Access is limited to authorised admissions staff and the systems used to store
            and process website enquiries.
          </p>
          <p>
            For privacy questions, email{' '}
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

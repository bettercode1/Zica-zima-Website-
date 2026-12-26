'use client';

import EnquiryForm from '@/components/portal/EnquiryForm';
import { trackWhatsAppClick } from '@/components/analytics/GoogleAnalytics';

const WHATSAPP_NUMBER = '919028757041';

function whatsappHref(topic: string, message?: string) {
  const text =
    message || `Hi ZICA ZIMA PCMC, I read your article "${topic}" and want to know about courses, fees and batch dates.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.27.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.47.24.56.79 1.93.86 2.07.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z" />
    </svg>
  );
}

/** Enquiry form + WhatsApp call-to-action shown at the end of every blog post, plus a floating WhatsApp button. */
export default function BlogLeadSection({
  slug,
  title,
  source: sourceOverride,
  whatsappMessage,
  heading = 'Want to start this career?',
}: {
  slug: string;
  title: string;
  /** Lead source saved with the enquiry. Defaults to blog:<slug>. */
  source?: string;
  /** Pre-filled WhatsApp text. Defaults to a message about the article. */
  whatsappMessage?: string;
  heading?: string;
}) {
  const source = sourceOverride || `blog:${slug}`;
  const onWhatsApp = () => trackWhatsAppClick({ course: title, source });

  return (
    <>
      <section
        id="blog-enquiry"
        className="mb-20 mt-20 overflow-hidden rounded-3xl border border-orange-100 bg-orange-50 shadow-xl shadow-orange-500/10"
      >
        <div className="grid gap-0 md:grid-cols-5">
          <div className="bg-orange-600 p-8 text-white md:col-span-2 md:p-10">
            <h2 className="mb-4 text-2xl font-bold leading-tight md:text-3xl">{heading}</h2>
            <p className="mb-6 text-white/90">
              Get course details, fees and the next batch date from ZICA ZIMA PCMC, next to Nashik Phata Metro Station,
              Pimpri. Book a free counselling session and demo class.
            </p>
            <a
              href={whatsappHref(title, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onWhatsApp}
              data-tracked="true"
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white shadow-lg transition-transform hover:scale-[1.02]"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <a
              href="tel:+919028757041"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/80 px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-orange-600"
            >
              Call 90287 57041
            </a>
          </div>
          <div className="bg-white p-6 text-slate-900 md:col-span-3 md:p-10">
            <h3 className="mb-1 text-xl font-bold">Send an enquiry</h3>
            <p className="mb-6 text-sm text-slate-500">Our counsellor will call you back.</p>
            <EnquiryForm interestHint={title} source={source} />
          </div>
        </div>
      </section>

      <a
        href={whatsappHref(title, whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onWhatsApp}
              data-tracked="true"
        aria-label="Chat with ZICA ZIMA PCMC on WhatsApp"
        className="fixed bottom-5 left-5 z-[10040] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition-transform hover:scale-110"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}

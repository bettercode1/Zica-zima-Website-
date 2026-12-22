'use client';

import { useState } from 'react';

const FAQS = [
  {
    question: 'What can I study at ZICA ZIMA PCMC?',
    answer:
      'ZICA covers animation, VFX, game art, graphic design, UI/UX, and related creative programmes. ZIMA covers filmmaking, acting, sound, and media arts. Modular software courses and B.Voc degree programmes are listed on the courses page.',
  },
  {
    question: 'Where is the campus?',
    answer:
      "The campus is at C701–C706, Gera's Imperium Gateway, Nashik Phata Metro Station, Pimpri, Pune. It is on the Nashik Phata Metro and is easy to reach from Pune and Pimpri Chinchwad.",
  },
  {
    question: 'Are the Saturday demo lectures free?',
    answer:
      'Yes. Complimentary demo lectures for our courses run every Saturday in two sessions: 11:00 AM to 1:00 PM and 3:00 PM to 5:00 PM. Register on the demo lectures page.',
  },
  {
    question: 'How do I ask about a course?',
    answer:
      'Use the enquiry page, Enquire Now on this site, or call +91 90287 57041 and +91 90287 57042. The admissions desk will follow up with the details for the course you choose.',
  },
  {
    question: 'Do you help with placements?',
    answer:
      'The career cell offers placement guidance, mock interviews, and portfolio workshops. Course pages describe each programme. We do not promise a specific job or salary.',
  },
  {
    question: 'Can I join after 10th or 12th?',
    answer:
      'The Saturday demo lectures are open after 10th, after 12th, and to diploma, undergraduate, graduate, and postgraduate learners. For a full course or degree, check the programme page or send an enquiry so the admissions team can confirm the right path.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white px-4 py-16 sm:px-8 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-orange-600">Questions</p>
          <h2 className="mt-2 font-headline text-3xl font-black tracking-tight text-[#141a3b] md:text-5xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-slate-600 md:text-base">
            Quick answers about courses, the PCMC campus, Saturday demo lectures, and how to enquire.
          </p>
        </div>
        <div className="divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-slate-50">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={open}
                >
                  <span className="font-headline text-base font-black text-[#141a3b] md:text-lg">{item.question}</span>
                  <span className="text-xl font-black text-[#f1711c]">{open ? '−' : '+'}</span>
                </button>
                {open ? <p className="px-5 pb-5 text-sm font-medium leading-relaxed text-slate-600">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

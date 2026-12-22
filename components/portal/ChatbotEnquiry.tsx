'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { trackEnquirySubmit } from '@/components/analytics/GoogleAnalytics';
import type { EnquiryBrand, EnquiryCourseGroups } from '@/lib/courses';
import { OPEN_CHATBOT_EVENT } from '@/lib/utils';

type Status = 'idle' | 'loading' | 'success' | 'error';

export { OPEN_CHATBOT_EVENT };

const WHATSAPP_URL =
  'https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses';

const NUDGE_STORAGE_KEY = 'zicazimapcmc:chatbot-nudge:dismissed-v9';

const fieldClass =
  'w-full bg-white border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500/25 focus:border-orange-500 text-sm font-semibold text-slate-900 placeholder:text-slate-400';

export default function ChatbotEnquiry() {
  const [open, setOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(true);
  const [courseGroups, setCourseGroups] = useState<EnquiryCourseGroups>({
    ZICA: [],
    ZIMA: [],
    MODULAR: [],
    DEGREE: [],
  });
  const [pendingCourse, setPendingCourse] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<EnquiryBrand | ''>('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const dismissNudge = () => {
    setShowNudge(false);
    try {
      sessionStorage.setItem(NUDGE_STORAGE_KEY, '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!open) return;
    let cancelled = false;

    const loadCourses = async () => {
      try {
        const [{ getEnquiryCourseGroups }, { getMergedCourses }] = await Promise.all([
          import('@/lib/courses'),
          import('@/lib/websiteCms'),
        ]);
        if (cancelled) return;
        setCourseGroups(getEnquiryCourseGroups());
        const merged = await getMergedCourses();
        if (cancelled) return;
        setCourseGroups(getEnquiryCourseGroups(merged.zica, merged.zima));
      } catch {
        const { getEnquiryCourseGroups } = await import('@/lib/courses');
        if (!cancelled) setCourseGroups(getEnquiryCourseGroups());
      }
    };

    void loadCourses();
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    const openChatbot = (event: Event) => {
      const courseName =
        event instanceof CustomEvent && typeof event.detail?.course === 'string'
          ? event.detail.course
          : '';
      if (courseName) {
        const interestMessage = `I am interested in ${courseName}`;
        setPendingCourse(courseName);
        setForm((prev) => ({
          ...prev,
          message:
            !prev.message || prev.message.startsWith('I am interested in ')
              ? interestMessage
              : prev.message,
        }));
      }
      setOpen(true);
      setStatus('idle');
      setErrorMsg('');
      dismissNudge();
    };
    window.addEventListener(OPEN_CHATBOT_EVENT, openChatbot);
    return () => window.removeEventListener(OPEN_CHATBOT_EVENT, openChatbot);
  }, []);

  useEffect(() => {
    if (!pendingCourse) return;
    const brands: EnquiryBrand[] = ['ZICA', 'ZIMA', 'MODULAR', 'DEGREE'];
    for (const brand of brands) {
      const match = courseGroups[brand].find(
        (course) => course.toLowerCase() === pendingCourse.toLowerCase()
      );
      if (match) {
        setSelectedBrand(brand);
        setForm((prev) => ({ ...prev, course: match }));
        setPendingCourse('');
        return;
      }
    }
  }, [courseGroups, pendingCourse]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(NUDGE_STORAGE_KEY)) {
        setShowNudge(false);
      }
    } catch {
      // keep default visible
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/admissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          category: selectedBrand,
          source: 'website-enquiry-form',
          pageUrl: window.location.href,
        }),
      });

      if (res.ok) {
        trackEnquirySubmit({ course: form.course, source: 'website-enquiry-form' });
        setStatus('success');
        setForm({ name: '', phone: '', email: '', course: '', message: '' });
        setSelectedBrand('');
      } else {
        const data = await res.json();
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <>
      {/* Floating site widget — same pattern as lead-chat indicators */}
      <div
        data-enquiry-widget
        className={`pointer-events-none fixed inset-x-0 bottom-0 z-[10050] flex justify-end p-4 sm:p-5 md:p-6 ${
          open ? 'hidden' : ''
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.35, ease: 'easeOut' }}
          className="pointer-events-auto flex items-center"
        >
          <AnimatePresence>
            {showNudge && !open && (
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25 }}
                className="relative z-10 mr-[-14px] sm:mr-[-16px]"
              >
                <div className="flex items-center gap-2 rounded-full bg-white py-2.5 pl-3 pr-8 shadow-[0_8px_24px_rgba(0,0,0,0.18)] ring-1 ring-black/5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#22c55e]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => {
                      dismissNudge();
                      setOpen(true);
                      setStatus('idle');
                      setErrorMsg('');
                    }}
                    className="whitespace-nowrap text-[13px] font-medium leading-none text-[#1f2937]"
                  >
                    Request a{' '}
                    <span className="font-semibold text-[#f1711c]">call back</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={dismissNudge}
                  className="absolute right-2.5 top-1/2 z-20 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full text-[#9ca3af] hover:bg-slate-100 hover:text-[#4b5563]"
                  aria-label="Dismiss tip"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                    <path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative z-20 shrink-0">
            <button
              type="button"
              onClick={() => {
                const next = !open;
                setOpen(next);
                setStatus('idle');
                setErrorMsg('');
                if (next) dismissNudge();
              }}
              className="relative flex h-[56px] min-w-[56px] items-center justify-center gap-2 rounded-full bg-[#f1711c] px-4 text-white shadow-[0_10px_28px_rgba(241,113,28,0.45)] transition-transform hover:scale-[1.04] active:scale-95 sm:h-[60px] sm:min-w-[60px]"
              title={open ? 'Close enquiry' : 'Request a call back'}
              aria-label={open ? 'Close enquiry form' : 'Request a call back'}
            >
              {open ? (
                <span className="material-symbols-outlined text-[28px]">close</span>
              ) : (
                <>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2c0 .7.5 1.2 1.2 1.2h16.8c.7 0 1.2-.5 1.2-1.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                  <span className="hidden text-sm font-black sm:inline">Request a Call Back</span>
                </>
              )}
              {!open && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#f1711c] px-1 text-[11px] font-bold leading-none text-white ring-[2.5px] ring-white">
                  1
                </span>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[10040] flex items-end sm:items-center justify-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close enquiry overlay"
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="chatbot-enquiry-title"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-orange-100 overflow-hidden max-h-[90vh] flex flex-col pb-2"
            >
              <div className="kinetic-gradient px-5 py-4 text-white flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/70">
                    Admissions Desk
                  </p>
                  <h3 id="chatbot-enquiry-title" className="font-headline text-lg font-black">
                    Enquire with us
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/25 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors"
                  >
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors"
                    aria-label="Close enquiry form"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto p-5">
                {status === 'success' ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-14 h-14 mx-auto rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                      <span
                        className="material-symbols-outlined text-3xl"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        check_circle
                      </span>
                    </div>
                    <h4 className="text-xl font-black text-slate-900">Thank you!</h4>
                    <p className="text-sm text-slate-600 font-medium">
                      Our admissions counselor will get in touch shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="w-full kinetic-gradient text-white font-bold py-3 rounded-xl"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <p className="text-sm font-medium text-slate-600">
                      Students can send a course enquiry here. Fill the form and we will keep every detail.
                    </p>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={(e) => {
                          const val = e.target.value
                            .replace(/\D/g, '')
                            .replace(/^0+/, '')
                            .slice(0, 12);
                          setForm((prev) => ({ ...prev, phone: val }));
                        }}
                        placeholder="10-digit mobile number"
                        required
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@example.com"
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Category
                      </label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => {
                          setSelectedBrand(e.target.value as EnquiryBrand);
                          setForm((prev) => ({ ...prev, course: '' }));
                        }}
                        required
                        className={`${fieldClass} ${!selectedBrand ? 'text-slate-400' : ''}`}
                      >
                        <option value="" disabled>
                          Choose category
                        </option>
                        <option value="ZICA">ZICA Courses</option>
                        <option value="ZIMA">ZIMA Courses</option>
                        <option value="MODULAR">Modular Courses</option>
                        <option value="DEGREE">Degree Courses</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Course
                      </label>
                      <select
                        name="course"
                        value={form.course}
                        onChange={handleChange}
                        required
                        disabled={!selectedBrand}
                        className={`${fieldClass} disabled:opacity-50 disabled:bg-slate-100 ${!form.course ? 'text-slate-400' : ''}`}
                      >
                        <option value="" disabled>
                          Choose your course
                        </option>
                        {selectedBrand &&
                          courseGroups[selectedBrand].map((course) => (
                            <option key={course} value={course}>
                              {course}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-black uppercase tracking-widest text-slate-500 ml-0.5">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        rows={3}
                        className={`${fieldClass} resize-none`}
                      />
                    </div>

                    {status === 'error' && errorMsg ? (
                      <p className="text-sm text-red-600 font-semibold">{errorMsg}</p>
                    ) : null}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full kinetic-gradient text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-500/25 disabled:opacity-70"
                    >
                      {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

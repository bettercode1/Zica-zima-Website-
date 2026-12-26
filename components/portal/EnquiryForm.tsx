'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { trackEnquirySubmit } from '@/components/analytics/GoogleAnalytics';
import { ENQUIRY_INTERESTS, mapCourseNameToInterest } from '@/lib/courses';

type Status = 'idle' | 'loading' | 'success' | 'error';

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  course: '',
  location: '',
  message: '',
};

function getInitialEnquiryForm(courseParam?: string) {
  if (!courseParam?.trim()) return emptyForm;
  return {
    ...emptyForm,
    course: mapCourseNameToInterest(courseParam),
    message: `I am interested in ${courseParam.trim()}`,
  };
}

export default function EnquiryForm({
  courseParam,
  interestHint,
  source = 'website-enquiry-page',
}: {
  courseParam?: string;
  /** Preselects the course dropdown from a topic (e.g. a blog title) without prefilling the message. */
  interestHint?: string;
  /** Lead source saved with the enquiry, e.g. 'blog:<slug>'. */
  source?: string;
}) {
  const [form, setForm] = useState(() => {
    const initial = getInitialEnquiryForm(courseParam);
    if (!initial.course && interestHint) {
      return { ...initial, course: mapCourseNameToInterest(interestHint) };
    }
    return initial;
  });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('/api/admissions/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          category: form.course,
          source,
          pageUrl: window.location.href,
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not send enquiry. Please try again.');
        setStatus('error');
        return;
      }

      trackEnquirySubmit({ course: form.course, source });
      setForm(emptyForm);
      setStatus('success');
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="enquire">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="space-y-1.5 block">
          <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
            Full Name <span className="text-orange-600">*</span>
          </span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Enter your name"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-semibold placeholder:text-slate-300 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
            Phone Number <span className="text-orange-600">*</span>
          </span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={(event) => {
              const phone = event.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12);
              setForm((current) => ({ ...current, phone }));
            }}
            required
            placeholder="90287 57041"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-semibold placeholder:text-slate-300 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
          />
        </label>
      </div>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Email Address <span className="normal-case tracking-normal font-semibold text-slate-400">(optional)</span>
        </span>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="name@example.com"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-semibold placeholder:text-slate-300 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
        />
      </label>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          What do you want to learn? <span className="text-orange-600">*</span>
        </span>
        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold"
        >
          <option value="" disabled>
            Choose an option
          </option>
          {ENQUIRY_INTERESTS.map((interest) => (
            <option key={interest} value={interest}>
              {interest}
            </option>
          ))}
        </select>
      </label>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Your Area <span className="text-orange-600">*</span>
        </span>
        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          required
          placeholder="e.g. Pimpri, Wakad or Pune"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-semibold placeholder:text-slate-300 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
        />
      </label>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Your Message <span className="normal-case tracking-normal font-semibold text-slate-400">(optional)</span>
        </span>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none h-28 resize-none text-slate-900 font-semibold placeholder:text-slate-300 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
        />
      </label>

      {status === 'error' && (
        <div className="w-full bg-red-50 border border-red-200 rounded-xl px-5 py-4">
          <p className="font-bold text-red-800 text-sm">Could not send enquiry</p>
          <p className="text-red-700 text-xs mt-0.5">{errorMsg}</p>
        </div>
      )}

      {status === 'success' && (
        <div className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4">
          <p className="font-bold text-emerald-800 text-sm">Enquiry received</p>
          <p className="text-emerald-700 text-xs mt-0.5">
            Thank you. Our admissions team will contact you shortly.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full kinetic-gradient text-white py-4 rounded-xl font-bold text-base shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30 transition-all active:scale-95 duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Sending...' : 'Send Enquiry'}
      </button>
    </form>
  );
}

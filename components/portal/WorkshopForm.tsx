'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ENQUIRY_INTERESTS } from '@/lib/courses';
import { trackDemoRegistration } from '@/components/analytics/GoogleAnalytics';
import { WORKSHOP_SLOTS, WORKSHOP_STAGES } from '@/lib/workshop';

type Status = 'idle' | 'loading' | 'success' | 'error';

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  stage: '',
  course: '',
  location: '',
  workshopSlot: '',
};

export default function WorkshopForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const response = await fetch('/api/workshop/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          category: form.course,
          pageUrl: window.location.href,
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not complete registration. Please try again.');
        setStatus('error');
        return;
      }

      trackDemoRegistration({ course: form.course, slot: form.workshopSlot });
      setForm(emptyForm);
      setStatus('success');
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="register">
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
          Current Stage <span className="text-orange-600">*</span>
        </span>
        <select
          name="stage"
          value={form.stage}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold"
        >
          <option value="" disabled>
            Choose current stage
          </option>
          {WORKSHOP_STAGES.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </select>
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
          Preferred Session <span className="text-orange-600">*</span>
        </span>
        <select
          name="workshopSlot"
          value={form.workshopSlot}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold"
        >
          <option value="" disabled>
            Choose a session
          </option>
          {WORKSHOP_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </label>

      {status === 'error' && (
        <div className="w-full bg-red-50 border border-red-200 rounded-xl px-5 py-4">
          <p className="font-bold text-red-800 text-sm">Could not register</p>
          <p className="text-red-700 text-xs mt-0.5">{errorMsg}</p>
        </div>
      )}

      {status === 'success' && (
        <div className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4">
          <p className="font-bold text-emerald-800 text-sm">Registration received</p>
          <p className="text-emerald-700 text-xs mt-0.5">
            Thank you. Our team will contact you to confirm your Saturday demo lecture session.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full kinetic-gradient text-white py-4 rounded-xl font-bold text-base shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30 transition-all active:scale-95 duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Registering...' : 'Register Now'}
      </button>
    </form>
  );
}

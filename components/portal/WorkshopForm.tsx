'use client';

import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  WORKSHOP_BRANDS,
  WORKSHOP_COURSE_GROUPS,
  WORKSHOP_SLOTS,
  WORKSHOP_STAGES,
  formatWorkshopDateShortLabel,
  listUpcomingWorkshopSaturdays,
  type WorkshopBrand,
} from '@/lib/workshop';

type Status = 'idle' | 'loading' | 'success' | 'error';

interface SeatInfo {
  remaining: number;
  full: boolean;
}

interface SaturdayPickerProps {
  value: string;
  saturdays: Array<{ value: string; label: string }>;
  seatsByDate: Record<string, SeatInfo>;
  onChange: (value: string) => void;
}

function SaturdayPicker({ value, saturdays, seatsByDate, onChange }: SaturdayPickerProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = saturdays.find((saturday) => saturday.value === value);
  const selectedSeats = value ? seatsByDate[value] : undefined;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  const selectedLabel = selected
    ? `${formatWorkshopDateShortLabel(selected.value)}${
        selectedSeats?.full ? ' · Full' : selectedSeats ? ` · ${selectedSeats.remaining} seats left` : ''
      }`
    : 'Choose a Saturday';

  return (
    <div ref={rootRef} className="relative">
      <input type="hidden" name="workshopDate" value={value} required />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-left text-slate-900 font-bold outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
      >
        <span className={`truncate whitespace-nowrap ${selected ? '' : 'text-slate-400'}`}>{selectedLabel}</span>
        <svg className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          data-lenis-prevent
          className="mt-2 max-h-64 overflow-y-auto overscroll-y-contain rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
        >
          {saturdays.map((saturday) => {
            const seats = seatsByDate[saturday.value];
            const full = Boolean(seats?.full);
            const active = saturday.value === value;
            return (
              <li key={saturday.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  disabled={full}
                  onClick={() => {
                    onChange(saturday.value);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-bold transition-colors ${
                    full
                      ? 'cursor-not-allowed text-slate-400'
                      : active
                        ? 'bg-orange-50 text-orange-700'
                        : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span className="whitespace-nowrap">{formatWorkshopDateShortLabel(saturday.value)}</span>
                  <span className={`shrink-0 text-[11px] font-extrabold uppercase tracking-wide ${full ? 'text-slate-400' : 'text-slate-500'}`}>
                    {full ? 'Full' : seats ? `${seats.remaining} left` : 'Open'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  stage: '',
  course: '',
  workshopDate: '',
  workshopSlot: '',
};

export default function WorkshopForm() {
  const saturdays = useMemo(() => listUpcomingWorkshopSaturdays(), []);
  const [form, setForm] = useState(emptyForm);
  const [selectedBrand, setSelectedBrand] = useState<WorkshopBrand | ''>('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [seatsByDate, setSeatsByDate] = useState<Record<string, SeatInfo>>({});

  useEffect(() => {
    let cancelled = false;

    async function loadSeats() {
      try {
        const response = await fetch('/api/workshop/', { cache: 'no-store' });
        if (!response.ok) return;
        const data = (await response.json()) as {
          dates?: Array<{ date: string; remaining: number; full: boolean }>;
        };
        if (cancelled || !Array.isArray(data.dates)) return;
        const next: Record<string, SeatInfo> = {};
        data.dates.forEach((item) => {
          next[item.date] = { remaining: item.remaining, full: item.full };
        });
        setSeatsByDate(next);
      } catch {
        // Seat counts are helpful, but registration can still continue without them.
      }
    }

    void loadSeats();
    return () => {
      cancelled = true;
    };
  }, [status]);

  const selectedSeats = form.workshopDate ? seatsByDate[form.workshopDate] : undefined;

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

    if (!form.workshopDate) {
      setErrorMsg('Please choose a Saturday.');
      setStatus('error');
      return;
    }

    try {
      const response = await fetch('/api/workshop/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          category: selectedBrand,
          pageUrl: window.location.href,
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not complete registration. Please try again.');
        setStatus('error');
        return;
      }

      setForm(emptyForm);
      setSelectedBrand('');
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
            Full Name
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
            Phone Number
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
          Email Address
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <label className="space-y-1.5 block">
          <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
            Current Stage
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
            Select Brand
          </span>
          <select
            value={selectedBrand}
            onChange={(event) => {
              setSelectedBrand(event.target.value as WorkshopBrand);
              setForm((current) => ({ ...current, course: '' }));
            }}
            required
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold"
          >
            <option value="" disabled>
              Choose category
            </option>
            {WORKSHOP_BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand === 'MODULAR' ? 'Modular Courses' : brand === 'DEGREE' ? 'Degree Courses' : `${brand} Courses`}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Select Course
        </span>
        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
          disabled={!selectedBrand}
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <option value="" disabled>
            Choose your course
          </option>
          {selectedBrand &&
            WORKSHOP_COURSE_GROUPS[selectedBrand].map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
        </select>
      </label>

      <div className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Saturday Date
        </span>
        <SaturdayPicker
          value={form.workshopDate}
          saturdays={saturdays}
          seatsByDate={seatsByDate}
          onChange={(workshopDate) => setForm((current) => ({ ...current, workshopDate }))}
        />
      </div>

      <label className="space-y-1.5 block">
        <span className="text-[11px] font-extrabold text-slate-500 uppercase tracking-[0.2em] ml-1">
          Time Slot
        </span>
        <select
          name="workshopSlot"
          value={form.workshopSlot}
          onChange={handleChange}
          required
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 outline-none text-slate-900 font-bold"
        >
          <option value="" disabled>
            Choose a slot
          </option>
          {WORKSHOP_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
      </label>

      {selectedSeats && (
        <p className="text-sm font-semibold text-slate-600">
          {selectedSeats.full
            ? 'This Saturday is full. Please choose another date.'
            : `${selectedSeats.remaining} of 25 seats left for this Saturday.`}
        </p>
      )}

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
            Thank you. Our team will contact you with the workshop details.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading' || Boolean(selectedSeats?.full)}
        className="w-full kinetic-gradient text-white py-4 rounded-xl font-bold text-base shadow-xl shadow-orange-500/20 hover:shadow-orange-500/30 transition-all active:scale-95 duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Registering...' : 'Register Now'}
      </button>
    </form>
  );
}

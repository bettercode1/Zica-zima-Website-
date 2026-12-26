"use client"

import { useState, type FormEvent } from "react"
import { trackEnquirySubmit } from "@/components/analytics/GoogleAnalytics"
import { ENQUIRY_INTERESTS } from "@/lib/courses"

type Status = "idle" | "loading" | "success" | "error"

/**
 * Short above-the-fold enquiry form: name, phone and course only.
 * The area is filled in from the page, so the student types as little as possible.
 */
export default function QuickEnquiryForm({
  area,
  source,
  heading = "Get fees & next batch date",
}: {
  /** Area name saved as the student's location, e.g. "Bhosari". */
  area: string
  /** Lead source saved with the enquiry, e.g. 'area:bhosari:top'. */
  source: string
  heading?: string
}) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [course, setCourse] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [errorMsg, setErrorMsg] = useState("")

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (phone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.")
      setStatus("error")
      return
    }
    setStatus("loading")
    setErrorMsg("")
    try {
      const response = await fetch("/api/admissions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          course,
          category: course,
          location: area,
          source,
          pageUrl: window.location.href,
        }),
      })
      const data = (await response.json()) as { error?: string }
      if (!response.ok) {
        setErrorMsg(data.error || "Could not send enquiry. Please try again.")
        setStatus("error")
        return
      }
      trackEnquirySubmit({ course, source })
      setName("")
      setPhone("")
      setCourse("")
      setStatus("success")
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.")
      setStatus("error")
    }
  }

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-200"

  return (
    <div className="rounded-3xl border border-orange-200 bg-orange-50 p-5 shadow-xl shadow-orange-500/10 sm:p-6">
      <p className="font-headline text-xl font-black text-slate-900">
        {heading}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-600">
        Our admissions team will call you back.
      </p>

      {status === "success" ? (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-4">
          <p className="text-sm font-bold text-emerald-800">Enquiry received</p>
          <p className="mt-0.5 text-xs text-emerald-700">
            Thank you. Our admissions team will call you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <label className="block">
            <span className="sr-only">Your name</span>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              placeholder="Your name"
              className={field}
            />
          </label>
          <label className="block">
            <span className="sr-only">Phone number</span>
            <input
              type="tel"
              name="phone"
              inputMode="numeric"
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value
                    .replace(/\D/g, "")
                    .replace(/^0+/, "")
                    .slice(0, 12)
                )
              }
              required
              autoComplete="tel"
              placeholder="Phone number"
              className={field}
            />
          </label>
          <label className="block">
            <span className="sr-only">Course</span>
            <select
              name="course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              required
              className={`${field} font-bold`}
            >
              <option value="" disabled>
                Which course?
              </option>
              {ENQUIRY_INTERESTS.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
          </label>

          {status === "error" && (
            <p className="text-sm font-semibold text-red-700">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="kinetic-gradient w-full rounded-xl py-3.5 text-base font-bold text-white shadow-lg shadow-orange-500/20 transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? "Sending..." : "Get a call back"}
          </button>
        </form>
      )}
    </div>
  )
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
  }
}

export function trackEnquirySubmit(params: { course?: string; source?: string }) {
  if (typeof window === 'undefined') return
  const payload = {
    event: 'generate_lead',
    course: params.course || 'General',
    source: params.source || 'website_form',
  }
  window.dataLayer?.push(payload)
  window.gtag?.('event', 'generate_lead', {
    event_category: 'admissions',
    event_label: payload.course,
    source: payload.source,
  })
}

export function trackWhatsAppClick(params?: { course?: string; source?: string }) {
  if (typeof window === 'undefined') return
  const payload = {
    event: 'whatsapp_click',
    course: params?.course || 'General',
    source: params?.source || 'website',
  }
  window.dataLayer?.push(payload)
  window.gtag?.('event', 'whatsapp_click', {
    event_category: 'admissions',
    event_label: payload.course,
    source: payload.source,
  })
}

export function GoogleAnalytics() {
  return null
}

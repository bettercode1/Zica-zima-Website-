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

export function trackPhoneClick(params?: { source?: string }) {
  if (typeof window === 'undefined') return
  const source = params?.source || 'website'
  window.dataLayer?.push({ event: 'phone_click', source })
  window.gtag?.('event', 'phone_click', { event_category: 'admissions', source })
}

export function trackDemoRegistration(params: { course?: string; slot?: string }) {
  if (typeof window === 'undefined') return
  const payload = { event: 'demo_registration', course: params.course || 'General', slot: params.slot || '' }
  window.dataLayer?.push(payload)
  window.gtag?.('event', 'demo_registration', {
    event_category: 'admissions',
    event_label: payload.course,
    slot: payload.slot,
  })
}

export function GoogleAnalytics() {
  return null
}

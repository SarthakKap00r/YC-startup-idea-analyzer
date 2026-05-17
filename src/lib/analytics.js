// GA4 event tracking helpers
export const GA_ID = import.meta.env.VITE_GA4_ID

export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', name, params)
}

// Events we track
export const Events = {
  PAGE_VIEW: 'page_view',
  EMAIL_SUBMITTED: 'email_submitted',
  ANALYSIS_STARTED: 'analysis_started',
  ANALYSIS_COMPLETE: 'analysis_complete',
  ANALYSIS_ERROR: 'analysis_error',
  DIMENSION_CLICKED: 'dimension_clicked',
  ANALYZE_ANOTHER: 'analyze_another',
}

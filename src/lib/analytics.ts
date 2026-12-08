declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetId: string | Date,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";

function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean | undefined>
) {
  if (typeof window === "undefined") return;
  if (!GA_MEASUREMENT_ID || typeof window.gtag !== "function") return;

  window.gtag("event", eventName, {
    ...params,
    transport_type: "beacon",
  });
}

export function trackResumeDownload(source: string) {
  trackEvent("resume_download", {
    event_category: "engagement",
    event_label: source,
  });
}

export function trackCaseStudyOpen(slug: string, client: string) {
  trackEvent("case_study_open", {
    event_category: "portfolio",
    case_study_slug: slug,
    case_study_client: client,
  });
}

export function trackContactSubmit(status: "sent" | "mailto_fallback" | "validation_error") {
  trackEvent("contact_form_submit", {
    event_category: "contact",
    submission_status: status,
  });
}

export function trackLinkedInClick(source: string) {
  trackEvent("linkedin_click", {
    event_category: "outbound",
    event_label: source,
  });
}

export function trackEmailClick(source: string) {
  trackEvent("email_click", {
    event_category: "contact",
    event_label: source,
  });
}

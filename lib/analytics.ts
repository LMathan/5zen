"use client";

export type AnalyticsEventName =
  | "page_view"
  | "navigation_click"
  | "contact_cta_click"
  | "contact_form_start"
  | "contact_form_submit"
  | "email_click"
  | "technology_solutions_view"
  | "service_detail_view"
  | "it_enquiry_start"
  | "it_enquiry_submit"
  | "portfolio_view"
  | "case_study_view"
  | "engineering_innovation_view"
  | "college_project_support_click"
  | "project_category_select"
  | "project_domain_select"
  | "project_detail_view"
  | "project_finder_start"
  | "project_finder_complete"
  | "project_enquiry_start"
  | "project_enquiry_submit"
  | "workshop_enquiry"
  | "internship_application"
  | "rd_enquiry"
  | "college_partnership_enquiry";

export interface AnalyticsEventParams {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | number | boolean | undefined>
    ) => void;
    clarity?: (command: string, ...args: unknown[]) => void;
  }
}

/**
 * Dispatches non-PII analytics events to configured trackers (GA4 / Clarity).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: AnalyticsEventParams
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.clarity === "function") {
      window.clarity("event", eventName);
    }
  } catch {
    // Fail silently so analytics never interrupts user flows
  }
}

"use client";

import { track } from "@vercel/analytics";

/*
 * Conversion events the site reports. Keep names stable: they become
 * event names in Vercel Analytics and Google Analytics 4 reports.
 */
export type AnalyticsEvent =
  | "consultation_submitted"
  | "contact_submitted"
  | "newsletter_subscribed"
  | "whatsapp_clicked";

type EventProperties = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Records a conversion event in every analytics tool that is loaded.
 * Never throws: analytics must not break the page.
 */
export function trackEvent(
  name: AnalyticsEvent,
  properties: EventProperties = {}
): void {
  try {
    track(name, properties);
  } catch {
    // Vercel Analytics not available (e.g. local development).
  }

  try {
    window.gtag?.("event", name, properties);
  } catch {
    // Google Analytics not loaded.
  }
}

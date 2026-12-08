"use client";

const SESSION_KEY = "ng_analytics_sid";
const UTM_KEY = "ng_utm_context";

export interface UtmContext {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer: string | null;
}

export function getAnalyticsSessionId(): string {
  if (typeof window === "undefined") return "ssr-session";
  let sid = window.sessionStorage.getItem(SESSION_KEY);
  if (!sid) {
    sid =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `sid_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(SESSION_KEY, sid);
  }
  return sid;
}

export function captureUtmContext(): UtmContext {
  if (typeof window === "undefined") {
    return {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      referrer: null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const utm_source = params.get("utm_source");
  const utm_medium = params.get("utm_medium");
  const utm_campaign = params.get("utm_campaign");

  if (utm_source || utm_medium || utm_campaign) {
    const fresh: UtmContext = {
      utm_source,
      utm_medium,
      utm_campaign,
      referrer: document.referrer || null,
    };
    window.sessionStorage.setItem(UTM_KEY, JSON.stringify(fresh));
    return fresh;
  }

  try {
    const stored = window.sessionStorage.getItem(UTM_KEY);
    if (stored) {
      return JSON.parse(stored) as UtmContext;
    }
  } catch {
    // Ignore storage error
  }

  return {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    referrer: document.referrer || null,
  };
}

export async function trackEvent(
  eventName: string,
  section?: string,
  metadata: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  const utm = captureUtmContext();
  const payload = {
    sessionId: getAnalyticsSessionId(),
    eventName,
    pagePath: window.location.pathname || "/",
    section: section || null,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
    referrer: utm.referrer,
    deviceType:
      window.innerWidth < 768
        ? "mobile"
        : window.innerWidth < 1024
          ? "tablet"
          : "desktop",
    metadata,
  };

  try {
    await fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Analytics must never interrupt UX
  }
}

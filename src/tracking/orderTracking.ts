import { readConsent } from "@/tracking/consent";
import type { OrderTracking } from "@/types/tracking";

function readCookies(text: string): Map<string, string> {
  const cookies = new Map<string, string>();
  for (const part of text.split("; ")) {
    const at = part.indexOf("=");
    if (at < 1) continue;
    const raw = part.slice(at + 1);
    let value = raw;
    try { value = decodeURIComponent(raw); } catch { /* not encoded: keep it as it is */ }
    cookies.set(part.slice(0, at), value);
  }
  return cookies;
}

/** The IDs that the Google, Meta and TikTok tags keep in cookies. A visitor without them simply has none. */
export function trackingFromCookies(text: string): Omit<OrderTracking, "consent"> {
  const cookies = readCookies(text);
  // "_ga_<measurement id>" holds the session: "GS1.1.<id>.…" or, newer, "GS2.1.s<id>$…".
  const session = [...cookies].find(([name]) => /^_ga_[A-Z0-9]+$/.test(name))?.[1];
  return {
    fbp: cookies.get("_fbp"),
    fbc: cookies.get("_fbc"),
    ttp: cookies.get("_ttp"),
    ttclid: cookies.get("ttclid"),
    gclid: cookies.get("_gcl_aw")?.match(/^GCL\.\d+\.(.+)$/)?.[1],
    ga_client_id: cookies.get("_ga")?.match(/^GA\d\.\d+\.(\d+\.\d+)$/)?.[1],
    ga_session_id: session?.match(/^GS\d\.\d+\.s?(\d+)/)?.[1],
  };
}

/**
 * What goes with an order as `tracking`. A visitor who declined, or hasn't
 * answered, sends only `consent: false`: the backend reads a missing answer as
 * "unknown" and would still report the sale. Never throws, because tracking
 * must not stop an order.
 */
export function orderTracking(): OrderTracking {
  if (readConsent() !== "accepted") return { consent: false };
  try {
    return {
      consent: true,
      ...trackingFromCookies(document.cookie),
      source_url: `${window.location.origin}${window.location.pathname}`,
      user_agent: navigator.userAgent,
    };
  } catch {
    return { consent: true };
  }
}

/** The same ID on the browser's and the backend's copy of a sale, so a platform counts it once. */
export const purchaseEventId = (invoice: unknown): string | undefined => (invoice ? `purchase.${String(invoice)}` : undefined);

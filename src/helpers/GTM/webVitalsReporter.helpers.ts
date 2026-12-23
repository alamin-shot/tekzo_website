import type { WebVitalsInpDetails } from "@/types/tracking";

// Short, stable selector for the element that received the interaction,
// e.g. `button#faq-trigger-2` or `a.capitalize.hover:text-primary`.
// (`el.nodeType !== 1` → not an Element.)
export function describe(el: unknown): string | undefined {
  if (!(el instanceof Element)) return undefined;
  let s = el.tagName.toLowerCase();
  if (el.id) return `${s}#${el.id}`;
  const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/).slice(0, 2) : [];
  if (cls.length && cls[0]) s += `.${cls.join(".")}`;
  const label = el.getAttribute("aria-label");
  if (label) s += `[aria-label="${label.slice(0, 40)}"]`;
  return s.slice(0, 120);
}

// INP entries are Event Timing entries. For any other entry the timing
// fields were undefined, giving NaN below — kept.
export const isEventTiming = (entry: PerformanceEntry): entry is PerformanceEventTiming => "processingStart" in entry;

export function inpDetails(entries: PerformanceEntry[] | undefined): WebVitalsInpDetails {
  // The INP value comes from the slowest Event Timing entry.
  const entry = (entries || []).reduce<PerformanceEntry | null>((a, b) => (!a || b.duration > a.duration ? b : a), null);
  if (!entry) return {};
  const timing = isEventTiming(entry) ? entry : undefined;
  const end = entry.startTime + entry.duration;
  const processingStart = timing?.processingStart ?? NaN;
  const processingEnd = timing?.processingEnd ?? NaN;
  return {
    inp_target: describe(timing?.target),
    inp_event: entry.name,
    inp_input_delay: Math.round(processingStart - entry.startTime),
    inp_processing: Math.round(processingEnd - processingStart),
    inp_presentation: Math.round(end - processingEnd),
  };
}

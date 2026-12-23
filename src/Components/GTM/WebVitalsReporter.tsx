"use client";

import { useReportWebVitals } from "next/web-vitals";
import { pushDataLayer } from "@/tracking/dataLayer";
import { inpDetails } from "@/helpers/GTM/webVitalsReporter.helpers";

// Field (real-user) Core Web Vitals → dataLayer, so GA4/GTM can show which
// element and which INP phase make interactions slow. Uses the web-vitals
// build bundled with Next (no extra dependency). Pushes made before GTM
// loads are queued in window.dataLayer and processed once it does.
//
// GTM setup needed to see the data: a Custom Event trigger on
// "web_vitals" and a GA4 event tag that maps the metric_* / inp_* fields.

const REPORTED = new Set(["INP", "LCP", "FCP", "CLS", "TTFB"]);

export default function WebVitalsReporter() {
  useReportWebVitals((metric) => {
    if (!REPORTED.has(metric.name)) return;
    pushDataLayer({
      event: "web_vitals",
      metric_name: metric.name,
      metric_value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_rating: metric.rating,
      metric_id: metric.id,
      metric_navigation_type: metric.navigationType,
      page_path: window.location.pathname,
      ...(metric.name === "INP" ? inpDetails(metric.entries) : {}),
    });
  });

  return null;
}

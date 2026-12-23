"use client";
import type { LinkAnalyticsProps } from "@/types/props/affiliate";

import Link from "next/link";
import {
  ArrowLeft, AlertCircle
} from "lucide-react";
import { useLinkAnalytics } from "@/Components/Affiliate/Detail/LinkAnalytics/hooks/useLinkAnalytics";
import BackTrackingLinksSection from "@/Components/Affiliate/Detail/LinkAnalytics/BackTrackingLinksSection";
import AttributedCustomerConversionsTable from "@/Components/Affiliate/Detail/LinkAnalytics/AttributedCustomerConversionsTable";
import LinkDetailHeader from "@/Components/Affiliate/Detail/LinkAnalytics/LinkDetailHeader";
import PerformanceKpiCards from "@/Components/Affiliate/Detail/LinkAnalytics/PerformanceKpiCards";
import TrafficSourceAttributionTable from "@/Components/Affiliate/Detail/LinkAnalytics/TrafficSourceAttributionTable";

export default function LinkAnalytics({ linkId }: LinkAnalyticsProps) {
  const linkAnalytics = useLinkAnalytics({ linkId });
  const { link, isLight, attributedOrders } = linkAnalytics;

  if (!link) {
    return (
      <div className={`p-8 text-center rounded-3xl border space-y-4 ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto ${
          isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/15 text-amber-400"
        }`}>
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className={`text-lg font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Tracking Link Not Found
        </h3>
        <p className={`text-xs max-w-md mx-auto ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          The tracking link identifier &quot;{linkId}&quot; does not exist or has been deleted from your active partner account.
        </p>
        <Link
          href="/affiliate-program/tracking"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white font-bold text-xs shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tracking Links</span>
        </Link>
      </div>
    );
  }

  const uniqueRatio =
    link.totalClicks > 0
      ? Math.round((link.uniqueVisitors / link.totalClicks) * 100)
      : 0;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. BREADCRUMB & BACK HEADER */}
      <BackTrackingLinksSection isLight={isLight} link={link} />

      {/* 2. HERO LINK CARD */}
      <LinkDetailHeader linkAnalytics={linkAnalytics} link={link} />

      {/* 3. KEY PERFORMANCE METRICS GRID */}
      <PerformanceKpiCards isLight={isLight} link={link} uniqueRatio={uniqueRatio} />

      {/* 4. TRAFFIC SOURCES & DEVICE SPLIT ROW */}
      <TrafficSourceAttributionTable isLight={isLight} link={link} />

      {/* 5. ATTRIBUTED ORDERS TABLE */}
      <AttributedCustomerConversionsTable
        isLight={isLight}
        attributedOrders={attributedOrders}
      />
    </div>
  );
}

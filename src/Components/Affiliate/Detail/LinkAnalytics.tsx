"use client";
import type { LinkAnalyticsProps } from "@/types/props/affiliate";

import React, { use, useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  ArrowLeft,
  Link2,
  Copy,
  Check,
  ExternalLink,
  Package,
  Globe,
  TrendingUp,
  MousePointerClick,
  Users,
  Percent,
  ShoppingBag,
  Wallet,
  Smartphone,
  Monitor,
  Tablet,
  MapPin,
  Calendar,
  Sparkles,
  Tag,
  Clock,
  CheckCircle2,
  AlertCircle,
  Share2,
} from "lucide-react";

export default function LinkAnalytics({ linkId }: LinkAnalyticsProps) {
  const router = useRouter();

  const { links, orders, tracking, copyToClipboard, theme } = useAffiliate();
  const isLight = theme === "light";

  const [copiedShort, setCopiedShort] = useState(false);
  const [copiedFull, setCopiedFull] = useState(false);

  // Lookup target link
  const link = useMemo(() => {
    if (!linkId) return null;
    return (
      links.find(
        (l) =>
          l.id?.toLowerCase() === linkId.toLowerCase() ||
          l.linkCode?.toLowerCase() === linkId.toLowerCase()
      ) || null
    );
  }, [links, linkId]);

  // Derived URLs
  const baseUrl = "https://www.tekzo.com.bd";
  const shortUrl = link ? `${baseUrl}/go/${link.linkCode}` : "";
  const fullUrl = link
    ? `${baseUrl}${link.targetPath}?ref=${tracking.masterCode}&link=${link.linkCode}&utm_source=${link.utmSource}&utm_campaign=${link.campaignName || "campaign"}`
    : "";

  const handleCopyShort = async () => {
    if (!shortUrl) return;
    const ok = await copyToClipboard(shortUrl, "Short Tracking Link");
    if (ok) {
      setCopiedShort(true);
      setTimeout(() => setCopiedShort(false), 2200);
    }
  };

  const handleCopyFull = async () => {
    if (!fullUrl) return;
    const ok = await copyToClipboard(fullUrl, "Full Campaign URL");
    if (ok) {
      setCopiedFull(true);
      setTimeout(() => setCopiedFull(false), 2200);
    }
  };

  // Find orders attributed to this campaign or product
  const attributedOrders = useMemo(() => {
    if (!link) return [];
    return orders.filter((o) => {
      const param = (o.trackingParam || "").toLowerCase();
      const ref = (o.referralSource || "").toLowerCase();
      const camp = (link.campaignName || "").toLowerCase();
      const code = (link.linkCode || "").toLowerCase();

      return (
        param.includes(camp) ||
        param.includes(code) ||
        ref.includes(code) ||
        (link.destinationType === "product" &&
          o.product?.toLowerCase().includes(link.targetProductName?.toLowerCase()))
      );
    });
  }, [orders, link]);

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
      <div className="flex items-center justify-between">
        <Link
          href="/affiliate-program/tracking"
          className={`inline-flex items-center gap-2 text-xs font-bold transition ${
            isLight ? "text-slate-600 hover:text-slate-900" : "text-dash-text-secondary hover:text-dash-text-primary"
          }`}
        >
          <ArrowLeft className={`w-4 h-4 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <span>Back to Tracking Links & UTM Tools</span>
        </Link>

        <span className={`text-[11px] font-mono ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
          Link ID: {link.id}
        </span>
      </div>

      {/* 2. HERO LINK CARD */}
      <div className={`rounded-3xl border p-6 shadow-xs space-y-4 ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-md flex-shrink-0">
              {link.destinationType === "product" ? (
                <Package className="w-6 h-6" />
              ) : (
                <Globe className="w-6 h-6" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                  {link.title}
                </h2>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    link.status === "Active"
                      ? isLight
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                      : isLight
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                  }`}
                >
                  {link.status}
                </span>
              </div>
              <div className={`flex flex-wrap items-center gap-3 text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                <span className="flex items-center gap-1">
                  <Calendar className={`w-3.5 h-3.5 ${isLight ? "text-slate-400" : "text-dash-text-muted"}`} />
                  Created: {link.createdAt}
                </span>
                <span>•</span>
                <span className={`font-mono font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                  Target: {link.targetPath}
                </span>
                {link.campaignName && (
                  <>
                    <span>•</span>
                    <span className={`font-mono ${isLight ? "text-purple-600 font-semibold" : "text-purple-400"}`}>
                      #{link.campaignName}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyShort}
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                  : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-primary"
              }`}
            >
              {copiedShort ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className={isLight ? "text-emerald-700" : "text-emerald-400"}>Copied Short</span>
                </>
              ) : (
                <>
                  <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                  <span>Copy Short URL</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopyFull}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md hover:shadow-lg"
            >
              {copiedFull ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy Campaign URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Copyable URL Display Box */}
        <div className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
          isLight ? "bg-slate-50/80 border-slate-200" : "bg-dash-surface border-dash-border"
        }`}>
          <div className="flex items-center gap-2 min-w-0">
            <span className={`text-[10px] uppercase font-bold flex-shrink-0 ${
              isLight ? "text-slate-500" : "text-dash-text-muted"
            }`}>
              Short Redirect:
            </span>
            <code className={`font-mono truncate select-all ${isLight ? "text-sky-600" : "text-sky-400"}`}>
              {shortUrl}
            </code>
          </div>
          <span className={`text-[11px] flex-shrink-0 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Drops 30-Day Cookie on Hit
          </span>
        </div>
      </div>

      {/* 3. KEY PERFORMANCE METRICS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Total Clicks */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
          }`}>
            <MousePointerClick className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Total Clicks
          </span>
          <span className={`text-lg font-black font-mono block ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {link.totalClicks.toLocaleString()}
          </span>
        </div>

        {/* Unique Visitors */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"
          }`}>
            <Users className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Unique Visitors
          </span>
          <div className="flex items-baseline gap-1">
            <span className={`text-lg font-black font-mono ${
              isLight ? "text-slate-900" : "text-dash-text-primary"
            }`}>
              {link.uniqueVisitors.toLocaleString()}
            </span>
            <span className={`text-[10px] font-bold ${
              isLight ? "text-purple-600" : "text-purple-400"
            }`}>
              ({uniqueRatio}%)
            </span>
          </div>
        </div>

        {/* Attributed Orders */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Attributed Orders
          </span>
          <span className={`text-lg font-black font-mono block ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
            {link.ordersCount}
          </span>
        </div>

        {/* Conversion Rate */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/15 text-amber-400"
          }`}>
            <Percent className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Conversion Rate
          </span>
          <span className={`text-lg font-black font-mono block ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            {link.conversionRate || "0.00%"}
          </span>
        </div>

        {/* Total Sales Volume */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-blue-50 text-blue-600" : "bg-blue-500/15 text-blue-400"
          }`}>
            <TrendingUp className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Gross Sales
          </span>
          <span className={`text-base sm:text-lg font-black font-mono block ${
            isLight ? "text-slate-900" : "text-dash-text-primary"
          }`}>
            ৳{link.totalSales.toLocaleString()}
          </span>
        </div>

        {/* Commission Earned */}
        <div className={`p-4 rounded-3xl border shadow-xs space-y-1 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
            <Wallet className="w-4 h-4" />
          </div>
          <span className={`text-xs block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Total Commission
          </span>
          <span className={`text-base sm:text-lg font-black font-mono block ${
            isLight ? "text-emerald-700" : "text-emerald-400"
          }`}>
            ৳{link.totalCommission.toLocaleString()}
          </span>
        </div>
      </div>

      {/* 4. TRAFFIC SOURCES & DEVICE SPLIT ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Traffic Sources Table */}
        <div className={`lg:col-span-2 rounded-3xl border p-6 shadow-xs space-y-4 ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Traffic Source Attribution Breakdown
            </h3>
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Campaign Channels
            </span>
          </div>

          <div className={`overflow-x-auto rounded-2xl border ${
            isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/30"
          }`}>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className={`border-b text-[10px] font-bold uppercase ${
                  isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/60 text-dash-text-muted"
                }`}>
                  <th className="py-2.5 px-3">Platform</th>
                  <th className="py-2.5 px-3 text-right">Clicks</th>
                  <th className="py-2.5 px-3 text-right">Unique</th>
                  <th className="py-2.5 px-3 text-right">Orders</th>
                  <th className="py-2.5 px-3 text-right">Commission</th>
                  <th className="py-2.5 px-3 text-right">CR%</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/40"}`}>
                {link.sourcesBreakdown && link.sourcesBreakdown.length > 0 ? (
                  link.sourcesBreakdown.map((src) => {
                    const cr =
                      src.clicks > 0
                        ? ((src.orders / src.clicks) * 100).toFixed(2) + "%"
                        : "0.00%";
                    return (
                      <tr key={src.source} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/40"}`}>
                        <td className={`py-3 px-3 font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {src.source}
                        </td>
                        <td className={`py-3 px-3 text-right font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          {src.clicks.toLocaleString()}
                        </td>
                        <td className={`py-3 px-3 text-right font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                          {src.uniques.toLocaleString()}
                        </td>
                        <td className={`py-3 px-3 text-right font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                          {src.orders}
                        </td>
                        <td className={`py-3 px-3 text-right font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                          ৳{(src.commission || 0).toLocaleString()}
                        </td>
                        <td className={`py-3 px-3 text-right font-mono font-semibold ${isLight ? "text-sky-600" : "text-sky-400"}`}>
                          {cr}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className={`py-6 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      No source breakdown recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hardware & Geographic Breakdown */}
        <div className={`rounded-3xl border p-6 shadow-xs space-y-4 flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div>
            <h3 className={`text-sm font-black mb-3 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Hardware & Visitor Tech
            </h3>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    <Smartphone className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    Mobile Devices
                  </span>
                  <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {link.devicesBreakdown?.mobile || 65}%
                  </span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-sky-500 rounded-full"
                    style={{ width: `${link.devicesBreakdown?.mobile || 65}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    <Monitor className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
                    Desktop & Laptops
                  </span>
                  <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {link.devicesBreakdown?.desktop || 28}%
                  </span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${link.devicesBreakdown?.desktop || 28}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className={`flex items-center gap-1.5 ${isLight ? "text-slate-700" : "text-dash-text-secondary"}`}>
                    <Tablet className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
                    Tablets
                  </span>
                  <span className={`font-bold font-mono ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {link.devicesBreakdown?.tablet || 7}%
                  </span>
                </div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? "bg-slate-100" : "bg-dash-surface"}`}>
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{ width: `${link.devicesBreakdown?.tablet || 7}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Geographic Split */}
            <div className={`mt-5 pt-4 border-t ${isLight ? "border-slate-100" : "border-dash-border"}`}>
              <div className={`flex items-center gap-1.5 text-xs font-bold mb-2 ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
                <MapPin className={`w-3.5 h-3.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
                <span>Top Regional Traffic</span>
              </div>
              <div className="space-y-1 text-xs">
                {(link.geoBreakdown || []).slice(0, 4).map((geo) => (
                  <div
                    key={geo.city}
                    className={`flex items-center justify-between text-[11px] ${
                      isLight ? "text-slate-600" : "text-dash-text-secondary"
                    }`}
                  >
                    <span>{geo.city}</span>
                    <span className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {geo.percentage || `${geo.count} clicks`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={`pt-3 border-t text-[10px] ${
            isLight ? "border-slate-100 text-slate-400" : "border-dash-border/60 text-dash-text-muted"
          }`}>
            Attribution Model: Last-Touch Non-Direct
          </div>
        </div>
      </div>

      {/* 5. ATTRIBUTED ORDERS TABLE */}
      <div className={`rounded-3xl border p-6 shadow-xs space-y-4 ${
        isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
      }`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className={`text-base font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Attributed Customer Conversions & Orders
            </h3>
            <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Orders placed by customers who landed via this referral link within the 30-day window
            </p>
          </div>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
            isLight
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/20"
          }`}>
            {attributedOrders.length} Direct Conversions
          </span>
        </div>

        <div className={`overflow-x-auto rounded-2xl border ${
          isLight ? "border-slate-200 bg-white" : "border-dash-border bg-dash-surface/30"
        }`}>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b text-[10px] font-bold uppercase ${
                isLight ? "border-slate-200 bg-slate-50 text-slate-500" : "border-dash-border bg-dash-surface/70 text-dash-text-muted"
              }`}>
                <th className="py-3 px-4">Order ID & Date</th>
                <th className="py-3 px-3">Location</th>
                <th className="py-3 px-3">Purchased Product</th>
                <th className="py-3 px-3 text-right">Order Value</th>
                <th className="py-3 px-3 text-right">Commission</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border/50"}`}>
              {attributedOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className={`py-8 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    No confirmed orders have been attributed to this link yet.
                  </td>
                </tr>
              ) : (
                attributedOrders.map((order) => (
                  <tr key={order.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-card-hover/40"}`}>
                    <td className="py-3 px-4">
                      <div className={`font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        {order.id}
                      </div>
                      <div className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                        {order.formattedDate}
                      </div>
                    </td>
                    <td className={`py-3 px-3 ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                      {order.customerCity || "Bangladesh"}
                    </td>
                    <td className="py-3 px-3">
                      <div className={`font-bold truncate max-w-xs ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        {order.product}
                      </div>
                      <div className={`text-[10px] ${isLight ? "text-slate-400" : "text-dash-text-muted"}`}>
                        Qty: {order.quantity} • {order.category}
                      </div>
                    </td>
                    <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      ৳{order.orderValue.toLocaleString()}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono font-bold ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>
                      +৳{order.commission.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                          order.commissionStatus === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            : isLight
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-amber-500/15 text-amber-400 border-amber-500/30"
                        }`}
                      >
                        {order.commissionStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

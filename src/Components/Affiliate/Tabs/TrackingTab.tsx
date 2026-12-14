"use client";

import React, { useState, useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Link2,
  Copy,
  Check,
  Sparkles,
  MousePointerClick,
  Users,
  Percent,
  ShoppingBag,
  Wallet,
  Layers,
} from "lucide-react";
import CreateLinkModal from "../Tracking/CreateLinkModal";
import TrafficSourceChart from "../Tracking/TrafficSourceChart";
import DeviceBreakdownCard from "../Tracking/DeviceBreakdownCard";

export default function TrackingTab() {
  const { tracking, profile, links, copyToClipboard, theme } = useAffiliate();
  const isLight = theme === "light";

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Aggregated totals across all links
  const aggregatedStats = useMemo(() => {
    const totalLinks = links.length;
    const totalClicks = links.reduce((sum, l) => sum + (l.totalClicks || 0), 0);
    const uniqueVisitors = links.reduce(
      (sum, l) => sum + (l.uniqueVisitors || 0),
      0
    );
    const totalOrders = links.reduce((sum, l) => sum + (l.ordersCount || 0), 0);
    const totalCommission = links.reduce(
      (sum, l) => sum + (l.totalCommission || 0),
      0
    );
    const totalSales = links.reduce((sum, l) => sum + (l.totalSales || 0), 0);
    const cr =
      totalClicks > 0
        ? ((totalOrders / totalClicks) * 100).toFixed(2) + "%"
        : "0.00%";

    return {
      totalLinks,
      totalClicks: totalClicks || tracking.totalClicks,
      uniqueVisitors: uniqueVisitors || tracking.uniqueVisitors,
      totalOrders,
      totalCommission,
      totalSales,
      conversionRate: cr !== "0.00%" ? cr : tracking.conversionRate,
    };
  }, [links, tracking]);

  const handleCopyCode = async () => {
    const ok = await copyToClipboard(tracking.masterCode, "Tracking Code");
    if (ok) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  };

  const handleCopyUrl = async () => {
    const ok = await copyToClipboard(tracking.primaryUrl, "Primary Referral URL");
    if (ok) {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  const handleSocialShare = (platform: string) => {
    const url = encodeURIComponent(tracking.primaryUrl);
    const text = encodeURIComponent(
      `Check out authentic gadgets and gear at Tekzo Tech Bangladesh! Use referral: ${tracking.masterCode}`
    );

    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${text}%20${url}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=${url}&text=${text}`, "_blank");
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & PRIMARY ACTION */}
      <div className={`rounded-3xl border p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div>
          <div className="flex items-center gap-2">
            <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Tracking Links & Attribution Engine
            </h2>
            <span className={`px-2.5 py-0.5 rounded-full font-bold text-xs border ${
              isLight ? "bg-sky-50 text-sky-700 border-sky-200" : "bg-sky-500/15 text-sky-400 border-sky-500/20"
            }`}>
              30-Day Cookie
            </span>
          </div>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Create custom trackable links for products or categories with campaign UTM tags, real-time click counting, and unique visitor metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer flex-shrink-0"
        >
          <Link2 className="w-4 h-4" />
          <span>Create Link</span>
        </button>
      </div>

      {/* 2. HIGH-LEVEL KPI METRICS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {/* Active Links */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
          }`}>
            <Layers className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Active Links</span>
          <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {aggregatedStats.totalLinks}
          </span>
        </div>

        {/* Total Clicks */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
            <MousePointerClick className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Total Clicks</span>
          <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {aggregatedStats.totalClicks.toLocaleString()}
          </span>
        </div>

        {/* Unique Devices */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-purple-50 text-purple-600" : "bg-purple-500/15 text-purple-400"
          }`}>
            <Users className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Unique Visitors</span>
          <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {aggregatedStats.uniqueVisitors.toLocaleString()}
          </span>
        </div>

        {/* Attributed Orders */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-amber-50 text-amber-600" : "bg-amber-500/15 text-amber-400"
          }`}>
            <ShoppingBag className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Attributed Orders</span>
          <span className={`text-lg font-mono block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
            {aggregatedStats.totalOrders}
          </span>
        </div>

        {/* Visitor-to-Sale Rate */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-rose-50 text-rose-600" : "bg-rose-500/15 text-rose-400"
          }`}>
            <Percent className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Visitor-to-Sale</span>
          <span className={`text-lg font-black font-mono block ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {aggregatedStats.conversionRate}
          </span>
        </div>

        {/* Total Earned Commission */}
        <div className={`p-4 rounded-3xl border space-y-1 transition ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-2 ${
            isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
          }`}>
            <Wallet className="w-4 h-4" />
          </div>
          <span className={`text-[11px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Total Commission</span>
          <span className={`text-base sm:text-lg font-mono block ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
            ৳{aggregatedStats.totalCommission.toLocaleString()}
          </span>
        </div>
      </div>

      {/* 3. PRIMARY IDENTIFIERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Master Tracking Code */}
        <div className={`rounded-3xl border p-5 transition flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Master Partner Referral Code
              </span>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isLight ? "bg-sky-50 text-sky-600" : "bg-sky-500/15 text-sky-400"
              }`}>
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
            <div className={`p-3.5 rounded-2xl border flex items-center justify-between ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
              <span className={`font-mono font-black text-base ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                {tracking.masterCode}
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  isLight
                    ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-800"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <p className={`text-[11px] mt-3 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            Customers can enter this code manually in their shopping cart or checkout for attribution.
          </p>
        </div>

        {/* Primary Storefront Link */}
        <div className={`rounded-3xl border p-5 transition flex flex-col justify-between ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Primary Storefront Link
              </span>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                isLight ? "bg-emerald-50 text-emerald-600" : "bg-emerald-500/15 text-emerald-400"
              }`}>
                <Link2 className="w-4 h-4" />
              </div>
            </div>
            <div className={`p-3.5 rounded-2xl border flex items-center justify-between gap-2 ${
              isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
            }`}>
              <span className={`font-mono text-xs truncate flex-1 select-all ${
                isLight ? "text-slate-900" : "text-dash-text-primary"
              }`}>
                {tracking.primaryUrl}
              </span>
              <button
                type="button"
                onClick={handleCopyUrl}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0 ${
                  isLight
                    ? "bg-white hover:bg-slate-100 border-slate-200 text-slate-800"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
              >
                {copiedUrl ? (
                  <>
                    <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className={`text-[11px] ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>1-Click Share:</span>
            <button
              type="button"
              onClick={() => handleSocialShare("whatsapp")}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-emerald-500/15 text-emerald-400"
              }`}
            >
              WhatsApp
            </button>
            <button
              type="button"
              onClick={() => handleSocialShare("facebook")}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-blue-500/15 text-blue-400"
              }`}
            >
              Facebook
            </button>
            <button
              type="button"
              onClick={() => handleSocialShare("telegram")}
              className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                isLight ? "bg-sky-50 text-sky-700 border border-sky-200" : "bg-sky-500/15 text-sky-400"
              }`}
            >
              Telegram
            </button>
          </div>
        </div>
      </div>

      {/* 4. VISUAL TRAFFIC SOURCES & DEVICE HARDWARE ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <TrafficSourceChart />
        <DeviceBreakdownCard />
      </div>

      {/* 5. CREATE LINK MODAL */}
      <CreateLinkModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />
    </div>
  );
}

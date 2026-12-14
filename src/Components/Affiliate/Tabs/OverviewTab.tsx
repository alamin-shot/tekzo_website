"use client";
import type { MouseEvent } from "react";

import React, { useState } from "react";
import Link from "next/link";
import { useAffiliate } from "@/context/AffiliateContext";
import { Wallet, TrendingUp, Clock, ShoppingBag, Copy, Check, ArrowUpRight, ArrowRight, CheckCircle2, Percent, MousePointerClick } from "lucide-react";
import AffiliateBarCharts from "@/Components/Affiliate/Charts/AffiliateBarCharts";
import AffiliatePieCharts from "@/Components/Affiliate/Charts/AffiliatePieCharts";

export default function OverviewTab() {
  const { profile, derivedStats, orders, coupons, tracking, copyToClipboard, navigateTo, theme } = useAffiliate();
  const isLight = theme === "light";

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string, label: string) => {
    const success = await copyToClipboard(text, label);
    if (success) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    }
  };

  const recentOrders = orders.slice(0, 5);
  const activeCoupon = coupons.find((c) => c.status === "Active") || coupons[0];

  const handleNavClick = (e: MouseEvent<HTMLElement>, href: string) => {
    if (!e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigateTo(href);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 4. PRODUCT SALES REVENUE & TOP PRODUCTS PERFORMANCE CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AffiliateBarCharts />
        <AffiliatePieCharts />
      </div>

      {/* 2. KPI METRIC CARDS GRID (iOS SQUIRCLE ICONS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Available Balance */}
        <div
          className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Available Balance
              </span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(16,185,129,0.3)] ios-squircle">
                <Wallet className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              ৳{(derivedStats?.availableBalance || 0).toLocaleString()}
            </div>
          </div>
          <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
            <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>Ready for payout</span>
            <Link
              href="/affiliate-program/transactions?withdraw=true"
              onClick={(e) => handleNavClick(e, "/affiliate-program/transactions?withdraw=true")}
              className={`font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
            >
              Withdraw <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Lifetime Earnings */}
        <div
          className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Lifetime Earnings
              </span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(139,92,246,0.3)] ios-squircle">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              ৳{(derivedStats?.lifetimeEarnings || 0).toLocaleString()}
            </div>
          </div>
          <div className={`mt-4 pt-3 border-t flex items-center gap-1.5 text-xs font-medium ${
            isLight ? "border-slate-100 text-emerald-700" : "border-dash-border-subtle text-emerald-400"
          }`}>
            <CheckCircle2 className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
            <span>৳{(derivedStats?.totalPayouts || 0).toLocaleString()} paid to bank</span>
          </div>
        </div>

        {/* Pending Clearance */}
        <div
          className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Pending Clearance
              </span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(245,158,11,0.3)] ios-squircle">
                <Clock className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              ৳{(derivedStats?.pendingCommissions || 0).toLocaleString()}
            </div>
          </div>
          <div className={`mt-4 pt-3 border-t text-xs ${isLight ? "border-slate-100 text-slate-500" : "border-dash-border-subtle text-dash-text-muted"}`}>
            <span>7-day return verification window</span>
          </div>
        </div>

        {/* Referred Orders */}
        <div
          className={`rounded-3xl border p-5 sm:p-6 flex flex-col justify-between transition-all group ${
            isLight
              ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
              : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Referred Orders
              </span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-[0_4px_14px_rgba(14,165,233,0.3)] ios-squircle">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`text-2xl sm:text-3xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              {derivedStats?.totalOrdersCount || 0}
            </div>
          </div>
          <div className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
            <span className={isLight ? "text-slate-500" : "text-dash-text-muted"}>
              Conversion: {derivedStats?.conversionRate}
            </span>
            <Link
              href="/affiliate-program/orders"
              onClick={(e) => handleNavClick(e, "/affiliate-program/orders")}
              className={`font-bold hover:underline inline-flex items-center gap-0.5 cursor-pointer ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400 hover:text-sky-300"
              }`}
            >
              View <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 3. SECONDARY STATS STRIP */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <MousePointerClick className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
            <span>Total Clicks</span>
          </div>
          <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {(derivedStats?.totalClicks || 0).toLocaleString()}
          </div>
        </div>

        <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <TrendingUp className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
            <span>Conversion Rate</span>
          </div>
          <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {derivedStats?.conversionRate || "0.00%"}
          </div>
        </div>

        <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <ShoppingBag className={`w-3.5 h-3.5 ${isLight ? "text-purple-600" : "text-purple-400"}`} />
            <span>Avg. Order Value</span>
          </div>
          <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{(derivedStats?.averageOrderValue || 0).toLocaleString()}
          </div>
        </div>

        <div className={`p-4 rounded-2xl border transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]" : "bg-dash-card border-dash-border shadow-xs"
        }`}>
          <div className={`flex items-center gap-2 text-xs mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            <Percent className={`w-3.5 h-3.5 ${isLight ? "text-amber-600" : "text-amber-400"}`} />
            <span>Commission Rate</span>
          </div>
          <div className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            {profile?.commissionRate || "10% - 12%"}
          </div>
        </div>
      </div>

      {/* 5. ACTIVE PROMO SPOTLIGHT & RECENT ORDERS SPLIT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1/3: Promo Coupon Spotlight */}
        {activeCoupon && (
          <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-bold uppercase tracking-wider ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Active Promo Coupon
                </span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                  isLight
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                }`}>
                  {activeCoupon.status}
                </span>
              </div>

              <div className={`p-4 rounded-2xl border border-dashed mb-4 text-center ${
                isLight ? "bg-slate-50 border-slate-300" : "bg-dash-surface border-dash-border"
              }`}>
                <span className={`text-[11px] font-medium block mb-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                  Share this coupon for {activeCoupon.discount} discount
                </span>
                <div className={`text-xl font-mono font-black tracking-wider select-all ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}>
                  {activeCoupon.code}
                </div>
              </div>

              <div className={`space-y-2 text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                <div className="flex items-center justify-between">
                  <span>Uses:</span>
                  <strong className={isLight ? "text-slate-900 font-bold" : "text-dash-text-primary"}>
                    {activeCoupon.usesCount} orders
                  </strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Volume generated:</span>
                  <strong className={isLight ? "text-slate-900 font-bold" : "text-dash-text-primary"}>
                    ৳{(activeCoupon.totalSales || 0).toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>

            <div className={`pt-4 mt-4 border-t flex gap-2 ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
              <button
                type="button"
                onClick={() => handleCopy(activeCoupon.code, "spotlightCoupon", "Coupon Code")}
                className={`flex-1 py-2 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800"
                    : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-primary"
                }`}
              >
                {copiedKey === "spotlightCoupon" ? (
                  <>
                    <Check className={`w-3.5 h-3.5 ${isLight ? "text-emerald-600" : "text-emerald-400"}`} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className={`w-3.5 h-3.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
              <Link
                href="/affiliate-program/coupons"
                onClick={(e) => handleNavClick(e, "/affiliate-program/coupons")}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center cursor-pointer transition ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900"
                    : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
              >
                All Coupons
              </Link>
            </div>
          </div>
        )}

        {/* Right 2/3: Recent Orders Ledger */}
        <div className={`rounded-3xl border p-6 transition-all ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
        } ${activeCoupon ? "lg:col-span-2" : "lg:col-span-3"}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                Recent Attributed Orders
              </h2>
              <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Latest purchases linked to your account
              </p>
            </div>
            <Link
              href="/affiliate-program/orders"
              onClick={(e) => handleNavClick(e, "/affiliate-program/orders")}
              className={`text-xs font-bold flex items-center gap-1 cursor-pointer hover:underline ${
                isLight ? "text-sky-600 hover:text-sky-700" : "text-sky-400"
              }`}
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                  isLight ? "border-slate-200 text-slate-500" : "border-dash-border text-dash-text-muted"
                }`}>
                  <th className="pb-3 pl-2">Order ID</th>
                  <th className="pb-3">Product</th>
                  <th className="pb-3 text-right">Order Value</th>
                  <th className="pb-3 text-right">Commission</th>
                  <th className="pb-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
                {recentOrders.map((order) => (
                  <tr key={order.id} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/50"}`}>
                    <td className={`py-3 pl-2 font-mono font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {order.id}
                    </td>
                    <td className={`py-3 max-w-[180px] truncate ${isLight ? "text-slate-600" : "text-dash-text-secondary"}`}>
                      {order.product}
                    </td>
                    <td className={`py-3 text-right font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      ৳{Number(order.orderValue).toLocaleString()}
                    </td>
                    <td className={`py-3 text-right font-bold ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                      +৳{Number(order.commission).toLocaleString()}
                    </td>
                    <td className="py-3 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          order.commissionStatus === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : order.commissionStatus === "Disbursed"
                              ? isLight
                                ? "bg-sky-50 text-sky-700 border border-sky-200"
                                : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}
                      >
                        {order.commissionStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

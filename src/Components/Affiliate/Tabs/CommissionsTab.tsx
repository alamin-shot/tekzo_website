"use client";

import React, { useState, useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  AlertCircle,
  Search,
  Percent,
  Calendar,
  Info,
  BadgePercent,
} from "lucide-react";

export default function CommissionsTab() {
  const { orders, profile, theme } = useAffiliate();
  const isLight = theme === "light";

  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Derive commission records from orders
  const commissionRecords = useMemo(() => {
    return orders.map((o) => ({
      commissionId: `CMS-${o.id.replace("ORD-2026-", "")}`,
      orderId: o.id,
      date: o.formattedDate.split(",")[0],
      rawDate: o.date,
      product: o.product,
      category: o.category,
      orderValue: o.orderValue,
      commissionRate: o.commissionRate,
      commissionAmount: o.commission,
      status: o.commissionStatus,
      clearedDate: o.clearedDate || "N/A",
      referralSource: o.referralSource,
    }));
  }, [orders]);

  // Derived Commission KPI Totals
  const totals = useMemo(() => {
    const approved = commissionRecords
      .filter((c) => c.status === "Approved")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const disbursed = commissionRecords
      .filter((c) => c.status === "Disbursed")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const pending = commissionRecords
      .filter((c) => c.status === "Pending Clearance")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    const reversed = commissionRecords
      .filter((c) => c.status === "Rejected")
      .reduce((sum, c) => sum + c.commissionAmount, 0);

    return { approved, disbursed, pending, reversed };
  }, [commissionRecords]);

  // Filtering
  const filteredRecords = useMemo(() => {
    return commissionRecords.filter((rec) => {
      const matchesSearch =
        rec.commissionId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        rec.orderId.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        rec.product.toLowerCase().includes(searchTerm.toLowerCase().trim());

      const matchesStatus =
        statusFilter === "all" || rec.status.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [commissionRecords, searchTerm, statusFilter]);

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER & POLICY BANNER */}
      <div className={`rounded-3xl border p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Commission Ledger & Reconciliation
            </h2>
            <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Detailed tracking of every referral commission, holding schedule, and disbursement status
            </p>
          </div>
          <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-semibold shadow-xs ${
            isLight
              ? "bg-slate-100 border-slate-200 text-sky-700"
              : "bg-dash-surface border-dash-border text-sky-400"
          }`}>
            <Percent className="w-3.5 h-3.5" />
            <span>Tier Rate: {profile?.commissionRate || "10.0% Flat"}</span>
          </div>
        </div>

        {/* 7-Day Warranty Policy Banner */}
        <div className={`p-4 rounded-2xl border flex items-start gap-3 text-xs leading-relaxed ${
          isLight
            ? "bg-sky-50 border-sky-200 text-slate-700"
            : "bg-sky-500/10 border-sky-500/20 text-dash-text-secondary"
        }`}>
          <Info className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isLight ? "text-sky-600" : "text-sky-400"}`} />
          <div>
            <span className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Tekzo 7-Day Clearance Policy:</span> Customer gadget orders remain in <em className={`font-semibold not-italic ${isLight ? "text-amber-700" : "text-amber-400"}`}>Pending Clearance</em> for 7 days post-delivery to verify warranty inspection and exchanges. Once cleared, earnings immediately shift to <em className={`font-semibold not-italic ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>Approved</em> and become eligible for instant withdrawal.
          </div>
        </div>
      </div>

      {/* 2. SUMMARY KPI STAT CARDS (iOS SQUIRCLE ICONS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Approved for Payout</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center shadow-xs">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{totals.approved.toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Available for on-demand payout</p>
        </div>

        <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Disbursed to Bank</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white flex items-center justify-center shadow-xs">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{totals.disbursed.toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Completed disbursement cycles</p>
        </div>

        <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Pending Clearance</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-400 text-white flex items-center justify-center shadow-xs">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{totals.pending.toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Clearing after return window</p>
        </div>

        <div className={`rounded-3xl border p-5 transition hover:border-slate-300 ${
          isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs hover:border-dash-border-focus"
        }`}>
          <div className={`flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-2 ${
            isLight ? "text-slate-500" : "text-dash-text-muted"
          }`}>
            <span>Reversed / Cancelled</span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 text-white flex items-center justify-center shadow-xs">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className={`text-2xl font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            ৳{totals.reversed.toLocaleString()}
          </div>
          <p className={`text-[11px] mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>Customer returned or cancelled</p>
        </div>
      </div>

      {/* 3. LEDGER TABLE */}
      <div className={`rounded-3xl border overflow-hidden transition-all ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        {/* Table Filters */}
        <div className={`p-4 sm:p-5 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? "bg-slate-50/70 border-slate-200" : "bg-dash-surface/30 border-dash-border"
        }`}>
          <div className="relative flex-1 max-w-sm">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search commission ID, order, or product..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-white border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
            />
          </div>

          <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
            {["all", "Approved", "Pending Clearance", "Disbursed"].map((status) => {
              const isActive = statusFilter.toLowerCase() === status.toLowerCase();
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    isActive
                      ? isLight
                        ? "bg-white text-slate-900 font-bold shadow-xs border border-slate-200/80"
                        : "bg-white/[0.12] text-white font-bold shadow-xs border border-white/10"
                      : isLight
                        ? "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                        : "text-dash-text-muted hover:text-dash-text-primary hover:bg-white/[0.04]"
                  }`}
                >
                  {status === "all" ? "All" : status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b uppercase text-[10px] font-extrabold tracking-wider ${
                isLight ? "bg-slate-50/80 border-slate-200 text-slate-500" : "bg-dash-surface/50 border-dash-border text-dash-text-muted"
              }`}>
                <th className="py-3.5 pl-6">Commission ID</th>
                <th className="py-3.5 px-4">Order Ref</th>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4 text-right">Sale Total</th>
                <th className="py-3.5 px-4 text-right">Commission Rate</th>
                <th className="py-3.5 px-4 text-right">Earnings</th>
                <th className="py-3.5 pr-6 text-center">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${isLight ? "divide-slate-100" : "divide-dash-border-subtle"}`}>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={7} className={`py-12 text-center ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    No commission records match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((item) => (
                  <tr key={item.commissionId} className={`transition ${isLight ? "hover:bg-slate-50/80" : "hover:bg-dash-surface/60"}`}>
                    <td className={`py-4 pl-6 font-mono font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {item.commissionId}
                    </td>
                    <td className={`py-4 px-4 font-mono ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {item.orderId}
                    </td>
                    <td className={`py-4 px-4 max-w-[220px] truncate font-medium ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      {item.product}
                    </td>
                    <td className={`py-4 px-4 text-right font-semibold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                      ৳{Number(item.orderValue).toLocaleString()}
                    </td>
                    <td className={`py-4 px-4 text-right ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                      {item.commissionRate}
                    </td>
                    <td className={`py-4 px-4 text-right font-bold ${isLight ? "text-emerald-600 font-bold" : "text-emerald-400 font-black"}`}>
                      +৳{Number(item.commissionAmount).toLocaleString()}
                    </td>
                    <td className="py-4 pr-6 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.status === "Approved"
                            ? isLight
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : item.status === "Disbursed"
                              ? isLight
                                ? "bg-sky-50 text-sky-700 border border-sky-200"
                                : "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                              : isLight
                                ? "bg-amber-50 text-amber-700 border border-amber-200"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        }`}
                      >
                        {item.status}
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

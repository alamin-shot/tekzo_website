"use client";

import React, { useState, useMemo } from "react";
import { useAffiliate } from "@/context/AffiliateContext";
import {
  Tag,
  Copy,
  Check,
  Search,
} from "lucide-react";

export default function CouponsTab() {
  const {
    coupons,
    copyToClipboard,
    theme,
  } = useAffiliate();
  const isLight = theme === "light";

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Search & Filter
  const filteredCoupons = useMemo(() => {
    return coupons.filter((c) => {
      const matchesSearch =
        c.code.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        c.description?.toLowerCase().includes(searchTerm.toLowerCase().trim());
      const matchesStatus =
        statusFilter === "all" ||
        c.status.toLowerCase() === statusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [coupons, searchTerm, statusFilter]);

  const handleCopy = async (code: string, id: string) => {
    const ok = await copyToClipboard(code, "Coupon code");
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER BAR */}
      <div className={`rounded-3xl border p-6 transition-all space-y-4 ${
        isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className={`text-xl font-black tracking-tight ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
              Affiliate Promo Coupons
            </h2>
            <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
              Distribute exclusive discount codes to your audience with automatic purchase attribution
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className={`pt-3 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
          isLight ? "border-slate-100" : "border-dash-border-subtle"
        }`}>
          <div className="relative flex-1 max-w-sm">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              isLight ? "text-slate-400" : "text-dash-text-muted"
            }`} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search coupon code or description..."
              className={`w-full pl-9 pr-4 py-2 rounded-xl border text-xs focus:outline-none transition ${
                isLight
                  ? "bg-slate-100 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white"
                  : "bg-dash-surface border-dash-border text-dash-text-primary placeholder:text-dash-text-muted focus:border-dash-border-focus"
              }`}
            />
          </div>

          <div className={`p-1 rounded-xl border flex flex-wrap items-center gap-1 ${
            isLight ? "bg-slate-100 border-slate-200" : "bg-dash-surface border-dash-border"
          }`}>
            {["all", "Active", "Expired"].map((st) => {
              const isActive = statusFilter.toLowerCase() === st.toLowerCase();
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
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
                  {st === "all" ? "All" : st}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. COUPON CARDS GRID */}
      {filteredCoupons.length === 0 ? (
        <div className={`p-12 text-center rounded-3xl border transition ${
          isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
        }`}>
          <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mx-auto mb-3 ${
            isLight ? "bg-slate-100 border-slate-200 text-slate-400" : "bg-dash-surface border-dash-border text-dash-text-muted"
          }`}>
            <Tag className="w-6 h-6" />
          </div>
          <p className={`text-sm font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>No coupons found</p>
          <p className={`text-xs mt-1 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
            {searchTerm || statusFilter !== "all"
              ? "Try adjusting your search query or status filter."
              : "No coupons are currently active."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCoupons.map((coupon) => {
            const isActive = coupon.status === "Active";

            return (
              <div
                key={coupon.id}
                className={`rounded-3xl border p-5 transition-all flex flex-col justify-between relative overflow-hidden group ${
                  isLight
                    ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
                    : "bg-dash-card border-dash-border hover:border-dash-border-focus shadow-xs"
                }`}
              >
                {/* Top Row: Coupon Code & Status */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-xs font-mono font-black px-3 py-1 rounded-xl border tracking-wider ${
                      isLight
                        ? "text-sky-700 bg-sky-50 border-sky-200"
                        : "text-sky-400 bg-sky-500/10 border-sky-500/20"
                    }`}>
                      {coupon.code}
                    </span>

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                        isActive
                          ? isLight
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : isLight
                            ? "bg-slate-100 text-slate-600 border border-slate-200"
                            : "bg-dash-surface text-dash-text-muted border border-dash-border"
                      }`}
                    >
                      {coupon.status}
                    </span>
                  </div>

                  <h3 className={`text-sm font-bold mb-1 ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                    {coupon.discount ||
                      (coupon.discountType === "percentage"
                        ? `${coupon.discountValue}%`
                        : `৳${coupon.discountValue}`)}{" "}
                    Discount
                  </h3>
                  <p className={`text-xs leading-relaxed mb-4 ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    {coupon.description}
                  </p>

                  {/* Metrics Breakdown */}
                  <div className={`grid grid-cols-2 gap-2 p-3 rounded-2xl border text-xs mb-4 ${
                    isLight ? "bg-slate-50 border-slate-200" : "bg-dash-surface border-dash-border"
                  }`}>
                    <div>
                      <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        Min Order:
                      </span>
                      <strong className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        ৳{coupon.minOrderAmount?.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className={`text-[10px] block ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                        Total Uses:
                      </span>
                      <strong className={`font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
                        {coupon.usesCount} orders
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className={`pt-3 border-t flex items-center justify-between ${
                  isLight ? "border-slate-100" : "border-dash-border-subtle"
                }`}>
                  <span className={`text-[11px] font-medium ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                    Sales: ৳{(coupon.totalSalesGenerated || coupon.totalSales || 0).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(coupon.code, coupon.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                      copiedId === coupon.id
                        ? isLight
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                        : isLight
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200"
                          : "bg-dash-surface hover:bg-dash-card-hover text-dash-text-primary border-dash-border"
                    }`}
                  >
                    {copiedId === coupon.id ? (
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
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import {
  Tag
} from "lucide-react";
import { useCouponsTab } from "@/Components/Affiliate/Tabs/CouponsTab/hooks/useCouponsTab";
import AffiliatePromoCouponsSection from "@/Components/Affiliate/Tabs/CouponsTab/AffiliatePromoCouponsSection";
import DiscountSection from "@/Components/Affiliate/Tabs/CouponsTab/DiscountSection";

export default function CouponsTab() {
  const couponsTab = useCouponsTab();
  const { isLight, searchTerm, statusFilter, filteredCoupons, handleCopy, copiedId } = couponsTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* 1. HEADER BAR */}
      <AffiliatePromoCouponsSection couponsTab={couponsTab} />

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
        <DiscountSection
          filteredCoupons={filteredCoupons}
          isLight={isLight}
          handleCopy={handleCopy}
          copiedId={copiedId}
        />
      )}
    </div>
  );
}

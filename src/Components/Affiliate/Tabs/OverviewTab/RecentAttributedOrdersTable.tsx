import ActivePromoCouponSection from "@/Components/Affiliate/Tabs/OverviewTab/ActivePromoCouponSection";
import { Check, Copy } from "lucide-react";
import Link from "next/link";
import Right23Table from "@/Components/Affiliate/Tabs/OverviewTab/Right23Table";
import type { useOverviewTab } from "@/Components/Affiliate/Tabs/OverviewTab/hooks/useOverviewTab";

interface RecentAttributedOrdersTableProps {
  overviewTab: ReturnType<typeof useOverviewTab>;
}

export default function RecentAttributedOrdersTable({ overviewTab }: RecentAttributedOrdersTableProps) {
  const {
    activeCoupon, isLight, handleCopy, copiedKey, handleNavClick, recentOrders,
  } = overviewTab;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 1/3: Promo Coupon Spotlight */}
      {activeCoupon && (
        <div className={`rounded-3xl border p-6 flex flex-col justify-between transition-all ${
            isLight ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]" : "bg-dash-card border-dash-border shadow-xs"
          }`}>
          <ActivePromoCouponSection isLight={isLight} activeCoupon={activeCoupon} />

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
      <Right23Table
        isLight={isLight}
        activeCoupon={activeCoupon}
        handleNavClick={handleNavClick}
        recentOrders={recentOrders}
      />
    </div>
  );
}

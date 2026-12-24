import type { useOverviewTab } from "@/hooks/Affiliate/Tabs/OverviewTab/useOverviewTab";
import { formatNumber } from "@/lib/formatNumber";

type ActivePromoCouponSectionProps = Pick<
  ReturnType<typeof useOverviewTab>,
  | "isLight" | "activeCoupon"
>;

export default function ActivePromoCouponSection({ isLight, activeCoupon }: ActivePromoCouponSectionProps) {
  return (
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
            ৳{formatNumber(activeCoupon.totalSales || 0)}
          </strong>
        </div>
      </div>
    </div>
  );
}

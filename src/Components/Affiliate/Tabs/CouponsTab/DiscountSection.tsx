import TopRow from "@/Components/Affiliate/Tabs/CouponsTab/TopRow";
import { Check, Copy } from "lucide-react";
import type { useCouponsTab } from "@/hooks/Affiliate/Tabs/CouponsTab/useCouponsTab";
import { formatNumber } from "@/lib/formatNumber";

type DiscountSectionProps = Pick<
  ReturnType<typeof useCouponsTab>,
  | "filteredCoupons" | "isLight" | "handleCopy" | "copiedId"
>;

export default function DiscountSection({ filteredCoupons, isLight, handleCopy, copiedId }: DiscountSectionProps) {
  return (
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
            <TopRow isLight={isLight} coupon={coupon} isActive={isActive} />

            {/* Bottom Actions */}
            <div className={`pt-3 border-t flex items-center justify-between ${
                  isLight ? "border-slate-100" : "border-dash-border-subtle"
                }`}>
              <span className={`text-[11px] font-medium ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
                Sales: ৳{formatNumber(coupon.totalSalesGenerated || coupon.totalSales || 0)}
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
  );
}

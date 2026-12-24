import type { useCouponsTab } from "@/hooks/Affiliate/Tabs/CouponsTab/useCouponsTab";
import type { AffiliateCoupon } from "@/types/affiliate";
import { localeOpt } from "@/lib/json";

type TopRowProps = Pick<ReturnType<typeof useCouponsTab>, "isLight"> & {
  coupon: AffiliateCoupon;
  isActive: boolean;
};

export default function TopRow({ isLight, coupon, isActive }: TopRowProps) {
  return (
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
            ৳{localeOpt(coupon.minOrderAmount)}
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
  );
}

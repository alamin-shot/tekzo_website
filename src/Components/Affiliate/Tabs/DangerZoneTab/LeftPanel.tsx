import { Clock } from "lucide-react";
import type { useDangerZoneTab } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTab";
import type { AffiliateCoupon } from "@/types/affiliate";
import { formatNumber } from "@/lib/formatNumber";

type LeftPanelProps = Pick<ReturnType<typeof useDangerZoneTab>, "isLight"> & {
  coupon: AffiliateCoupon;
  isActive: boolean;
  hasExpiry: boolean;
};

export default function LeftPanel({ isLight, coupon, isActive, hasExpiry }: LeftPanelProps) {
  return (
    <div className="flex items-start gap-3 min-w-0 flex-1">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`text-xs font-mono font-black px-3 py-1 rounded-xl border tracking-wider ${
                              isLight
                                ? "bg-sky-50 text-sky-700 border-sky-200"
                                : "text-sky-400 bg-sky-500/10 border-sky-500/20"
                            }`}
          >
            {coupon.code}
          </span>

          <span
            className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                              isActive
                                ? isLight
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                                : isLight
                                ? "bg-slate-100 text-slate-600 border-slate-200"
                                : "bg-slate-500/15 text-slate-400 border-slate-500/30"
                            }`}
          >
            {coupon.status}
          </span>

          <span
            className={`text-xs font-bold ${
                              isLight ? "text-slate-900" : "text-dash-text-primary"
                            }`}
          >
            {coupon.discount ||
              (coupon.discountType === "percentage"
                ? `${coupon.discountValue}%`
                : `৳${coupon.discountValue}`)}{" "}
            Discount
          </span>
        </div>

        <p
          className={`text-xs mt-1 truncate max-w-xl ${
                            isLight ? "text-slate-600" : "text-dash-text-muted"
                          }`}
        >
          {coupon.description}
        </p>

        <div
          className={`flex flex-wrap items-center gap-2 mt-1.5 text-[11px] ${
                            isLight ? "text-slate-500" : "text-dash-text-muted"
                          }`}
        >
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-inherit" />
            <span>
              {hasExpiry
                ? `Expires: ${coupon.expiresAt}`
                : "No Expiration Date"}
            </span>
          </span>
          <span>•</span>
          <span>Uses: {coupon.usesCount || 0}</span>
          <span>•</span>
          <span>
            Sales: ৳{formatNumber(coupon.totalSalesGenerated || 0)}
          </span>
        </div>
      </div>
    </div>
  );
}

import LeftPanel from "@/Components/Affiliate/Tabs/DangerZoneTab/LeftPanel";
import { Edit3, Trash2 } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type CouponsListProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "filteredCoupons" | "isLight" | "handleOpenEditCouponModal"
  | "handleOpenDeleteSingleCoupon"
>;

export default function CouponsList({
  filteredCoupons,
  isLight,
  handleOpenEditCouponModal,
  handleOpenDeleteSingleCoupon,
}: CouponsListProps) {
  return (
    <div className="space-y-3">
      {filteredCoupons.map((coupon) => {
        const isActive = coupon.status === "Active";
        const hasExpiry = Boolean(coupon.expiresAt);

        return (
          <div
            key={coupon.id}
            className={`rounded-2xl border transition-all p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isLight
                        ? "bg-white border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-slate-300"
                        : "bg-dash-card border-dash-border hover:border-dash-border-focus"
                    }`}
          >
            {/* Left: Coupon Info */}
            <LeftPanel
              isLight={isLight}
              coupon={coupon}
              isActive={isActive}
              hasExpiry={hasExpiry}
            />

            {/* Right: Expiry Date Active Option + Delete */}
            <div
              className={`flex items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 flex-shrink-0 ${
                        isLight ? "border-slate-100" : "border-dash-border-subtle"
                      }`}
            >
              {/* Edit Coupon Button */}
              <button
                type="button"
                onClick={() => handleOpenEditCouponModal(coupon)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 hover:text-slate-900"
                            : "bg-dash-surface hover:bg-dash-card-hover border border-dash-border hover:border-dash-border-focus text-dash-text-secondary hover:text-dash-text-primary"
                        }`}
                title="Edit coupon settings, discount & expiry"
              >
                <Edit3
                  className={`w-3.5 h-3.5 ${
                            isLight ? "text-sky-600" : "text-sky-400"
                          }`}
                />
                <span>Edit Coupon</span>
              </button>

              {/* Single Coupon Delete Option */}
              <button
                type="button"
                onClick={() => handleOpenDeleteSingleCoupon(coupon)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                          isLight
                            ? "bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200"
                            : "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:border-rose-500/60"
                        }`}
                title="Delete coupon"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

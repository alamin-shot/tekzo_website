import { DiscountTypeDropdown } from "@/Components/Affiliate/Tabs/DangerZoneTab/DiscountTypeDropdown";
import type { DiscountType } from "@/types/props/affiliate";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type DiscountTypeValueFieldProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "editCouponModal" | "setEditCouponModal" | "isLight"
>;

export default function DiscountTypeValueField({ editCouponModal, setEditCouponModal, isLight }: DiscountTypeValueFieldProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <DiscountTypeDropdown
        value={editCouponModal.discountType}
        onChange={(val: DiscountType) =>
          setEditCouponModal((prev) => ({ ...prev, discountType: val }))
        }
      />

      <div>
        <label
          className={`block font-semibold mb-1 ${
                      isLight ? "text-slate-700" : "text-dash-text-secondary"
                    }`}
        >
          Value {editCouponModal.discountType === "percentage" ? "(%)" : "(৳)"}
        </label>
        <div className="relative">
          <span
            className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
          >
            {editCouponModal.discountType === "percentage" ? "%" : "৳"}
          </span>
          <input
            type="number"
            required
            value={editCouponModal.discountValue}
            onChange={(e) =>
              setEditCouponModal((prev) => ({
                ...prev,
                discountValue: e.target.value,
              }))
            }
            placeholder={
              editCouponModal.discountType === "percentage" ? "10" : "500"
            }
            className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                      }`}
          />
        </div>
      </div>
    </div>
  );
}

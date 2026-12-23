import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type MinOrderAmountFieldProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "editCouponModal" | "setEditCouponModal"
>;

export default function MinOrderAmountField({ isLight, editCouponModal, setEditCouponModal }: MinOrderAmountFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label
          className={`block font-semibold ${
                        isLight ? "text-slate-700" : "text-dash-text-secondary"
                      }`}
        >
          Min Order Amount (৳)
        </label>
        <span
          className={`text-[10px] ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
        >
          Optional
        </span>
      </div>
      <div className="relative">
        <span
          className={`absolute left-3 top-1/2 -translate-y-1/2 font-bold text-xs pointer-events-none select-none ${
                        isLight ? "text-slate-400" : "text-dash-text-muted"
                      }`}
        >
          ৳
        </span>
        <input
          type="number"
          value={editCouponModal.minOrderAmount}
          onChange={(e) =>
            setEditCouponModal((prev) => ({
              ...prev,
              minOrderAmount: e.target.value,
            }))
          }
          placeholder="e.g. 2500"
          className={`w-full pl-7 pr-3.5 py-2.5 rounded-xl border transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                        isLight
                          ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                          : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                      }`}
        />
      </div>
    </div>
  );
}

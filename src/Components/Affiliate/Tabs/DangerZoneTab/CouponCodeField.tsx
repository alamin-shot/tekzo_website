import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type CouponCodeFieldProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "editCouponModal" | "setEditCouponModal"
>;

export default function CouponCodeField({ isLight, editCouponModal, setEditCouponModal }: CouponCodeFieldProps) {
  return (
    <div>
      <label
        className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
      >
        Coupon Code
      </label>
      <input
        type="text"
        required
        value={editCouponModal.code}
        onChange={(e) =>
          setEditCouponModal((prev) => ({
            ...prev,
            code: e.target.value.toUpperCase(),
          }))
        }
        placeholder="e.g. TEKZO-SPECIAL20"
        className={`w-full px-3.5 py-2.5 rounded-xl border font-mono uppercase transition ${
                    isLight
                      ? "bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20"
                      : "bg-dash-surface border-dash-border text-dash-text-primary focus:outline-none focus:border-sky-500"
                  }`}
      />
    </div>
  );
}

import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type StatusToggleSectionProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "setEditCouponModal" | "editCouponModal"
>;

export default function StatusToggleSection({ isLight, setEditCouponModal, editCouponModal }: StatusToggleSectionProps) {
  return (
    <div>
      <label
        className={`block font-semibold mb-1 ${
                    isLight ? "text-slate-700" : "text-dash-text-secondary"
                  }`}
      >
        Coupon Status
      </label>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() =>
            setEditCouponModal((prev) => ({ ...prev, status: "Active" }))
          }
          className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      editCouponModal.status === "Active"
                        ? isLight
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-emerald-500/15 text-emerald-400 border-emerald-500/40"
                        : isLight
                        ? "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                        : "bg-dash-surface text-dash-text-muted border-dash-border"
                    }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
                        isLight ? "bg-emerald-600" : "bg-emerald-400"
                      }`}
          />
          <span>Active</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setEditCouponModal((prev) => ({ ...prev, status: "Expired" }))
          }
          className={`py-2 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      editCouponModal.status === "Expired"
                        ? isLight
                          ? "bg-slate-100 text-slate-700 border-slate-200"
                          : "bg-slate-500/20 text-slate-300 border-slate-500/40"
                        : isLight
                        ? "bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100"
                        : "bg-dash-surface text-dash-text-muted border-dash-border"
                    }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
                        isLight ? "bg-slate-400" : "bg-slate-400"
                      }`}
          />
          <span>Expired</span>
        </button>
      </div>
    </div>
  );
}

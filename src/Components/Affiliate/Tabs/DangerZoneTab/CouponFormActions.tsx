import { Loader2 } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type CouponFormActionsProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "setShowRequestCouponModal" | "createModalLoading"
>;

export default function CouponFormActions({ isLight, setShowRequestCouponModal, createModalLoading }: CouponFormActionsProps) {
  return (
    <div className={`pt-3 flex items-center justify-end gap-2 border-t ${
                isLight ? "border-slate-100" : "border-dash-border"
              }`}>
      <button
        type="button"
        onClick={() => setShowRequestCouponModal(false)}
        className={`px-4 py-2 rounded-xl border transition cursor-pointer ${
                    isLight
                      ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                      : "border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                  }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={createModalLoading}
        className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
      >
        {createModalLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
        <span>Submit & Activate</span>
      </button>
    </div>
  );
}

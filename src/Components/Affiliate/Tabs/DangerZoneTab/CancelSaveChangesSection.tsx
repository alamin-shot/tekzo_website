import { CheckCircle2 } from "lucide-react";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";

type CancelSaveChangesSectionProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "setEditCouponModal"
>;

export default function CancelSaveChangesSection({ isLight, setEditCouponModal }: CancelSaveChangesSectionProps) {
  return (
    <div
      className={`pt-3 flex items-center justify-end gap-2 border-t ${
                  isLight ? "border-slate-100" : "border-dash-border"
                }`}
    >
      <button
        type="button"
        onClick={() =>
          setEditCouponModal((prev) => ({ ...prev, isOpen: false }))
        }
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
        className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
      >
        <CheckCircle2 className="w-3.5 h-3.5" />
        <span>Save Changes</span>
      </button>
    </div>
  );
}

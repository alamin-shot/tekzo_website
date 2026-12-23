import { ShieldAlert, AlertTriangle } from "lucide-react";
import type { useAffiliateMobileDrawer } from "@/Components/Affiliate/AffiliateMobileDrawer/hooks/useAffiliateMobileDrawer";

type DangerZoneAccessSectionProps = Pick<
  ReturnType<typeof useAffiliateMobileDrawer>,
  | "isLight" | "setShowDangerModal" | "unlockDangerZone" | "navigateTo"
> & {
  onClose: () => void;
};

export default function DangerZoneAccessSection({
  isLight,
  setShowDangerModal,
  unlockDangerZone,
  navigateTo,
  onClose,
}: DangerZoneAccessSectionProps) {
  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-150 ${
          isLight ? "bg-slate-900/40" : "bg-black/80"
        }`}>
      <div className={`relative w-full max-w-md rounded-3xl border p-6 shadow-2xl space-y-4 text-left ${
            isLight ? "bg-white border-rose-200" : "bg-dash-card border-rose-500/40"
          }`}>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-900/40">
          <ShieldAlert className="w-6 h-6" />
        </div>

        <div className="text-center">
          <h3 className={`text-lg font-black ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
            Enter Danger Zone?
          </h3>
          <p className={`text-xs mt-2 leading-relaxed ${isLight ? "text-slate-600" : "text-rose-200/80"}`}>
            You are entering the high-risk management portal. Actions here can permanently delete tracking links, deactivate promo coupons, and purge promotional records.
          </p>
        </div>

        <div className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${
              isLight ? "bg-rose-50 border-rose-200 text-rose-800" : "bg-rose-500/10 border-rose-500/20 text-rose-300"
            }`}>
          <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${isLight ? "text-rose-600" : "text-rose-400"}`} />
          <span>
            <strong>Caution:</strong> Destructive operations inside cannot be reversed. Proceed only if you intend to modify or delete affiliate assets.
          </span>
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => setShowDangerModal(false)}
            className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface hover:bg-dash-card-hover border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              setShowDangerModal(false);
              unlockDangerZone();
              navigateTo("/affiliate-program/danger-zone");
              onClose();
            }}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-rose-900/30"
          >
            Enter Danger Zone
          </button>
        </div>
      </div>
    </div>
  );
}

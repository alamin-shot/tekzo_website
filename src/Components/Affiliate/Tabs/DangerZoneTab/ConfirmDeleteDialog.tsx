import { Trash2, AlertTriangle } from "lucide-react";
import type { AffiliatePromotedProduct, AffiliateCoupon } from "@/types/affiliate";
import type { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";
import type { ConfirmModalState } from "@/Components/Affiliate/Tabs/DangerZoneTab/dangerZoneTab.types";

type ConfirmDeleteDialogProps = Pick<
  ReturnType<typeof useDangerZoneTab>,
  | "isLight" | "setConfirmModal" | "handleConfirmDelete"
> & {
  confirmModal: ConfirmModalState;
};

export default function ConfirmDeleteDialog({ isLight, confirmModal, setConfirmModal, handleConfirmDelete }: ConfirmDeleteDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div
        className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl space-y-4 border ${
              isLight
                ? "bg-white border-rose-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                : "bg-dash-card border-rose-500/40"
            }`}
      >
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto border ${
                isLight
                  ? "bg-rose-50 text-rose-600 border-rose-200"
                  : "bg-rose-500/15 text-rose-400 border-rose-500/30"
              }`}
        >
          <Trash2 className="w-6 h-6" />
        </div>

        <div className="text-center">
          <h3
            className={`text-lg font-black ${
                  isLight ? "text-slate-900" : "text-dash-text-primary"
                }`}
          >
            Confirm Destruction
          </h3>
          <p
            className={`text-xs mt-2 leading-relaxed ${
                  isLight ? "text-slate-600" : "text-dash-text-muted"
                }`}
          >
            {confirmModal.scope === "product"
              ? `Are you sure you want to permanently delete "${(confirmModal.item as AffiliatePromotedProduct | null)?.productName}"? Its referral redirect link will be terminated.`
              : `Are you sure you want to permanently delete the coupon code "${(confirmModal.item as AffiliateCoupon | null)?.code}"? Customers will no longer receive discounts with this code.`}
          </p>
        </div>

        <div
          className={`p-3 rounded-2xl border text-[11px] flex items-start gap-2 ${
                isLight
                  ? "bg-rose-50 border-rose-200 text-rose-800"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-300"
              }`}
        >
          <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
          <span>
            <strong>Warning:</strong> This action is permanent and cannot be undone.
          </span>
        </div>

        <div className="flex items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() =>
              setConfirmModal({
                isOpen: false,
                scope: "product",
                item: null,
              })
            }
            className={`flex-1 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface hover:bg-dash-card-hover border border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleConfirmDelete}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold transition cursor-pointer shadow-lg shadow-rose-900/30"
          >
            Delete Now
          </button>
        </div>
      </div>
    </div>
  );
}

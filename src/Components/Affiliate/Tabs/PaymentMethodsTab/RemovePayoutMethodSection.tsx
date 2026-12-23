import { Loader2 } from "lucide-react";
import type { usePaymentMethodsTab } from "@/Components/Affiliate/Tabs/PaymentMethodsTab/hooks/usePaymentMethodsTab";

type RemovePayoutMethodSectionProps = Pick<
  ReturnType<typeof usePaymentMethodsTab>,
  | "setDeleteConfirmId" | "isLight" | "deleteLoading" | "handleDelete"
> & {
  deleteConfirmId: string;
};

export default function RemovePayoutMethodSection({
  setDeleteConfirmId,
  isLight,
  deleteLoading,
  handleDelete,
  deleteConfirmId,
}: RemovePayoutMethodSectionProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setDeleteConfirmId(null)}
      />

      <div className={`relative w-full max-w-sm rounded-3xl border p-6 shadow-2xl z-10 space-y-4 text-center ${
            isLight ? "bg-white border-slate-200" : "bg-dash-card border-dash-border"
          }`}>
        <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>
          Remove Payout Method?
        </h3>
        <p className={`text-xs ${isLight ? "text-slate-500" : "text-dash-text-muted"}`}>
          Are you sure you want to remove this account from your profile? Any active payouts currently processing will complete to this account.
        </p>

        <div className="flex gap-2 pt-2 text-xs">
          <button
            type="button"
            onClick={() => setDeleteConfirmId(null)}
            className={`flex-1 py-2.5 rounded-xl border font-semibold transition cursor-pointer ${
                  isLight
                    ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                    : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleteLoading}
            onClick={() => handleDelete(deleteConfirmId)}
            className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition cursor-pointer"
          >
            {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Remove"}
          </button>
        </div>
      </div>
    </div>
  );
}

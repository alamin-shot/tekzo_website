import { Loader2 } from "lucide-react";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

type DeleteAddressSectionProps = Pick<
  ReturnType<typeof useAddressTab>,
  | "setDeleteId" | "isLight" | "deleteLoading" | "handleDelete"
> & {
  deleteId: string;
};

export default function DeleteAddressSection({ setDeleteId, isLight, deleteLoading, handleDelete, deleteId }: DeleteAddressSectionProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />

      <div
        className={`relative w-full max-w-sm rounded-3xl p-6 shadow-2xl z-10 space-y-4 text-center ${
              isLight ? "bg-white border border-slate-200 shadow-[0_20px_50px_rgba(0,0,0,0.15)]" : "bg-dash-card border border-dash-border shadow-2xl"
            }`}
      >
        <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>Delete Address?</h3>
        <p className={`text-xs ${isLight ? "text-slate-600" : "text-dash-text-muted"}`}>Are you sure you want to remove this address from your address book?</p>

        <div className="flex gap-2 pt-2 text-xs">
          <button
            type="button"
            onClick={() => setDeleteId(null)}
            className={`flex-1 py-2.5 rounded-xl border font-semibold transition-colors cursor-pointer ${
                  isLight ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-secondary"
                }`}
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={deleteLoading}
            onClick={() => handleDelete(deleteId)}
            className="flex-1 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold transition cursor-pointer disabled:opacity-50"
          >
            {deleteLoading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

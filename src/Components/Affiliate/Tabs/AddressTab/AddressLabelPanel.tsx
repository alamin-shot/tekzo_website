import { X } from "lucide-react";
import AddressLabelForm from "@/Components/Affiliate/Tabs/AddressTab/AddressLabelForm";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

interface AddressLabelPanelProps {
  addressTab: ReturnType<typeof useAddressTab>;
}

export default function AddressLabelPanel({ addressTab }: AddressLabelPanelProps) {
  const { setModalOpen, isLight, editingId } = addressTab;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />

      <div
        className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl z-10 space-y-4 ${
              isLight ? "bg-white border border-slate-200 text-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.15)]" : "bg-dash-card border border-dash-border shadow-2xl text-dash-text-primary"
            }`}
      >
        <div className={`flex items-center justify-between border-b pb-3 ${isLight ? "border-slate-100" : "border-dash-border"}`}>
          <h3 className={`text-base font-bold ${isLight ? "text-slate-900" : "text-dash-text-primary"}`}>{editingId ? "Edit Dispatch Address" : "Add Dispatch Address"}</h3>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                  isLight ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900" : "bg-dash-surface border-dash-border text-dash-text-muted hover:text-dash-text-primary"
                }`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <AddressLabelForm addressTab={addressTab} />
      </div>
    </div>
  );
}

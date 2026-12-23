import { Loader2 } from "lucide-react";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";

type CancelSectionProps = Pick<
  ReturnType<typeof useAddressTab>,
  | "setModalOpen" | "isLight" | "loading"
>;

export default function CancelSection({ setModalOpen, isLight, loading }: CancelSectionProps) {
  return (
    <div className="pt-2 flex gap-2">
      <button
        type="button"
        onClick={() => setModalOpen(false)}
        className={`flex-1 py-2.5 rounded-xl border font-semibold transition-colors cursor-pointer ${
                    isLight ? "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200" : "bg-dash-surface border-dash-border text-dash-text-secondary font-semibold"
                  }`}
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={loading}
        className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all disabled:opacity-50"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Address"}
      </button>
    </div>
  );
}

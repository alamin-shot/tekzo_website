import { CheckCircle2, Edit2, Trash2 } from "lucide-react";
import type { useAddressTab } from "@/Components/Affiliate/Tabs/AddressTab/hooks/useAddressTab";
import type { AffiliateAddress } from "@/types/affiliate";

type BottomActionsProps = Pick<
  ReturnType<typeof useAddressTab>,
  | "isLight" | "setDefaultAddress" | "openEditModal" | "setDeleteId"
> & {
  addr: AffiliateAddress;
};

export default function BottomActions({
  isLight,
  addr,
  setDefaultAddress,
  openEditModal,
  setDeleteId,
}: BottomActionsProps) {
  return (
    <div className={`pt-3 border-t flex items-center justify-between text-xs ${isLight ? "border-slate-100" : "border-dash-border-subtle"}`}>
      {!addr.isDefaultShipping ? (
        <button
          type="button"
          onClick={() => setDefaultAddress(addr.id, "shipping")}
          className={`text-[11px] font-semibold cursor-pointer transition-colors ${isLight ? "text-slate-500 hover:text-sky-600" : "text-dash-text-muted hover:text-sky-400"}`}
        >
          Set as Default
        </button>
      ) : (
        <span className={`text-[10px] font-bold flex items-center gap-1 ${isLight ? "text-emerald-600" : "text-emerald-400"}`}>
          <CheckCircle2 className="w-3.5 h-3.5" /> Primary Dispatch
        </span>
      )}

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => openEditModal(addr)}
          className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      isLight
                        ? "bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                        : "bg-dash-surface border-dash-border hover:border-dash-border-focus text-dash-text-muted hover:text-dash-text-primary"
                    }`}
          title="Edit address"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setDeleteId(addr.id)}
          className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                      isLight
                        ? "bg-slate-100 border-slate-200 text-slate-600 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50"
                        : "bg-dash-surface border-dash-border hover:border-rose-500/50 text-dash-text-muted hover:text-rose-400"
                    }`}
          title="Delete address"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

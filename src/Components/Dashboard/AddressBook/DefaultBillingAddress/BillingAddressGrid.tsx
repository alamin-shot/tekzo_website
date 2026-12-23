import { mapList, fieldsOf, rec } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { addressLabelOf } from "@/lib/address";
import RecipientLine from "@/Components/Dashboard/AddressBook/RecipientLine";
import type { useDefaultBillingAddress } from "@/Components/Dashboard/AddressBook/DefaultBillingAddress/hooks/useDefaultBillingAddress";

type BillingAddressGridProps = Pick<
  ReturnType<typeof useDefaultBillingAddress>,
  | "addresses" | "selectedId" | "setSelectedId"
>;

export default function BillingAddressGrid({ addresses, selectedId, setSelectedId }: BillingAddressGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {mapList(addresses, (addr) => {
        const a = fieldsOf(addr);
        const isSelected = selectedId === a.id;
        return (
          <div
            key={idKey(addr)}
            onClick={() => setSelectedId(a.id)}
            className={`relative group rounded-3xl border p-6 cursor-pointer transition-all duration-200 flex flex-col justify-between shadow-sm ${
                  isSelected
                    ? "border-[#02a98e] ring-2 ring-[#02a98e]/20 bg-[#02a98e]/[0.04] dark:bg-[#02a98e]/[0.08] shadow-[#02a98e]/5"
                    : "border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] hover:border-slate-300 dark:hover:border-white/20 hover:shadow-md"
                }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-block bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-[10px] font-bold tracking-wider rounded-lg px-2.5 py-1 uppercase">
                  {addressLabelOf(addr)}
                </span>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "border-[#02a98e] bg-[#02a98e] text-white"
                          : "border-slate-300 dark:border-white/20 group-hover:border-[#02a98e]"
                      }`}
                >
                  {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {nodeOf(a.street)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {nodeOf(a.area_detail || "—")}
                </p>
                <RecipientLine address={addr} className="mt-1" />
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{nodeOf(rec(a.contact)?.phone || "No phone")}</span>
              {isSelected && (
                <span className="text-[10px] font-bold uppercase tracking-wider text-dash-accent-strong">
                  Selected
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

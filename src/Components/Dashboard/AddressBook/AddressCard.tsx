import { FiMapPin, FiEdit3, FiPhone, FiCheckCircle, FiHome, FiBriefcase } from "react-icons/fi";
import RecipientLine from "@/Components/Dashboard/AddressBook/RecipientLine";
import type { AddressCardProps } from "@/types/address";
import { fieldsOf, rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { addressLabelOf, addressTypeOf } from "@/lib/address";

const TYPE_ICON = { home: FiHome, office: FiBriefcase, other: FiMapPin };

// One saved address in the address book (Home / Office slot or an Other address).
export default function AddressCard({ address, onEdit }: AddressCardProps) {
  const addr = address;
  const Icon = TYPE_ICON[addressTypeOf(addr)];
  return (
    <div className="group bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between p-6">
      <div className="space-y-3.5">
        {/* Top tags */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 max-w-[60%]">
            <Icon size={11} className="text-slate-400 shrink-0" />
            <span className="truncate">{addressLabelOf(addr)}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {nodeOf(fieldsOf(addr).is_default_shipping && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <FiCheckCircle size={10} /> Shipping
              </span>
            ))}
            {nodeOf(fieldsOf(addr).is_default_billing && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                <FiCheckCircle size={10} /> Billing
              </span>
            ))}
          </div>
        </div>

        {/* Street address */}
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
            {nodeOf(fieldsOf(addr).street)}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{nodeOf(fieldsOf(addr).area_detail || "—")}</p>
          <RecipientLine address={addr} className="mt-1" />
        </div>

        {/* Phone */}
        {nodeOf(rec(rec(addr)?.contact)?.phone && (
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/[0.02] px-3 py-2 rounded-xl border border-slate-100 dark:border-white/5">
            <FiPhone size={13} className="text-slate-400" />
            <span className="font-semibold">{nodeOf(fieldsOf(fieldsOf(addr).contact).phone)}</span>
          </div>
        ))}
      </div>

      {/* Card Footer */}
      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 dark:text-slate-500">
          {fieldsOf(addr).thana ? `${String(fieldsOf(addr).thana)}, ` : ""}
          {nodeOf(fieldsOf(addr).postcode || "")}
        </span>
        <button
          onClick={() => onEdit(addr)}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 py-1 px-2.5 rounded-lg hover:bg-emerald-500/10 transition-colors cursor-pointer"
        >
          <FiEdit3 size={13} />
          <span>Edit</span>
        </button>
      </div>
    </div>
  );
}

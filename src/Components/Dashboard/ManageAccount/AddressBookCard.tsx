import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import { nodeOf } from "@/lib/render";
import { rec } from "@/lib/json";
import RecipientLine from "@/Components/Dashboard/AddressBook/RecipientLine";
import type { JsonRecord } from "@/types/json";

interface AddressBookCardProps {
  u: JsonRecord | undefined;
  ship: JsonRecord | undefined;
  bill: JsonRecord | undefined;
}

export default function AddressBookCard({ u, ship, bill }: AddressBookCardProps) {
  return (
    <div className="bg-white dark:bg-[#0f182c] p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs flex flex-col justify-between transition-all hover:border-slate-300 dark:hover:border-white/15">
      <div>
        <div className="flex justify-between items-center pb-5 border-b border-slate-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-xs shadow-emerald-500/20 ring-4 ring-emerald-500/10">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Default Addresses</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Shipping & billing destinations</p>
            </div>
          </div>
          <Link
            href="/dashboard/address-book"
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 flex items-center gap-1.5 text-xs font-bold transition-all bg-slate-50/60 dark:bg-white/[0.02]"
          >
            Manage
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
          <div className="p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04]">
            <span className="text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold block mb-1">Default Shipping</span>
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{nodeOf(u?.name || "Recipient")}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
              {rec(ship?.district)?.name
                ? `${rec(ship?.district)?.name} - ${rec(ship?.area)?.name || ""} - ${ship?.street || ""}`
                : "No shipping address configured"}
            </p>
            <RecipientLine address={ship} className="mt-1" />
          </div>

          <div className="p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-100 dark:border-white/[0.04]">
            <span className="text-[10px] uppercase tracking-wider text-dash-accent-strong font-bold block mb-1">Default Billing</span>
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{nodeOf(u?.name || "Recipient")}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
              {rec(bill?.district)?.name
                ? `${rec(bill?.district)?.name} - ${rec(bill?.area)?.name || ""} - ${bill?.street || ""}`
                : "Same as shipping address"}
            </p>
            <RecipientLine address={bill} className="mt-1" />
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
        <Link
          href="/dashboard/address-book"
          className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 flex items-center justify-between group transition-colors"
        >
          <span>Add or edit delivery addresses</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}

import { User, Edit2, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { nodeOf } from "@/lib/render";
import AddressBookCard from "@/app/dashboard/manage-account/_components/AddressBookCard";
import type { JsonRecord } from "@/types/json";

interface PersonalProfileSectionProps {
  u: JsonRecord | undefined;
  ship: JsonRecord | undefined;
  bill: JsonRecord | undefined;
}

export default function PersonalProfileSection({ u, ship, bill }: PersonalProfileSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Personal Profile Card */}
      <div className="bg-white dark:bg-[#0f182c] p-6 sm:p-7 rounded-3xl border border-slate-200/80 dark:border-white/[0.08] shadow-xs flex flex-col justify-between transition-all hover:border-slate-300 dark:hover:border-white/15">
        <div>
          <div className="flex justify-between items-center pb-5 border-b border-slate-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#02a98e] to-[#047a67] text-white flex items-center justify-center shadow-xs shadow-[#02a98e]/20 ring-4 ring-[#02a98e]/10">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Personal Profile</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Primary identity & contact</p>
              </div>
            </div>
            <Link
              href="/dashboard/edit-profile"
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 hover:border-[#02a98e]/40 text-dash-accent-strong hover:text-dash-accent-strong flex items-center gap-1.5 text-xs font-bold transition-all bg-slate-50/60 dark:bg-white/[0.02]"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Full Name</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{nodeOf(u?.name || "Customer Name")}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Email Address</span>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">{nodeOf(u?.email || "No email on record")}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500">Phone Number</span>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                {nodeOf(u?.phone || "No phone on record")}
                {u?.phone && u?.is_phone_verified === true ? <span className="ml-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Verified ✓</span> : null}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06]">
          <Link
            href="/dashboard/profile"
            className="text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-dash-accent-strong flex items-center justify-between group transition-colors"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              View full profile & verification status
            </span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Address Book Card */}
      <AddressBookCard u={u} ship={ship} bill={bill} />
    </div>
  );
}

import { nodeOf } from "@/lib/render";
import { lengthStrict } from "@/lib/json";
import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import type { useAddressBook } from "@/Components/Dashboard/AddressBook/hooks/useAddressBook";

type AddressBookHeaderProps = Pick<
  ReturnType<typeof useAddressBook>,
  | "loading" | "addresses" | "openNew"
>;

export default function AddressBookHeader({ loading, addresses, openNew }: AddressBookHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Address Book
          </h1>
          {!loading && (
            <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold px-2.5 py-0.5 rounded-full">
              {nodeOf(lengthStrict(addresses))} {lengthStrict(addresses) === 1 ? "address" : "addresses"}
            </span>
          )}
        </div>
        <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your delivery and billing locations for lightning fast checkouts
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <Link
          href="/dashboard/default-shipping-address"
          className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] shadow-sm hover:border-emerald-500/30 transition-all"
        >
          Default Shipping
        </Link>
        <Link
          href="/dashboard/default-billing-address"
          className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] shadow-sm hover:border-emerald-500/30 transition-all"
        >
          Default Billing
        </Link>
        <button
          onClick={() => openNew("other")}
          className="dash-btn dash-btn-primary inline-flex items-center gap-1.5 text-xs px-4 py-2"
        >
          <FiPlus size={16} />
          <span>Add Address</span>
        </button>
      </div>
    </div>
  );
}

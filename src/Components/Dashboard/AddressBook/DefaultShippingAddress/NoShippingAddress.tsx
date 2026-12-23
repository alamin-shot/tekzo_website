import { FiTruck } from "react-icons/fi";
import Link from "next/link";

export default function NoShippingAddress() {
  return (
    <div className="bg-white dark:bg-[#0f182c] rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-sm p-12 sm:p-16 text-center">
      <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto mb-4 shadow-sm">
        <FiTruck size={28} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
        No Addresses Found
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 max-w-sm mx-auto mb-6">
        Please add at least one address in your Address Book before selecting your default shipping address.
      </p>
      <Link
        href="/dashboard/address-book"
        className="dash-btn dash-btn-primary inline-flex items-center gap-2 text-xs px-7 py-3"
      >
        Go to Address Book
      </Link>
    </div>
  );
}

import Link from "next/link";
import { FiChevronLeft } from "react-icons/fi";
import { lengthStrict } from "@/lib/json";
import type { useDefaultShippingAddress } from "@/Components/Dashboard/AddressBook/DefaultShippingAddress/hooks/useDefaultShippingAddress";

type ShippingAddressHeaderProps = Pick<
  ReturnType<typeof useDefaultShippingAddress>,
  | "handleSave" | "saveLoading" | "loading" | "addresses"
>;

export default function ShippingAddressHeader({ handleSave, saveLoading, loading, addresses }: ShippingAddressHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/address-book"
          className="w-10 h-10 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0f182c] flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-colors"
          title="Back to Address Book"
        >
          <FiChevronLeft size={20} />
        </Link>
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Default Shipping Address
          </h1>
          <p className="text-xs lg:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Select your primary address for package shipments and deliveries
          </p>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saveLoading || loading || lengthStrict(addresses) === 0}
        className="dash-btn dash-btn-primary self-start sm:self-auto inline-flex items-center gap-2 text-xs px-6 py-3"
      >
        {saveLoading ? "Saving..." : "Save Default"}
      </button>
    </div>
  );
}

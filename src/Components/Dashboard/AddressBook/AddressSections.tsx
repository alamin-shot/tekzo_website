import AddressSlotCard from "@/Components/Dashboard/AddressBook/AddressSlotCard";
import AddressCard from "@/Components/Dashboard/AddressBook/AddressCard";
import { idKey } from "@/lib/render";
import { FiPlus } from "react-icons/fi";
import type { useAddressBook } from "@/Components/Dashboard/AddressBook/hooks/useAddressBook";

interface AddressSectionsProps {
  addressBook: ReturnType<typeof useAddressBook>;
}

export default function AddressSections({ addressBook }: AddressSectionsProps) {
  const { home, openNew, setEditData, office, others } = addressBook;

  return (
    <div className="space-y-8">
      {/* Home + Office: one slot each */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Home &amp; Office</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AddressSlotCard type="home" address={home} onAdd={openNew} onEdit={setEditData} />
          <AddressSlotCard type="office" address={office} onAdd={openNew} onEdit={setEditData} />
        </div>
      </section>

      {/* Other addresses: unlimited, custom names */}
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
          Other Addresses{others.length > 0 ? ` (${others.length})` : ""}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {others.map((addr) => (
            <AddressCard key={idKey(addr)} address={addr} onEdit={setEditData} />
          ))}

          {/* Add New Address Card */}
          <button
            onClick={() => openNew("other")}
            className="group rounded-3xl border-2 border-dashed border-slate-200 dark:border-white/10 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 bg-slate-50/50 dark:bg-white/[0.01] hover:bg-emerald-500/[0.02] p-8 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[200px]"
          >
            <div className="w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 flex items-center justify-center text-slate-400 dark:text-slate-400 group-hover:text-emerald-500 transition-colors shadow-sm">
              <FiPlus size={22} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                Add new address
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                Name it anything, like Mom&apos;s house or Gym
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}

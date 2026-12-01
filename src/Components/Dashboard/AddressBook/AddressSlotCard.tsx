import { FiHome, FiBriefcase, FiPlus } from "react-icons/fi";
import AddressCard from "@/Components/Dashboard/AddressBook/AddressCard";
import type { AddressSlotCardProps } from "@/types/address";

// Home / Office slot: the saved address, or an empty "Add Home address" card.
export default function AddressSlotCard({ type, address, onAdd, onEdit }: AddressSlotCardProps) {
  if (address) return <AddressCard address={address} onEdit={onEdit} />;

  const Icon = type === "home" ? FiHome : FiBriefcase;
  const name = type === "home" ? "Home" : "Office";
  return (
    <button
      onClick={() => onAdd(type)}
      className="group rounded-3xl border-2 border-dashed border-slate-200 dark:border-white/10 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 bg-slate-50/50 dark:bg-white/[0.01] hover:bg-emerald-500/[0.02] p-8 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[200px]"
    >
      <div className="relative w-12 h-12 rounded-2xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 flex items-center justify-center text-slate-400 dark:text-slate-400 group-hover:text-emerald-500 transition-colors shadow-sm">
        <Icon size={22} />
        <FiPlus size={12} className="absolute -right-1 -bottom-1 rounded-full bg-emerald-500 text-white p-0.5" />
      </div>
      <div>
        <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          Add {name} address
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">You can save one {name.toLowerCase()} address</p>
      </div>
    </button>
  );
}

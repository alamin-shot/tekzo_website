import { rec } from "@/lib/json";
import { FiX } from "react-icons/fi";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

type PopupHeaderProps = Pick<ReturnType<typeof useAddressForm>, "handleClose"> & {
  initialData: unknown;
};

export default function PopupHeader({ initialData, handleClose }: PopupHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
          {rec(initialData)?.id ? "Edit Address" : "Add New Address"}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {rec(initialData)?.id
            ? "Update your saved delivery address details."
            : "Fill in the details below to save a new delivery address."}
        </p>
      </div>
      <button
        onClick={handleClose}
        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
      >
        <FiX size={20} />
      </button>
    </div>
  );
}

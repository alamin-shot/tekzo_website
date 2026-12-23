import { TYPES } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { takenMessage } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.helpers";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

interface AddressTypePickerProps {
  addressForm: ReturnType<typeof useAddressForm>;
}

export default function AddressTypePicker({ addressForm }: AddressTypePickerProps) {
  const { form, errors, typeTaken, set, setErrors } = addressForm;

  return (
    <div className={`flex gap-3 flex-wrap ${form.type === "other" || errors.type ? "mb-4" : "mb-8"}`}>
      {TYPES.map(({ key, icon, display }) => {
        const active = form.type === key;
        const taken = typeTaken(key);
        return (
          <button
            key={key}
            type="button"
            disabled={taken}
            title={taken ? takenMessage(key) : undefined}
            onClick={() => {
              set("type", key);
              setErrors((p) => ({ ...p, type: null, label: null }));
            }}
            className={`flex items-center gap-2 border rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                    active
                      ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 shadow-sm"
                      : "border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-50 dark:hover:bg-white/[0.02]"
                  }`}
          >
            <span className="text-base">{icon}</span>
            {display}
          </button>
        );
      })}
    </div>
  );
}

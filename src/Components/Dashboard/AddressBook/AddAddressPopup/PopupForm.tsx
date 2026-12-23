import PopupHeader from "@/Components/Dashboard/AddressBook/AddAddressPopup/PopupHeader";
import LocationFields from "@/Components/Dashboard/AddressBook/AddAddressPopup/LocationFields";
import PostalStreetFields from "@/Components/Dashboard/AddressBook/AddAddressPopup/PostalStreetFields";
import RecipientFields from "@/Components/Dashboard/AddressBook/AddAddressPopup/RecipientFields";
import { nodeOf } from "@/lib/render";
import AddressTypePicker from "@/Components/Dashboard/AddressBook/AddAddressPopup/AddressTypePicker";
import CustomLabelField from "@/Components/Dashboard/AddressBook/AddAddressPopup/CustomLabelField";
import PopupActions from "@/Components/Dashboard/AddressBook/AddAddressPopup/PopupActions";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

interface PopupFormProps {
  addressForm: ReturnType<typeof useAddressForm>;
  initialData: unknown;
}

export default function PopupForm({ addressForm, initialData }: PopupFormProps) {
  const {
    handleClose, form, set, errors, setErrors, handleSave, saveLoading,
  } = addressForm;

  return (
    <div className="p-6 md:p-8">
      {/* Header & Close button */}
      <PopupHeader initialData={initialData} handleClose={handleClose} />

      {/* District + Area + Thana */}
      <LocationFields addressForm={addressForm} />

      {/* Postal Code + Street */}
      <PostalStreetFields
        form={form}
        set={set}
        errors={errors}
        setErrors={setErrors}
      />

      {/* Deliver to someone else (UPD-005) */}
      <label className="flex items-center gap-2.5 mb-4 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={form.forSomeoneElse}
          onChange={(e) => {
            set("forSomeoneElse", e.target.checked);
            setErrors((p) => ({ ...p, recipient_name: null, recipient_phone: null }));
          }}
          className="w-4 h-4 accent-emerald-500"
        />
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">This order is for someone else</span>
      </label>
      {form.forSomeoneElse && (
        <RecipientFields
          errors={errors}
          form={form}
          set={set}
          setErrors={setErrors}
        />
      )}
      {nodeOf(errors.general && <p className="text-xs text-rose-500 mb-4">{nodeOf(errors.general)}</p>)}

      <div className="h-px bg-slate-100 dark:bg-white/5 mb-5" />

      {/* Label selector */}
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
        Address Type Label
      </p>
      <AddressTypePicker addressForm={addressForm} />
      {nodeOf(errors.type && <p className="text-xs text-rose-500 mb-4">{nodeOf(errors.type)}</p>)}
      {form.type === "other" && (
        <CustomLabelField
          errors={errors}
          form={form}
          set={set}
          setErrors={setErrors}
        />
      )}

      {/* Actions */}
      <PopupActions
        handleClose={handleClose}
        handleSave={handleSave}
        saveLoading={saveLoading}
      />
    </div>
  );
}

import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

type PopupActionsProps = Pick<
  ReturnType<typeof useAddressForm>,
  | "handleClose" | "handleSave" | "saveLoading"
>;

export default function PopupActions({ handleClose, handleSave, saveLoading }: PopupActionsProps) {
  return (
    <div className="flex justify-end gap-3 pt-2">
      <button
        onClick={handleClose}
        className="dash-btn dash-btn-secondary text-xs px-6 py-2.5"
      >
        Cancel
      </button>
      <button
        onClick={handleSave}
        disabled={saveLoading}
        className="dash-btn dash-btn-primary text-xs px-7 py-2.5"
      >
        {saveLoading ? "Saving..." : "Save Address"}
      </button>
    </div>
  );
}

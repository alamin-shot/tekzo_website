"use client";

import type { AddAddressPopupProps } from "@/types/props/dashboard";
import { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";
import PopupForm from "@/Components/Dashboard/AddressBook/AddAddressPopup/PopupForm";

export default function AddAddressPopup({
  onClose,
  onSave,
  initialData = null,
  takenTypes = [],
  defaultType,
}: AddAddressPopupProps) {
  const addressForm = useAddressForm({ initialData, takenTypes, defaultType, onClose, onSave });
  const { overlayBase, visible, handleClose, boxBase } = addressForm;

  return (
    <div
      className={`${overlayBase} ${visible ? "opacity-100" : "opacity-0"}`}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div
        className={`${boxBase} ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"}`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 rounded-t-3xl" />

        <PopupForm addressForm={addressForm} initialData={initialData} />
      </div>
    </div>
  );
}

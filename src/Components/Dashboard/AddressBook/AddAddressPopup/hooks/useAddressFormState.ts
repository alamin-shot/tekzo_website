import { useState } from "react";
import type { AddressForm } from "@/types/props/dashboard";
import { initialForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import type { AddressType } from "@/types/address";

export function useAddressFormState() {
  const [form, setForm] = useState<AddressForm>(initialForm);
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<Record<string, unknown>>({});
  const [saveLoading, setSaveLoading] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  // Type the address had when the modal opened (an existing Home / Office keeps its slot).
  const [originalType, setOriginalType] = useState<AddressType | null>(null);

  const [districts, setDistricts] = useState<unknown>([]);
  const [areas, setAreas] = useState<unknown>([]);
  const [districtsLoading, setDistrictsLoading] = useState(true);
  const [areasLoading, setAreasLoading] = useState(false);

  return {
    setDistrictsLoading, setDistricts, form, setAreas, setAreasLoading, isEditMode, areas,
    setForm, setVisible, setOriginalType, setIsEditMode, districts, setErrors,
    originalType, setSaveLoading, visible, errors, districtsLoading, areasLoading,
    saveLoading,
  };
}

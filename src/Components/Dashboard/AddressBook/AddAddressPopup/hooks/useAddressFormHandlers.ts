import { useEffect, type ChangeEvent } from "react";
import { rec, findList, fieldsOf } from "@/lib/json";
import {
  TYPES,
  initialForm,
} from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { addressTypeOf } from "@/lib/address";
import { strOf } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.helpers";
import type { AddressForm } from "@/types/props/dashboard";
import type { AddressType } from "@/types/address";
import type { useAddressFormState } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressFormState";

interface UseAddressFormHandlersParams {
  addressFormState: ReturnType<typeof useAddressFormState>;
  initialData: unknown;
  takenTypes: AddressType[];
  defaultType: AddressType | undefined;
  onClose: () => void;
}

export function useAddressFormHandlers({ addressFormState, initialData, takenTypes, defaultType, onClose }: UseAddressFormHandlersParams) {
  const {
    setForm, setOriginalType, setIsEditMode, setVisible, districts, setErrors, areas,
    originalType,
  } = addressFormState;

  // ✅ Edit mode এ form populate
  useEffect(() => {
    const ini = rec(initialData);
    if (!initialData || !ini?.id) {
      // New address: the requested slot, else the first one still free (Other is always free).
      const free = TYPES.map((t) => t.key).filter((k) => k === "other" || !takenTypes.includes(k));
      const start = defaultType && free.includes(defaultType) ? defaultType : (free[0] ?? "other");
      setForm({ ...initialForm, type: start });
      setOriginalType(null);
      setIsEditMode(false);
      return;
    }
    const type = addressTypeOf(ini);
    setOriginalType(type);
    setIsEditMode(true);
    setForm({
      ...initialForm,
      district_id: ini.district_id || "",
      area_id: ini.area_id || "",
      thana: rec(ini.area)?.thana || "",
      postcode: rec(ini.area)?.postcode || "",
      street: ini.street || "",
      type,
      label: type === "other" && strOf(ini.label).toLowerCase() !== "others" ? strOf(ini.label) : "",
      forSomeoneElse: Boolean(ini.recipient_name),
      recipient_name: ini.recipient_name || "",
      recipient_phone: ini.recipient_phone || "",
    });
    // takenTypes / defaultType are read once, when the modal opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialData]);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 260);
  };

  const set = (field: keyof AddressForm, value: unknown) => setForm((p) => ({ ...p, [field]: value }));

  const handleDistrictChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selected = rec(findList(districts, (d) => fieldsOf(d).id == e.target.value));
    setIsEditMode(false);
    setForm((p) => ({
      ...p,
      district_id: selected?.id || "",
      district_name: selected?.name || "",
      area_id: "",
      area_name: "",
      thana: "",
      postcode: "",
    }));
    setErrors((p) => ({ ...p, district_id: null }));
  };

  const handleAreaChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selected = rec(findList(areas, (a) => fieldsOf(a).id == e.target.value));
    setForm((p) => ({
      ...p,
      area_id: selected?.id || "",
      area_name: selected?.name || "",
      thana: selected?.thana || "",
      postcode: selected?.postcode || "",
    }));
    setErrors((p) => ({ ...p, area_id: null }));
  };

  // Home / Office are one each; the address being edited may keep its own slot.
  const typeTaken = (key: AddressType): boolean => key !== "other" && takenTypes.includes(key) && originalType !== key;

  return { typeTaken, handleClose, handleDistrictChange, handleAreaChange, set };
}

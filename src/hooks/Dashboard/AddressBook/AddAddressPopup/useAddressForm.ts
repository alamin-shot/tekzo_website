import { useAddressFormState } from "@/hooks/Dashboard/AddressBook/AddAddressPopup/useAddressFormState";
import { useAddAddressPopupEffects } from "@/hooks/Dashboard/AddressBook/AddAddressPopup/useAddAddressPopupEffects";
import { useAddressFormHandlers } from "@/hooks/Dashboard/AddressBook/AddAddressPopup/useAddressFormHandlers";
import { useAddressFormSave } from "@/hooks/Dashboard/AddressBook/AddAddressPopup/useAddressFormSave";
import type { AddressType } from "@/types/address";
import type { AddressSavePayload } from "@/types/props/dashboard";

interface UseAddressFormParams {
  initialData: unknown;
  takenTypes: AddressType[];
  defaultType: AddressType | undefined;
  onClose: () => void;
  onSave: (payload: AddressSavePayload) => Promise<void>;
}

export function useAddressForm({ initialData, takenTypes, defaultType, onClose, onSave }: UseAddressFormParams) {
  const addressFormState = useAddressFormState();
  const {
    form, areas, districts, setErrors, setSaveLoading, visible, errors, districtsLoading,
    areasLoading, saveLoading,
  } = addressFormState;

  useAddAddressPopupEffects({ addressFormState, initialData });

  const { typeTaken, handleClose, handleDistrictChange, handleAreaChange, set } = useAddressFormHandlers({ addressFormState, initialData, takenTypes, defaultType, onClose });

  const { overlayBase, boxBase, handleSave } = useAddressFormSave({ form, typeTaken, setErrors, setSaveLoading, onSave });

  return {
    overlayBase, visible, handleClose, boxBase, errors, districtsLoading, form,
    handleDistrictChange, districts, handleAreaChange, areasLoading, areas, set, setErrors,
    typeTaken, handleSave, saveLoading,
  };
}

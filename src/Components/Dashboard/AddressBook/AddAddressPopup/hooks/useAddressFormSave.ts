import { fieldsOf } from "@/lib/json";
import { LABEL_MAX } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { checkBdPhone } from "@/lib/address";
import {
  strOf,
  takenMessage,
} from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.helpers";
import { fieldErrorOf, apiErrorMessage } from "@/lib/http/apiErrorMessage";
import type { useAddressFormState } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressFormState";
import type { useAddressFormHandlers } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressFormHandlers";
import type { AddressSavePayload } from "@/types/props/dashboard";

type UseAddressFormSaveParams = Pick<
  ReturnType<typeof useAddressFormState>,
  | "form" | "setErrors" | "setSaveLoading"
> & Pick<ReturnType<typeof useAddressFormHandlers>, "typeTaken"> & {
  onSave: (payload: AddressSavePayload) => Promise<void>;
};

export function useAddressFormSave({ form, typeTaken, setErrors, setSaveLoading, onSave }: UseAddressFormSaveParams) {
  const validate = () => {
    const required = {
      district_id: "District",
      area_id: "Upazila / Area",
      street: "Street Address",
    };
    // UPD-005: a recipient is required when the order is for someone else
    const forOther = form.forSomeoneElse
      ? { recipient_name: "Recipient name", recipient_phone: "Recipient phone" }
      : {};
    const named = form.type === "other" ? { label: "Address name" } : {};
    const next: Record<string, string> = {};
    Object.entries({ ...required, ...named, ...forOther }).forEach(([k, label]) => {
      const value = fieldsOf(form)[k];
      if (!(value === null || value === undefined ? undefined : String(value).trim())) next[k] = `${label} is required`;
    });
    if (form.type === "other" && form.label.trim().length > LABEL_MAX) next.label = `Address name can be at most ${LABEL_MAX} characters`;
    if (form.forSomeoneElse && !next.recipient_phone) {
      const phone = checkBdPhone(strOf(form.recipient_phone));
      if (!phone.ok) next.recipient_phone = phone.error;
    }
    if (typeTaken(form.type)) next.type = takenMessage(form.type);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const phoneOf = (v: unknown): string => {
    const phone = checkBdPhone(strOf(v));
    return phone.ok ? phone.normalized : strOf(v).trim();
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaveLoading(true);
    try {
      await onSave({
        new_district_id: form.district_id,
        area_id: form.area_id,
        thana: form.thana,
        postcode: form.postcode,
        street: form.street,
        type: form.type,
        label: form.type === "home" ? "Home" : form.type === "office" ? "Office" : form.label.trim(),
        // null clears a saved recipient on edit
        recipient_name: form.forSomeoneElse ? strOf(form.recipient_name).trim() : null,
        recipient_phone: form.forSomeoneElse ? phoneOf(form.recipient_phone) : null,
      });
    } catch (err) {
      // 422: show the backend's field messages next to their inputs
      const fieldMessages: Record<string, string> = {};
      // 422 without `errors` (e.g. a duplicate Home / Office race) falls through to the top-level message.
      for (const key of ["type", "label", "recipient_name", "recipient_phone", "street", "area_id", "new_district_id"]) {
        const message = fieldErrorOf(err, key);
        if (message) fieldMessages[key === "new_district_id" ? "district_id" : key] = message;
      }
      setErrors((p) => ({ ...p, ...fieldMessages, general: Object.keys(fieldMessages).length ? null : apiErrorMessage(err, "Failed to save the address.") }));
    } finally {
      setSaveLoading(false);
    }
  };

  const overlayBase =
    "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md transition-opacity duration-250";
  const boxBase =
    "relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#0f182c] border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl transition-all duration-[260ms]";

  return { overlayBase, boxBase, handleSave };
}

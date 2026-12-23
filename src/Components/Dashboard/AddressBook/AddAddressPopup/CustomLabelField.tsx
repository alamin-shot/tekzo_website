import { Field } from "@/Components/Dashboard/AddressBook/AddAddressPopup/Field";
import {
  inputCls,
  LABEL_MAX,
} from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { nodeOf } from "@/lib/render";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

type CustomLabelFieldProps = Pick<
  ReturnType<typeof useAddressForm>,
  | "errors" | "form" | "set" | "setErrors"
>;

export default function CustomLabelField({ errors, form, set, setErrors }: CustomLabelFieldProps) {
  return (
    <div className="mb-8">
      <Field label="Address Name" required>
        <input
          className={`${inputCls} ${errors.label ? "border-rose-400 focus:ring-rose-100" : ""}`}
          placeholder="e.g. Mom's house, Gym"
          maxLength={LABEL_MAX}
          value={form.label}
          onChange={(e) => {
            set("label", e.target.value);
            setErrors((p) => ({ ...p, label: null }));
          }}
        />
        {nodeOf(errors.label && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.label)}</p>)}
      </Field>
    </div>
  );
}

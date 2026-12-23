import { Field } from "@/Components/Dashboard/AddressBook/AddAddressPopup/Field";
import { inputCls } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { inputValue, nodeOf } from "@/lib/render";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

type RecipientFieldsProps = Pick<
  ReturnType<typeof useAddressForm>,
  | "errors" | "form" | "set" | "setErrors"
>;

export default function RecipientFields({ errors, form, set, setErrors }: RecipientFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <Field label="Recipient Name" required>
        <input
          className={`${inputCls} ${errors.recipient_name ? "border-rose-400 focus:ring-rose-100" : ""}`}
          placeholder="Who will receive the order"
          value={inputValue(form.recipient_name)}
          onChange={(e) => {
            set("recipient_name", e.target.value);
            setErrors((p) => ({ ...p, recipient_name: null }));
          }}
        />
        {nodeOf(errors.recipient_name && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.recipient_name)}</p>)}
      </Field>
      <Field label="Recipient Phone" required>
        <input
          type="tel"
          className={`${inputCls} ${errors.recipient_phone ? "border-rose-400 focus:ring-rose-100" : ""}`}
          placeholder="01XXXXXXXXX"
          value={inputValue(form.recipient_phone)}
          onChange={(e) => {
            set("recipient_phone", e.target.value);
            setErrors((p) => ({ ...p, recipient_phone: null }));
          }}
        />
        {nodeOf(errors.recipient_phone && <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.recipient_phone)}</p>)}
      </Field>
    </div>
  );
}

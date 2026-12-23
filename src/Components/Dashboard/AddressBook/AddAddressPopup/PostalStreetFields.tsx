import { Field } from "@/Components/Dashboard/AddressBook/AddAddressPopup/Field";
import { inputCls } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { inputValue, nodeOf } from "@/lib/render";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

type PostalStreetFieldsProps = Pick<
  ReturnType<typeof useAddressForm>,
  | "form" | "set" | "errors" | "setErrors"
>;

export default function PostalStreetFields({ form, set, errors, setErrors }: PostalStreetFieldsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {/* Postcode */}
      <Field label="Postal Code">
        <input
          className={inputCls}
          placeholder="Enter postal code"
          value={inputValue(form.postcode)}
          onChange={(e) => set("postcode", e.target.value)}
        />
      </Field>

      {/* Street */}
      <div className="sm:col-span-2">
        <Field label="Street Address" required>
          <input
            className={`${inputCls} ${errors.street ? "border-rose-400 focus:ring-rose-100" : ""}`}
            placeholder="House, road, landmark details"
            value={inputValue(form.street)}
            onChange={(e) => {
              set("street", e.target.value);
              setErrors((p) => ({ ...p, street: null }));
            }}
          />
          {nodeOf(errors.street && (
            <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.street)}</p>
          ))}
        </Field>
      </div>
    </div>
  );
}

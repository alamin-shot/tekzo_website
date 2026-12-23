import { Field } from "@/Components/Dashboard/AddressBook/AddAddressPopup/Field";
import { inputCls } from "@/Components/Dashboard/AddressBook/AddAddressPopup/addAddressPopup.data";
import { inputValue, idKey, nodeOf } from "@/lib/render";
import { mapList, fieldsOf } from "@/lib/json";
import type { useAddressForm } from "@/Components/Dashboard/AddressBook/AddAddressPopup/hooks/useAddressForm";

interface LocationFieldsProps {
  addressForm: ReturnType<typeof useAddressForm>;
}

export default function LocationFields({ addressForm }: LocationFieldsProps) {
  const {
    errors, districtsLoading, form, handleDistrictChange, districts, handleAreaChange,
    areasLoading, areas, set,
  } = addressForm;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
      {/* District */}
      <Field label="District" required>
        <div className="relative">
          <select
            className={`${inputCls} appearance-none pr-8 ${errors.district_id ? "border-rose-400 focus:ring-rose-100" : ""} ${districtsLoading ? "opacity-50" : ""}`}
            value={inputValue(form.district_id)}
            onChange={handleDistrictChange}
            disabled={districtsLoading}
          >
            <option value="" className="dark:bg-[#0f182c]">
              {districtsLoading ? "Loading..." : "Select District"}
            </option>
            {mapList(districts, (d) => (
              <option key={idKey(d)} value={inputValue(fieldsOf(d).id)} className="dark:bg-[#0f182c]">
                {nodeOf(fieldsOf(d).name)}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
            ▾
          </span>
        </div>
        {nodeOf(errors.district_id && (
          <p className="text-xs text-rose-500 mt-0.5">
            {nodeOf(errors.district_id)}
          </p>
        ))}
      </Field>

      {/* Area */}
      <Field label="Upazila / Area" required>
        <div className="relative">
          <select
            className={`${inputCls} appearance-none pr-8 disabled:opacity-50 ${errors.area_id ? "border-rose-400 focus:ring-rose-100" : ""}`}
            value={inputValue(form.area_id)}
            onChange={handleAreaChange}
            disabled={!form.district_id || areasLoading}
          >
            <option value="" className="dark:bg-[#0f182c]">
              {areasLoading ? "Loading..." : "Select Area"}
            </option>
            {mapList(areas, (a) => (
              <option key={idKey(a)} value={inputValue(fieldsOf(a).id)} className="dark:bg-[#0f182c]">
                {nodeOf(fieldsOf(a).name)}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
            ▾
          </span>
        </div>
        {nodeOf(errors.area_id && (
          <p className="text-xs text-rose-500 mt-0.5">{nodeOf(errors.area_id)}</p>
        ))}
      </Field>

      {/* Thana */}
      <Field label="Thana">
        <input
          className={inputCls}
          placeholder="Enter thana"
          value={inputValue(form.thana)}
          onChange={(e) => set("thana", e.target.value)}
        />
      </Field>
    </div>
  );
}

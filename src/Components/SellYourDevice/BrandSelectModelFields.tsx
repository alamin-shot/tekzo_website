import { Label } from "@/Components/SellYourDevice/Label";
import { selectCls, inputCls } from "@/Components/SellYourDevice/sellYourDevice.helpers";
import { inputValue, idKey, nodeOf } from "@/lib/render";
import { mapList, fieldsOf } from "@/lib/json";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type BrandSelectModelFieldsProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange"
> & {
  brands: unknown;
};

export default function BrandSelectModelFields({ errors, form, handleChange, brands }: BrandSelectModelFieldsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div id="field-brand_id">
        <Label>Brand</Label>
        <div className="relative">
          <select
            className={selectCls(errors, "brand_id")}
            value={inputValue(form.brand_id)}
            onChange={(e) => handleChange("brand_id", e.target.value)}
          >
            <option value="">Select</option>
            {mapList(brands, (b) => (
              <option key={idKey(b)} value={inputValue(fieldsOf(b).id)}>
                {nodeOf(fieldsOf(b).name)}
              </option>
            ))}
          </select>
          <span className="absolute right-3 top-3 text-gray-400 pointer-events-none text-xs">
            ▼
          </span>
        </div>
        <FieldError msg={errors.brand_id} />
      </div>
      <div id="field-model">
        <Label required>Model</Label>
        <input
          type="text"
          placeholder="e.g. Galaxy S23 Ultra"
          className={inputCls(errors, "model")}
          value={inputValue(form.model)}
          onChange={(e) => handleChange("model", e.target.value)}
        />
        <FieldError msg={errors.model} />
      </div>
    </div>
  );
}

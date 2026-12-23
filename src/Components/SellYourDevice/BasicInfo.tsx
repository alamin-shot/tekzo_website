import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { Label } from "@/Components/SellYourDevice/Label";
import { inputCls, selectCls } from "@/Components/SellYourDevice/sellYourDevice.helpers";
import { inputValue, nodeOf, keyFrom, idKey } from "@/lib/render";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import { lengthStrict, mapList, fieldsOf } from "@/lib/json";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type BasicInfoProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange" | "flatCategories"
> & {
  districts: unknown;
};

export default function BasicInfo({ errors, form, handleChange, flatCategories, districts }: BasicInfoProps) {
  return (
    <SectionCard title="Basic Information" icon="📋">
      <div className="space-y-4">
        <div id="field-ad_title">
          <Label required>Ad Title</Label>
          <input
            type="text"
            placeholder="e.g. Samsung Galaxy S23 Ultra – 256GB Black"
            className={inputCls(errors, "ad_title")}
            value={inputValue(form.ad_title)}
            onChange={(e) => handleChange("ad_title", e.target.value)}
            maxLength={120}
          />
          <div className="flex justify-between">
            <FieldError msg={errors.ad_title} />
            <span className="text-xs text-gray-300 mt-1 ml-auto">
              {nodeOf(lengthStrict(form.ad_title))}/120
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div id="field-category_id">
            <Label required>Category</Label>
            <div className="relative">
              <select
                className={selectCls(errors, "category_id")}
                value={inputValue(form.category_id)}
                onChange={(e) =>
                  handleChange("category_id", e.target.value)
                }
              >
                <option value="">Select</option>
                {flatCategories.map((c) => (
                  <option key={keyFrom(c.id)} value={inputValue(c.id)}>
                    {c.label}
                  </option>
                ))}
              </select>
              <span className="absolute right-3 top-3 text-gray-400 pointer-events-none text-xs">
                ▼
              </span>
            </div>
            <FieldError msg={errors.category_id} />
          </div>
          <div id="field-new_district_id">
            <Label>Location</Label>
            <div className="relative">
              <select
                className={selectCls(errors, "new_district_id")}
                value={inputValue(form.new_district_id)}
                onChange={(e) =>
                  handleChange("new_district_id", e.target.value)
                }
              >
                <option value="">District</option>
                {mapList(districts, (d) => (
                  <option key={idKey(d)} value={inputValue(fieldsOf(d).id)}>
                    {nodeOf(fieldsOf(d).name)}
                  </option>
                ))}
              </select>
              <span className="absolute right-3 top-3 text-gray-400 pointer-events-none text-xs">
                ▼
              </span>
            </div>
            <FieldError msg={errors.new_district_id} />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

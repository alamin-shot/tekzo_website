import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import BrandSelectModelFields from "@/Components/SellYourDevice/BrandSelectModelFields";
import { Label } from "@/Components/SellYourDevice/Label";
import {
  CONDITIONS,
  PRIMARY,
  RAM_OPTIONS,
  ROM_OPTIONS,
  COLORS,
} from "@/Components/SellYourDevice/sellYourDevice.data";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import type { SellSpecSelect } from "@/types/props/product";
import { selectCls } from "@/Components/SellYourDevice/sellYourDevice.helpers";
import { inputValue } from "@/lib/render";
import ExchangeToggleSection from "@/Components/SellYourDevice/ExchangeToggleSection";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type DeviceDetailsProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange"
> & {
  brands: unknown;
};

export default function DeviceDetails({ errors, form, handleChange, brands }: DeviceDetailsProps) {
  return (
    <SectionCard title="Device Details" icon="📱">
      <div className="space-y-4">
        <BrandSelectModelFields
          errors={errors}
          form={form}
          handleChange={handleChange}
          brands={brands}
        />

        <div id="field-condition">
          <Label required>Condition</Label>
          <div className="flex flex-wrap gap-2">
            {CONDITIONS.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => handleChange("condition", c.value)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border transition"
                style={
                  form.condition === c.value
                    ? {
                        background: PRIMARY,
                        color: "#fff",
                        borderColor: PRIMARY,
                      }
                    : {
                        background: "#fff",
                        color: "#6b7280",
                        borderColor: "#e5e7eb",
                      }
                }
              >
                {c.label}
              </button>
            ))}
          </div>
          <FieldError msg={errors.condition} />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {([
            { label: "RAM", field: "ram", options: RAM_OPTIONS },
            { label: "Storage", field: "storage", options: ROM_OPTIONS },
            { label: "Color", field: "color", options: COLORS },
          ] satisfies SellSpecSelect[]).map(({ label, field, options }) => (
            <div key={field}>
              <Label>{label}</Label>
              <div className="relative">
                <select
                  className={selectCls(errors, field)}
                  value={inputValue(form[field])}
                  onChange={(e) => handleChange(field, e.target.value)}
                >
                  <option value="">Select</option>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
                <span className="absolute right-2 top-3 text-gray-400 pointer-events-none text-xs">
                  ▼
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Exchange toggle */}
        <ExchangeToggleSection form={form} handleChange={handleChange} />
      </div>
    </SectionCard>
  );
}

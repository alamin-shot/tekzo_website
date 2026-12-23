import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { Label } from "@/Components/SellYourDevice/Label";
import { inputValue } from "@/lib/render";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import { SECONDARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type PricingFieldProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange"
>;

export default function PricingField({ errors, form, handleChange }: PricingFieldProps) {
  return (
    <SectionCard title="Price" icon="💰">
      <div className="space-y-4">
        <div id="field-asking_price">
          <Label required>Asking Price (BDT)</Label>
          <div className="relative">
            <span className="absolute left-3.5 top-2.5 text-gray-500 text-sm font-semibold">
              ৳
            </span>
            <input
              type="number"
              placeholder="0"
              min="0"
              className={`w-full pl-8 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-800 bg-white outline-none transition focus:ring-2 ${
                    errors.asking_price
                      ? "border-red-400 focus:ring-red-200"
                      : "border-gray-200 focus:ring-orange-100"
                  }`}
              value={inputValue(form.asking_price)}
              onChange={(e) =>
                handleChange("asking_price", e.target.value)
              }
            />
          </div>
          <FieldError msg={errors.asking_price} />
        </div>

        <label className="flex items-center gap-3 cursor-pointer select-none">
          <div
            className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
            style={{
              background: form.is_negotiable ? SECONDARY : "#d1d5db",
            }}
            onClick={() =>
              handleChange("is_negotiable", !form.is_negotiable)
            }
          >
            <span
              className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
              style={{
                transform: form.is_negotiable
                  ? "translateX(20px)"
                  : "translateX(0)",
              }}
            />
          </div>
          <span className="text-sm text-gray-700 font-medium">
            Price is negotiable
          </span>
          {form.is_negotiable && (
            <span
              className="text-xs px-2 py-0.5 rounded-full text-white"
              style={{ background: SECONDARY }}
            >
              Negotiable
            </span>
          )}
        </label>
      </div>
    </SectionCard>
  );
}

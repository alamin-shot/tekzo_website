import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { Label } from "@/Components/SellYourDevice/Label";
import { inputValue } from "@/lib/render";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type ContactFieldProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange"
>;

export default function ContactField({ errors, form, handleChange }: ContactFieldProps) {
  return (
    <SectionCard title="Contact Information" icon="📞">
      <div id="field-phone_number">
        <Label required>Phone Number</Label>
        <div className="relative">
          <span className="absolute left-3.5 top-2.5 text-gray-400 text-sm">
            🇧🇩
          </span>
          <input
            type="tel"
            placeholder="+880 1X XX XXXXXX"
            className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl border text-sm text-gray-800 bg-white outline-none transition focus:ring-2 ${
                  errors.phone_number
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-200 focus:ring-orange-100"
                }`}
            value={inputValue(form.phone_number)}
            onChange={(e) =>
              handleChange("phone_number", e.target.value)
            }
          />
        </div>
        <FieldError msg={errors.phone_number} />
        <p className="text-xs text-gray-400 mt-1.5">
          Buyers will contact you on this number
        </p>
      </div>
    </SectionCard>
  );
}

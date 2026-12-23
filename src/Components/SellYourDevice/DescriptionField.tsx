import { SectionCard } from "@/Components/SellYourDevice/SectionCard";
import { Label } from "@/Components/SellYourDevice/Label";
import { inputValue, nodeOf } from "@/lib/render";
import { FieldError } from "@/Components/SellYourDevice/FieldError";
import { lengthStrict } from "@/lib/json";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type DescriptionFieldProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "errors" | "form" | "handleChange"
>;

export default function DescriptionField({ errors, form, handleChange }: DescriptionFieldProps) {
  return (
    <SectionCard title="Description" icon="📝">
      <div id="field-description">
        <Label required>Tell buyers about your device</Label>
        <textarea
          rows={5}
          placeholder="Describe the condition, usage history, included accessories, reason for selling, and anything else buyers should know..."
          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-800 bg-white outline-none transition focus:ring-2 resize-none ${
                errors.description
                  ? "border-red-400 focus:ring-red-200"
                  : "border-gray-200 focus:ring-orange-100"
              }`}
          value={inputValue(form.description)}
          onChange={(e) => handleChange("description", e.target.value)}
          maxLength={1000}
        />
        <div className="flex justify-between">
          <FieldError msg={errors.description} />
          <span className="text-xs text-gray-300 mt-1 ml-auto">
            {nodeOf(lengthStrict(form.description))}/1000
          </span>
        </div>
      </div>
    </SectionCard>
  );
}

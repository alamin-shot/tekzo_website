import { SECONDARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import type { useSellYourDevice } from "@/Components/SellYourDevice/hooks/useSellYourDevice";

type ExchangeToggleSectionProps = Pick<
  ReturnType<typeof useSellYourDevice>,
  | "form" | "handleChange"
>;

export default function ExchangeToggleSection({ form, handleChange }: ExchangeToggleSectionProps) {
  return (
    <label className="flex items-center gap-3 cursor-pointer select-none">
      <div
        className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0"
        style={{
          background: form.is_exchange_possible
            ? SECONDARY
            : "#d1d5db",
        }}
        onClick={() =>
          handleChange(
            "is_exchange_possible",
            !form.is_exchange_possible,
          )
        }
      >
        <span
          className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
          style={{
            transform: form.is_exchange_possible
              ? "translateX(20px)"
              : "translateX(0)",
          }}
        />
      </div>
      <span className="text-sm text-gray-700 font-medium">
        Exchange possible
      </span>
      {form.is_exchange_possible && (
        <span
          className="text-xs px-2 py-0.5 rounded-full text-white"
          style={{ background: SECONDARY }}
        >
          Yes
        </span>
      )}
    </label>
  );
}

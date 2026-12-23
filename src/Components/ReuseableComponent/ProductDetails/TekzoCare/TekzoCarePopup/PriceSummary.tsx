import { localeOpt, fieldsOf, addJs } from "@/lib/json";
import { findOpt } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCarePopup/tekzoCarePopup.helpers";
import type { useTekzoCarePopup } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCarePopup/hooks/useTekzoCarePopup";

type PriceSummaryProps = Pick<
  ReturnType<typeof useTekzoCarePopup>,
  | "variant" | "getAmountData"
> & {
  selectedPlanId: unknown;
  careData: unknown;
};

export default function PriceSummary({ variant, selectedPlanId, getAmountData, careData }: PriceSummaryProps) {
  return (
    <div className="w-full mb-2">
      <div className="w-full flex items-center justify-between text-xs font-medium gap-3 whitespace-nowrap">
        <div className="text-gray-600">Price</div>
        <div className="flex items-center gap-2">
          <span>
            ৳
            {localeOpt(
              variant?.final_price ??
              variant?.regular_price ??
              0
            )}
          </span>
          <span className="text-gray-400">+</span>
          <span>
            ৳
            {localeOpt(selectedPlanId
              ? (getAmountData(
                  findOpt(careData, (p) => fieldsOf(p).id === selectedPlanId),
                )?.amount ?? 0)
              : 0
            )}
          </span>
          <span className="text-gray-400">=</span>
          <span className="text-primary font-bold">
            ৳
            {localeOpt(addJs(
              (variant?.final_price ??
                variant?.regular_price ??
                0),
              (selectedPlanId
                ? (getAmountData(
                    findOpt(careData, (p) => fieldsOf(p).id === selectedPlanId),
                  )?.amount ?? 0)
                : 0)
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

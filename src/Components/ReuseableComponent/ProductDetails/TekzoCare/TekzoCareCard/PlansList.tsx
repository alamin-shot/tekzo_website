import { isList, fieldsOf, localeOpt } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { Check } from "lucide-react";
import type { useTekzoCareCard } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard/hooks/useTekzoCareCard";

type PlansListProps = Pick<
  ReturnType<typeof useTekzoCareCard>,
  | "selectedCare" | "getAmountData"
> & {
  careData: unknown;
  handlePlanToggle: (planRaw: unknown) => void;
};

export default function PlansList({ careData, selectedCare, getAmountData, handlePlanToggle }: PlansListProps) {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-1.5 no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {(isList(careData) ? careData : []).map((planRaw) => {
        // `plan.id` throws for a null plan, as before
        const plan = fieldsOf(planRaw);
        const isSelected = selectedCare?.planId === plan.id || selectedCare?.care_id === plan.id;
        const amountData = getAmountData(planRaw);
        const amount = amountData.amount;

        return (
          <div
            key={idKey(planRaw)}
            onClick={() => handlePlanToggle(planRaw)}
            className={`group flex items-center justify-between p-2 sm:p-2.5 lg:p-1.5 2xl:p-2.5 rounded-lg lg:rounded-xl border transition-all cursor-pointer select-none ${
                isSelected ? "bg-secondary text-white border-secondary shadow-sm" : "bg-white/80 hover:bg-white text-gray-800 border-gray-200/90 hover:border-secondary/50 shadow-2xs"
              }`}
          >
            {/* Left: Checkmark indicator & Plan name */}
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <div
                className={`w-4 h-4 2xl:w-5 2xl:h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isSelected ? "bg-white text-secondary border-white" : "border-gray-400 bg-white group-hover:border-secondary"
                  }`}
              >
                {isSelected ? <Check className="w-2.5 h-2.5 2xl:w-3 2xl:h-3 stroke-[3]" /> : <div className="w-1.5 h-1.5 rounded-full bg-transparent group-hover:bg-secondary/40" />}
              </div>
              <span className={`text-[11px] sm:text-xs 2xl:text-sm font-medium leading-snug break-words ${isSelected ? "text-white line-clamp-none" : "text-gray-800 line-clamp-2"}`}>{nodeOf(plan.name)}</span>
            </div>

            {/* Right: Plan price badge */}
            <div className="shrink-0 flex items-center">
              <span
                className={`text-[11px] sm:text-xs 2xl:text-sm font-bold px-2 py-0.5 rounded-md whitespace-nowrap transition-colors ${
                    isSelected ? "bg-white/20 text-white" : "bg-gray-100 text-gray-900 group-hover:bg-secondary/10 group-hover:text-secondary"
                  }`}
              >
                ৳ {localeOpt(amount)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

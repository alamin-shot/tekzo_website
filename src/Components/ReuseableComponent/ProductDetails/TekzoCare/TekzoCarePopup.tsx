"use client";

import { Check } from "lucide-react";
import type { TekzoCarePopupProps } from "@/types/props/product";
import { fieldsOf, mapOpt } from "@/lib/json";
import { idKey, nodeOf } from "@/lib/render";
import { useTekzoCarePopup } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCarePopup/hooks/useTekzoCarePopup";
import PriceSummary from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCarePopup/PriceSummary";

export default function TekzoCarePopup({
  isOpen,
  careData,
  selectedVariant,
  onSelectCare,
}: TekzoCarePopupProps) {
  const { variant, selectedPlanId, getAmountData, setSelectedPlanId } = useTekzoCarePopup({ selectedVariant, careData, onSelectCare });

  return (
    <div
      className={`absolute left-0 right-0 lg:left-auto lg:right-0 top-[110%] w-full z-50 bg-white/50 backdrop-blur-sm rounded-2xl p-4 lg:p-5 shadow-2xl transition-all duration-300 origin-top transform overflow-visible ${
        isOpen ? "opacity-100 " : "max-h-0 opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col gap-2 overflow-y-auto pb-0.5">
        {/* Price summary (single-line): offer price + plan price = total */}
        <PriceSummary
          variant={variant}
          selectedPlanId={selectedPlanId}
          getAmountData={getAmountData}
          careData={careData}
        />
        {/* Plan List */}
        {mapOpt(careData, (planRaw) => {
          // `plan.id` throws for a null plan, as before
          const plan = fieldsOf(planRaw);
          const isActive = selectedPlanId === plan.id;
          const amountData = getAmountData(planRaw);
          return (
            <div
              key={idKey(planRaw)}
              onClick={() =>
                setSelectedPlanId((prev: unknown) => (prev === plan.id ? null : plan.id))
              }
              className={`w-full flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer select-none transition-all ${
                isActive
                  ? "bg-primary border-transparent text-white"
                  : "shadow-sm  bg-white/30 backdrop-blur-xl rounded-xl border border-gray-100/50 "
              }`}
            >
              {/* Left Selection Checkbox */}
              <div
                className={`shrink-0 mt-0.5 flex items-center justify-center w-4 h-4 rounded border ${isActive ? "bg-white text-[#F26522] border-white" : "border-gray-400"}`}
              >
                {isActive && <Check className="w-3 h-3 stroke-3" />}
              </div>

              {/* Status Indicator Icon */}
              <div className="shrink-0 mt-0.5">
                <Check className="w-3.5 h-3.5 stroke-2" />
              </div>

              {/* Text Information */}
              <div className="flex-1 flex flex-col gap-1 text-[10px] sm:text-xs">
                <p className="font-normal leading-normal">{nodeOf(plan.name)}</p>
                <span className="text-xs sm:text-sm font-bold">
                  {nodeOf(amountData.amount)}
                </span>
              </div>
            </div>
          );
        })}

        {/* (old multi-line breakdown removed) */}
        {/* selection toggle: clicking an active plan will deselect it */}
      </div>
    </div>
  );
}

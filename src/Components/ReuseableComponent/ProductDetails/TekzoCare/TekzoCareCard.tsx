"use client";

import Image from "next/image";
import { ShieldOff } from "lucide-react";
import type { TekzoCareCardProps } from "@/types/props/product";
import { fieldsOf } from "@/lib/json";
import { useTekzoCareCard } from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard/hooks/useTekzoCareCard";
import Header from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard/Header";
import PlansList from "@/Components/ReuseableComponent/ProductDetails/TekzoCare/TekzoCareCard/PlansList";

export default function TekzoCareCard({ careData, selectedVariant, selectedCare: selectedCareRaw, onCareSelect }: TekzoCareCardProps) {
  const { isCareAvailable, selectedCare, getAmountData } = useTekzoCareCard({ selectedCareRaw, selectedVariant, careData, onCareSelect });

  if (!isCareAvailable) {
    return (
      <div className="w-full bg-white lg:bg-[#e4ecea] rounded-xl lg:rounded-2xl p-2.5 sm:p-3 lg:p-2.5 2xl:p-3 text-gray-700 transition-all flex flex-col h-auto lg:h-[210px] 2xl:h-[245px]">
        {/* Header: Section Image on Left & Title on Right */}
        <div className="flex items-center justify-between gap-2.5 mb-2 lg:mb-1.5 2xl:mb-2.5 shrink-0">
          <div className="shrink-0 flex items-center">
            <Image src="/product-details/tekzo-care.webp" alt="TEKZO Care" width={160} height={52} className="h-6 sm:h-7 2xl:h-8 w-auto object-contain drop-shadow-xs" />
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <span className="text-xs sm:text-sm 2xl:text-base font-bold text-gray-900 tracking-tight whitespace-nowrap">TEKZO Care</span>
          </div>
        </div>

        {/* Care Not Available Message */}
        <div className="flex-1 min-h-0  ">
          <div className="w-full flex items-center gap-2.5 p-2 sm:p-2.5 lg:p-2 2xl:p-2.5 rounded-lg lg:rounded-xl border border-gray-200/90 bg-white/70">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/60">
              <ShieldOff className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-snug">Care Not Available</p>
              <p className="text-[10px] sm:text-[11px] 2xl:text-xs text-gray-500 leading-tight">TEKZO Care protection is currently not available for this product.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const hasActiveCare = Boolean(selectedCare?.care_id || selectedCare?.planId);

  const handlePlanToggle = (planRaw: unknown) => {
    const plan = fieldsOf(planRaw);
    const isCurrentlySelected = selectedCare?.planId === plan.id || selectedCare?.care_id === plan.id;

    if (isCurrentlySelected) {
      onCareSelect?.(null);
    } else {
      const amountData = getAmountData(planRaw);
      onCareSelect?.({
        planId: plan.id,
        planName: plan.name,
        amount: amountData.amount,
        care_id: amountData.care_id,
      });
    }
  };

  return (
    <div
      className={`w-full bg-white lg:bg-[#e4ecea] rounded-xl lg:rounded-2xl p-2.5 sm:p-3 lg:p-2.5 2xl:p-3 text-gray-700 transition-all flex flex-col h-auto lg:h-[210px] 2xl:h-[245px] ${
        hasActiveCare ? "shadow-xs" : ""
      }`}
    >
      {/* Header: Section Image on Left & Title / Actions on Right */}
      <Header hasActiveCare={hasActiveCare} onCareSelect={onCareSelect} />

      {/* Plans List - Full natural height on mobile, fixed scrollable area on large screen */}
      <PlansList
        careData={careData}
        selectedCare={selectedCare}
        getAmountData={getAmountData}
        handlePlanToggle={handlePlanToggle}
      />
    </div>
  );
}

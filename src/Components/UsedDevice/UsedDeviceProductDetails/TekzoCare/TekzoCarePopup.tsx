"use client";

import type { TekzoCarePopupProps } from "@/types/props/product";
import { useTekzoCarePopup } from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCarePopup/hooks/useTekzoCarePopup";
import TekzoCareUnavailableSection from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCarePopup/TekzoCareUnavailableSection";

export default function TekzoCarePopup({
  isOpen,
  careData,
  selectedVariant,
  onSelectCare,
}: TekzoCarePopupProps) {
  const { selectedPlanId, getAmountData, setSelectedPlanId } = useTekzoCarePopup({ selectedVariant, careData, onSelectCare });

  return (
    <div
      className={`absolute left-0 right-0 lg:left-auto lg:right-0 top-[110%] w-full z-50 bg-white/50 backdrop-blur-sm rounded-2xl p-4 lg:p-5 shadow-2xl transition-all duration-300 origin-top transform overflow-visible ${
        isOpen ? "opacity-100 " : "max-h-0 opacity-0 pointer-events-none"
      }`}
    >
      <TekzoCareUnavailableSection
        careData={careData}
        selectedPlanId={selectedPlanId}
        getAmountData={getAmountData}
        setSelectedPlanId={setSelectedPlanId}
      />
    </div>
  );
}

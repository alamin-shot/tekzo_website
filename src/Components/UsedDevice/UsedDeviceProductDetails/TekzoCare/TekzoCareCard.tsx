"use client";

import TekzoCarePopup from "./TekzoCarePopup";
import type { UsedTekzoCareCardProps } from "@/types/props/product";
import { useTekzoCareCard } from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCareCard/hooks/useTekzoCareCard";
import ClickableCardHeader from "@/Components/UsedDevice/UsedDeviceProductDetails/TekzoCare/TekzoCareCard/ClickableCardHeader";

export default function TekzoCareCard({
  careData,
  selectedVariant,
  selectedCare,
  onCareSelect,
  productDetail
}: UsedTekzoCareCardProps) {
  const tekzoCareCard = useTekzoCareCard({ selectedCare });
  const { cardRef, activeCare, isOpen } = tekzoCareCard;

  return (
    /* Added ref={cardRef} to trace position and handle click outside */
    <div
      ref={cardRef}
      className={`relative w-full bg-white lg:bg-[#e4ecea] rounded-xl xl:rounded-2xl p-2 xl:p-3 text-gray-700 ${activeCare ? "border border-orange-400" : isOpen ? "border border-orange-400" : "border border-transparent"}`}
    >
      {/* Clickable Card Header Wrapper */}
      <ClickableCardHeader tekzoCareCard={tekzoCareCard} />

      <TekzoCarePopup
        isOpen={isOpen}
        careData={careData}
        selectedVariant={selectedVariant}
        onSelectCare={onCareSelect}
      ></TekzoCarePopup>
    </div>
  );
}

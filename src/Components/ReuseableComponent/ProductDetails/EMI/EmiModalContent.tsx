"use client";

import type { EmiModalContentProps } from "@/types/props/product";
import { useEmiModalContent } from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/hooks/useEmiModalContent";
import InteractiveMobileSheetSection from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/InteractiveMobileSheetSection";
import MainContainerContent from "@/Components/ReuseableComponent/ProductDetails/EMI/EmiModalContent/MainContainerContent";

export default function EmiModalContent({ product }: EmiModalContentProps) {
  const emiModalContent = useEmiModalContent({ product });
  const { error, isMobileDropdownOpen } = emiModalContent;

  return (
    <div className="relative rounded-4xl  w-full ">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center gap-4 mb-4 lg:mb-6 md:mb-8">
        <h1 className="text-lg lg:text-2xl 2xl:text-3xl font-semibold text-gray-900">
          EMI Options
        </h1>
        <button className="bg-secondary text-white text-xs lg:text-sm font-medium px-8 py-3 rounded-xl transition hover:opacity-90 self-start md:self-auto cursor-pointer">
          EMI Policy
        </button>
      </div>

      {/* MAIN CONTAINER CONTENT - Changed md:items-start to md:items-stretch */}
      <MainContainerContent emiModalContent={emiModalContent} />

      {/* INTERACTIVE MOBILE SHEET DROPDOWN */}
      {isMobileDropdownOpen && (
        <InteractiveMobileSheetSection emiModalContent={emiModalContent} error={error} />
      )}
    </div>
  );
}

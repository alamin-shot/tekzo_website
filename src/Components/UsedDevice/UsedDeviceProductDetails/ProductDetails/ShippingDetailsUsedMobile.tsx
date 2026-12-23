"use client";

import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import { useShippingDetailsUsedMobile } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsedMobile/hooks/useShippingDetailsUsedMobile";
import ContextualPopupSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsedMobile/ContextualPopupSection";

export default function ShippingDetailsUsedMobile() {
  const { containerRef, setIsOpen, isOpen } = useShippingDetailsUsedMobile();

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {/* Main Card Trigger - Design completely untouched */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full lg:w-auto bg-white lg:bg-[#e4ecea] flex px-4 lg:px-2 xl:px-4 py-2 lg:py-1 gap-3 items-center rounded-xl lg:rounded-2xl cursor-pointer select-none h-full ${
          isOpen ? "border border-orange-400" : "border border-transparent"
        }`}
      >
        <div className="w-8 lg:w-8 2xl:w-10 shrink-0 text-primary">
          <Image
            src={"/product-details/truck.svg"}
            alt="truck image"
            width={400}
            height={400}
            className="w-full"
          />
        </div>
        <div className="flex justify-between items-center w-full gap-2">
          <div className="flex flex-col lg:gap-1">
            <span className="text-xs lg:text-[10px] 2xl:text-sm text-gray-700 font-semibold whitespace-nowrap">
              Shipping Details
            </span>
            <span className="text-[10px] lg:text-[7px] 2xl:text-[10px] text-gray-500">
              0-3 Days Fast Delivery
            </span>
          </div>
          <IoIosArrowDown
            className={`text-gray-500 shrink-0 transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>
      </div>

      {/* Contextual Popup */}
      <ContextualPopupSection isOpen={isOpen} />
    </div>
  );
}

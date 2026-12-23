"use client";

import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";
import { useShippingDetailsUsed } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsed/hooks/useShippingDetailsUsed";
import ContextualPopupSection from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsed/ContextualPopupSection";

export default function ShippingDetailsUsed() {
  const { containerRef, setIsOpen, isOpen } = useShippingDetailsUsed();

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {/* Main Card Trigger - Design completely untouched */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`bg-white lg:bg-[#e4ecea] flex px-2 xl:px-4 py-1 gap-2 lg:gap-3 items-center rounded-xl lg:rounded-2xl cursor-pointer select-none h-full ${isOpen ? "border border-orange-400" : "border border-transparent"}`}
      >
        <div className="w-8 lg:w-8 2xl:w-10 shrink-0 text-primary">
          <Image
            src={"/product-details/truck.svg"}
            alt="tuck image"
            width={400}
            height={400}
            className="w-full"
          ></Image>
        </div>
        <div className="flex gap-1 items-center lg:justify-between w-full">
          <div className="flex flex-col lg:gap-1">
            <span className="text-[10px] 2xl:text-sm text-gray-700 font-semibold whitespace-nowrap">
              Shipping Details
            </span>
            <span className="text-[7px] 2xl:text-[10px]">
              0-3 Days Fast Delivery
            </span>
          </div>
          <IoIosArrowDown
            className={`text-gray-500 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
          />
        </div>
      </div>

      {/* Contextual Popup */}
      <ContextualPopupSection isOpen={isOpen} />
    </div>
  );
}

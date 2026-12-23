import type { useShippingDetailsUsedMobile } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsedMobile/hooks/useShippingDetailsUsedMobile";

type ContextualPopupSectionProps = Pick<ReturnType<typeof useShippingDetailsUsedMobile>, "isOpen">;

export default function ContextualPopupSection({ isOpen }: ContextualPopupSectionProps) {
  return (
    <div
      className={`absolute left-0 right-0 lg:left-auto lg:right-0 top-[112%] w-full lg:w-[207%] z-50 bg-white/50 backdrop-blur-sm rounded-2xl p-4 lg:p-5 shadow-2xl transition-all duration-300 origin-top transform overflow-visible
  
    ${isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
    >
      <div className="">
        <div className="space-y-2">
          {/* Inside Dhaka (Fast) */}
          <div className="flex items-center justify-between shadow-sm p-4 lg:p-6 bg-white/30 backdrop-blur-xl rounded-xl border border-gray-100/50">
            <div className="space-y-1">
              <span className="text-[10px] lg:text-xs font-extrabold tracking-widest text-[#9ca3af] uppercase">
                Inside Dhaka
              </span>
              <p className="text-base lg:text-xl  font-bold text-[#111827]">
                24–48 Hours
              </p>
            </div>
            <span className="px-5 py-2 bg-[#ff8a00] text-white text-xs font-extrabold tracking-widest rounded-lg   uppercase">
              Fast
            </span>
          </div>

          {/* Outside Dhaka (Standard) */}
          <div className="flex items-center justify-between  shadow-sm p-4 lg:p-6 bg-white/30 backdrop-blur-xl rounded-xl lg:rounded-2xl border border-gray-100/50">
            <div className="space-y-1">
              <span className="text-[10px] lg:text-xs  font-extrabold tracking-widest text-[#9ca3af] uppercase">
                Outside Dhaka
              </span>
              <p className="text-base lg:text-xl  font-bold text-[#111827]">
                3–5 Business Days
              </p>
            </div>
            <span className="px-5 py-2 bg-[#e5e7eb] text-[#374151] text-xs font-extrabold tracking-widest rounded-lg uppercase">
              Standard
            </span>
          </div>
        </div>

        {/* Disclaimer Text */}
        <p className="mt-6 text-center text-[10px] md:text-xs font-extrabold tracking-widest text-gray-500 leading-relaxed px-4">
          * DELIVERY CHARGES VARY BASED ON LOCATION AND PARCEL WEIGHT.
          STANDARD RATES APPLY.
        </p>
      </div>
    </div>
  );
}

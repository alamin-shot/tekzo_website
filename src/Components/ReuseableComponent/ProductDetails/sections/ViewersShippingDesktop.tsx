import Image from "next/image";
import { nodeOf } from "@/lib/render";
import ShippingDetails from "@/Components/ReuseableComponent/ProductDetails/ShippingDetails";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

type ViewersShippingDesktopProps = Pick<ReturnType<typeof useProductDetails>, "pd">;

export default function ViewersShippingDesktop({ pd }: ViewersShippingDesktopProps) {
  return (
    <div className="hidden relative lg:flex gap-2 lg:gap-3 w-full">
      {/* Viewers Card - Took 50% width */}
      <div className="w-[50%] bg-white lg:bg-[#e4ecea] flex px-2 2xl:px-4 py-2 2xl:py-3 gap-2 lg:gap-3 items-center rounded-xl lg:rounded-2xl">
        <div className="w-6 lg:w-8 2xl:w-9 shrink-0 text-indigo-500">
          <Image src={"/product-details/view-icon.svg"} alt="tuck image" width={400} height={400} className="w-full"></Image>
        </div>
        <span className="text-[10px] 2xl:text-xs font-semibold text-gray-700">{nodeOf(pd?.total_visit)} peoples are viewing this product</span>
      </div>

      {/* Shipping Details Component - Took perfect 50% width */}
      <div className="w-[50%] ">
        <ShippingDetails />
      </div>
    </div>
  );
}

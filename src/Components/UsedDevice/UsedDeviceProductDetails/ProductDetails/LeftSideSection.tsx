import { nodeOf } from "@/lib/render";
import Link from "next/link";
import { rec } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import PricingSelector from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/PricingSelector";
import ShippingDetailsUsedMobile from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShippingDetailsUsedMobile";
import VariantsListMobileList from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/VariantsListMobileList";
import Coupon from "@/Components/ReuseableComponent/ProductDetails/Coupon";
import GiftForUser from "@/Components/ReuseableComponent/ProductDetails/Gift/GiftForUser";
import UsedDevicePurchaseButtons from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/UsedDevicePurchaseButtons";
import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface LeftSideSectionProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  productDetails: {};
  selectedVariant: {};
}

export default function LeftSideSection({ productDetailsState, productDetails, selectedVariant }: LeftSideSectionProps) {
  const {
    pd, quantity, setQuantity, selectedCare, sv, handleGiftSelect,
  } = productDetailsState;

  return (
    <div className="  rounded-bl-[40px] bg-dark px-4 lg:px-8  space-y-3  order-2 lg:order-1 my-rounded-b">
      <h1 className="text-3xl text-gray-800">{nodeOf(pd?.product_name)}</h1>
      <p className="text-sm text-gray-500 leading-relaxed">{nodeOf(pd?.headline)}</p>

      <div className="w-full mt-3 flex flex-wrap items-center justify-between gap-4 p-3 lg:p-4 rounded-xl lg:rounded-2xl bg-[#e4ecea] text-sm font-medium text-slate-600">
        {/* Brand Section */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-800">Brand</span>
          <Link prefetch={false} href="#" className="transition-opacity hover:opacity-80 inline-flex items-center">
            {rec(pd?.brand)?.primary_logo ? (
              <Image src={mediaSrc(rec(pd?.brand)?.primary_logo)} alt="brand icon" width={120} height={40} className="h-6 w-auto object-contain max-w-[80px] lg:max-w-[100px]" />
            ) : (
              <span className="font-semibold text-slate-800 text-sm">Generic</span>
            )}
          </Link>
        </div>

        {/* Visual Divider line for larger screens */}
        <div className="hidden sm:block h-4 w-px bg-slate-200" aria-hidden="true" />

        {/* Status Section */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-800">Status</span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-colors ${
                      pd?.is_stock ? "bg-teal-50 text-teal-700 border border-teal-200" : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${pd?.is_stock ? "bg-teal-500" : "bg-rose-500"}`} />
            {pd?.is_stock ? "Available" : "Out of Stock"}
          </span>
        </div>
      </div>

      <PricingSelector
        productDetails={productDetails}
        selectedVariant={selectedVariant}
        quantity={quantity}
        setQuantity={setQuantity}
        selectedCare={selectedCare}
      />
      <div className="mb-4 lg:hidden">
        <ShippingDetailsUsedMobile></ShippingDetailsUsedMobile>
      </div>

      {/* VARIANTS LIST FOR MOBILE */}
      <VariantsListMobileList sv={sv} pd={pd} />

      {/* coupon */}
      <Coupon productDetails={productDetails}></Coupon>

      {/* gift */}
      <div className="lg:hidden">
        <GiftForUser productDetails={productDetails} onGiftSelect={handleGiftSelect}></GiftForUser>
      </div>

      <div className="hidden lg:block">
        <GiftForUser productDetails={productDetails} onGiftSelect={handleGiftSelect}></GiftForUser>
      </div>

      <UsedDevicePurchaseButtons productDetailsState={productDetailsState} />
    </div>
  );
}

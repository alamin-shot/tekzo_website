import ProductDetailsPanel from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ProductDetailsPanel";
import { nodeOf } from "@/lib/render";
import ShareDetails from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/ShareDetails";
import { fieldsOf } from "@/lib/json";
import { formatHtml } from "@/lib/formatHtml";
import UsedWarrantyInfo from "@/Components/UsedDevice/UsedDeviceProductDetails/UsedWarrantyInfo";
import UsedDevicePurchasePanel from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/UsedDevicePurchasePanel";
import type { useProductDetails } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/hooks/useProductDetails";

interface RightSideSectionProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
  selectedVariant: {};
  supportPhone: unknown;
  productDetails: {};
}

export default function RightSideSection({
  productDetailsState,
  selectedVariant,
  supportPhone,
  productDetails,
}: RightSideSectionProps) {
  const { sv, pd, quantity } = productDetailsState;

  return (
    <div className="order-3 flex flex-col gap-3 pt-4 lg:pt-0 lg:pb-5 px-4 lg:px-8 lg:bg-dark rounded-br-[40px] lg:rounded-br-none">
      <ProductDetailsPanel sv={sv} pd={pd} />

      {/* Rating */}
      <div className="flex lg:hidden items-center gap-3  py-2 rounded-2xl self-start lg:self-center whitespace-nowrap">
        <div className="text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-gray-900">{nodeOf(pd?.avg_rating)}</span>
          <span className="text-xs font-medium text-indigo-400 font-sans">({nodeOf(pd?.total_review)} Customers Reviews)</span>
        </div>
      </div>
      <div className="lg:hidden w-full">
        <ShareDetails selectedVariant={selectedVariant} quantity={quantity} supportPhone={supportPhone} />
      </div>
      {nodeOf(fieldsOf(productDetails).description && (
        <div
          dangerouslySetInnerHTML={{
            __html: formatHtml(fieldsOf(productDetails).description),
          }}
          className="lg:hidden max-h-[180px] overflow-auto text-gray-600 text-sm border border-gray-300 rounded-xl p-3 -mb-1 rendered-html"
        ></div>
      ))}
      <div className="lg:hidden -mb-1">
        <UsedWarrantyInfo></UsedWarrantyInfo>
      </div>
      {/* view count and others */}
      <UsedDevicePurchasePanel
        productDetailsState={productDetailsState}
        productDetails={productDetails}
      />
      <div className="hidden lg:block">
        <UsedWarrantyInfo></UsedWarrantyInfo>
      </div>
    </div>
  );
}

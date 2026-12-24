import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str, nodeOf } from "@/lib/render";
import type { JsonRecord } from "@/types/json";
import { formatNumber } from "@/lib/formatNumber";

interface ProductDetailSectionProps {
  brand: JsonRecord | undefined;
  productData: JsonRecord | undefined;
  priceCond: unknown;
}

export default function ProductDetailSection({ brand, productData, priceCond }: ProductDetailSectionProps) {
  return (
    <div>
      {/* Brand Logo */}
      {brand?.logo ? (
        <div className="pb-2 flex justify-start items-center">
          <div className="relative">
            <Image
              src={mediaSrc(brand.logo)}
              alt={str(brand.name || "Brand") ?? ""}
              width={128}
              height={96}
              className="w-12 h-auto object-contain"
            />
          </div>
        </div>
      ) : (
        nodeOf(brand?.logo)
      )}

      {/* Product Name & Headline */}
      <div className="mb-2 lg:mb-2">
        {/* Adjusted to text-base across mobile and lg to prevent shrinking on desktop */}
        <h3 className="text-sm lg:text-base font-bold text-gray-900 leading-snug line-clamp-2">
          {nodeOf(productData?.product_name)}
        </h3>
        {productData?.headline ? (
          <p className="text-[10px] text-gray-500 mt-1 font-medium line-clamp-3">
            {nodeOf(productData.headline)}
          </p>
        ) : (
          nodeOf(productData?.headline)
        )}
      </div>

      {/* Price Section */}
      <div className="mb-2 lg:mb-2">
        <div className="flex items-baseline gap-2 lg:gap-3 flex-wrap">
          <span className="text-xl font-bold text-gray-900">
            ৳{formatNumber(Number(productData?.final_price || 0))}
          </span>
          {priceCond ? (
              <span className="text-xs lg:text-sm text-gray-600 line-through">
                ৳{formatNumber(Number(productData?.regular_price))}
              </span>
            ) : (
              nodeOf(priceCond)
            )}
        </div>
        {productData?.discount_label ? (
          <span className="inline-block text-[10px] lg:text-xs font-bold text-primary uppercase tracking-wide mt-0.5">
            {nodeOf(productData.discount_label)}
          </span>
        ) : (
          nodeOf(productData?.discount_label)
        )}
      </div>

      {/* Stock Status */}
      {/* <div className="mb-4">
        {productData?.is_stock ? (
          <span className="inline-block text-[10px] lg:text-xs font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-600">
            In Stock
          </span>
        ) : (
          <span className="inline-block text-[10px] lg:text-xs font-medium px-2 py-0.5 rounded bg-red-50 text-red-500">
            Out of Stock
          </span>
        )}
      </div> */}
    </div>
  );
}

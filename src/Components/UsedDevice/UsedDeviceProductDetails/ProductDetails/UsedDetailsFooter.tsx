"use client";

import { formatHtml } from "@/lib/formatHtml";
import type { ProductDetailsProp } from "@/types/props/product";
import { rec } from "@/lib/json";
import { nodeOf } from "@/lib/render";
import { useUsedDetailsFooter } from "@/Components/UsedDevice/UsedDeviceProductDetails/ProductDetails/UsedDetailsFooter/hooks/useUsedDetailsFooter";

export default function UsedDetailsFooter({ productDetails }: ProductDetailsProp) {
  const pd = rec(productDetails);
  useUsedDetailsFooter();

  return (
    <div className="bg-white lg:bg-[#e4ecea] pt-4 lg:p-10  rounded-b-[16px] lg:rounded-b-[40px] lg:mb-4">
      <div className="space-y-6">
        {/* Warranty Section */}
        {nodeOf(pd?.official_service_warranty && (
          <>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Warranty
            </h3>
            <p className="text-gray-600">
              {nodeOf(pd?.official_service_warranty)}
            </p>
          </>
        ))}

          {/* Description Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Description
            </h3>
            <p
              className="text-gray-600 leading-relaxed rendered-html"
              dangerouslySetInnerHTML={{
                __html: formatHtml(pd?.description || "No Description Available"),
              }}
            />
          </div>
      </div>
    </div>
  );
}

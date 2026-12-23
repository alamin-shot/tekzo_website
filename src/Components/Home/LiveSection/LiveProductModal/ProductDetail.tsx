import type { ReelProductDetailProps } from "@/types/props/home";
import { rec } from "@/lib/json";
import { X, ChevronRight } from "lucide-react";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { str } from "@/lib/render";
import Link from "next/link";
import ProductDetailSection from "@/Components/Home/LiveSection/LiveProductModal/ProductDetail/ProductDetailSection";

// ─── Product detail panel ─────────────────────────────────────────────────────
export function ProductDetail({ product, onClose, isMobile }: ReelProductDetailProps) {
  const productData = rec(rec(product)?.product || {});
  const brand = rec(productData?.brand);
  const priceCond = productData?.regular_price && productData.regular_price !== productData.final_price;

  return (
    <div className="relative flex flex-col h-full w-full bg-white">
      {/* Close Button - Desktop Only */}
      {!isMobile && (
        <button
          onClick={onClose}
          className="absolute top-4 right-8 lg:top-3 lg:right-3 z-40 w-9 h-9 rounded-full bg-gray-50/90 backdrop-blur-md text-gray-500 flex items-center justify-center hover:bg-gray-100 hover:text-gray-900 transition-all cursor-pointer border border-gray-100"
        >
          <X size={18} />
        </button>
      )}

      <div className="flex  lg:flex-col w-full bg-white rounded-2xl overflow-hidden px-4 ">
        {/* Product Image Section */}
        {/* Mobile/Tablet: side-by-side or fluid row | LG: Stacked with a dedicated aspect-ratio height */}
        <div className="relative w-32 min-w-[40%] lg:w-full aspect-square lg:aspect-video flex items-center justify-center p-4 ">
          <div className="relative w-full h-full transform hover:scale-105 transition-transform duration-500 ease-out">
            <Image
              src={mediaSrc(productData?.product_image || "/placeholder.jpg")}
              alt={str(productData?.product_name || "product") ?? ""}
              fill
              sizes="(max-width: 1024px) 40vw, 500px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Divider: Visible only on LG when layout stacks vertically */}
        <div className="mx-6 border-t border-gray-100 hidden lg:block"></div>

        {/* Content Section */}
        <div className="flex flex-col flex-1 px-4 py-3 lg:px-6 lg:py-5 justify-between">
          <ProductDetailSection
            brand={brand}
            productData={productData}
            priceCond={priceCond}
          />

          {/* CTA Button */}
          <div className="mt-auto pt-2">
            <Link
              prefetch={false}
              href={`/product/${productData?.slug}`}
              className="group w-full flex items-center justify-center gap-2 py-2.5  rounded-xl text-sm  font-semibold bg-primary hover:bg-orange-700 text-white active:scale-[0.98] transition-all shadow-md"
            >
              <span>See Details</span>
              <ChevronRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import type { CompareProductCardProps } from "@/types/props/checkout";
import { rec, fieldsOf, itemOpt, itemAt } from "@/lib/json";
import {
  someOpt,
  safeImg,
} from "@/Components/Compare/CompareResult/compareResult.helpers";
import Image from "next/image";
import { str } from "@/lib/render";
import { X } from "lucide-react";
import Info from "@/Components/Compare/CompareResult/ProductCard/Info";

/* ─── product card ────────────────────────────────────────────────────────── */

export const ProductCard = ({ product, index, onRemove }: CompareProductCardProps) => {
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 p-8 text-center text-sm text-gray-400 min-h-64">
        <p className="font-semibold text-gray-500 mb-1">Empty slot</p>
        <p className="text-xs">Select a product above</p>
      </div>
    );
  }

  const inStock =
    rec(product)?.product_quantity !== undefined
      ? Number(fieldsOf(product).product_quantity) > 0
      : (someOpt(rec(product)?.variants, (v) => fieldsOf(v).stock === true || fieldsOf(v).stock === 1) ??
        true);

  // best image: first from images array (S3), fallback product_image
  const imgSrc =
    safeImg(rec(itemOpt(rec(product)?.images, 0))?.image_path) !== "/placeholder.jpg"
      ? safeImg(fieldsOf(itemAt(fieldsOf(product).images, 0)).image_path)
      : safeImg(rec(product)?.product_image);

  const brandLogo = rec(rec(product)?.brand)?.primary_logo;
  const brandName = rec(rec(product)?.brand)?.name || rec(product)?.brand_name;

  return (
    <div className="relative bg-white flex flex-col  my-rounded border border-gray-100 overflow-hidden">
      {/* image */}
      <div className="relative w-full  aspect-square border-b-2 lg:border-b-3 border-[#e1ecea] ">
        <Image
          src={imgSrc}
          alt={str(rec(product)?.product_name || "Product") ?? ""}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-6 lg:p-20 "
        />
      </div>
      <div
        className="absolute right-1 top-1 lg:right-4 lg:top-4 bg-gray-200 rounded-full p-1 cursor-pointer"
        onClick={() => onRemove(index)}
      >
        <X className="text-gray-600 w-4 h-4 lg:w-6 lg:h-6"></X>
      </div>

      {/* info */}
      <Info
        product={product}
        brandLogo={brandLogo}
        brandName={brandName}
        inStock={inStock}
      />
    </div>
  );
};

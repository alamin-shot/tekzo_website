import { mapOpt, rec } from "@/lib/json";
import { str, nodeOf } from "@/lib/render";
import Image from "next/image";
import { MEDIA_URL_PREFIXES } from "@/utils/variantImages";
import { includesOpt } from "@/Components/ReuseableComponent/ProductDetails/productDetails.helpers";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

type ColorThumbnailsProps = Pick<
  ReturnType<typeof useProductDetails>,
  | "pd" | "activeIndex" | "setActiveIndex"
>;

export default function ColorThumbnails({ pd, activeIndex, setActiveIndex }: ColorThumbnailsProps) {
  return (
    <div className="w-full max-w-full mt-8 lg:mt-0 overflow-x-auto pb-4 scroll-smooth px-4">
      <div className="flex justify-center items-start gap-3 sm:gap-4 flex-nowrap w-max mx-auto pt-1">
        {mapOpt(pd?.images, (item, i) => {
          const colorName = rec(rec(item)?.attribute)?.color || rec(item)?.color || rec(rec(item)?.attribute)?.name || "";
          const imagePath = rec(item)?.image_path;
          const isSelected = activeIndex === i;
          return (
            <div key={i} onClick={() => setActiveIndex(i)} className="group flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0" title={str(colorName)}>
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-xl p-1.5 transition-all bg-white flex items-center justify-center border ${
                            isSelected ? "border-secondary ring-2 ring-secondary/25 shadow-xs scale-105" : "border-slate-200/90 hover:border-slate-400 shadow-2xs"
                          }`}
              >
                <Image
                  src={MEDIA_URL_PREFIXES.some((prefix) => includesOpt(imagePath, prefix)) ? str(imagePath) ?? "" : "/placeholder.jpg"}
                  alt={str(colorName || pd?.product_name || "product") ?? ""}
                  width={64}
                  height={64}
                  className="object-contain w-full h-full"
                />
              </div>
              {Boolean(colorName) && (
                <span
                  className={`text-[10px] sm:text-[11px] leading-tight text-center max-w-[72px] sm:max-w-[80px] line-clamp-2 transition-colors ${
                              isSelected ? "font-bold text-secondary" : "font-medium text-slate-600 group-hover:text-slate-900"
                            }`}
                >
                  {nodeOf(colorName)}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

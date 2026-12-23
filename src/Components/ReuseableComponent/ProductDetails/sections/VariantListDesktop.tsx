import { Layers } from "lucide-react";
import { nodeOf, idKey } from "@/lib/render";
import {
  sortVariantsByStorage,
  attrIdOf,
} from "@/Components/ReuseableComponent/ProductDetails/productDetails.helpers";
import { fieldsOf, rec, mapList } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import type { JsonRecord } from "@/types/json";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

type VariantListDesktopProps = Pick<
  ReturnType<typeof useProductDetails>,
  | "variantContainerDesktopRef" | "availableVariants" | "currentActiveColorId"
  | "handleVariantClick"
> & {
  sv: JsonRecord | undefined;
};

export default function VariantListDesktop({
  sv,
  variantContainerDesktopRef,
  availableVariants,
  currentActiveColorId,
  handleVariantClick,
}: VariantListDesktopProps) {
  return (
    <div className="w-full bg-[#e4ecea] z-10 rounded-xl lg:rounded-2xl p-2.5 sm:p-3 lg:p-2.5 2xl:p-3 hidden lg:flex flex-col text-gray-700 lg:h-[210px] 2xl:h-[245px]">
      {/* Header: Label and Logo / Icon for Variants */}
      <div className="flex items-center justify-between gap-2.5 mb-2 lg:mb-1.5 2xl:mb-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 2xl:w-7 2xl:h-7 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 text-secondary stroke-[2.2]" />
          </div>
          <span className="text-xs sm:text-sm 2xl:text-base font-bold text-gray-900 tracking-tight whitespace-nowrap">Variants</span>
        </div>

        {nodeOf(sv?.attribute_value && (
          <span className="text-[10px] 2xl:text-xs font-semibold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary truncate max-w-[140px]">{nodeOf(sv.attribute_value)}</span>
        ))}
      </div>

      <div
        ref={variantContainerDesktopRef}
        className="flex-1 min-h-0 grid grid-cols-2 items-start content-start gap-1.5 overflow-y-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {sortVariantsByStorage(availableVariants.filter((v) => attrIdOf(v) === currentActiveColorId)).map((item) => (
          <div
            key={idKey(item)}
            data-id={fieldsOf(item).id}
            onClick={() => handleVariantClick(item)}
            className={`flex items-center justify-between text-center  text-[10px] font-medium p-1.5 rounded-lg  transition-all cursor-pointer break-all border border-secondary
                        ${sv?.id === fieldsOf(item).id ? "bg-secondary " : "bg-transparent   text-gray-800 "}`}
          >
            {/* <span className="w-full px-1">{item?.attribute_value}</span> */}
            <div className="flex gap-1">
              <div className="w-12 p-0.5 flex justify-center items-center bg-[#D9D9D9] rounded-md">
                <Image src={mediaSrc(rec(rec(item)?.attribute)?.image)} alt="variant image" width={150} height={150} className=""></Image>
              </div>
              <div className="flex gap-1 flex-wrap ">
                {mapList(rec(item)?.attribute_values, (i) => (
                  <span key={idKey(i)} className="bg-[#D9D9D9] py-1 px-1.5 rounded-md whitespace-nowrap flex-1/3 ">
                    <span>{nodeOf(rec(i)?.value)}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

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

type VariantListMobileProps = Pick<
  ReturnType<typeof useProductDetails>,
  | "variantContainerRef" | "availableVariants" | "currentActiveColorId"
  | "handleVariantClick"
> & {
  sv: JsonRecord | undefined;
};

export default function VariantListMobile({
  sv,
  variantContainerRef,
  availableVariants,
  currentActiveColorId,
  handleVariantClick,
}: VariantListMobileProps) {
  return (
    <div className="lg:hidden bg-black/5 z-10 rounded-xl p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-5 h-5 rounded-md bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
            <Layers className="w-3.5 h-3.5 text-secondary stroke-[2.2]" />
          </div>
          <span className="text-xs font-bold text-gray-900 tracking-tight whitespace-nowrap">Variants</span>
        </div>
        {nodeOf(sv?.attribute_value && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-secondary/10 text-secondary truncate max-w-[140px]">{nodeOf(sv.attribute_value)}</span>
        ))}
      </div>
      <div ref={variantContainerRef} className="flex flex-col gap-1.5 overflow-y-auto max-h-[220px]">
        {sortVariantsByStorage(availableVariants.filter((v) => attrIdOf(v) === currentActiveColorId)).map((item) => {
          const isSelected = sv?.id === fieldsOf(item).id;
          return (
            <div
              key={idKey(item)}
              data-id={fieldsOf(item).id}
              onClick={() => handleVariantClick(item)}
              className={`flex items-center justify-center text-center p-3 text-xs font-medium rounded-lg transition-all cursor-pointer break-all whitespace-normal overflow-hidden border border-secondary shrink-0
                    ${isSelected ? "bg-secondary" : "bg-transparent text-gray-800"}`}
            >
              <div className="flex gap-1 w-full">
                {" "}
                {/* Added w-full here to ensure inner content spreads correctly */}
                <div className="w-[20%] p-0.5 flex bg-[#D9D9D9] rounded-md">
                  <Image src={mediaSrc(rec(rec(item)?.attribute)?.image)} alt="variant image" width={150} height={150} className="object-cover" />
                </div>
                <div className="w-[80%] grid grid-cols-2 gap-1 content-center">
                  {mapList(rec(item)?.attribute_values, (i) => (
                    <span key={idKey(i)} className="bg-[#D9D9D9] py-1 px-1.5 rounded-md break-all flex justify-center items-center">
                      <span>{nodeOf(rec(i)?.value)}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

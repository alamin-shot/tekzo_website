import Image from "next/image";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { rec } from "@/lib/json";
import { mediaUrl, mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import type { useProductDetails } from "@/Components/ReuseableComponent/ProductDetails/hooks/useProductDetails";

interface ProductQuickInfoProps {
  productDetailsState: ReturnType<typeof useProductDetails>;
}

export default function ProductQuickInfo({ productDetailsState }: ProductQuickInfoProps) {
  const { handleAddToCompare, compareAdded, isUpcoming, sv, pd } = productDetailsState;

  return (
    <div className="w-full mt-3 flex items-center justify-between gap-2 sm:gap-4 p-3 lg:p-4 rounded-xl lg:rounded-2xl bg-[#e4ecea] text-xs sm:text-sm font-medium text-slate-600">
      <button onClick={handleAddToCompare} className="flex gap-1 items-center px-2 sm:px-3 py-1 rounded-xl cursor-pointer">
        <span className="font-semibold text-gray-700">{compareAdded ? "Added!" : "Compare"}</span>
        <Image src={"/sidebar-icons/compare.png"} alt="compare icon" width={72} height={72} className="w-7 sm:w-8 2xl:w-9 h-auto" />
      </button>

      <p className="whitespace-nowrap">
        <span className="font-semibold text-gray-700">Status:</span>{" "}
        <span className={`font-bold ${isUpcoming || sv?.is_prebook || pd?.is_prebook ? "text-blue-600" : sv?.stock ? "text-green-600" : "text-red-500"}`}>
          {sv?.is_prebook || pd?.is_prebook ? "Pre-Book" : isUpcoming ? "Coming Soon" : sv?.stock ? "Available" : "Out of Stock"}
        </span>
      </p>

      <div className="flex gap-2 items-center">
        <span className="font-semibold text-[#7B7BFF]">Brand:</span>{" "}
        <PreFetchLink prefetch={false} href={`/brands/${String(rec(pd?.brand)?.slug)}`} className="inline-block">
          {mediaUrl(rec(pd?.brand)?.primary_logo) ? (
            <Image src={mediaSrc(rec(pd?.brand)?.primary_logo)} alt={str(rec(pd?.brand)?.name) || "brand icon"} width={128} height={96} className="w-12 sm:w-14 2xl:w-15 h-auto" />
          ) : (
            // no usable logo from the API: show the brand name instead of a broken image
            <span className="font-semibold text-gray-900">{nodeOf(rec(pd?.brand)?.name)}</span>
          )}
        </PreFetchLink>
      </div>
    </div>
  );
}

import { str, nodeOf } from "@/lib/render";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import { lowerOpt } from "@/lib/json";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import type { JsonRecord } from "@/types/json";

interface BrandPanelProps {
  brand: JsonRecord;
}

export default function BrandPanel({ brand }: BrandPanelProps) {
  return (
    <div>
      {/* Banner with hover effect */}
      <div className="relative group">
        <PreFetchLink
          href={`/brands/${lowerOpt(brand?.slug)}`}
          className=" relative h-[100px] lg:h-[200px] block w-full rounded-2xl lg:rounded-3xl overflow-hidden"
          prefetch={false}
        >
          {/* Shop Banner */}
          <Image
            src={mediaSrc(brand.shop_banner || "/all-product-banner.webp")}
            alt={str(brand.name) ?? ""}
            width={8000}
            height={5000}
            className="w-full h-full object-cover group-hover:brightness-50 transition-all duration-300"
          />

          {/* Secondary Logo on Hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
            <div className="relative w-24 h-12 lg:w-36 lg:h-16">
              <Image
                src={mediaSrc(brand.secondary_logo || "/all-product-banner.webp")}
                alt={str(brand.name) ?? ""}
                fill
                sizes="(max-width: 768px) 96px, 144px"
                className="object-contain brightness-0 invert"
              />
            </div>
          </div>
        </PreFetchLink>
      </div>

      {/* Brand Info Below Banner */}
      <div className="flex gap-2 lg:gap-3 mt-1 lg:mt-3 items-center">
        <div className="w-12 lg:w-18 shrink-0 bg-gray-100 p-2 rounded-lg">
          <Image
            src={mediaSrc(brand?.primary_logo || "/all-product-banner.webp")}
            alt={str(brand.name) ?? ""}
            width={72}
            height={54}
            className="w-full h-auto object-contain"
          />
        </div>
        <h4 className="text-sm lg:text-lg text-gray-700 line-clamp-2">
          {nodeOf(brand.name)}
        </h4>
      </div>
    </div>
  );
}

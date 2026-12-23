import type { HomeItemProps } from "@/types/props/home";
import { rec, lowerOpt } from "@/lib/json";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import { mediaSrc } from "@/helpers/media";
import { nodeOf } from "@/lib/render";

export const BrandCard = ({ item }: HomeItemProps) => {
  const i = rec(item);
  return (
  <PreFetchLink prefetch={false} href={`/brands/${lowerOpt(i?.slug)}`} aria-label={`${i?.name} home brand`} className="flex flex-col items-center group w-full text-center">
    {/* White box with a subtle border; on hover only the border darkens and the name turns teal */}
    <div className="w-full aspect-square bg-white border border-gray-200/80 rounded-2xl md:rounded-3xl flex items-center justify-center p-2.5 sm:p-3 md:p-3.5 shadow-xs group-hover:border-gray-300 transition-colors duration-200">
      <Image
        src={mediaSrc(i?.primary_logo || i?.logo || i?.secondary_logo || "/placeholder.jpg")}
        alt={`${i?.name} brand`}
        width={140}
        height={140}
        // The box is 1/4 of the row on mobile and 1/8 from md up, and the logo
        // fills 66% of it; without sizes the browser fetched a 384px file for
        // a ~45px logo on mobile.
        sizes="(max-width: 767px) 16vw, 9vw"
        className="w-[66%] h-[66%] object-contain"
      />
    </div>

    {/* Brand name: polished typography outside the box */}
    <p className="mt-2 md:mt-2.5 text-[11px] sm:text-xs md:text-[14px] font-semibold text-gray-700 group-hover:text-secondary whitespace-nowrap truncate max-w-full tracking-tight transition-colors duration-200">
      {nodeOf(i?.name)}
    </p>
  </PreFetchLink>
  );
};

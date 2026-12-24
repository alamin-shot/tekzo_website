import { nodeOf } from "@/lib/render";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import Image from "next/image";
import type { JsonRecord } from "@/types/json";

interface BottomLeftSectionProps {
  p: JsonRecord;
}

export default function BottomLeftSection({ p }: BottomLeftSectionProps) {
  return (
    <div className="absolute bottom-2 left-2 lg:bottom-3 lg:left-3 z-10 flex flex-col items-start gap-1">
      {p?.gift ? (
        <span className="rounded-full bg-secondary text-white text-[7px] lg:text-[10px] 2xl:text-[11px] font-semibold px-2 lg:px-3 py-0.5 lg:py-1 tracking-wide uppercase">With Amazing Gift</span>
      ) : (
        nodeOf(p?.gift)
      )}
      <div className="flex items-center gap-1 lg:gap-1.5">
        {p?.is_care ? (
          <PreFetchLink prefetch={false} href={"/tekzo-care"} className="-my-1.5 py-1.5">
            <Image src={"/product-details/tekzo-care.webp"} alt="warranty logo" width={160} height={52} priority={false} style={{ height: "auto" }} className="w-12 lg:w-[78px] 2xl:w-[92px] h-auto" />
          </PreFetchLink>
        ) : (
          nodeOf(p?.is_care)
        )}
        {p?.is_offer ? (
          <PreFetchLink prefetch={false} href={"/shop/offer"} className="-my-1.5 py-1.5">
            <Image src={"/Offer.svg"} alt="warranty logo" width={80} height={55} priority={false} style={{ height: "auto" }} className="w-7 sm:w-8 lg:w-[46px] 2xl:w-[58px] h-auto" />
          </PreFetchLink>
        ) : (
          nodeOf(p?.is_offer)
        )}
      </div>
    </div>
  );
}

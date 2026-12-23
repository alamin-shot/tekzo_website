import type { OfferCardItemProps } from "@/types/props/offer";
import { fieldsOf } from "@/lib/json";
import { useCountdown } from "@/Components/Shop/Offer/OfferCard/offerCard.helpers";
import Image from "next/image";
import { mediaSrc } from "@/lib/media";
import { str, nodeOf } from "@/lib/render";
import { TimeUnit } from "@/Components/Shop/Offer/OfferCard/TimeUnit";
import { Divider } from "@/Components/Shop/Offer/OfferCard/Divider";
import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";

export function OfferCardItem({ deal }: OfferCardItemProps) {
  // `deal.end_at` / `deal.title` threw for a null deal; fieldsOf keeps that.
  const { end_at, banner, title, slug } = fieldsOf(deal);
  const time = useCountdown(end_at);

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col h-full shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="relative w-full aspect-4/3">
        <Image
          src={mediaSrc(banner)}
          alt={str(title) ?? ""}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={false}
        />
      </div>

      <div className="flex flex-col flex-1 p-4 sm:p-5 gap-4">
        {/* Added line-clamp to protect layout from super long titles */}
        <h2 className="text-base sm:text-[17px] font-semibold text-gray-900 text-center leading-snug line-clamp-2 h-11 flex items-center justify-center">
          {nodeOf(title)}
        </h2>

        {/* Changed gap to 1.5 and items-center to balance the countdown components fluidly */}
        <div className="flex items-center justify-between gap-1.5 w-full">
          <TimeUnit value={time.days} label="Day" />
          <Divider />
          <TimeUnit value={time.hours} label="Hrs" />
          <Divider />
          <TimeUnit value={time.mins} label="Min" />
          <Divider />
          <TimeUnit value={time.secs} label="Sec" />
        </div>

        {/* mt-auto forces button to the bottom if cards in the same row have uneven heights */}
        <PreFetchLink
          prefetch={false}
          href={`/shop/offer/${String(slug)}`}
          className="w-full bg-secondary text-white text-sm sm:text-base font-medium py-2.5 sm:py-3 rounded-xl transition-colors duration-150 text-center mt-auto"
        >
          View Details
        </PreFetchLink>
      </div>
    </div>
  );
}

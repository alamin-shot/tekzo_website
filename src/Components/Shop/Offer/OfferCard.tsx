"use client";

import type { OfferCardProps } from "@/types/props/offer";
import { mapList } from "@/lib/json";
import { idKey } from "@/lib/render";
import { OfferCardItem } from "@/Components/Shop/Offer/OfferCard/OfferCardItem";

export default function OfferCard({ offers = [] }: OfferCardProps) {
  return (
    <section className="">
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#4a4a4a] mb-6 lg:mb-10 text-center sm:text-left">
        Latest Offers
      </h2>
      {/* Enhanced grid breakdown with md: breakpoint for smooth structural transitions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {mapList(offers, (deal) => (
          <OfferCardItem key={idKey(deal)} deal={deal} />
        ))}
      </div>
    </section>
  );
}

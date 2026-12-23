import { CardWrapper } from "@/Components/ReuseableComponent/ProductDetails/PricingSelector/CardWrapper";
import { CalendarClock } from "lucide-react";
import { nodeOf } from "@/lib/render";

interface OfferPreBookPanelProps {
  bookingAmount: unknown;
}

export default function OfferPreBookPanel({ bookingAmount }: OfferPreBookPanelProps) {
  return (
    <CardWrapper active={true} disabled={false}>
      <div className="w-5 h-5 2xl:w-6 2xl:h-6 shrink-0 flex items-center justify-center">
        <CalendarClock className="w-4 h-4 2xl:w-5 2xl:h-5 stroke-[2.2]" />
      </div>
      <div className="flex flex-col">
        <span className="text-xs whitespace-nowrap 2xl:text-base font-semibold">Pre-Book Price: {nodeOf(bookingAmount)}৳</span>
        <span className="text-[10px] opacity-90 leading-tight">Advance Booking</span>
      </div>
    </CardWrapper>
  );
}

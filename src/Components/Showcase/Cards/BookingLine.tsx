import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

/** The price of a pre-order: what is paid now, named as booking money, and the full price under it. */
export default function BookingLine({ product, size }: ShowcaseProductProps & { size: string }) {
  const { booking, price, oldPrice } = product;
  return (
    <div className="space-y-2">
      <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className={`font-bold leading-none tracking-tight text-ink ${size}`}>{taka(booking)}</span>
        <span className="text-[15px] leading-none text-ink-soft max-sm:text-xs">booking money</span>
      </p>
      {price > booking ? (
        <p className="flex flex-wrap items-center gap-x-2 text-[15px] leading-tight text-ink-soft max-sm:text-xs">
          <span>Full price <span className="font-semibold text-ink">{taka(price)}</span></span>
          {oldPrice ? <del><span className="sr-only">Before: </span>{taka(oldPrice)}</del> : null}
        </p>
      ) : null}
    </div>
  );
}

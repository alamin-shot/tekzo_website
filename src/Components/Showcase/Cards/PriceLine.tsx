import BookingLine from "@/Components/Showcase/Cards/BookingLine";
import { taka } from "@/helpers/Showcase/showcaseText.helpers";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface PriceLineProps extends ShowcaseProductProps {
  /** Text size classes of the price itself. */
  size: string;
  /** Pushes the saving to the end of the line, as on the grid cards. */
  spread?: boolean;
}

export default function PriceLine({ product, size, spread = false }: PriceLineProps) {
  const { price, oldPrice, status } = product;
  if (product.booking) return <BookingLine product={product} size={size} />;
  if (!price) return <p className="text-sm font-medium text-ink-soft">Price to be announced</p>;
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
      <span className={`font-bold leading-none tracking-tight text-ink ${size}`}>{taka(price)}</span>
      {status === "soon" ? <span className="text-[15px] leading-none text-ink-soft max-sm:text-xs">expected</span> : null}
      {oldPrice ? (
        <>
          <del className="text-base leading-none text-ink-soft/90 max-sm:text-xs"><span className="sr-only">Before: </span>{taka(oldPrice)}</del>
          <span className={`rounded-full bg-save-bg px-3 py-1.5 text-[15px] font-semibold leading-none text-save max-sm:px-2 max-sm:py-1 max-sm:text-xs ${spread ? "@[300px]:ml-auto" : ""}`}>
            Save {taka(oldPrice - price)}
          </span>
        </>
      ) : null}
    </p>
  );
}

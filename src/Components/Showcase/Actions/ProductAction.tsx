import PreFetchLink from "@/Components/ReuseableComponent/CustomUIComponent/PreFetchLink";
import AlertButton from "@/Components/Showcase/Actions/AlertButton";
import BuyButton from "@/Components/Showcase/Actions/BuyButton";
import { STOCK_ALERTS_MOCKED } from "@/config/features";
import { BUTTON } from "@/data/Showcase/showcase.data";
import { productHref } from "@/helpers/Showcase/showcaseText.helpers";
import type { ShowcaseProductProps } from "@/types/components/Showcase/showcase.types";

interface ProductActionProps extends ShowcaseProductProps {
  className?: string;
  /** One button where there is no room for "Pre-order" and "Buy now". */
  single?: boolean;
}

/** The main button of a product: buy it, book it, or be told about it. A pre-order with booking money has two. */
export default function ProductAction({ product, className = "", single = false }: ProductActionProps) {
  const { bookable, booking, status, name } = product;
  if (!bookable) {
    if (status === "ready") return <BuyButton product={product} className={className} />;
    if (STOCK_ALERTS_MOCKED) return <AlertButton product={product} className={className} />;
  }
  const label = booking ? "Pre-order" : bookable ? "Pre-book" : "See details";
  const link = (
    <PreFetchLink href={productHref(product)} prefetch={false} aria-label={`${label}: ${name}`} className={`${status === "out" || (booking && !single) ? BUTTON.outline : BUTTON.dark} ${className}`}>
      {label}
    </PreFetchLink>
  );
  if (!booking || single) return link;
  return <div className="flex min-w-0 grow gap-2 *:basis-0 *:grow @max-[240px]:flex-col @max-[240px]:*:basis-auto">{link}<BuyButton product={product} className={className} /></div>;
}

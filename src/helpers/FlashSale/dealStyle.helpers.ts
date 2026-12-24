import type { DealTheme } from "@/types/components/FlashSale/deals.types";

/** A section's colours as the CSS variables its parts read. */
export const dealStyle = ({ tint, strong, on }: DealTheme): Record<`--${string}`, string> => ({
  "--deal-tint": tint,
  "--deal-strong": strong,
  "--deal-on": on,
});

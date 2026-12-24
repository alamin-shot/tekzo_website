/** Cards in the page before "Show all": two rows of four. Smaller widths hide some (dealTicket.module.css). */
export const FIRST_CARDS = 8;

/** Class for the "Show all" button: hidden at the widths where every card already shows. Null: never needed. */
export function showAllClass(total: number): string | null {
  if (total <= 4) return null;
  if (total <= 6) return "@3xl:hidden";
  return total <= FIRST_CARDS ? "@5xl:hidden" : "";
}

/** "1 product", "6 products" */
export const countLabel = (count: number): string => `${count} ${count === 1 ? "product" : "products"}`;

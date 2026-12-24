"use client";

import DealProductCard from "@/Components/FlashSale/Deals/DealProductCard";
import { FIRST_CARDS, countLabel, showAllClass } from "@/helpers/FlashSale/dealProducts.helpers";
import { productId } from "@/helpers/FlashSale/deals.helpers";
import { useShowAll } from "@/hooks/FlashSale/Deals/useShowAll";
import styles from "@/Components/FlashSale/Deals/dealTicket.module.css";

type DealProductsProps = {
  products: unknown[];
  /** Show every product at once (the page has only this list). */
  startOpen?: boolean;
};

/** Two rows of cards, and the rest on request: 100+ cards at once crash phones. */
export default function DealProducts({ products, startOpen = false }: DealProductsProps) {
  const { open, showAll, gridRef } = useShowAll(startOpen);
  const buttonClass = showAllClass(products.length);

  return (
    <>
      <div ref={gridRef} className={`grid grid-cols-2 gap-2.5 @3xl:grid-cols-3 @3xl:gap-5 @5xl:grid-cols-4 ${open ? "" : styles.collapsed}`}>
        {(open ? products : products.slice(0, FIRST_CARDS)).map((product) => (
          <DealProductCard key={productId(product)} product={product} />
        ))}
      </div>
      {open || buttonClass === null ? null : (
        <button
          type="button"
          onClick={showAll}
          className={`mx-auto my-1.5 cursor-pointer rounded-full border-[1.5px] border-[var(--deal-strong,#0e7a80)] bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 ${buttonClass}`}
        >
          Show all {countLabel(products.length)}
        </button>
      )}
    </>
  );
}

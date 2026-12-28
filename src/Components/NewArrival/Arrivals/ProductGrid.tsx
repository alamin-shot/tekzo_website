import type { ReactNode } from "react";
import GridCard from "@/Components/Showcase/Cards/GridCard";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

interface ProductGridProps {
  products: ShowcaseProduct[];
  /** Put before the cards, two columns wide. */
  lead?: ReactNode;
  /** Its photos are on the first screen. */
  first?: boolean;
}

/** Four cards per row on a desktop, three on a tablet, two on a phone. */
export default function ProductGrid({ products, lead, first = false }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-7 max-lg:gap-4 max-sm:gap-2.5 @3xl:grid-cols-3 @5xl:grid-cols-4">
      {lead ? <li className="col-span-2 @3xl:max-@5xl:col-span-3">{lead}</li> : null}
      {products.map((product, index) => <li key={product.slug}><GridCard product={product} eager={first && index < 4} /></li>)}
    </ul>
  );
}

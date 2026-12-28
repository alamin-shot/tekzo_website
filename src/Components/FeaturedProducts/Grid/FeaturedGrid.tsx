import GridCard from "@/Components/Showcase/Cards/GridCard";
import WideCard from "@/Components/Showcase/Cards/WideCard";
import { featuredRows } from "@/helpers/FeaturedProducts/featuredPage.helpers";
import type { ShowcaseProduct } from "@/types/components/Showcase/showcase.types";

interface FeaturedGridProps {
  products: ShowcaseProduct[];
  /** Its photos are on the first screen. */
  first?: boolean;
}

/** One list for screen readers and the search engine; the rows only decide the size of each card. */
export default function FeaturedGrid({ products, first = false }: FeaturedGridProps) {
  const rows = featuredRows(products);
  return (
    <ul className="grid grid-cols-2 gap-6 max-lg:gap-4 max-sm:gap-2.5 lg:grid-cols-4">
      {rows.flatMap(({ wide, small }, row) => [
        ...wide.map((product) => (
          <li key={product.slug} className={`col-span-2 ${products.length === 1 ? "lg:col-span-4" : ""}`}><WideCard product={product} eager={first && row === 0} /></li>
        )),
        ...small.map((product) => <li key={product.slug}><GridCard product={product} eager={first && row === 0} withPromises /></li>),
      ])}
    </ul>
  );
}

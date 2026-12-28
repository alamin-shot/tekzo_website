import Claw from "@/Components/FeaturedProducts/Claw/Claw";
import FeaturedGrid from "@/Components/FeaturedProducts/Grid/FeaturedGrid";
import FeaturedSort from "@/Components/FeaturedProducts/Grid/FeaturedSort";
import NoMatch from "@/Components/FeaturedProducts/Grid/NoMatch";
import Scale from "@/Components/FeaturedProducts/Scale/Scale";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import ListUnavailable from "@/Components/Showcase/ListUnavailable";
import ShowcaseHeading from "@/Components/Showcase/ShowcaseHeading";
import { featuredHrefWith } from "@/helpers/FeaturedProducts/featuredHref.helpers";
import type { FeaturedPage } from "@/types/components/FeaturedProducts/featuredPage.types";

/** Everything between the title row and "Learn more": the scenes and the grid, or what went wrong. */
export default function FeaturedProductsList({ page }: { page: FeaturedPage }) {
  const { failed, query, products, scenes } = page;
  if (failed) return <ListUnavailable what="the featured products" href={featuredHrefWith(query.sort ? `sort_by=${query.sort}` : "", "search", query.search)} />;
  if (!products.length) return query.search ? <NoMatch query={query} /> : <NoProductFound />;

  const isReady = products.every(({ status }) => status === "ready");
  const count = `${products.length} ${products.length === 1 ? "product" : "products"}`;
  return (
    <div className="space-y-14 max-sm:space-y-9">
      {scenes?.claw.length ? <SplitStart><Claw products={scenes.claw} /></SplitStart> : null}
      <section id="products" className="scroll-mt-4">
        <div className="mb-6 flex items-end justify-between gap-4 max-sm:mb-4">
          <ShowcaseHeading title={query.search ? `Results for “${query.search}”` : "All featured products"} note={query.search ? count : `Handpicked devices and accessories${isReady ? ", ready to order" : ""}`} />
          {products.length > 1 ? <FeaturedSort value={query.sort} /> : null}
        </div>
        <SplitStart><FeaturedGrid products={products} first={!scenes} /></SplitStart>
      </section>
      {scenes?.scale ? <SplitStart><Scale {...scenes.scale} /></SplitStart> : null}
    </div>
  );
}

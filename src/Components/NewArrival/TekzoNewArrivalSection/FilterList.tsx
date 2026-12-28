import ArrivalProgressBar from "@/Components/NewArrival/Arrivals/ArrivalProgressBar";
import ArrivalSectionsList from "@/Components/NewArrival/Arrivals/ArrivalSectionsList";
import ProductGrid from "@/Components/NewArrival/Arrivals/ProductGrid";
import Parcels from "@/Components/NewArrival/Parcels/Parcels";
import NoProductFound from "@/Components/ReuseableComponent/NoProductFound";
import SplitStart from "@/Components/ReuseableComponent/SplitStart";
import ListUnavailable from "@/Components/Showcase/ListUnavailable";
import ShowcaseHeading from "@/Components/Showcase/ShowcaseHeading";
import Filter from "@/Components/Shop/Filter";
import { pricesOf } from "@/helpers/Catalog/catalogFilters";
import type { TekzoNewArrivalSectionProps } from "@/types/components/NewArrival/TekzoNewArrivalSection/tekzoNewArrivalSection.types";

/** The filter bar and everything under it: the designed page 1, or one plain grid. */
export default function FilterList({ arrivals, hrefOf }: TekzoNewArrivalSectionProps) {
  const { failed, raw, products, sections, progress } = arrivals;
  const ready = sections?.ready ?? [];
  // Only promised when it is true of every product under the heading
  const note = ready.length && ready.every(({ officialWarranty }) => officialWarranty) ? "In stock today, with official warranty" : "In stock today";

  return (
    <Filter title="New arrivals" total={failed ? undefined : progress.total} prices={pricesOf(raw)} searchPlaceholder="Search new arrivals…" stickyTitle={false}
      intro={<>{sections?.parcels.length ? <SplitStart><Parcels products={sections.parcels} /></SplitStart> : null}<span id="products" className={`block scroll-mt-4 ${sections ? "h-7 max-sm:h-3" : ""}`} /></>}
      titleSlot={ready.length ? <ShowcaseHeading title="Ready to buy now" note={note} /> : undefined}>
      {failed ? <ListUnavailable what="the new arrivals" href={hrefOf(progress.page)} /> : products.length === 0 ? <><title>No Products Found - Tekzo</title><NoProductFound /></> : (
        <>
          {sections ? <ArrivalSectionsList {...sections} /> : <div className="pt-3"><ProductGrid products={products} first /></div>}
          <ArrivalProgressBar progress={progress} hrefOf={hrefOf} />
        </>
      )}
    </Filter>
  );
}
